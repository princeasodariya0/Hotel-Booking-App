import "./HomePage.css";
import { useState } from "react";
import LoginPage from "./LoginPage.jsx";
import SignUpPage from "./SignUpPage.jsx";
import TicketBookingPage from "./TicketBookingPage.jsx";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Alert from "@mui/material/Alert";
import StaySphereLogo from "./StaySphereLogo.jsx";

export default function HomePage() {
  const [page, setPage] = useState("home");
  const [message, setMessage] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const showMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 3000);
  };

  if (page === "login") return <LoginPage goHome={() => setPage("home")} showMessage={showMessage} />;
  if (page === "signup") return <SignUpPage goHome={() => setPage("home")} showMessage={showMessage} />;
  if (page === "booking") return <TicketBookingPage city={selectedCity} goHome={() => setPage("home")} showMessage={showMessage} />;

  const destinations = [
    { city: "Goa", img: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&auto=format&fit=crop&q=60" },
    { city: "Manali", img: "https://images.unsplash.com/photo-1712388430474-ace0c16051e2?w=600&auto=format&fit=crop&q=60" },
    { city: "Ladakh", img: "https://media.istockphoto.com/id/1155675399/photo/pangong-lake.webp?a=1&b=1&s=612x612&w=0&k=20&c=iuWa4BWFoycpi-__qg7XIO2bOS5hSv2dzD17L9V555U=" },
    { city: "Dubai", img: "https://plus.unsplash.com/premium_photo-1697729914552-368899dc4757?w=600&auto=format&fit=crop&q=60" },
  ];

  return (
    <div className="homepage">
      <AppBar position="static">
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ display: "flex", justifyContent: "space-between" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <StaySphereLogo size={40} />
              <Typography variant="h5">StaySphere</Typography>
            </Box>

            <Box sx={{ display: "flex", gap: 2 }}>
              <Button color="inherit" onClick={() => setPage("login")}>Login</Button>
              <Button variant="contained" sx={{ bgcolor: "#06b6d4" }} onClick={() => setPage("signup")}>Sign Up</Button>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {message && (
        <Box sx={{ mt: 2, width: "100%", display: "flex", justifyContent: "center" }}>
          <Alert severity="success">{message}</Alert>
        </Box>
      )}

      <Box sx={{
        height: "80vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        background: "linear-gradient(to bottom right, #06b6d4, #0f172a)",
        color: "white",
        padding: 3
      }}>
        <Typography variant="h3" sx={{ fontWeight: 700 }}>Find Your Perfect Stay</Typography>
        <Typography variant="h6" sx={{ mt: 1, maxWidth: "700px" }}>Book hotels, resorts, and rooms — with the best prices and comfort.</Typography>
      </Box>

      <Container sx={{ mt: 8 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>Popular Destinations</Typography>

        <Grid container spacing={3}>
          {destinations.map((place) => (
            <Grid item xs={12} sm={6} md={3} key={place.city}>
              <Paper elevation={3} sx={{ borderRadius: "12px", overflow: "hidden" }}>
                <img src={place.img} alt={place.city} style={{ width: "100%", height: "180px", objectFit: "cover" }} />
                <Box sx={{ padding: 2, display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
                  <Typography variant="h6">{place.city}</Typography>
                  <Button
                    variant="contained"
                    sx={{ background: "#06b6d4", "&:hover": { background: "#0891b2" } }}
                    onClick={() => {
                      setSelectedCity(place.city);
                      setPage("booking");
                    }}
                  >
                    Book Ticket
                  </Button>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{ mt: 10, py: 4, background: "#0f172a", color: "white", textAlign: "center" }}>
        <Typography>StaySphere — Book Smarter, Stay Better</Typography>
        <Typography sx={{ mt: 1, opacity: 0.6 }}>© 2025 StaySphere. All rights reserved.</Typography>
      </Box>
    </div>
  );
}
