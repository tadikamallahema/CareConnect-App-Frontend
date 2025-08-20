import React from 'react';
import { AppBar, Toolbar, Typography, Button, Container, Grid, Card, CardContent, CardMedia, TextField } from '@mui/material';
import { useNavigate } from 'react-router-dom';  // Import useNavigate
import orphanage from '../../assets/images/orphanage.png'
import scholar from '../../assets/images/scholar.png'
import hospital from '../../assets/images/hospital.png'

import HandshakeIcon from '@mui/icons-material/Handshake'; // Import a hand/handshake icon
import SupportIcon from '@mui/icons-material/Support';

const DonorDashBoard = () => {
  const navigate = useNavigate();  // Initialize useNavigate

  return (
    <div>
   
      <Container style={{ marginTop: '20px' }}>

        <Typography variant="h4" style={{ marginBottom: '20px' }} >Current Projects</Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Card>
              <CardMedia
                component="img"
                alt="Project 1"
                height="140"
                image={orphanage}
              />
              <CardContent>
                <Typography variant="h5">Project 1</Typography>
                <Typography>Help us build a new orphanage.</Typography>
                <Button variant="contained" color="primary">Learn More</Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardMedia
                component="img"
                alt="Project 2"
                height="140"
                image={scholar}
              />
              <CardContent>
                <Typography variant="h5">Project 2</Typography>
                <Typography>Support our scholarship program.</Typography>
                <Button variant="contained" color="primary">Learn More</Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardMedia
                component="img"
                alt="Project 3"
                height="140"
                image={hospital}
              />
              <CardContent>
                <Typography variant="h5">Project 3</Typography>
                <Typography>Help us provide healthcare services.</Typography>
                <Button variant="contained" color="primary">Learn More</Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

       
      </Container>
      
   
      
    </div>
 
  );
}

export default DonorDashBoard;
