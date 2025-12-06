import * as React from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

export const metadata = {
    title: 'Hoperfolio - Hopepitome',
    description: 'Your Resume Workspace',
};

const features = [
    'Upload & auto-extract details',
    'Tag-based skill entry',
    'Resume builder templates',
    'ATS score',
    'Multi-version resume storage',
    'Apply tracking',
    'Download PDF/DOCX',
    'Secure Google Storage',
];

export default function HoperfolioPage() {
    return (
        <Box>
            <Box sx={{ bgcolor: 'secondary.main', color: 'secondary.contrastText', py: 12 }}>
                <Container maxWidth="md" sx={{ textAlign: 'center' }}>
                    <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
                        Hoperfolio — Your Resume Workspace.
                    </Typography>
                    <Typography variant="h5" paragraph sx={{ mb: 4 }}>
                        Manage your career assets in one place.
                    </Typography>
                    <Button variant="contained" color="primary" size="large" href="/dashboard" sx={{ py: 2, px: 6, fontSize: '1.2rem' }}>
                        Start With Hoperfolio — Free
                    </Button>
                </Container>
            </Box>

            <Container maxWidth="lg" sx={{ py: 8 }}>
                <Typography variant="h4" align="center" gutterBottom fontWeight="bold" sx={{ mb: 6 }}>
                    Everything you need to manage your job search
                </Typography>
                <Grid container spacing={4}>
                    {features.map((feature) => (
                        <Grid item xs={12} sm={6} md={3} key={feature}>
                            <Box sx={{ display: 'flex', alignItems: 'center', flexDirection: 'column', textAlign: 'center' }}>
                                <CheckCircleOutlineIcon color="primary" sx={{ fontSize: 48, mb: 2 }} />
                                <Typography variant="h6">{feature}</Typography>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
}
