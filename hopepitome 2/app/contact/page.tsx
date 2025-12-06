import * as React from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import ContactForm from '@/components/ContactForm';
import Paper from '@mui/material/Paper';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';

export const metadata = {
    title: 'Contact Us - Hopepitome',
    description: 'Get in touch with us',
};

export default function ContactPage() {
    return (
        <Container maxWidth="lg" sx={{ py: 8 }}>
            <Typography variant="h3" component="h1" gutterBottom fontWeight="bold" align="center">
                Contact Us
            </Typography>
            <Typography variant="h6" align="center" color="text.secondary" paragraph sx={{ mb: 8 }}>
                We'd love to hear from you.
            </Typography>

            <Grid container spacing={8}>
                <Grid item xs={12} md={6}>
                    <Typography variant="h5" gutterBottom fontWeight="bold">
                        Get in Touch
                    </Typography>
                    <Box sx={{ mt: 4 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                            <LocationOnIcon color="primary" sx={{ mr: 2 }} />
                            <Typography>123 Business Street, City, Country</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                            <EmailIcon color="primary" sx={{ mr: 2 }} />
                            <Typography>contact@hopepitome.com</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                            <WhatsAppIcon color="success" sx={{ mr: 2 }} />
                            <Typography>+1 234 567 890</Typography>
                        </Box>
                    </Box>
                    <Box sx={{ mt: 4, height: 300, bgcolor: 'grey.200', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography color="text.secondary">Map Placeholder</Typography>
                    </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Paper elevation={3} sx={{ p: 4 }}>
                        <ContactForm />
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
}
