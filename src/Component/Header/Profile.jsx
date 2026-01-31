import {
  Box,
  Stack,
  Typography,
  Avatar,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  IconButton,
} from "@mui/material";

import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import FavoriteIcon from "@mui/icons-material/Favorite";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import PersonIcon from "@mui/icons-material/Person";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PaymentIcon from "@mui/icons-material/Payment";

const Profile = () => {
  return (
    <>
      <Stack
        mt={3}
        direction="row"
        p={3}
        gap={3}
        bgcolor="#f7f7f7"
        minHeight="100vh"
      >
        <Paper
          elevation={0}
          sx={{
            width: "260px",
            p: 2,
            borderRadius: "16px",
            border: "1px solid #e5e5e5",
            bgcolor: "#fff",
            height: "fit-content",
            display: { xs: "none", sm: "block" },
          }}
        >
          <Typography
            variant="body2"
            fontWeight={600}
            color="#555"
            mb={2}
            mt={1}
          >
            DASHBOARD
          </Typography>

          <List>
            <ListItem>
              <ListItemIcon>
                <ShoppingBagIcon sx={{ color: "#333" }} />
              </ListItemIcon>
              <ListItemText primary="Orders" secondary="5" />
            </ListItem>

            <ListItem>
              <ListItemIcon>
                <FavoriteIcon sx={{ color: "#333" }} />
              </ListItemIcon>
              <ListItemText primary="Wishlist" secondary="19" />
            </ListItem>

            <ListItem>
              <ListItemIcon>
                <SupportAgentIcon sx={{ color: "#333" }} />
              </ListItemIcon>
              <ListItemText primary="Support Tickets" secondary="1" />
            </ListItem>
          </List>

          <Typography
            variant="body2"
            fontWeight={600}
            color="#555"
            mt={3}
            mb={1}
          >
            ACCOUNT SETTINGS
          </Typography>

          <List>
            <ListItem sx={{ bgcolor: "#eef1ff", borderRadius: "10px" }}>
              <ListItemIcon>
                <PersonIcon sx={{ color: "#333" }} />
              </ListItemIcon>
              <ListItemText primary="Profile Info" />
            </ListItem>

            <ListItem>
              <ListItemIcon>
                <LocationOnIcon sx={{ color: "#333" }} />
              </ListItemIcon>
              <ListItemText primary="Addresses" secondary="16" />
            </ListItem>

            <ListItem>
              <ListItemIcon>
                <PaymentIcon sx={{ color: "#333" }} />
              </ListItemIcon>
              <ListItemText primary="Payment Methods" secondary="4" />
            </ListItem>
          </List>

          <Button
            fullWidth
            variant="outlined"
            sx={{
              mt: 3,
              borderRadius: "12px",
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Logout
          </Button>
        </Paper>
        <Stack flexGrow={1}>
          <Stack direction="row" alignItems="center" gap={1} mb={3}>
            <PersonIcon sx={{ fontSize: "28px", color: "#333" }} />
            <Typography variant="h5" sx={{ color: "#003" }} fontWeight={700}>
              My Profile
            </Typography>
          </Stack>

          <Paper
            sx={{
              p: 3,
              borderRadius: "16px",
              display: "flex",
              alignItems: "center",
              gap: 3,
              flexWrap: "wrap",
              mb: 3,
            }}
          >
            <Avatar
              src="https://i.pravatar.cc/150?img=8"
              sx={{ width: 70, height: 70 }}
            />

            <Box flexGrow={1}>
              <Typography fontWeight={700}>User Name</Typography>
              <Typography color="gray">
                Balance: <b>$5,000.00</b>
              </Typography>
            </Box>

            <Paper
              sx={{
                px: 3,
                py: 2,
                borderRadius: "14px",
                textAlign: "center",
                display: { xs: "none", sm: "block" },
              }}
            >
              <Typography fontWeight={700}>SILVER USER</Typography>
            </Paper>

            <Stack
              flexWrap={"wrap"}
              justifyContent={"space-between"}
              direction="row"
              gap={1}
            >
              <StatsBox number="16" label="All Orders" />
              <StatsBox number="02" label="Awaiting Payments" />
              <StatsBox number="00" label="Awaiting Shipment" />
              <StatsBox number="01" label="Awaiting Delivery" />
            </Stack>
          </Paper>

          <Paper sx={{ p: 3, borderRadius: "16px" }}>
            <Stack direction="row" flexWrap="wrap" gap={4}>
              <InfoItem label="First Name" value="User" />
              <InfoItem label="Last Name" value="Name" />
              <InfoItem label="Email" value="anas.mostafa.dev@gmail.com" />
              <InfoItem label="Phone" value="+201032504598" />
              <InfoItem label="Birth date" value="1, 6, 2006" />
            </Stack>
          </Paper>
        </Stack>
      </Stack>
    </>
  );
};

const StatsBox = ({ number, label }) => (
  <Paper
    sx={{
      width: 120,
      py: 2,
      textAlign: "center",
      borderRadius: "14px",
    }}
  >
    <Typography
      variant="h5"
      fontWeight={700}
      color="#000"
      sx={{ lineHeight: 1 }}
    >
      {number}
    </Typography>
    <Typography variant="body2" color="gray">
      {label}
    </Typography>
  </Paper>
);

const InfoItem = ({ label, value }) => (
  <Box minWidth="200px">
    <Typography fontWeight={600} color="gray">
      {label}
    </Typography>
    <Typography fontWeight={600}>{value}</Typography>
  </Box>
);

export default Profile;
