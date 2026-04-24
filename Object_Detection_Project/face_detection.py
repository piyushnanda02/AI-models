import cv2

# Load Haar Cascade
face_cascade = cv2.CascadeClassifier('haarcascade_frontalface_default.xml')

# Use video file (no camera issue)
cap = cv2.VideoCapture('video.mp4')

if not cap.isOpened():
    print("Error: Cannot open video")
    exit()

print("Running Face Detection... Press 'q' to exit")

while True:
    ret, frame = cap.read()
    
    if not ret:
        print("Video ended")
        break

    # Resize for better performance
    frame = cv2.resize(frame, (640, 480))

    # Convert to grayscale
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)

    # Apply blur for better detection
    gray = cv2.GaussianBlur(gray, (5, 5), 0)

    # Improved detection parameters
    faces = face_cascade.detectMultiScale(
        gray,
        scaleFactor=1.1,
        minNeighbors=6,
        minSize=(30, 30)
    )

    # Draw rectangles
    for (x, y, w, h) in faces:
        cv2.rectangle(frame, (x, y), (x+w, y+h), (0, 255, 0), 2)

    # Show output
    cv2.imshow("Improved Face Detection", frame)

    if cv2.waitKey(25) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()