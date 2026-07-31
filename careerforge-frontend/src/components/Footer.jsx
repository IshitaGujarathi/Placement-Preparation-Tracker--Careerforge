import {
  Box,
  Typography,
  Stack,
  IconButton,
  Divider,
} from "@mui/material";

import { useTheme } from "@mui/material/styles";

import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import FavoriteIcon from "@mui/icons-material/Favorite";

const Footer = () => {

  const theme = useTheme();

  const dark = theme.palette.mode === "dark";

  return (

    <Box
      sx={{
        mt: 8,
        borderTop: "3px solid",
        borderImage:
          "linear-gradient(90deg,#2563eb,#7c3aed,#ec4899) 1",
        backdropFilter: "blur(20px)",
        bgcolor: dark
          ? "rgba(20,20,20,.75)"
          : "rgba(255,255,255,.75)",
        borderRadius: 4,
        px: 4,
        py: 4,
      }}
    >

      <Typography
        variant="h5"
        fontWeight="bold"
        textAlign="center"
      >
        🚀 CareerForge
      </Typography>

      <Typography
        textAlign="center"
        color="text.secondary"
        sx={{ mt: 1 }}
      >
        AI Powered Placement Preparation Tracker
      </Typography>

      <Divider sx={{ my: 3 }} />

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        justifyContent="space-between"
        alignItems="center"
      >

        <Typography color="text.secondary">

          © 2026 CareerForge • All Rights Reserved

        </Typography>

        <Typography color="text.secondary">

          Built with React • Spring Boot • MySQL • Groq AI

        </Typography>

      </Stack>

      <Stack
        direction="row"
        spacing={1}
        justifyContent="center"
        mt={3}
      >

        <IconButton
          color="primary"
          href="https://github.com/IshitaGujarathi"
          target="_blank"
        >
          <GitHubIcon />
        </IconButton>

        <IconButton
          color="primary"
          href="https://linkedin.com/in/ishita-gujarathi-370186302"
          target="_blank"
        >
          <LinkedInIcon />
        </IconButton>

      </Stack>

      <Typography
        textAlign="center"
        sx={{
          mt: 3,
          color: "text.secondary",
        }}
      >
        Made with{" "}
        <FavoriteIcon
          sx={{
            color: "#ef4444",
            fontSize: 18,
            verticalAlign: "middle",
          }}
        />{" "}
        by <strong>Ishita Gujarathi</strong>
      </Typography>

    </Box>

  );

};

export default Footer;