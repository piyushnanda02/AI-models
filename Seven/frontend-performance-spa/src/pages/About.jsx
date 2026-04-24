import { Typography, Box } from "@mui/material";

function About() {
  console.log("About component loaded");
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>About Page</Typography>
      <Typography>This page demonstrates lazy loading and frontend performance optimization.</Typography>
    </Box>
  );
}

export default About;