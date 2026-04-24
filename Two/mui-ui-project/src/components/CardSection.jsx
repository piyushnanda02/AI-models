import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";

function CardSection(){

  return(

    <Grid container spacing={3} sx={{padding:4}}>

      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h5">
              React
            </Typography>
            <Typography>
              A JavaScript library for building user interfaces.
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h5">
              Material UI
            </Typography>
            <Typography>
              Popular React component library for UI design.
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h5">
              SPA
            </Typography>
            <Typography>
              Single Page Applications provide smooth navigation.
            </Typography>
          </CardContent>
        </Card>
      </Grid>

    </Grid>

  )

}

export default CardSection