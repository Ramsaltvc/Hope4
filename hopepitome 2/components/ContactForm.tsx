'use client';
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';

const services = [
    'Resume Building',
    'LinkedIn Optimization',
    'Job-Portal Managed Service',
    'Enterprise Application Services',
    'Other',
];

export default function ContactForm() {
    const [status, setStatus] = React.useState<'idle' | 'success' | 'error'>('idle');

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        // Mock submission for now
        setStatus('success');
    };

    return (
        <Box component="form" onSubmit={handleSubmit} noValidate autoComplete="off">
            <TextField margin="normal" required fullWidth id="name" label="Name" name="name" />
            <TextField margin="normal" required fullWidth id="email" label="Email" name="email" type="email" />
            <TextField margin="normal" fullWidth id="phone" label="Phone" name="phone" />
            <TextField
                margin="normal"
                select
                fullWidth
                id="service"
                label="Service Interested"
                name="service"
                defaultValue=""
            >
                {services.map((option) => (
                    <MenuItem key={option} value={option}>
                        {option}
                    </MenuItem>
                ))}
            </TextField>
            <TextField
                margin="normal"
                required
                fullWidth
                name="message"
                label="Message"
                id="message"
                multiline
                rows={4}
            />
            <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>
                Send Message
            </Button>
            {status === 'success' && <Alert severity="success">Message sent successfully!</Alert>}
        </Box>
    );
}
