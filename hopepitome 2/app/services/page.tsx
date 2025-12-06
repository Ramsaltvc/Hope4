import * as React from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import StarIcon from '@mui/icons-material/Star';

export const metadata = {
    title: 'Services - Hopepitome',
    description: 'Resume Building, LinkedIn Optimization, and Enterprise Services',
};

const services = [
    {
        title: 'Resume Building',
        subtitle: 'ATS-Friendly, Catchy, Recruiter-Focused',
        description: 'Recruiters see the first 6 lines — we make them count.',
        deliverables: [
            'ATS-friendly formatting',
            'Professional summary optimization',
            'Metric-driven bullet points',
            'Keyword enrichment',
            'PDF + DOCX + plain-text export',
            'ATS score report',
        ],
        process: ['Resume audit + keyword mapping', 'Rewrite + formatting', 'ATS optimization', 'Delivery + 1 free revision'],
    },
    {
        title: 'LinkedIn Optimization',
        subtitle: 'Rank Higher in Recruiter Searches',
        description: 'LinkedIn is a recruiter search engine — we tune your profile to rank higher.',
        deliverables: [
            'Headline (SEO + keyword rich)',
            'About section (3-part narrative)',
            'Experience section',
            'Skills alignment',
            'Profile SEO tuning',
            'Connection messages + outreach templates',
            '14-day posting strategy',
        ],
    },
    {
        title: 'Job-Portal Managed Service',
        subtitle: 'Data-Driven Algorithm',
        description: 'We tune your profiles weekly so recruiters find you first.',
        deliverables: [
            'Ingest profile details',
            'Scan job market & extract required skills',
            'Keyword scoring & matching',
            'Weekly profile optimization on portals',
            'Visibility tracking',
            'Interview probability score',
            'Monthly report',
        ],
    },
    {
        title: 'Enterprise Application Services',
        subtitle: 'End-to-End ERP & Application Implementations',
        description: 'One team to digitize your entire business — powered by ERPNext, Zoho, and scalable cloud apps.',
        details: [
            { name: 'HR & Payroll', desc: 'Employee master, attendance, payroll, performance' },
            { name: 'Finance & Accounting', desc: 'AP/AR automation, bank sync, MIS reporting' },
            { name: 'Supply Chain Management', desc: 'Procurement, warehouse, stock, logistics' },
            { name: 'Sales & Customer Management', desc: 'Leads → opportunities → quotations → sales orders' },
            { name: 'Purchase & Inventory', desc: 'GRN, vendor rating, multi-warehouse, batch/serial tracking' },
            { name: 'Manufacturing', desc: 'BOM, Work Orders, Routing, Shopfloor, Quality checks' },
            { name: 'CRM & Sales Automation', desc: 'Funnels, workflows, campaigns, integrations' },
        ],
        tech: ['Frappe (ERPNext)', 'Zoho', 'React', 'Next.js'],
    },
];

export default function ServicesPage() {
    return (
        <Container maxWidth="lg" sx={{ py: 8 }}>
            <Typography variant="h3" component="h1" gutterBottom fontWeight="bold" align="center">
                Our Services
            </Typography>
            <Typography variant="h6" align="center" color="text.secondary" paragraph sx={{ mb: 8 }}>
                Comprehensive solutions for your career and business growth.
            </Typography>

            <Stack spacing={8}>
                {services.map((service) => (
                    <Card key={service.title} elevation={3} sx={{ p: 4, borderRadius: 4 }}>
                        <Grid container spacing={4}>
                            <Grid item xs={12} md={4}>
                                <Typography variant="h4" gutterBottom fontWeight="bold" color="primary">
                                    {service.title}
                                </Typography>
                                <Typography variant="h6" color="text.secondary" gutterBottom>
                                    {service.subtitle}
                                </Typography>
                                <Divider sx={{ my: 2 }} />
                                <Typography variant="body1" paragraph fontStyle="italic">
                                    "{service.description}"
                                </Typography>
                                {service.tech && (
                                    <Box sx={{ mt: 2 }}>
                                        <Typography variant="subtitle2" gutterBottom>
                                            Technologies:
                                        </Typography>
                                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                            {service.tech.map((t) => (
                                                <Chip key={t} label={t} size="small" />
                                            ))}
                                        </Box>
                                    </Box>
                                )}
                            </Grid>
                            <Grid item xs={12} md={8}>
                                <Grid container spacing={2}>
                                    {service.deliverables && (
                                        <Grid item xs={12} md={6}>
                                            <Typography variant="h6" gutterBottom>
                                                What We Deliver
                                            </Typography>
                                            <List dense>
                                                {service.deliverables.map((item) => (
                                                    <ListItem key={item}>
                                                        <ListItemIcon>
                                                            <CheckCircleIcon color="success" />
                                                        </ListItemIcon>
                                                        <ListItemText primary={item} />
                                                    </ListItem>
                                                ))}
                                            </List>
                                        </Grid>
                                    )}
                                    {service.process && (
                                        <Grid item xs={12} md={6}>
                                            <Typography variant="h6" gutterBottom>
                                                Our Process
                                            </Typography>
                                            <List dense>
                                                {service.process.map((item) => (
                                                    <ListItem key={item}>
                                                        <ListItemIcon>
                                                            <StarIcon color="warning" />
                                                        </ListItemIcon>
                                                        <ListItemText primary={item} />
                                                    </ListItem>
                                                ))}
                                            </List>
                                        </Grid>
                                    )}
                                    {service.details && (
                                        <Grid item xs={12}>
                                            <Typography variant="h6" gutterBottom>
                                                Functional Modules
                                            </Typography>
                                            <Grid container spacing={2}>
                                                {service.details.map((detail) => (
                                                    <Grid item xs={12} sm={6} key={detail.name}>
                                                        <Box sx={{ p: 2, border: '1px solid #eee', borderRadius: 2 }}>
                                                            <Typography variant="subtitle1" fontWeight="bold">
                                                                {detail.name}
                                                            </Typography>
                                                            <Typography variant="body2" color="text.secondary">
                                                                {detail.desc}
                                                            </Typography>
                                                        </Box>
                                                    </Grid>
                                                ))}
                                            </Grid>
                                        </Grid>
                                    )}
                                </Grid>
                            </Grid>
                        </Grid>
                    </Card>
                ))}
            </Stack>
        </Container>
    );
}
