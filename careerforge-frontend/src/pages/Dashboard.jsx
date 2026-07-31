import {
  Box,
  Grid,
  Paper,
  Typography,
  LinearProgress,
  CircularProgress,
  Avatar,
  Chip,
  Stack,
  Divider,
} from "@mui/material";

import { useTheme } from "@mui/material/styles";

import FolderIcon from "@mui/icons-material/Folder";
import CodeIcon from "@mui/icons-material/Code";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import WorkIcon from "@mui/icons-material/Work";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";

import { motion } from "framer-motion";
import CountUp from "react-countup";

import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import projectService from "../services/projectService";
import dsaService from "../services/dsaService";
import interviewService from "../services/interviewService";
import certificationService from "../services/certificationService";
import studyLogService from "../services/studyLogService";

export default function Dashboard() {

  const navigate = useNavigate();
  const theme = useTheme();

  const dark = theme.palette.mode === "dark";

  const [projects, setProjects] = useState([]);
  const [dsa, setDsa] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [studyLogs, setStudyLogs] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    loadDashboard();

    const interval = setInterval(() => {
      loadDashboard();
    }, 30000);

    return () => clearInterval(interval);

  }, []);

  const loadDashboard = async () => {

    setLoading(true);

    try {

      const [
        projectRes,
        dsaRes,
        interviewRes,
        certificationRes,
        studyLogRes,
      ] = await Promise.all([
        projectService.getAll(),
        dsaService.getAll(),
        interviewService.getAll(),
        certificationService.getAll(),
        studyLogService.getAll(),
      ]);

      setProjects(projectRes.data || []);
      setDsa(dsaRes.data || []);
      setInterviews(interviewRes.data || []);
      setCertifications(certificationRes.data || []);
      setStudyLogs(studyLogRes.data || []);

    } catch (err) {

      console.error(err);

    } finally {

      setLoading(false);

    }

  };

  const totalRecords =
    projects.length +
    dsa.length +
    interviews.length +
    certifications.length +
    studyLogs.length;

  const readiness = Math.min(
    100,
    Math.round(
      (
        projects.length * 20 +
        dsa.length * 2 +
        certifications.length * 10 +
        interviews.length * 15 +
        studyLogs.length
      ) / 5
    )
  );

  const cards = [
    {
      title: "Projects",
      value: projects.length,
      icon: <FolderIcon sx={{ fontSize: 45 }} />,
      path: "/projects",
      color: "linear-gradient(135deg,#2563EB,#3B82F6)",
    },
    {
      title: "DSA Solved",
      value: dsa.length,
      icon: <CodeIcon sx={{ fontSize: 45 }} />,
      path: "/dsa",
      color: "linear-gradient(135deg,#059669,#10B981)",
    },
    {
      title: "Certificates",
      value: certifications.length,
      icon: <EmojiEventsIcon sx={{ fontSize: 45 }} />,
      path: "/certifications",
      color: "linear-gradient(135deg,#7C3AED,#8B5CF6)",
    },
    {
      title: "Interviews",
      value: interviews.length,
      icon: <WorkIcon sx={{ fontSize: 45 }} />,
      path: "/interviews",
      color: "linear-gradient(135deg,#EA580C,#F97316)",
    },
    {
      title: "Study Logs",
      value: studyLogs.length,
      icon: <MenuBookIcon sx={{ fontSize: 45 }} />,
      path: "/study-logs",
      color: "linear-gradient(135deg,#DB2777,#EC4899)",
    },
  ];

  if (loading) {
    return (
      <Box
        sx={{
          height: "90vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <CircularProgress
          size={70}
          thickness={4}
        />

        <Typography
          mt={3}
          fontWeight={700}
        >
          Loading Dashboard...
        </Typography>
      </Box>
    );
  }

  return (

    <Box
      sx={{
        minHeight: "100vh",
        p: 4,

        background: dark
          ? "linear-gradient(135deg,#0F172A,#111827,#1E293B)"
          : "linear-gradient(135deg,#EEF2FF,#F8FAFC,#E0F2FE)",

        transition: "all .4s ease",
      }}
    >
          {/* ================= HERO SECTION ================= */}

      <Paper
        elevation={0}
        sx={{
          mb: 5,
          p: 4,
          borderRadius: 6,
          overflow: "hidden",
          position: "relative",

          background: dark
            ? "linear-gradient(135deg,#1E3A8A,#312E81,#581C87)"
            : "linear-gradient(135deg,#2563EB,#4F46E5,#7C3AED)",

          color: "#fff",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
        >
          <Stack
            direction={{
              xs: "column",
              md: "row",
            }}
            justifyContent="space-between"
            alignItems="center"
            spacing={3}
          >
            <Box>

              <Typography
                variant="h3"
                fontWeight="bold"
              >
                👋 Welcome Back
              </Typography>

              <Typography
                sx={{
                  mt: 1,
                  opacity: .9,
                }}
              >
                Let's continue your placement preparation journey.
              </Typography>

              <Stack
                direction="row"
                spacing={2}
                mt={3}
              >
                <Chip
                  icon={<TrendingUpIcon />}
                  label={`${readiness}% Ready`}
                  sx={{
                    bgcolor: "rgba(255,255,255,.18)",
                    color: "#fff",
                    backdropFilter: "blur(15px)",
                  }}
                />

                <Chip
                  icon={<LocalFireDepartmentIcon />}
                  label={`${totalRecords} Records`}
                  sx={{
                    bgcolor: "rgba(255,255,255,.18)",
                    color: "#fff",
                  }}
                />

                <Chip
                  icon={<AutoAwesomeIcon />}
                  label="AI Enabled"
                  sx={{
                    bgcolor: "rgba(255,255,255,.18)",
                    color: "#fff",
                  }}
                />
              </Stack>

            </Box>

            <Avatar
              sx={{
                width: 110,
                height: 110,
                fontSize: 45,
                bgcolor: "rgba(255,255,255,.15)",
                backdropFilter: "blur(20px)",
              }}
            >
              🚀
            </Avatar>

          </Stack>

        </motion.div>

      </Paper>

      {/* ================= DASHBOARD CARDS ================= */}

      <Grid container spacing={3}>

        {cards.map((card, index) => (

          <Grid
            key={index}
            size={{
              xs: 12,
              sm: 6,
              md: 4,
              lg: 3,
            }}
          >

            <motion.div
              initial={{
                opacity: 0,
                y: 35,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * .1,
              }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
            >

              <Paper
                onClick={() => navigate(card.path)}
                elevation={0}
                sx={{
                  cursor: "pointer",
                  p: 3,
                  borderRadius: 5,

                  background: card.color,

                  color: "#fff",

                  transition: ".35s",

                  boxShadow: dark
                    ? "0 10px 30px rgba(0,0,0,.4)"
                    : "0 10px 25px rgba(0,0,0,.12)",

                  "&:hover": {

                    boxShadow: dark
                      ? "0 20px 50px rgba(0,0,0,.55)"
                      : "0 20px 40px rgba(0,0,0,.18)",

                  },

                }}
              >

                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >

                  {card.icon}

                  <Typography
                    variant="h3"
                    fontWeight="bold"
                  >
                    <CountUp
                      end={card.value}
                      duration={2}
                    />
                  </Typography>

                </Stack>

                <Divider
                  sx={{
                    my: 2,
                    bgcolor: "rgba(255,255,255,.25)",
                  }}
                />

                <Typography
                  variant="h6"
                  fontWeight="bold"
                >
                  {card.title}
                </Typography>

              </Paper>

            </motion.div>

          </Grid>

        ))}

      </Grid>

      {/* ================= PLACEMENT READINESS ================= */}
            <Paper
        elevation={0}
        sx={{
          mt: 5,
          p: 4,
          borderRadius: 5,
          background: theme.palette.background.paper,
          color: theme.palette.text.primary,
          boxShadow: dark
            ? "0 8px 25px rgba(0,0,0,.45)"
            : "0 8px 20px rgba(0,0,0,.08)",
        }}
      >
        <Typography
          variant="h5"
          fontWeight="bold"
          gutterBottom
        >
          🚀 Placement Readiness
        </Typography>

        <Typography
          variant="h2"
          fontWeight="bold"
          color="primary"
        >
          <CountUp
            end={readiness}
            duration={2}
          />
          %
        </Typography>

        <LinearProgress
          variant="determinate"
          value={readiness}
          sx={{
            mt: 3,
            height: 12,
            borderRadius: 20,
          }}
        />

        <Grid
          container
          spacing={3}
          mt={3}
        >

          <Grid
            size={{ xs: 12, md: 6 }}
          >

            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 4,
                bgcolor: dark ? "#1E293B" : "#F8FAFC",
              }}
            >

              <Typography
                variant="h6"
                fontWeight="bold"
                mb={2}
              >
                📊 Statistics
              </Typography>

              <Stack spacing={2}>

                <Typography>
                  📁 Projects
                  <strong> : {projects.length}</strong>
                </Typography>

                <Typography>
                  💻 DSA Solved
                  <strong> : {dsa.length}</strong>
                </Typography>

                <Typography>
                  💼 Interviews
                  <strong> : {interviews.length}</strong>
                </Typography>

                <Typography>
                  🏆 Certifications
                  <strong> : {certifications.length}</strong>
                </Typography>

                <Typography>
                  📖 Study Logs
                  <strong> : {studyLogs.length}</strong>
                </Typography>

                <Divider />

                <Typography
                  fontWeight="bold"
                >
                  📊 Total Records :
                  {totalRecords}
                </Typography>

              </Stack>

            </Paper>

          </Grid>

          <Grid
            size={{ xs: 12, md: 6 }}
          >

            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 4,

                background: dark
                  ? "linear-gradient(135deg,#312E81,#1E3A8A)"
                  : "linear-gradient(135deg,#2563EB,#7C3AED)",

                color: "#fff",

                height: "100%",
              }}
            >

              <Typography
                variant="h6"
                fontWeight="bold"
                mb={2}
              >
                🎯 Today's Goals
              </Typography>

              <Stack spacing={2}>

                <Typography>
                  ✅ Solve 2 DSA Problems
                </Typography>

                <Typography>
                  ✅ Update Study Log
                </Typography>

                <Typography>
                  ✅ Build / Improve Project
                </Typography>

                <Typography>
                  ✅ Revise Java + DBMS
                </Typography>

                <Typography>
                  ✅ Practice Aptitude
                </Typography>

              </Stack>

              <Typography
                mt={4}
                sx={{ opacity: .9 }}
              >
                Small progress every day leads to big success 🚀
              </Typography>

            </Paper>

          </Grid>

        </Grid>

      </Paper>

      {/* ================= QUICK SUMMARY ================= */}
            <Grid container spacing={3} mt={4}>

        <Grid size={{ xs: 12, md: 6 }}>

          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 5,
              background: theme.palette.background.paper,
              color: theme.palette.text.primary,
              boxShadow: dark
                ? "0 8px 25px rgba(0,0,0,.4)"
                : "0 8px 20px rgba(0,0,0,.08)",
            }}
          >

            <Typography
              variant="h5"
              fontWeight="bold"
              mb={3}
            >
              📌 Quick Summary
            </Typography>

            <Stack spacing={2}>

              <Typography>
                📁 Total Projects :
                <strong> {projects.length}</strong>
              </Typography>

              <Typography>
                💻 DSA Solved :
                <strong> {dsa.length}</strong>
              </Typography>

              <Typography>
                🏆 Certificates :
                <strong> {certifications.length}</strong>
              </Typography>

              <Typography>
                💼 Interviews :
                <strong> {interviews.length}</strong>
              </Typography>

              <Typography>
                📖 Study Logs :
                <strong> {studyLogs.length}</strong>
              </Typography>

              <Divider />

              <Typography
                variant="h6"
                color="primary"
                fontWeight="bold"
              >
                🚀 Overall Readiness : {readiness}%
              </Typography>

            </Stack>

          </Paper>

        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>

          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 5,

              background: dark
                ? "linear-gradient(135deg,#0F172A,#1E293B)"
                : "linear-gradient(135deg,#111827,#1F2937)",

              color: "#fff",

              boxShadow: dark
                ? "0 8px 30px rgba(0,0,0,.45)"
                : "0 8px 25px rgba(0,0,0,.15)",
            }}
          >

            <Typography
              variant="h5"
              fontWeight="bold"
              mb={3}
            >
              🤖 AI Assistant
            </Typography>

            <Typography mb={2}>
              AI Status :
              <strong> Online</strong>
            </Typography>

            <Typography mb={2}>
              ✔ Resume Review
            </Typography>

            <Typography mb={2}>
              ✔ Interview Questions
            </Typography>

            <Typography mb={2}>
              ✔ DSA Guidance
            </Typography>

            <Typography mb={2}>
              ✔ Career Suggestions
            </Typography>

            <Typography
              sx={{
                mt: 3,
                opacity: .85,
              }}
            >
              Ask the AI assistant anything related to
              placements, coding, resume, aptitude or
              interview preparation.
            </Typography>

          </Paper>

        </Grid>

      </Grid>

      {/* ================= PLACEMENT TIPS ================= */}

      <Paper
        elevation={0}
        sx={{
          mt: 5,
          p: 4,
          borderRadius: 5,
          background: theme.palette.background.paper,
          color: theme.palette.text.primary,
          boxShadow: dark
            ? "0 8px 25px rgba(0,0,0,.45)"
            : "0 8px 20px rgba(0,0,0,.08)",
        }}
      >

        <Typography
          variant="h5"
          fontWeight="bold"
          mb={3}
        >
          💡 Placement Tips
        </Typography>

        <Stack spacing={2}>

          <Typography>
            ✅ Solve at least 2 DSA problems every day.
          </Typography>

          <Typography>
            ✅ Build 2–3 Full Stack Projects.
          </Typography>

          <Typography>
            ✅ Practice Aptitude regularly.
          </Typography>

          <Typography>
            ✅ Revise Java, DBMS, OOP, SQL & OS.
          </Typography>

          <Typography>
            ✅ Keep Resume & LinkedIn updated.
          </Typography>

          <Typography>
            ✅ Give Mock Interviews every week.
          </Typography>

        </Stack>

      </Paper>

      {/* ================= FOOTER ================= */}

      <Box
        mt={6}
        mb={2}
        textAlign="center"
      >

        <Divider sx={{ mb: 3 }} />

        <Typography
          variant="h6"
          fontWeight="bold"
        >
          🚀 CareerForge
        </Typography>

        <Typography
          color="text.secondary"
        >
          AI Powered Placement Preparation Tracker
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          mt={1}
        >
          Built with ❤️ using React • Material UI • Spring Boot • Groq AI
        </Typography>

      </Box>

    </Box>

  );

}