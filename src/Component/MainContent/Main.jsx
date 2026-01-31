/* eslint-disable no-unused-vars */
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Checkbox,
  CircularProgress,
  Container,
  Dialog,
  IconButton,
  Rating,
  Stack,
  Typography,
} from "@mui/material";
import { useTheme } from "@emotion/react";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import {
  Bookmark,
  BookmarkBorder,
  Close,
  Favorite,
  FavoriteBorder,
} from "@mui/icons-material";
import ProductDetails from "./ProductDetails";
import { useGetProductByNameQuery } from "../../redux/Products";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { motion } from "framer-motion";

const Main = ({ searchText }) => {
  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleAlignment = (event, newAlignment) => {
    if (!newAlignment) return;
    setFilter(newAlignment);
  };
  const theme = useTheme();

  const allProducts = "products?populate=*";
  const menProducts =
    "http://localhost:1337/api/products?populate=*&filters[category][$eq]=men";
  const womenProducts =
    "http://localhost:1337/api/products?populate=*&filters[category][$eq]=women";

  const [filter, setFilter] = useState(allProducts);
  const [clickedProduct, setClickedProduct] = useState({});
  const [showAllProducts, setShowAllProducts] = useState(false);

  const { data, error, isLoading } = useGetProductByNameQuery(filter);

  if (isLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 11 }}>
        <CircularProgress size={33} />
      </Box>
    );
  }
  if (error) {
    // @ts-ignore

    return (
      <Container sx={{ textAlign: "center", width: "100%" }}>
        <Typography>
          {
            // @ts-ignore
            error.error
          }
        </Typography>
        <Typography>Please Try Again Later</Typography>
      </Container>
    );
  }

  if (data) {
    console.log(data.data);
  }

  if (data) {
    const filteredData = data?.data?.filter((item) =>
      item.title.toLowerCase().includes(searchText.toLowerCase())
    );
    const productsToRender = showAllProducts
      ? filteredData
      : filteredData.slice(0, 7);
    return (
      <Container sx={{ pb: 10 }}>
        <Stack
          mt={3}
          direction={"row"}
          alignItems={"content"}
          justifyContent={"space-between"}
          flexWrap={"wrap"}
          gap={5}
          pb={4}
        >
          <Box>
            <Typography
              color={
                // @ts-ignore
                theme.palette.text.black
              }
              fontWeight={500}
              variant="body1"
            >
              Selected Product
            </Typography>
            <Typography color="#555555b1" variant="body2">
              All our new arrivals in a exclusive brand selection
            </Typography>
          </Box>
          <Box>
            <ToggleButtonGroup
              color="error"
              value={filter}
              exclusive
              onChange={handleAlignment}
              aria-label="text alignment"
              sx={{
                ".Mui-selected": {
                  border: "1px solid #003 !important",
                  // @ts-ignore
                  color: theme.palette.extraColor.main,
                  background: "initial !important",
                  fontWeight: "600 !important",
                  gap: 3,
                },
              }}
            >
              <ToggleButton
                className="myButton"
                value={allProducts}
                aria-label="left aligned"
              >
                All Product
              </ToggleButton>
              <ToggleButton
                className="myButton"
                value={menProducts}
                aria-label="centered"
                sx={{
                  mx: "15px !important",
                }}
              >
                Men Category
              </ToggleButton>
              <ToggleButton
                className="myButton"
                value={womenProducts}
                aria-label="right aligned"
              >
                Women Category
              </ToggleButton>
            </ToggleButtonGroup>
            <Box sx={{ display: "flex", justifyContent: "end", mt: 7, mb: 0 }}>
              <Typography
                onClick={() => {
                  setShowAllProducts(!showAllProducts);
                  window.scrollTo({ top: 900, behavior: "smooth" });
                }}
                sx={{
                  textDecoration: "underLine",
                  fontWeight: 600,
                  color: "#000",
                }}
              >
                {showAllProducts ? "Show Less" : "Show More"}
              </Typography>
            </Box>
          </Box>
        </Stack>
        {!showAllProducts ? (
          <Swiper
            id="products"
            modules={[Navigation]}
            spaceBetween={10}
            slidesPerView={3}
            navigation={true}
            breakpoints={{
              320: { slidesPerView: 1, spaceBetween: 10 },
              768: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 30 },
            }}
            style={{
              paddingTop: "30px",
              paddingBottom: "50px",
              borderRadius: "10px",
            }}
          >
            {productsToRender.map((item, index) => {
              const label = {
                slotProps: { input: { "aria-label": "Checkbox demo" } },
              };
              return (
                <SwiperSlide key={item.id}>
                  <motion.div
                    initial={{ opacity: 0, transform: "scale(0)" }}
                    whileInView={{ opacity: 1, transform: "scale(1)" }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.5,
                      type: "spring",
                      stiffness: 100,
                    }}
                  >
                    <Card
                      sx={{
                        width: 340,
                        height: 480,
                        mt: 2,
                        position: "relative",
                        overflow: "hidden",
                        "&:hover .MuiCardMedia-root": {
                          transform: "translateY(3px)",
                        },
                        "&:hover .hoverCard": {
                          opacity: 1,
                          transform: "translateY(0)",
                        },
                        cursor: "pointer",
                      }}
                    >
                      <CardMedia
                        sx={{ height: 280 }}
                        // @ts-ignore
                        image={`${import.meta.env.VITE_BASE_URL}${
                          item.image[0].url
                        }`}
                        title={item.title}
                      />
                      <Box
                        className="hoverCard"
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          position: "absolute",
                          top: 10,
                          right: 10,
                          opacity: 0,
                          transform: "translateY(-15px)",
                          transition: "all .35s ease",
                        }}
                      >
                        <Checkbox
                          {...label}
                          icon={<BookmarkBorder />}
                          checkedIcon={<Bookmark />}
                        />
                        <Checkbox
                          {...label}
                          icon={<FavoriteBorder />}
                          checkedIcon={<Favorite sx={{ color: "red" }} />}
                        />
                      </Box>
                      <CardContent>
                        <Stack
                          // @ts-ignore
                          color={theme.palette.text.black}
                          direction={"row"}
                          alignItems={"center"}
                          justifyContent={"space-between"}
                        >
                          <Typography variant="h6">{item.title}</Typography>
                          <Typography>${item.price}</Typography>
                        </Stack>
                        <Typography variant="body2" color="#4b4b4bd1">
                          {item.description}
                        </Typography>
                      </CardContent>
                      <CardActions
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <Button
                          onClick={() => {
                            handleClickOpen();
                            setClickedProduct(item);
                          }}
                          sx={{
                            textTransform: "capitalize",
                            fontWeight: "600",
                          }}
                          size="small"
                        >
                          <AddShoppingCartIcon
                            sx={{ mr: 1 }}
                            fontSize="small"
                          />
                          Add To Cart
                        </Button>
                        <Rating
                          name="read-only"
                          value={item.rating}
                          readOnly
                          precision={0.5}
                        />
                      </CardActions>
                    </Card>
                  </motion.div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        ) : (
          <Box
            id="products"
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
                md: "1fr 1fr 1fr",
              },
              gap: 3,
              mt: 4,
              justifyItems: "center",
            }}
          >
            {productsToRender.map((item, index) => {
              const label = {
                slotProps: { input: { "aria-label": "Checkbox demo" } },
              };
              return (
                <Box key={item.id}>
                  <motion.div
                    initial={{ opacity: 0, transform: "scale(0)" }}
                    whileInView={{ opacity: 1, transform: "scale(1)" }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.5,
                      type: "spring",
                      stiffness: 100,
                    }}
                  >
                    <Card
                      sx={{
                        width: 340,
                        height: 470,
                        mt: 2,
                        position: "relative",
                        overflow: "hidden",
                        "&:hover .MuiCardMedia-root": {
                          transform: "translateY(3px)",
                        },
                        "&:hover .hoverCard": {
                          opacity: 1,
                          transform: "translateY(0)",
                        },
                        cursor: "pointer",
                      }}
                    >
                      <CardMedia
                        sx={{ height: 280 }}
                        // @ts-ignore
                        image={`${import.meta.env.VITE_BASE_URL}${
                          item.image[0].url
                        }`}
                        title={item.title}
                      />
                      <Box
                        className="hoverCard"
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          position: "absolute",
                          top: 10,
                          right: 10,
                          opacity: 0,
                          transform: "translateY(-15px)",
                          transition: "all .35s ease",
                        }}
                      >
                        <Checkbox
                          {...label}
                          icon={<BookmarkBorder />}
                          checkedIcon={<Bookmark />}
                        />
                        <Checkbox
                          {...label}
                          icon={<FavoriteBorder />}
                          checkedIcon={<Favorite sx={{ color: "red" }} />}
                        />
                      </Box>
                      <CardContent>
                        <Stack
                          // @ts-ignore
                          color={theme.palette.text.black}
                          direction={"row"}
                          alignItems={"center"}
                          justifyContent={"space-between"}
                        >
                          <Typography variant="h6">{item.title}</Typography>
                          <Typography>${item.price}</Typography>
                        </Stack>
                        <Typography variant="body2" color="#4b4b4bd1">
                          {item.description}
                        </Typography>
                      </CardContent>
                      <CardActions
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <Button
                          onClick={() => {
                            handleClickOpen();
                            setClickedProduct(item);
                          }}
                          sx={{
                            textTransform: "capitalize",
                            fontWeight: "600",
                          }}
                          size="small"
                        >
                          <AddShoppingCartIcon
                            sx={{ mr: 1 }}
                            fontSize="small"
                          />
                          Add To Cart
                        </Button>
                        <Rating
                          name="read-only"
                          value={item.rating}
                          readOnly
                          precision={0.5}
                        />
                      </CardActions>
                    </Card>
                  </motion.div>
                </Box>
              );
            })}
          </Box>
        )}

        <Dialog
          sx={{
            background: "#00000049",
            backdropFilter: "blur(7px)",
            ".MuiPaper-root": {
              maxWidth: "700px",
              background: "#ffffffff",
              border: "1px solid #c7c7c7ff",
              borderRadius: "10px",
            },
          }}
          open={open}
          keepMounted
          onClose={handleClose}
          aria-describedby="alert-dialog-slide-description"
        >
          <ProductDetails
            handleClose={handleClose}
            clickedProduct={clickedProduct}
          />
          <IconButton
            sx={{
              position: "absolute",
              right: 8,
              top: 0,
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
      </Container>
    );
  }
};
export default Main;
