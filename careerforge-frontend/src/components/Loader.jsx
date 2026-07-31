import {
  Box,
  CircularProgress,
  Typography,
  Fade,
} from "@mui/material";

import PsychologyIcon from "@mui/icons-material/Psychology";

export default function Loader() {
  return (
    <Fade in timeout={500}>
      <Box
        sx={{
          minHeight: "75vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            position: "relative",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            mb: 3,
          }}
        >
          <CircularProgress
            size={85}
            thickness={4}
          />

          <PsychologyIcon
            sx={{
              position: "absolute",
              fontSize: 36,
              color: "primary.main",
            }}
          />
        </Box>

        <Typography
          variant="h5"
          fontWeight={700}
        >
          CareerForge
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          mt={1}
        >
          Preparing your dashboard...
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
          mt={2}
        >
          AI • Projects • DSA • Interviews
        </Typography>
      </Box>
    </Fade>
  );
}