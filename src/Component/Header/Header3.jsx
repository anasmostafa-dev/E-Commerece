import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Container,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@emotion/react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import * as React from "react";
import MenuIcon from "@mui/icons-material/Menu";
import CategoryIcon from "@mui/icons-material/Category";
import { Close, KeyboardArrowRightOutlined } from "@mui/icons-material";
import ElectricBikeIcon from "@mui/icons-material/ElectricBike";
import LaptopWindowsIcon from "@mui/icons-material/LaptopWindows";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ListItemText from "@mui/material/ListItemText";
import Links from "./Links";

const Header3 = () => {
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const [state, setState] = React.useState({
    top: false,
    left: false,
    bottom: false,
    right: false,
  });

  const toggleDrawer = (anchor, open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }

    setState({ ...state, [anchor]: open });
  };
  const SmallScreen = useMediaQuery("(max-width:1000px)");
  const LargeScreen = useMediaQuery("(min-width:1000px)");
  return (
    <Container
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div>
        <Button
          id="basic-button"
          aria-controls={open ? "basic-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={open ? "true" : undefined}
          onClick={handleClick}
          sx={{
            alignItems: "center",
            gap: "3px",
            bgcolor: "rgba(0, 0, 51, 0.08)",
            width: { xs: 190, sm: 220 },
          }}
        >
          <CategoryIcon
            sx={{
              color:
                // @ts-ignore
                theme.palette.extraColor.main,
              fontSize: "18px",
            }}
          />
          <Typography
            sx={{
              padding: "0",
              textTransform: "capitalize",
              // @ts-ignore
              color: theme.palette.extraColor.main,
              mx: 1,
            }}
          >
            Categories
          </Typography>
          <Box flexGrow={1} />

          <KeyboardArrowRightOutlined sx={{ color: "#494949ff" }} />
        </Button>

        <Menu
          id="basic-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          slotProps={{
            list: {
              "aria-labelledby": "basic-button",
            },
          }}
          sx={{ ".MuiButtonBase-root": { width: { xs: 190, sm: 220 } } }}
        >
          <MenuItem onClick={handleClose} sx={{ color: "#000000c7" }}>
            <ElectricBikeIcon sx={{ mr: 1 }} />
            Bikes
          </MenuItem>
          <MenuItem onClick={handleClose} sx={{ color: "#000000c7" }}>
            <LaptopWindowsIcon sx={{ mr: 1 }} />
            Electronucs
          </MenuItem>
          <MenuItem onClick={handleClose} sx={{ color: "#000000c7" }}>
            <MenuBookIcon sx={{ mr: 1 }} /> Books
          </MenuItem>
          <MenuItem onClick={handleClose} sx={{ color: "#000000c7" }}>
            <SportsEsportsIcon sx={{ mr: 1 }} /> Games
          </MenuItem>
        </Menu>
      </div>
      {LargeScreen && (
        <Stack direction={"row"} alignItems={"center"} gap={3}>
          <Links
            title={"Home"}
            children={[
              "Market",
              "Gadget",
              "Grocery",
              "Fashion",
              "Furniture",
              "Gift Store",
              "Medical",
            ]}
          />
          <Links
            title={"Mega Menu"}
            children={[
              "Home",
              "User Account",
              "Vendor Account",
              "Products",
              "Orders",
              "Authentication",
              "Sale Page",
              "Shop",
            ]}
          />
          <Links
            title={"Full Screen Menu"}
            children={[
              "Fashion",
              "Elecronics",
              "Books",
              "Sports and Outdoors",
              "Software",
              "Toys and Games",
            ]}
          />
          <Links
            title={"Pages"}
            children={["Sale Bage", "Vendor", "Shop", "Auth"]}
          />
          <Links
            title={"User Account"}
            children={[
              "Orders",
              "Profile",
              "Address",
              "Support Tickets",
              "Wishlist",
            ]}
          />
          <Links
            title={"Vendor Account"}
            children={["Dashboard", "Products", "Orders", "Profile"]}
          />
        </Stack>
      )}

      {SmallScreen && (
        <IconButton onClick={toggleDrawer("top", true)}>
          <MenuIcon />
        </IconButton>
      )}

      <Drawer
        anchor={"top"}
        open={state["top"]}
        onClose={toggleDrawer("top", false)}
        sx={{
          ".MuiPaper-root.css-1nm92kn-MuiPaper-root-MuiDrawer-paper": {
            height: "100%",
            bgcolor: "rgba(0, 0, 0, 0.0)",
            backdropFilter: "blur(9px)",
            color: "#fff",
          },
        }}
      >
        <Box
          sx={{
            maxWidth: 350,
            mx: "auto",
            mt: 6,
            position: "relative",
            pt: 10,
          }}
        >
          <IconButton
            sx={{
              position: "absolute",
              right: 8,
              top: 0,
              // @ts-ignore
              "&:hover": {
                rotate: "360deg",
                // @ts-ignore
                color: theme.palette.extraColor.main,
              },
              transition: ".6s",
            }}
            onClick={toggleDrawer("top", false)}
          >
            <Close
              sx={{
                // @ts-ignore
                "&:hover": { color: theme.palette.extraColor.main },
                transition: ".3s",
                color: "#fff",
              }}
            />
          </IconButton>

          {[
            {
              mainLink: "Home",
              subLink: [
                "Market",
                "Gadget",
                "Grocery",
                "Fashion",
                "Furniture",
                "Gift Store",
                "Medical",
              ],
            },
            {
              mainLink: "Mega Menu",
              subLink: [
                "Home",
                "User Account",
                "Vendor Account",
                "Products",
                "Orders",
                "Authentication",
                "Sale Page",
                "Shop",
              ],
            },
            {
              mainLink: "Full Screen Menu",
              subLink: [
                "Fashion",
                "Elecronics",
                "Books",
                "Sports and Outdoors",
                "Software",
                "Toys and Games",
              ],
            },
            {
              mainLink: "Pages",
              subLink: ["Sale Bage", "Vendor", "Shop", "Auth"],
            },
            {
              mainLink: "User Account",
              subLink: [
                "Orders",
                "Profile",
                "Address",
                "Support Tickets",
                "Wishlist",
              ],
            },
            {
              mainLink: "Vendor Account",
              subLink: ["Dashboard", "Products", "Orders", "Profile"],
            },
          ].map((item) => {
            return (
              <Accordion
                key={item.mainLink}
                elevation={0}
                sx={{
                  bgcolor: "initial !important",
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon sx={{ color: "#fff" }} />}
                  aria-controls="panel1-content"
                  id="panel1-header"
                >
                  <Typography sx={{ color: "#fff" }} component="span">
                    {item.mainLink}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <List sx={{ width: 400, py: 0, my: 0 }}>
                    {item.subLink.map((link) => {
                      return (
                        <ListItem sx={{ py: 0, my: 0, pt: 0 }}>
                          <ListItemButton sx={{ pt: 0 }}>
                            <ListItemText
                              sx={{ color: "#fff", p: 0, m: 0.3 }}
                              primary={link}
                            />
                          </ListItemButton>
                        </ListItem>
                      );
                    })}
                  </List>
                </AccordionDetails>
              </Accordion>
            );
          })}
        </Box>
      </Drawer>
    </Container>
  );
};
export default Header3;
