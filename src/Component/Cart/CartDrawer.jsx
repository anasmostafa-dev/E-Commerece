import { Close, DeleteOutline } from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  Snackbar,
  Stack,
  Typography,
} from "@mui/material";
import RemoveIcon from "@mui/icons-material/Remove";
import { useCart } from "../Context/CartContext";
import React from "react";
import { useState } from "react";
import AddIcon from "@mui/icons-material/Add";

export default function CartDrawer({ open, onClose }) {
  const { cartItems, changeQuantity, removeProduct, total, clearCart } =
    useCart();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [checkoutTotal, setCheckoutTotal] = useState(0);

  const handleCheckout = () => {
    setCheckoutTotal(total);
    clearCart();
    setSnackbarOpen(true);
    onClose();
  };
  return (
    <>
      <Drawer
        anchor="right"
        open={open}
        onClose={onClose}
        slotProps={{
          backdrop: {
            sx: {
              bgcolor: "rgba(0, 0, 20, 0.58)",
              backdropFilter: "blur(8px)",
            },
          },
        }}
      >
        <Box sx={{ width: 320, p: 2, color: "#003" }}>
          <Stack
            direction={"row"}
            justifyContent={"space-between"}
            alignItems={"center"}
          >
            <Typography>
              Your Cart (
              <span style={{ color: "#ff0000ff" }}>{cartItems.length}</span>)
            </Typography>
            <IconButton
              sx={{
                "&:hover": { rotate: "360deg", color: "#003" },
                transition: ".6s",
              }}
              onClick={onClose}
            >
              <Close
                sx={{
                  "&:hover": { color: "rgba(51, 0, 0, 0.78)" },
                  transition: ".3s",
                  color: "#003",
                }}
              />
            </IconButton>
          </Stack>
          <Divider />

          <Box sx={{ maxHeight: "89vh", overflowY: "auto", pr: 1 }}>
            {cartItems.map((item) => {
              return (
                <React.Fragment key={item.id}>
                  <Stack direction={"row"} gap={2} mt={4} position={"relative"}>
                    <Box
                      sx={{
                        width: 90,
                        height: 90,
                        overflow: "hidden",
                        borderRadius: 2,
                        mb: 1,
                      }}
                    >
                      <img src={item.img} width="100%" />
                    </Box>
                    <Box
                      sx={{ display: "flex", flexDirection: "column", gap: 1 }}
                    >
                      <Typography>{item.title}</Typography>
                      <Typography color="red">${item.price}</Typography>
                      <Stack direction="row" alignItems="center" gap={1}>
                        <IconButton
                          onClick={() => changeQuantity(item.id, 1)}
                          size="small"
                        >
                          <AddIcon
                            fontSize="small"
                            sx={{ color: "#1200b6cf" }}
                          />
                        </IconButton>
                        <Typography>{item.quantity}</Typography>
                        <IconButton
                          onClick={() => changeQuantity(item.id, -1)}
                          size="small"
                        >
                          <RemoveIcon
                            fontSize="small"
                            sx={{ color: "#1200b6cf" }}
                          />
                        </IconButton>
                      </Stack>
                    </Box>
                    <IconButton
                      onClick={() => removeProduct(item.id)}
                      sx={{ position: "absolute", right: 5, bottom: 0 }}
                    >
                      <DeleteOutline sx={{ color: "#ff4444" }} />
                    </IconButton>
                  </Stack>
                  <Divider />
                </React.Fragment>
              );
            })}
          </Box>
          {cartItems.length === 0 && (
            <Typography sx={{ textAlign: "center", mt: 4, opacity: 0.7 }}>
              Your cart is empty
            </Typography>
          )}
          <Box
            sx={{
              position: "sticky",
              bottom: 0,
              bgcolor: "white",
              pb: 2,
              pt: 1,
            }}
          >
            <Typography
              variant="h5"
              sx={{
                mt: 4,
                color: "#003",
                textAlign: "center",
                bgcolor: "#ddff00d7",
                p: 1,
                borderRadius: 5,
              }}
            >
              Total: <span style={{ color: "red" }}>${total.toFixed(2)}</span>
            </Typography>
            <Button
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 2 }}
              disabled={cartItems.length === 0}
              onClick={handleCheckout}
            >
              Checkout
            </Button>
          </Box>
        </Box>
      </Drawer>
      <Snackbar
        sx={{ width: "100%" }}
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          severity="success"
          sx={{ width: "60%" }}
          onClose={() => setSnackbarOpen(false)}
        >
          Checkout successful!, Total: ${checkoutTotal.toFixed(2)}
        </Alert>
      </Snackbar>
    </>
  );
}
