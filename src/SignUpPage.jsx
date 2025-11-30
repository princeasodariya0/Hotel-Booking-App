import { Box, TextField, Button, Typography } from "@mui/material";

export default function SignUpPage({ goHome, showMessage }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    goHome();
    showMessage("Sign up successful!");
  };

  return (
    <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" minHeight="100vh" p={4}>
      <Box display="flex" flexDirection="column" alignItems="center" bgcolor="#fff" p={5} borderRadius={3} boxShadow={5} minWidth="350px">
        <Typography variant="h4" fontWeight="bold" mb={3} color="#333">User Sign Up</Typography>
        <Box component="form" onSubmit={handleSubmit} display="flex" flexDirection="column" gap={2} width="100%">
          <TextField label="Full Name" fullWidth required />
          <TextField label="Email" fullWidth required />
          <TextField label="Password" type="password" fullWidth required />
          <Button type="submit" variant="contained"  fullWidth sx={{ mt: 1 }}>Submit</Button>
        </Box>
      </Box>
      <br />
      <br />
    <Button variant="contained" onClick={goHome}>Go to Home</Button>
    </Box>
  );
}
