import * as React from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Avatar from '@mui/material/Avatar';

export const metadata = {
    title: 'About Us - Hopepitome',
    description: 'Our Mission, Vision, and Team',
};

export default function AboutPage() {
    return (
        <Container maxWidth="lg" sx={{ py: 8 }}>
            <Box textAlign="center" mb={8}>
                <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
                    About Hopepitome
                </Typography>
                <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto' }}>
                    We are dedicated to empowering careers and businesses through innovative technology and personalized services.
                </Typography>
            </Box>

            <Grid container spacing={8} alignItems="center" sx={{ mb: 8 }}>
                <Grid item xs={12} md={6}>
                    <Typography variant="h4" gutterBottom fontWeight="bold">
                        Our Mission
                    </Typography>
                    <Typography paragraph>
                        To bridge the gap between talent and opportunity by providing cutting-edge resume tools and career optimization services. We believe every candidate deserves a fair chance to shine.
                    </Typography>
                    <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ mt: 4 }}>
                        Our Vision
                    </Typography>
                    <Typography paragraph>
                        To become the global standard for career development and enterprise digitization, fostering a world where potential meets performance.
                    </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Box sx={{ height: 400, bgcolor: 'grey.200', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography variant="h6" color="text.secondary">Team / Office Image</Typography>
                    </Box>
                </Grid>
            </Grid>

            <Typography variant="h4" gutterBottom fontWeight="bold" align="center" sx={{ mb: 4 }}>
                Our Team
            </Typography>
            <Grid container spacing={4} justifyContent="center">
                {[1, 2, 3].map((i) => (
                    <Grid item xs={12} sm={6} md={4} key={i}>
                        <Box sx={{ textAlign: 'center' }}>
                            <Avatar sx={{ width: 120, height: 120, mx: 'auto', mb: 2, bgcolor: 'primary.main' }}>T{i}</Avatar>
                            <Typography variant="h6" fontWeight="bold">Team Member {i}</Typography>
                            <Typography variant="body2" color="text.secondary">Role / Title</Typography>
                        </Box>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
}
