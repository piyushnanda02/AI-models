import cv2
import numpy as np

# Load video instead of webcam (stable)
cap = cv2.VideoCapture("video.mp4")

if not cap.isOpened():
    print("Error: Cannot open video")
    exit()

# ORB Detector
orb = cv2.ORB_create(2000)

# Matcher
bf = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True)

# Read first frame
ret, prev_frame = cap.read()
if not ret:
    print("Error: Cannot read video")
    exit()

prev_gray = cv2.cvtColor(prev_frame, cv2.COLOR_BGR2GRAY)
kp1, des1 = orb.detectAndCompute(prev_gray, None)

# Trajectory window
trajectory = np.zeros((600, 600, 3), dtype=np.uint8)
x, y = 300, 300

print("Running Visual SLAM... Press 'q' to exit")

while True:
    ret, frame = cap.read()
    if not ret:
        print("Video ended")
        break

    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)

    kp2, des2 = orb.detectAndCompute(gray, None)

    if des2 is not None and des1 is not None:

        matches = bf.match(des1, des2)
        matches = sorted(matches, key=lambda x: x.distance)

        if len(matches) > 10:
            pts1 = np.float32([kp1[m.queryIdx].pt for m in matches]).reshape(-1, 1, 2)
            pts2 = np.float32([kp2[m.trainIdx].pt for m in matches]).reshape(-1, 1, 2)

            # Estimate motion
            E, mask = cv2.findEssentialMat(
                pts2, pts1, focal=1.0, pp=(0., 0.),
                method=cv2.RANSAC, prob=0.999, threshold=1.0
            )

            if E is not None:
                _, R, t, _ = cv2.recoverPose(E, pts2, pts1)

                # Update trajectory
                x += int(t[0][0] * 50)
                y += int(t[2][0] * 50)

                cv2.circle(trajectory, (x, y), 2, (0, 255, 0), -1)

        # Draw matches
        img_matches = cv2.drawMatches(
            prev_gray, kp1,
            gray, kp2,
            matches[:20], None, flags=2
        )

        cv2.imshow("ORB Feature Matching", img_matches)
        cv2.imshow("Camera Trajectory", trajectory)

        # Update previous frame
        kp1, des1 = kp2, des2
        prev_gray = gray

    if cv2.waitKey(25) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()