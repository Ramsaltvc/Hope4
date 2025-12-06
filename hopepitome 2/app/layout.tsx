import * as React from 'react';
import ThemeRegistry from '@/components/ThemeRegistry/ThemeRegistry';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Link from 'next/link';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

export const metadata = {
    title: 'Hopepitome',
    description: 'Resumes and Career Tools That Get Interviews',
};

const NAV_ITEMS = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Products', href: '/products' },
    { label: 'Enterprise', href: '/enterprise' },
    { label: 'Hoperfolio', href: '/hoperfolio' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body>
                <ThemeRegistry>
                    <AppBar position="sticky" color="default" elevation={1} sx={{ bgcolor: 'background.paper' }}>
                        <Container maxWidth="xl">
                            <Toolbar disableGutters>
                                <Box
                                    component={Link}
                                    href="/"
                                    sx={{
                                        mr: 2,
                                        display: { xs: 'none', md: 'flex' },
                                        alignItems: 'center',
                                        textDecoration: 'none',
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src="/logo.png"
                                        alt="Hopepitome Logo"
                                        sx={{ height: 40, width: 'auto' }}
                                    />
                                </Box>
                                <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'flex-end' }}>
                                    {NAV_ITEMS.map((item) => (
                                        <Button
                                            key={item.label}
                                            component={Link}
                                            href={item.href}
                                            sx={{ my: 2, color: 'text.primary', display: 'block', '&:hover': { color: 'primary.main' } }}
                                        >
                                            {item.label}
                                        </Button>
                                    ))}
                                </Box>
                            </Toolbar>
                        </Container>
                    </AppBar>
                    <Box component="main" sx={{ minHeight: '100vh' }}>
                        {children}
                    </Box>
                    <Box component="footer" sx={{ py: 3, px: 2, mt: 'auto', bgcolor: 'grey.200' }}>
                        <Container maxWidth="lg">
                            <Typography variant="body2" color="text.secondary" align="center">
                                {'Copyright © '}
                                <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>
                                    Hopepitome
                                </Link>{' '}
                                {new Date().getFullYear()}
                                {'.'}
                            </Typography>
                        </Container>
                    </Box>
                </ThemeRegistry>
            </body>
        </html>
    );
}
