import { ElectricBolt } from "@mui/icons-material";
import {
  Box,
  Container,
  Divider,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import AccessAlarmIcon from "@mui/icons-material/AccessAlarm";
import PaymentIcon from "@mui/icons-material/Payment";
const IconSection = () => {
  const isLarge = useMediaQuery("(min-width:600px)");
  return (
    <Container>
      <Stack
        divider={
          useMediaQuery("(min-width:600px)") ? (
            <Divider orientation="vertical" flexItem />
          ) : null
        }
        direction={"row"}
        alignItems={"center"}
        mt={1}
        mb={1}
        sx={{ flexWrap: "wrap" }}
        borderRadius={10}
        p={3}
      >
        <MyBox
          icon={<ElectricBolt sx={{ fontSize: "28px" }} />}
          title={"Fast Delivery"}
          subTitle={"Start from $10"}
          isLarge={isLarge}
        />
        <MyBox
          icon={<MonetizationOnIcon sx={{ fontSize: "28px" }} />}
          title={"Money Guarantee"}
          subTitle={"7 Days Back"}
          isLarge={isLarge}
        />
        <MyBox
          icon={<AccessAlarmIcon sx={{ fontSize: "28px" }} />}
          title={"365 Days"}
          subTitle={"For free return"}
          isLarge={isLarge}
        />
        <MyBox
          icon={<PaymentIcon sx={{ fontSize: "28px" }} />}
          title={"Payment"}
          subTitle={"Secure system"}
          isLarge={isLarge}
        />
      </Stack>
    </Container>
  );
};
export default IconSection;

const MyBox = ({ icon, title, subTitle, isLarge }) => {
  return (
    <Box
      sx={{
        background: "#fff",
        display: "flex",
        gap: 3,
        alignItems: "center",
        color: "#000",
        py: 2,
        minWidth: 250,
        flexGrow: 1,
        justifyContent: isLarge ? "center" : "left",
        pl: 3,
      }}
    >
      {icon}
      <Stack>
        <Typography variant="h5" fontSize={14} fontWeight={500}>
          {title}
        </Typography>
        <Typography variant="body2" color="#8f8f8fff">
          {subTitle}
        </Typography>
      </Stack>
    </Box>
  );
};
