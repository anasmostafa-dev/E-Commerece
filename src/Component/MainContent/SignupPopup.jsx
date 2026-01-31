import {
  Alert,
  Box,
  Button,
  Checkbox,
  Dialog,
  IconButton,
  Snackbar,
  Stack,
  Typography,
} from "@mui/material";
import Slide from "@mui/material/Slide";
import React from "react";
import TextField from "@mui/material/TextField";
import { Close, Facebook, Instagram, Twitter } from "@mui/icons-material";
import GoogleIcon from "@mui/icons-material/Google";
import { useState, useEffect } from "react";

const Transition = React.forwardRef(function Transition(props, ref) {
  // @ts-ignore
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function SignupPopup() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [disabled, setDisabled] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = () => {
    if (!email.trim()) {
      setError("Email is required");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("Invalid email format");
      return;
    }
    console.log("Email Submitted: ", email);
    setError("");
    setSuccess(true);
    setDisabled(true);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Dialog
      open={open}
      maxWidth="md"
      slots={{
        transition: Transition,
      }}
      sx={{
        background: "#00000036",
        backdropFilter: "blur(6px)",
        width: "100%",
        ".MuiPaper-root": { borderRadius: "10px", width: "90%" },
      }}
      keepMounted
      onClose={handleClose}
      aria-describedby="alert-dialog-slide-description"
    >
      <Box sx={{ display: "flex" }}>
        <Box
          sx={{
            display: { xs: "none", sm: "flex" },
            position: "relative",
            width: "100%",
          }}
        >
          <img width={"100%"} src="src/Images/signup.png" alt="" />
        </Box>
        <IconButton
          sx={{
            position: "absolute",
            right: 10,
            top: 8,
            zIndex: 9999,
            "&:hover": { rotate: "360deg", color: "#003" },
            transition: ".6s",
          }}
          onClick={handleClose}
        >
          <Close
            sx={{
              "&:hover": { color: "#003" },
              transition: ".3s",
            }}
          />
        </IconButton>
        <Stack
          sx={{
            position: { xs: "static", sm: "absolute" },
            top: { xs: 0 },
            right: { xs: 20 },
            width: { xs: "100%", sm: "50%" },
            textAlign: "center",
            p: { xs: 3, sm: 0 },
            fontSize: { xs: 8, sm: "" },
          }}
        >
          <Typography
            sx={{
              mt: 7,
              color: "#000",
              fontWeight: "500",
              fontSize: { xs: "19px", sm: "24px" },
            }}
            variant="h5"
          >
            UP TO 30% OFF
          </Typography>
          <Typography
            sx={{
              mt: 1,
              color: "#000",
              fontWeight: "600",
              textTransform: "capitalize",
              fontSize: { xs: "24px", sm: "34px" },
            }}
            variant="h4"
          >
            Sign Up To e-commerce
          </Typography>
          <Typography
            sx={{
              mt: 3,
              color: "#000000aa",
              fontSize: { xs: "12px", sm: "16px" },
            }}
          >
            Subscribe to the eCommerce newsletter to receive timely updates from
            your favorite products.
          </Typography>
          <TextField
            sx={{
              mt: { xs: 2, sm: 5 },
              ".MuiInputBase-input": { color: "#000" },
            }}
            id="standard-basic"
            label="Enter your email address"
            variant="standard"
            value={email}
            placeholder="you@example.com"
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            error={Boolean(error)}
            helperText={error}
          />

          <Snackbar
            sx={{ width: "100%" }}
            autoHideDuration={2000}
            open={success}
            onClose={() => {
              setSuccess(false);
              setOpen(false);
            }}
            anchorOrigin={{ vertical: "top", horizontal: "center" }}
          >
            <Alert severity="success" variant="filled">
              Email submitted successfully
            </Alert>
          </Snackbar>
          <Button
            disabled={disabled}
            onClick={handleSubmit}
            sx={{ mt: 3, py: 2, background: "#003" }}
            variant="contained"
            disableElevation
          >
            Submit
          </Button>
          <Stack
            direction={"row"}
            justifyContent={"center"}
            alignItems={"center"}
            mt={5}
            mb={2}
            gap={2}
          >
            <IconButton
              sx={{ border: "1px solid #003" }}
              href="https://www.facebook.com/"
              target="_blank"
            >
              <Facebook
                sx={{
                  color: "#003",
                  fontSize: "16px",
                  "&:hover": { color: "rgba(0, 0, 169, 1)" },
                }}
              />
            </IconButton>
            <IconButton
              sx={{ border: "1px solid #003" }}
              href="https://www.instagram.com/"
              target="_blank"
            >
              <Instagram
                sx={{
                  color: "#003",
                  fontSize: "16px",
                  "&:hover": { color: "rgba(0, 0, 169, 1)" },
                }}
              />
            </IconButton>
            <IconButton
              sx={{ border: "1px solid #003" }}
              href="https://x.com/"
              target="_blank"
            >
              <Twitter
                sx={{
                  color: "#003",
                  fontSize: "16px",
                  "&:hover": { color: "rgba(0, 0, 169, 1)" },
                }}
              />
            </IconButton>
            <IconButton
              sx={{ border: "1px solid #003" }}
              href="https://www.google.com"
              target="_blank"
            >
              <GoogleIcon
                sx={{
                  color: "#003",
                  fontSize: "16px",
                  "&:hover": { color: "rgba(0, 0, 169, 1)" },
                }}
              />
            </IconButton>
          </Stack>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent={"center"}
            sx={{ mb: { xs: 0 } }}
          >
            <Checkbox onClick={handleClose} />
            <Typography>No, Thanks</Typography>
          </Stack>
        </Stack>
      </Box>
    </Dialog>
  );
}
