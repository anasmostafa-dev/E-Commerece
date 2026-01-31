import { useContext, useState } from "react";
import { ColorModeContext } from "../../theme";
import { Button, IconButton, Stack, useTheme } from "@mui/material";
import {
  DarkModeOutlined,
  ExpandMore,
  LightModeOutlined,
} from "@mui/icons-material";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import * as React from "react";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from "@mui/material/MenuItem";
import Menu from "@mui/material/Menu";
import LoginButton from "./LoginButton";

const options = ["AR", "EN"];

const Header1 = () => {
  const [isRegistered, setIsRegistered] = useState(() => {
    return localStorage.getItem("isRegistered") === "true";
  });

  const [open, setOpen] = useState(false);

  const colorMode = useContext(ColorModeContext);
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [selectedIndex, setSelectedIndex] = React.useState(1);
  const menuOpen = Boolean(anchorEl);
  const handleClickListItem = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClosee = () => {
    setOpen(false);
  };
  const handleMenuItemClick = (event, index) => {
    setSelectedIndex(index);
    setAnchorEl(null);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <div>
      <Box
        sx={{
          bgcolor: "#003",
          p: "10px",
          px: { xs: "10px", sm: "30px" },
          borderBottomRightRadius: "8px",
          borderBottomLeftRadius: "8px",
        }}
      >
        <Stack
          direction={"row"}
          justifyContent={"center"}
          alignItems={"center"}
        >
          <Typography
            sx={{
              mr: 2,
              color: "#fff",
              bgcolor: "#d50000ff",
              borderRadius: "12px",
              fontSize: { xs: "9px", sm: "13px" },
              fontWeight: "bold",
              padding: "1px 15px",
            }}
            variant="h6"
            gutterBottom
          >
            HOT
          </Typography>
          <Typography
            sx={{
              color: "#fff",
              borderRadius: "12px",
              fontSize: { xs: "9px", sm: "13px" },
              padding: "4px",
            }}
            variant="h6"
            gutterBottom
          >
            Free Express Shipping
          </Typography>
          <Box flexGrow={1} />
          <div>
            {theme.palette.mode === "light" ? (
              <IconButton
                onClick={() => {
                  localStorage.setItem(
                    "mode",
                    theme.palette.mode === "dark" ? "light" : "dark"
                  );
                  colorMode.toggleColorMode();
                }}
                color="inherit"
              >
                <LightModeOutlined fontSize="small" />
              </IconButton>
            ) : (
              <IconButton
                onClick={() => {
                  localStorage.setItem(
                    "mode",
                    theme.palette.mode === "dark" ? "light" : "dark"
                  );
                  colorMode.toggleColorMode();
                }}
                color="inherit"
              >
                <DarkModeOutlined fontSize="small" />
              </IconButton>
            )}
          </div>
          <List
            component="nav"
            aria-label="Device settings"
            sx={{ p: 0, m: 0 }}
          >
            <ListItemButton
              id="lock-button"
              aria-haspopup="listbox"
              aria-controls="lock-menu"
              aria-expanded={menuOpen ? "true" : undefined}
              onClick={handleClickListItem}
              sx={{
                display: { xs: "none", sm: "flex" },
                "$:hover": "curser: pointer",
                px: 1,
              }}
            >
              <ListItemText
                sx={{
                  ".MuiTypography-root": {
                    fontSize: "13px",
                    color: "#ffffffff",
                    px: "0",
                  },
                }}
                secondary={options[selectedIndex]}
              />
              <ExpandMore sx={{ color: "#fff", fontSize: "15px" }} />
            </ListItemButton>
          </List>
          <Menu
            id="lock-menu"
            anchorEl={anchorEl}
            open={menuOpen}
            onClose={handleClose}
            slotProps={{
              list: {
                "aria-labelledby": "lock-button",
                role: "listbox",
              },
            }}
          >
            {options.map((option, index) => (
              <MenuItem
                sx={{
                  fontSize: "13px",
                  p: "3px 15px",
                  minHeight: "10px",
                  color: "#000",
                }}
                key={option}
                selected={index === selectedIndex}
                onClick={(event) => handleMenuItemClick(event, index)}
              >
                {option}
              </MenuItem>
            ))}
          </Menu>
          <IconButton href="https://www.facebook.com/" target="_blank">
            <FacebookIcon sx={{ color: "#fff", fontSize: "16px" }} />
          </IconButton>
          <IconButton href="https://www.instagram.com/" target="_blank">
            <InstagramIcon sx={{ color: "#fff", m: 0.2, fontSize: "16px" }} />
          </IconButton>
          <IconButton href="https://x.com/" target="_blank">
            <TwitterIcon sx={{ color: "#fff", fontSize: "16px" }} />
          </IconButton>
          <Button
            onClick={() => {
              handleClickOpen();
            }}
            variant="outlined"
            sx={{
              color: "#fff",
              border: "1px #ffffff94 solid",
              fontSize: "10px",
              display: isRegistered ? "none" : "block",
            }}
          >
            Login
          </Button>
          <LoginButton
            isRegistered={isRegistered}
            setIsRegistered={setIsRegistered}
            handleOpenLogin={handleClickOpen}
            open={open}
            handleClose={handleClosee}
          />
        </Stack>
      </Box>
    </div>
  );
};
export default Header1;
