import { ExpandMore, KeyboardArrowRightOutlined } from "@mui/icons-material";
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Paper,
  Stack,
} from "@mui/material";
import { useTheme } from "@emotion/react";

const Links = ({ title, children }) => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        display: "flex",
        position: "relative",
        "&:hover .showPaper": { display: "block" },
      }}
    >
      <Stack
        spacing={1}
        direction={"row"}
        alignItems={"center"}
        // @ts-ignore
        color={theme.palette.text.black}
        sx={{
          px: 1.5,
          transition: ".2s",
          fontSize: "14px",
          fontWeight: "500",
          "&:hover": { cursor: "pointer", color: "rgba(255, 0, 0, 1)" },
        }}
      >
        {title} <ExpandMore sx={{ fontSize: "15px" }} />
      </Stack>
      {children && children.length > 0 && (
        <Box
          className="showPaper"
          sx={{
            position: "absolute",
            top: "100%",
            minWidth: 180,
            left: "50%",
            transform: "translateX(-50%)",
            display: "none",
            zIndex: 150,
          }}
        >
          <Paper sx={{ mt: 2 }}>
            <List>
              {children.map((item, idx) => (
                <ListItem disablePadding key={idx}>
                  <ListItemButton sx={{ display: "flex", p: 0, px: 1.5 }}>
                    <ListItemText
                      sx={{
                        ".MuiTypography-root ": {
                          fontSize: "14px",
                          fontWeight: "400",
                        },
                        // @ts-ignore
                        color: theme.palette.text.black,
                      }}
                      primary={item}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Paper>
        </Box>
      )}
    </Box>
  );
};

export default Links;
