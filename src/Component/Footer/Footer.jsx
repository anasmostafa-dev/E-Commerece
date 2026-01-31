import { Box, Button, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box sx={{ background: "#003", textAlign: "center", p: 2 }}>
      <Typography>
        Designed and developed by{" "}
        <Button
          href="https://anassgadd.netlify.app/"
          sx={{
            fontSize: "16px",
            color: "#ffffffff",
            textTransform: "capitalize",
            textShadow: "0px 0px 13px #fff, 0px 0px 30px #fff",
          }}
        >
          Anas Mostafa
        </Button>
        ©2025
      </Typography>
    </Box>
  );
};
export default Footer;
