import * as React from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';

export default function HomePage() {
    return (
        <Box>
            {/* Hero Section */}
            <Box sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', py: 12 }}>
                <Container maxWidth="lg">
                    <Grid container spacing={4} alignItems="center">
                        <Grid item xs={12} md={6}>
                            <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
                                Hopepitome — Resumes and Career Tools That Get Interviews.
                            </Typography>
                            <Typography variant="h5" paragraph sx={{ mb: 4, opacity: 0.9 }}>
                                Upload once. Optimize your resume, LinkedIn, and job-portal visibility with Hoperfolio and our managed services.
                            </Typography>
                            <Stack direction="row" spacing={2}>
                                <Button variant="contained" color="secondary" size="large" href="/hoperfolio" sx={{ py: 1.5, px: 4 }}>
                                    Upload Resume — Free Review
                                </Button>
                                <Button variant="outlined" color="inherit" size="large" href="/services" sx={{ py: 1.5, px: 4 }}>
                                    Explore Services
                                </Button>
                            </Stack>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            {/* Placeholder for Hero Image */}
                            <Box sx={{ height: 400, bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.2)' }}>
                                <Typography variant="h6">Hero Image / Animation</Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Metrics Section */}
            <Container maxWidth="lg" sx={{ py: 8 }}>
                <Grid container spacing={4} textAlign="center">
                    {[
                        { label: 'Interview Calls Gained', value: '500+' },
                        { label: 'Resume Success Rate', value: '98%' },
                        { label: 'Active Users on Hoperfolio', value: '10k+' },
                    ].map((metric) => (
                        <Grid item xs={12} md={4} key={metric.label}>
                            <Typography variant="h3" color="primary" fontWeight="bold">
                                {metric.value}
                            </Typography>
                            <Typography variant="h6" color="text.secondary">
                                {metric.label}
                            </Typography>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
}
