'use client';
import * as React from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import LinearProgress from '@mui/material/LinearProgress';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import TextField from '@mui/material/TextField';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function DashboardPage() {
    const [file, setFile] = React.useState<File | null>(null);
    const [uploading, setUploading] = React.useState(false);
    const [parsedData, setParsedData] = React.useState<any>(null);
    const [atsScore, setAtsScore] = React.useState<number | null>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            setFile(event.target.files[0]);
        }
    };

    const handleUpload = async () => {
        if (!file) return;
        setUploading(true);

        // Simulate upload and parsing delay
        setTimeout(() => {
            setUploading(false);
            // Mock parsed data
            setParsedData({
                fullName: 'John Doe',
                email: 'john.doe@example.com',
                phone: '+1 555 0123',
                skills: ['React', 'Next.js', 'TypeScript', 'Node.js'],
                experience: '5 Years',
            });
            setAtsScore(85);
        }, 2000);
    };

    return (
        <Container maxWidth="lg" sx={{ py: 8 }}>
            <Typography variant="h4" gutterBottom fontWeight="bold">
                Hoperfolio Dashboard
            </Typography>

            <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 4, mb: 4 }}>
                        <Typography variant="h6" gutterBottom>
                            Upload Resume
                        </Typography>
                        <Box
                            sx={{
                                border: '2px dashed #ccc',
                                borderRadius: 2,
                                p: 4,
                                textAlign: 'center',
                                cursor: 'pointer',
                                '&:hover': { bgcolor: 'grey.50' },
                            }}
                            component="label"
                        >
                            <input type="file" hidden accept=".pdf,.docx" onChange={handleFileChange} />
                            <CloudUploadIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                            <Typography>
                                {file ? file.name : 'Click to upload PDF or DOCX'}
                            </Typography>
                        </Box>
                        {uploading && <LinearProgress sx={{ mt: 2 }} />}
                        <Button
                            variant="contained"
                            fullWidth
                            sx={{ mt: 2 }}
                            disabled={!file || uploading}
                            onClick={handleUpload}
                        >
                            {uploading ? 'Analyzing...' : 'Analyze Resume'}
                        </Button>
                    </Paper>

                    {atsScore !== null && (
                        <Paper sx={{ p: 4, textAlign: 'center', bgcolor: atsScore > 80 ? '#e8f5e9' : '#fff3e0' }}>
                            <Typography variant="h6" gutterBottom>
                                ATS Score
                            </Typography>
                            <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                                <Typography variant="h2" fontWeight="bold" color={atsScore > 80 ? 'success.main' : 'warning.main'}>
                                    {atsScore}/100
                                </Typography>
                            </Box>
                            <Typography variant="body2" sx={{ mt: 1 }}>
                                {atsScore > 80 ? 'Excellent! Your resume is optimized.' : 'Needs improvement. Check the tips below.'}
                            </Typography>
                        </Paper>
                    )}
                </Grid>

                <Grid item xs={12} md={6}>
                    {parsedData && (
                        <Paper sx={{ p: 4 }}>
                            <Typography variant="h6" gutterBottom>
                                Extracted Details
                            </Typography>
                            <Stack spacing={3}>
                                <TextField label="Full Name" fullWidth value={parsedData.fullName} />
                                <TextField label="Email" fullWidth value={parsedData.email} />
                                <TextField label="Phone" fullWidth value={parsedData.phone} />
                                <Box>
                                    <Typography variant="subtitle2" gutterBottom>Skills</Typography>
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                        {parsedData.skills.map((skill: string) => (
                                            <Chip key={skill} label={skill} onDelete={() => { }} />
                                        ))}
                                    </Box>
                                </Box>
                                <Button variant="contained" color="success">
                                    Save to Profile
                                </Button>
                            </Stack>
                        </Paper>
                    )}
                </Grid>
            </Grid>
        </Container>
    );
}
