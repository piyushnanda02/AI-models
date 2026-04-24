import { Typography, Box } from "@mui/material";

function Home() {
  console.log("Home component loaded");
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>Home Page</Typography>
      <Typography>Welcome to the Performance SPA demo. Navigate to see lazy loading and form validation in action.</Typography>
    </Box>
  );
}

export default Home;