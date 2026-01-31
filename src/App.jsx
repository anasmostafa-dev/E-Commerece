import Header1 from "./Component/Header/Header1";
import Header2 from "./Component/Header/Header2";
import Header3 from "./Component/Header/Header3";
import { Box, CssBaseline, ThemeProvider } from "@mui/material";
import { ColorModeContext, useMode } from "./theme";
import Hero from "./Component/Hero/Hero";
import Main from "./Component/MainContent/Main";
import Footer from "./Component/Footer/Footer";
import ScrollButton from "./Component/MainContent/ScrollButton";
import SignupPopup from "./Component/MainContent/SignupPopup";
import { Route, Routes } from "react-router-dom";
import Profile from "./Component/Header/Profile";
import { useState } from "react";
function App() {
  const [theme, colorMode] = useMode();

  const [searchText, setSearchText] = useState("");
  return (
    <ColorModeContext.Provider
      // @ts-ignore
      value={colorMode}
    >
      <ThemeProvider
        // @ts-ignore
        theme={theme}
      >
        <CssBaseline />
        <SignupPopup />
        <Header1 />
        <Header2 searchText={searchText} setSearchText={setSearchText} />
        <Header3 />
        <Routes>
          <Route
            path=""
            element={
              <Box
                bgcolor={
                  // @ts-ignore
                  theme.palette.bg.main
                }
              >
                <Hero />
                <Main searchText={searchText}/>

                <ScrollButton />
              </Box>
            }
          />

          <Route path="/profile" element={<Profile />} />
        </Routes>
        <Footer />
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;
