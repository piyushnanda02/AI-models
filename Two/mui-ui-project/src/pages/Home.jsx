import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import CardSection from "../components/CardSection";

function Home(){

  return(

    <Container>

      <Typography variant="h4" sx={{marginTop:4}}>

        Welcome to Material UI Design

      </Typography>

      <Typography sx={{marginTop:2}}>

        This UI is designed using Material UI components like AppBar, 
        Cards, Typography, and Grid.

      </Typography>

      <CardSection />

    </Container>

  )

}

export default Home