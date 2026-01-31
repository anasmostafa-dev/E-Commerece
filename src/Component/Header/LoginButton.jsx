import {
  Box,
  Button,
  Checkbox,
  Container,
  Dialog,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginSchema } from "./LoginSchema";
import { useTheme } from "@emotion/react";
import Register from "./Register";
import { useState } from "react";
import { Close } from "@mui/icons-material";
export default function LoginButton({
  open,
  handleClose,
  handleOpenLogin,
  isRegistered,
  setIsRegistered,
}) {
  const label = { slotProps: { input: { "aria-label": "Checkbox demo" } } };
  const theme = useTheme();
  const [openRegister, setOpenRegister] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(LoginSchema),
  });

  const onSubmit = (data) => {
    if (isRegistered) {
      alert("You are already logged in!");
      return;
    }
    console.log("Form submitted:", data);
    setIsRegistered(true);
    localStorage.setItem("isRegistered", "true");
    handleClose();
  };

  const handleClickOpenRegister = () => {
    setOpenRegister(true);
  };
  const handleCloseRegister = () => {
    setOpenRegister(false);
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={handleClose}
        // @ts-ignore
        PaperComponent={motion.div}
        PaperProps={{
          initial: { opacity: 0, y: -50 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: 50 },
          transition: { duration: 0.5 },
          sx: {
            width: { xs: "97%", sm: "700px" },
            p: 3,
            borderRadius: 3,
            backgroundColor: "#fff",
          },
        }}
        sx={{
          backdropFilter: "blur(15px)",
          background: "#00617f3d",
          zIndex: 9999999999,
        }}
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <Container>
            <Stack gap={1}>
              <Typography
                sx={{ m: 2, textAlign: "center" }}
                variant="h4"
                color="#003"
                fontWeight={700}
              >
                Login
              </Typography>
              <TextField
                sx={{ color: "#000" }}
                id="standard-basic"
                label="Email"
                variant="standard"
                {...register("email")}
                error={!!errors.email}
                helperText={errors.email?.message}
              />
              <TextField
                id="standard-basic"
                label="Password"
                variant="standard"
                type="password"
                {...register("password")}
                error={!!errors.password}
                helperText={errors.password?.message}
              />
              <Stack
                direction={"row"}
                alignItems={"center"}
                justifyContent={"space-between"}
              >
                <Stack direction={"row"} alignItems={"center"}>
                  <Checkbox {...label} sx={{ pl: 0, pr: 0.4 }} />
                  <Typography
                    sx={{ color: "#000000bc", fontSize: { xs: 13, sm: "" } }}
                  >
                    Remember me
                  </Typography>
                </Stack>
                <Typography
                  sx={{
                    color: "blue",
                    fontSize: { xs: 13, sm: "" },
                    "&:hover": { cursor: "pointer", color: "#0d00ffcb" },
                  }}
                >
                  Forget password?
                </Typography>
              </Stack>

              <Button
                type="submit"
                sx={{
                  // @ts-ignore
                  background: theme.palette.extraColor.main,
                  mt: 3,
                  py: 1.5,
                }}
                variant="contained"
              >
                Login
              </Button>
              <Typography sx={{ textAlign: "center", pt: 1 }}>
                Don't have an account?
                <Button
                  onClick={() => {
                    if (!isRegistered) {
                      handleClose();
                      handleClickOpenRegister();
                    } else {
                      alert("You are already registered!");
                    }
                  }}
                  sx={{ textTransform: "capitalize", p: 0 }}
                >
                  <span>Register</span>
                </Button>
              </Typography>
            </Stack>
          </Container>
        </form>
        <IconButton
          sx={{
            position: "absolute",
            right: 10,
            top: 10,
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
      </Dialog>
      <Register
        open={openRegister}
        handleClose={handleCloseRegister}
        handleOpenLogin={handleOpenLogin}
      />
    </>
  );
}
