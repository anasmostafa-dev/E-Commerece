import { Close } from "@mui/icons-material";
import {
  Button,
  Container,
  Dialog,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RegisterSchema } from "./RegisterSchema";
import { motion } from "framer-motion";

export default function Register({ open, handleClose, handleOpenLogin }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(RegisterSchema),
  });

  const onSubmit = (data) => {
    console.log("Register data:", data);
    handleClose();
  };
  return (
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
      sx={{ backdropFilter: "blur(15px)", background: "#00617f3d" }}
    >
      <IconButton
        sx={{
          position: "absolute",
          right: 5,
          top: 5,
          zIndex: 999999,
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
      <form onSubmit={handleSubmit(onSubmit)}>
        <Container>
          <Stack gap={2}>
            <Typography
              sx={{ m: 2, textAlign: "center" }}
              variant="h5"
              color="#003"
              fontWeight={700}
            >
              Create Account
            </Typography>

            <Stack direction={{ xs: "column", sm: "row" }} gap={2}>
              <motion.div
                animate={
                  errors.firstName ? { x: [0, -10, 10, -10, 0] } : { x: 0 }
                }
                transition={{ duration: 0.4 }}
              >
                <TextField
                  label="First Name"
                  fullWidth
                  variant="standard"
                  {...register("firstName")}
                  error={!!errors.firstName}
                  helperText={errors.firstName?.message}
                />
              </motion.div>
              <TextField
                label="Last Name"
                fullWidth
                variant="standard"
                {...register("lastName")}
                error={!!errors.lastName}
                helperText={errors.lastName?.message}
              />
            </Stack>

            <TextField
              label="Email"
              variant="standard"
              fullWidth
              {...register("email")}
              error={!!errors.email}
              helperText={errors.email?.message}
            />

            <TextField
              label="Password"
              type="password"
              variant="standard"
              fullWidth
              {...register("password")}
              error={!!errors.password}
              helperText={errors.password?.message}
            />

            <TextField
              label="Confirm Password"
              type="password"
              variant="standard"
              fullWidth
              {...register("confirmPassword")}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword?.message}
            />

            <Button
              type="submit"
              variant="contained"
              sx={{ background: "#003", mt: 3, py: 1.5 }}
            >
              Register
            </Button>
            <Typography sx={{ textAlign: "center", pt: 1 }}>
              Already have an account?
              <Button
                onClick={() => {
                  handleClose();
                  handleOpenLogin();
                }}
                sx={{ textTransform: "capitalize", p: 0 }}
              >
                <span>Login</span>
              </Button>
            </Typography>
          </Stack>
        </Container>
      </form>
    </Dialog>
  );
}
