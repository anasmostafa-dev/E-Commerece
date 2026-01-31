import { ArrowForward } from "@mui/icons-material";
import { Button, Link, Stack, useTheme } from "@mui/material";
import { Box, Container, Typography } from "@mui/material";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
// import required modules
import { Pagination } from "swiper/modules";
import "./Hero.css";
import IconSection from "./IconSection";
import { Autoplay } from "swiper/modules";

const mySlider = [
  { text: "MEN", link: "src/Images/banner-15.jpg" },
  { text: "WOMEN", link: "src/Images/women (2).png" },
];
const Hero = () => {
  const theme = useTheme();
  return (
    <Container>
      <Box sx={{ pt: 2, mt: 3, display: "flex", alignItems: "center", gap: 2 }}>
        <Swiper
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          slidesPerView={1}
          spaceBetween={30}
          loop={true}
          pagination={{
            dynamicBullets: true,
          }}
          modules={[Pagination, Autoplay]}
          className="mySwiper"
        >
          {mySlider.map((item, index) => {
            return (
              <SwiperSlide key={index}>
                <img
                  src={item.link}
                  alt=""
                  style={{
                    height: "430px",
                    objectFit: "cover",
                  }}
                />
                <Box
                  sx={{
                    [theme.breakpoints.up("sm")]: {
                      position: "absolute",
                      color: "#000",
                      left: "10%",
                      textAlign: "left",
                    },
                    [theme.breakpoints.down("sm")]: {
                      width: "100%",
                      bgcolor: "#fff",
                      color: "#000",
                      pt: 4,
                      pb: 5,
                    },
                  }}
                  // sx={{ position: "absolute", color: "#000", left: "10%", textAlign: "left" }}
                >
                  <Typography variant="h6">LIFESTYLE COLLECTION</Typography>
                  <Typography variant="h3">{item.text}</Typography>
                  <Stack
                    direction={"row"}
                    sx={{ justifyContent: { xs: "center", sm: "left" } }}
                    alignItems={"center"}
                  >
                    <Typography variant="h5" mr={1}>
                      SALE UP TO
                    </Typography>
                    <Typography variant="h5" color="#e7445fff">
                      30% OFF
                    </Typography>
                  </Stack>
                  <Typography pt={1} variant="body2" color="#777">
                    Get Free Shipping On Orders Over $99.00
                  </Typography>
                  <Button
                    onClick={() => {
                      const section = document.getElementById("products");
                      section?.scrollIntoView({ behavior: "smooth" });
                    }}
                    sx={{
                      color: "#fff",
                      background: "#004",
                      p: "5px 30px",
                      mt: 4,
                      transition: ".5s",
                      "&:hover": {
                        bgcolor: "#005",
                        boxShadow: "1px 1px 16px #00000083",
                      },
                    }}
                  >
                    SHOP NOW
                  </Button>
                </Box>
              </SwiperSlide>
            );
          })}
        </Swiper>
        <Box sx={{ display: { xs: "none", md: "block", width: "34%" } }}>
          <Box sx={{ position: "relative" }}>
            <img
              width={"100%"}
              style={{}}
              src="src/Images/banner-17.jpg"
              alt=""
            />
            <Stack
              sx={{
                position: "absolute",
                top: "50%",
                transform: "translateY(-50%)",
                left: 20,
                color: "#000",
              }}
            >
              <Typography variant="body2">NEW ARRIVALS</Typography>
              <Typography
                variant="h5"
                sx={{ fontWeight: "600", mb: 0, mt: 0.6 }}
              >
                SUMMER
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: "600", mt: 0, mb: 1 }}>
                SALE 20% OFF
              </Typography>
              <Link
                sx={{
                  color: "#003",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  transition: ".2s",
                  fontWeight: "700",
                  "&:hover": {
                    cursor: "pointer",
                    color: "rgba(123, 57, 57, 1)",
                    letterSpacing: "1.2px",
                  },
                }}
                href="#"
                underline="none"
              >
                shop now
                <ArrowForward sx={{ fontSize: "13px" }} />
              </Link>
            </Stack>
          </Box>
          <Box sx={{ position: "relative" }}>
            <img width={"100%"} src="src/Images/banner-16.jpg" alt="" />
            <Stack
              sx={{
                position: "absolute",
                top: "50%",
                transform: "translateY(-50%)",
                left: 20,
                color: "#000",
              }}
            >
              <Typography variant="body2">GAMING 4K</Typography>
              <Typography
                variant="h5"
                sx={{ fontWeight: "600", mb: 0, mt: 0.6 }}
              >
                DESKTOP &
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: "600", mb: 1 }}>
                LAPTOPS
              </Typography>
              <Link
                sx={{
                  color: "#003",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  transition: ".2s",
                  fontWeight: "700",
                  "&:hover": {
                    cursor: "pointer",
                    color: "rgba(123, 57, 57, 1)",
                    letterSpacing: "1.2px",
                  },
                }}
                href="#"
                underline="none"
              >
                shop now
                <ArrowForward sx={{ fontSize: "13px" }} />
              </Link>
            </Stack>
          </Box>
        </Box>
      </Box>
      <IconSection />
    </Container>
  );
};

export default Hero;
