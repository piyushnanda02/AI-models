import { Box } from "@mui/material";
import ContactForm from "../components/ContactForm.jsx";

function Contact() {
  console.log("Contact component loaded");
  return (
    <Box sx={{ p: 4 }}>
      <ContactForm />
    </Box>
  );
}

export default Contact;