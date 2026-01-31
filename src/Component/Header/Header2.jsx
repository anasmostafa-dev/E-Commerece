import { Container, IconButton, Stack, Typography } from "@mui/material";
import { useTheme } from "@emotion/react";
import LocalGroceryStoreIcon from "@mui/icons-material/LocalGroceryStore";
import SearchIcon from "@mui/icons-material/Search";
import { styled, alpha } from "@mui/material/styles";
import InputBase from "@mui/material/InputBase";
import Badge from "@mui/material/Badge";
import PersonIcon from "@mui/icons-material/Person";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import * as React from "react";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from "@mui/material/MenuItem";
import Menu from "@mui/material/Menu";
import { ExpandMore } from "@mui/icons-material";
import { Link } from "react-router-dom";
import CartDrawer from "../../Component/Cart/CartDrawer";
import { useState } from "react";
import { useCart } from "../Context/CartContext";

const Search = styled("div")(({ theme }) => ({
  flexGrow: ".5",
  position: "relative",
  borderRadius: "23px",
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  border: "1px solid #ccc",
  "&:hover": {
    borderColor: "#003",
  },
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "170px",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(3),
    width: "277px",
  },
}));
const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(0)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("md")]: {
      width: "20ch",
    },
  },
}));
const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    right: -3,
    top: 13,
    border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
    padding: "0 4px",
  },
}));

const options = ["All Categories", "CAR", "Clothes", "Electronics"];

const Header2 = ({ searchText, setSearchText }) => {
  const { cartItems } = useCart();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const open = Boolean(anchorEl);
  const [openCart, setOpenCart] = useState(false);
  const handleClickListItem = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuItemClick = (event, index) => {
    setSelectedIndex(index);
    setAnchorEl(null);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const theme = useTheme();

  return (
    <>
      <Container
        sx={{
          my: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Stack alignItems={"center"}>
          <LocalGroceryStoreIcon
            // @ts-ignore
            sx={{ color: theme.palette.extraColor.main }}
          />
          <Typography
            variant="body2"
            // @ts-ignore
            color={theme.palette.extraColor.main}
            sx={{ fontSize: { xs: "10px", sm: "" } }}
          >
            E-commerce
          </Typography>
        </Stack>

        <Search
          sx={{
            ml: "8px",
            border: "1px solid #ccc",
            borderRadius: "23px",
            transition: ".3s",
            "&:hover": { borderColor: "#003" },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            overflow: "hidden",
          }}
        >
          <IconButton>
            <SearchIcon />
          </IconButton>
          <StyledInputBase
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search…"
            inputProps={{ "aria-label": "search" }}
          />
          <div>
            <List
              component="nav"
              aria-label="Device settings"
              sx={{
                display: { xs: "none", sm: "block" },
                bgcolor: "rgba(0, 0, 51, 0.08)",
                borderBottomRightRadius: "23px",
                borderTopRightRadius: "23px",
                p: 0,
              }}
            >
              <ListItemButton
                id="lock-button"
                aria-haspopup="listbox"
                aria-controls="lock-menu"
                aria-expanded={open ? "true" : undefined}
                onClick={handleClickListItem}
              >
                <ListItemText
                  secondary={options[selectedIndex]}
                  sx={{
                    "&:hover": { cursor: "pointer" },
                    width: { xs: "40px", sm: "90px" },
                    textAlign: "center",
                    display: "flex",
                    mr: 1,
                    alignItems: "center",
                    justifyContent: "center",
                    ".MuiTypography-root": {
                      fontSize: "13px",
                      color: "#000000ce",
                    },
                  }}
                />
                <ExpandMore
                  sx={{
                    color:
                      // @ts-ignore
                      theme.palette.text.black,
                    fontSize: "20px",
                    mr: 1,
                  }}
                />
              </ListItemButton>
            </List>
            <Menu
              id="lock-menu"
              anchorEl={anchorEl}
              open={open}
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
                  key={option}
                  selected={index === selectedIndex}
                  onClick={(event) => handleMenuItemClick(event, index)}
                  sx={{
                    // @ts-ignore
                    color: theme.palette.text.black,
                    fontSize: { xs: "12px", sm: "" },
                  }}
                >
                  {option}
                </MenuItem>
              ))}
            </Menu>
          </div>
        </Search>
        <Stack direction={"row"} alignItems={"center"}>
          <IconButton
            onClick={() => {
              setOpenCart(true);
            }}
            aria-label="cart"
            sx={{ padding: "7px 8px" }}
          >
            <StyledBadge badgeContent={cartItems.length} color="primary">
              <ShoppingCartIcon />
            </StyledBadge>
          </IconButton>
          <IconButton
            component={Link}
            to="/profile"
            sx={{ padding: "7px 8px" }}
          >
            <PersonIcon sx={{ color: "#6a6a6aff" }} />
          </IconButton>
        </Stack>
      </Container>
      <CartDrawer open={openCart} onClose={() => setOpenCart(false)} />
    </>
  );
};
export default Header2;
