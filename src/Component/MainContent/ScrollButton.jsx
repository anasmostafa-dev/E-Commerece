import { Fab } from "@mui/material";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { useEffect, useState } from "react";

function handleScrolleToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

const ScrollButton = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 70) {
        setShow(true);
      } else {
        setShow(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!show) return null;

  return (
    <Fab
      variant="extended"
      onClick={handleScrolleToTop}
      sx={{
        position: "fixed",
        bottom: 33,
        zIndex: 1000,
        right: 33,
        px: "5px",
        borderRadius: "50%",
        background: "rgba(18, 18, 124, 1)",
        color: "#fff",
      }}
      size="small"
      color="primary"
      aria-label="add"
    >
      <KeyboardArrowUpIcon />
    </Fab>
  );
};

export default ScrollButton;
