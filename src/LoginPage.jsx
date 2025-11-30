import { useState } from "react";
import { Box, TextField, Button, Typography } from "@mui/material";

export default function LoginPage({ goHome, showMessage }) {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });

  const inputData = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const submitForm = (e) => {
    e.preventDefault();
    goHome();
    showMessage("Login successful!");
  };

  return (
    <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" minHeight="100vh" p={4}>
      <Box display="flex" flexDirection="column" alignItems="center" bgcolor="#fff" p={5} borderRadius={3} boxShadow={5} minWidth="350px">
        <Typography variant="h4" fontWeight="bold" mb={3} color="#333">User Login</Typography>
        <Box component="form" onSubmit={submitForm} display="flex" flexDirection="column" gap={2} width="100%">
          <TextField label="User Name" name="username" value={formData.username} onChange={inputData} fullWidth required />
          <TextField label="Email" name="email" value={formData.email} onChange={inputData} fullWidth required />
          <TextField label="Password" type="password" name="password" value={formData.password} onChange={inputData} fullWidth required />
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 1 }}>Submit</Button>
        </Box>
      </Box>
    <br />
    <br />
    <Button variant="contained" onClick={goHome}>Go to Home</Button>
    </Box>
  );
}
