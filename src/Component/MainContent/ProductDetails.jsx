import { AddShoppingCartOutlined } from "@mui/icons-material";
import {
  Box,
  Button,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { useTheme } from "@emotion/react";
import { useState } from "react";

import { useCart } from "../Context/CartContext";

const ProductDetails = ({ handleClose, clickedProduct }) => {
  if (clickedProduct?.image?.length > 0) {
    console.log(clickedProduct.image[0].url);
  }

  const handlePhotoChange = (event, newIndex) => {
    if (newIndex !== null) {
      setPhotoSelected(newIndex);
    }
  };

  const [photoSelected, setPhotoSelected] = useState(0);

  const { addToCart } = useCart();
  const theme = useTheme();
  return (
    <Box
      display={"flex"}
      py={1}
      gap={2}
      alignItems={"center"}
      sx={{ flexDirection: { xs: "column", sm: "row" } }}
    >
      <Box>
        {clickedProduct?.image?.length > 0 && (
          <img
            style={{ display: "flex", marginLeft: "3px" }}
            width={280}
            // @ts-ignore
            src={`${import.meta.env.VITE_BASE_URL}${
              clickedProduct.image[photoSelected].url
            }`}
            alt=""
          />
        )}
      </Box>
      <Box sx={{ textAlign: { xs: "center", sm: "left" } }}>
        <Typography
          color={
            // @ts-ignore
            theme.palette.text.black
          }
          variant="h5"
        >
          {clickedProduct.title}
        </Typography>
        <Typography color="#be0000ff" variant="h6">
          ${clickedProduct.price}
        </Typography>
        <Typography color="#515151db" variant="body2">
          {clickedProduct.description}
        </Typography>
        <Stack
          direction={"row"}
          mt={1}
          sx={{ justifyContent: { xs: "center", sm: "left" } }}
          flexGrow={1}
        >
          <ToggleButtonGroup
            value={photoSelected}
            exclusive
            onChange={handlePhotoChange}
            aria-label="text alignment"
            sx={{
              ".Mui-selected": {
                opacity: 1,
              },
            }}
          >
            {clickedProduct?.image?.map((item, index) => (
              <ToggleButton
                value={index}
                aria-label="left aligned"
                key={item.id}
                sx={{
                  width: "100px",
                  height: "95px",
                  p: 0,
                  opacity: 0.5,
                  mr: 0.5,
                  border: "none",
                }}
              >
                <img
                  className="imggg"
                  style={{ marginRight: 4, borderRadius: 6 }}
                  width={"100%"}
                  height={"100%"}
                  // @ts-ignore
                  src={`${import.meta.env.VITE_BASE_URL}${item.url}`}
                  alt={item.name || "product"}
                />
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </Stack>
        <Button
          onClick={() => {
            addToCart({
              id: clickedProduct.id,
              title: clickedProduct.title,
              price: clickedProduct.price,
              // @ts-ignore
              img: `${import.meta.env.VITE_BASE_URL}${
                clickedProduct.image[photoSelected].url
              }`,
            });
            handleClose();
          }}
          // @ts-ignore
          sx={{ background: theme.palette.text.black, mt: 5, mb: 1 }}
          variant="contained"
        >
          <AddShoppingCartOutlined fontSize="small" sx={{ mr: 1 }} /> Buy Now
        </Button>
      </Box>
    </Box>
  );
};

export default ProductDetails;
