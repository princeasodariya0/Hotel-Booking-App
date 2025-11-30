import { Box, TextField, Button, Typography } from "@mui/material";
import { useState } from "react";

export default function TicketBookingPage({ city, goHome, showMessage }) {
  const [formData, setFormData] = useState({ name: "", cardNumber: "", expiry: "", cvv: "" });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    goHome();
    showMessage(`Ticket booked for ${city} successfully!`);
  };

  return (
    <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" minHeight="100vh" p={4}>
      <Box display="flex" flexDirection="column" alignItems="center" bgcolor="#fff" p={5} borderRadius={3} boxShadow={5} minWidth="350px">
        <Typography variant="h4" fontWeight="bold" mb={3}>Book Ticket - {city}</Typography>
        <Box component="form" onSubmit={handleSubmit} display="flex" flexDirection="column" gap={2} width="100%">
          <TextField label="Full Name" name="name" value={formData.name} onChange={handleChange} fullWidth required />
          <TextField label="Card Number" name="cardNumber" value={formData.cardNumber} onChange={handleChange} fullWidth required />
          <TextField label="Expiry (MM/YY)" name="expiry" value={formData.expiry} onChange={handleChange} fullWidth required />
          <TextField label="CVV" name="cvv" value={formData.cvv} onChange={handleChange} fullWidth required type="password" />
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 1, background: "#06b6d4", "&:hover": { background: "#0891b2" } }}>
            Pay & Book
          </Button>
          <Button variant="contained" onClick={goHome}>Go to Home</Button>
        </Box>
      </Box>
    </Box>
  );
}
