import * as React from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import CheckIcon from '@mui/icons-material/Check';

export const metadata = {
    title: 'Pricing - Hopepitome',
    description: 'Choose the right plan for your career',
};

const plans = [
    {
        title: 'Resume Essentials',
        price: '$49',
        features: ['Professional Resume Rewrite', 'ATS Optimization', 'PDF & DOCX Formats', '1 Revision'],
        buttonText: 'Get Started',
        buttonVariant: 'outlined' as const,
    },
    {
        title: 'Career Booster',
        price: '$99',
        subheader: 'Most Popular',
        features: [
            'Everything in Essentials',
            'LinkedIn Profile Optimization',
            'Cover Letter Writing',
            'Job Portal Profile Setup',
            'Unlimited Revisions (7 days)',
        ],
        buttonText: 'Get Started',
        buttonVariant: 'contained' as const,
    },
    {
        title: 'Interview Accelerator',
        price: '$199',
        features: [
            'Everything in Booster',
            'Managed Job Application Service',
            'Mock Interview Session',
            'Salary Negotiation Guide',
            'Priority Support',
        ],
        buttonText: 'Contact Us',
        buttonVariant: 'outlined' as const,
    },
];

export default function PricingPage() {
    return (
        <Container maxWidth="lg" sx={{ py: 8 }}>
            <Typography variant="h3" component="h1" gutterBottom fontWeight="bold" align="center">
                Simple, Transparent Pricing
            </Typography>
            <Typography variant="h6" align="center" color="text.secondary" paragraph sx={{ mb: 8 }}>
                Invest in your career with confidence.
            </Typography>

            <Grid container spacing={4} alignItems="flex-end">
                {plans.map((plan) => (
                    <Grid item key={plan.title} xs={12} md={4}>
                        <Card
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                height: '100%',
                                border: plan.subheader ? '2px solid #1976d2' : '1px solid #e0e0e0',
                                position: 'relative',
                            }}
                        >
                            {plan.subheader && (
                                <Box
                                    sx={{
                                        position: 'absolute',
                                        top: 0,
                                        right: 0,
                                        bgcolor: 'primary.main',
                                        color: 'white',
                                        px: 2,
                                        py: 0.5,
                                        borderBottomLeftRadius: 8,
                                    }}
                                >
                                    <Typography variant="caption" fontWeight="bold">
                                        {plan.subheader}
                                    </Typography>
                                </Box>
                            )}
                            <CardContent sx={{ flexGrow: 1, p: 4 }}>
                                <Typography component="h2" variant="h4" color="text.primary" gutterBottom>
                                    {plan.title}
                                </Typography>
                                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'baseline', mb: 2 }}>
                                    <Typography component="h3" variant="h3" color="text.primary">
                                        {plan.price}
                                    </Typography>
                                    <Typography variant="h6" color="text.secondary">
                                        /one-time
                                    </Typography>
                                </Box>
                                <List>
                                    {plan.features.map((line) => (
                                        <ListItem key={line} disablePadding sx={{ py: 1 }}>
                                            <ListItemIcon sx={{ minWidth: 32 }}>
                                                <CheckIcon color="success" />
                                            </ListItemIcon>
                                            <ListItemText primary={line} />
                                        </ListItem>
                                    ))}
                                </List>
                            </CardContent>
                            <CardActions sx={{ p: 4, pt: 0 }}>
                                <Button fullWidth variant={plan.buttonVariant} size="large">
                                    {plan.buttonText}
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
}
