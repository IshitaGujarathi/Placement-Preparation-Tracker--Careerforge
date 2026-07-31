import { Box, Toolbar } from "@mui/material";
import { useTheme } from "@mui/material/styles";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

export default function Layout({
  children,
  mode,
  toggleTheme,
}) {

  const theme = useTheme();
  const dark = theme.palette.mode === "dark";

  return (

    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: "background.default",
        color: "text.primary",
        transition: "all .35s ease",

        background: dark
          ? `
            radial-gradient(circle at top right,#312e81 0%,transparent 35%),
            radial-gradient(circle at bottom left,#0f766e 0%,transparent 35%),
            #0f172a
          `
          : `
            radial-gradient(circle at top right,#dbeafe 0%,transparent 40%),
            radial-gradient(circle at bottom left,#ede9fe 0%,transparent 35%),
            #f8fafc
          `,
      }}
    >

      <Navbar
        mode={mode}
        toggleTheme={toggleTheme}
      />

      <Sidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >

        <Toolbar />

        <Box
          sx={{
            flexGrow: 1,
            p: {
              xs: 2,
              md: 4,
            },

            transition: ".35s",

            backdropFilter: "blur(12px)",

            borderRadius: 5,

            mx: {
              xs: 1,
              md: 3,
            },

            my: 2,

            bgcolor: dark
              ? "rgba(15,23,42,.55)"
              : "rgba(255,255,255,.60)",

            boxShadow: dark
              ? "0 10px 35px rgba(0,0,0,.35)"
              : "0 10px 35px rgba(0,0,0,.08)",
          }}
        >

          {children}

        </Box>

        <Footer />

      </Box>

    </Box>

  );

}