import * as React from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';

export const metadata = {
    title: 'Products - Hopepitome',
    description: 'Resume Templates, ATS Checkers, and more',
};

const products = [
    {
        title: 'Resume Templates Pack',
        description: 'A collection of 20+ ATS-friendly and visually stunning resume templates.',
        price: '$19',
    },
    {
        title: 'ATS Score Checker',
        description: 'Instant analysis of your resume against job descriptions.',
        price: 'Free',
    },
    {
        title: 'Resume Score Report',
        description: 'Detailed report on your resume strength and areas for improvement.',
        price: '$9',
    },
    {
        title: 'Hoperfolio Subscription',
        description: 'Premium access to Hoperfolio with unlimited storage and advanced analytics.',
        price: '$5/mo',
    },
    {
        title: 'Interview Preparation Toolkit',
        description: 'Guides, checklists, and mock interview questions.',
        price: '$29',
    },
];

export default function ProductsPage() {
    return (
        <Container maxWidth="lg" sx={{ py: 8 }}>
            <Typography variant="h3" component="h1" gutterBottom fontWeight="bold" align="center">
                Our Products
            </Typography>
            <Typography variant="h6" align="center" color="text.secondary" paragraph sx={{ mb: 8 }}>
                Tools to accelerate your career journey.
            </Typography>

            <Grid container spacing={4}>
                {products.map((product) => (
                    <Grid item xs={12} sm={6} md={4} key={product.title}>
                        <Card elevation={3} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                            <CardContent sx={{ flexGrow: 1 }}>
                                <Typography gutterBottom variant="h5" component="div" fontWeight="bold">
                                    {product.title}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" paragraph>
                                    {product.description}
                                </Typography>
                                <Typography variant="h6" color="primary">
                                    {product.price}
                                </Typography>
                            </CardContent>
                            <CardActions>
                                <Button size="large" fullWidth variant="contained">
                                    Buy Now
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
}
