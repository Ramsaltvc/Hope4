import * as React from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';

export const metadata = {
    title: 'Enterprise Services - Hopepitome',
    description: 'End-to-End ERP & Application Implementations',
};

const modules = [
    { name: 'HR & Payroll', desc: 'Employee master, attendance, payroll, performance' },
    { name: 'Finance & Accounting', desc: 'AP/AR automation, bank sync, MIS reporting' },
    { name: 'Supply Chain Management', desc: 'Procurement, warehouse, stock, logistics' },
    { name: 'Sales & Customer Management', desc: 'Leads → opportunities → quotations → sales orders' },
    { name: 'Purchase & Inventory', desc: 'GRN, vendor rating, multi-warehouse, batch/serial tracking' },
    { name: 'Manufacturing', desc: 'BOM, Work Orders, Routing, Shopfloor, Quality checks' },
    { name: 'CRM & Sales Automation', desc: 'Funnels, workflows, campaigns, integrations (email/WhatsApp)' },
];

const workflow = [
    'Requirement study',
    'Gap analysis',
    'Sandbox prototype',
    'Customization & workflow automation',
    'Data migration',
    'Role-based access setup',
    'User training',
    'Go-Live support & maintenance',
];

export default function EnterprisePage() {
    return (
        <Container maxWidth="lg" sx={{ py: 8 }}>
            <Box textAlign="center" mb={8}>
                <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
                    Enterprise Application Services
                </Typography>
                <Typography variant="h6" color="text.secondary">
                    End-to-End ERP & Application Implementations (HR → Finance → SCM → Manufacturing → CRM)
                </Typography>
                <Typography variant="subtitle1" color="primary" sx={{ mt: 2 }}>
                    Technology partners: Frappe (ERPNext) and Zoho
                </Typography>
            </Box>

            <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ mb: 4 }}>
                Functional Modules Covered
            </Typography>
            <Grid container spacing={3} sx={{ mb: 8 }}>
                {modules.map((mod) => (
                    <Grid item xs={12} sm={6} md={4} key={mod.name}>
                        <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
                            <Typography variant="h6" gutterBottom color="primary">
                                {mod.name}
                            </Typography>
                            <Typography variant="body2">{mod.desc}</Typography>
                        </Paper>
                    </Grid>
                ))}
            </Grid>

            <Grid container spacing={8}>
                <Grid item xs={12} md={6}>
                    <Typography variant="h4" gutterBottom fontWeight="bold">
                        Web Development
                    </Typography>
                    <List>
                        <ListItem>
                            <ListItemText primary="Websites in Frappe, Zoho, React, Next.js" />
                        </ListItem>
                        <Divider />
                        <ListItem>
                            <ListItemText primary="Custom Frappe apps" />
                        </ListItem>
                        <Divider />
                        <ListItem>
                            <ListItemText primary="API integrations (CRM, Accounting, Inventory)" />
                        </ListItem>
                        <Divider />
                        <ListItem>
                            <ListItemText primary="Portal development (Vendor, Customer, HR)" />
                        </ListItem>
                    </List>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Typography variant="h4" gutterBottom fontWeight="bold">
                        Implementation Workflow
                    </Typography>
                    <List>
                        {workflow.map((step, index) => (
                            <ListItem key={step}>
                                <Box
                                    sx={{
                                        width: 32,
                                        height: 32,
                                        borderRadius: '50%',
                                        bgcolor: 'primary.main',
                                        color: 'white',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        mr: 2,
                                        fontWeight: 'bold',
                                    }}
                                >
                                    {index + 1}
                                </Box>
                                <ListItemText primary={step} />
                            </ListItem>
                        ))}
                    </List>
                </Grid>
            </Grid>

            <Box sx={{ mt: 8, p: 4, bgcolor: 'grey.100', borderRadius: 4, textAlign: 'center' }}>
                <Typography variant="h5" fontStyle="italic">
                    "One team to digitize your entire business — powered by ERPNext, Zoho, and scalable cloud apps."
                </Typography>
            </Box>
        </Container>
    );
}
