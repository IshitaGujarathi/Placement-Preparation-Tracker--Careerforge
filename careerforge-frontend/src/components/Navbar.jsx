import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Avatar,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Divider,
  Tooltip,
  ListItemIcon,
} from "@mui/material";

import {
  NotificationsRounded,
  Brightness4Rounded,
  Brightness7Rounded,
  PersonRounded,
  LogoutRounded,
  SettingsRounded,
  FolderRounded,
  EmojiEventsRounded,
  WorkRounded,
  MenuBookRounded,
  AutoAwesomeRounded,
} from "@mui/icons-material";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar({ mode, toggleTheme }) {

  const navigate = useNavigate();
  const { logout: authLogout } = useAuth();

  const dark = mode === "dark";

  const [notificationAnchor, setNotificationAnchor] = useState(null);
  const [profileAnchor, setProfileAnchor] = useState(null);

  const notifications = [

    {
      title: "Projects",
      subtitle: "Manage your projects",
      icon: <FolderRounded color="primary" />,
      path: "/projects",
    },

    {
      title: "DSA Tracker",
      subtitle: "Continue solving questions",
      icon: <AutoAwesomeRounded color="success" />,
      path: "/dsa",
    },

    {
      title: "Certifications",
      subtitle: "View certificates",
      icon: <EmojiEventsRounded color="warning" />,
      path: "/certifications",
    },

    {
      title: "Interviews",
      subtitle: "Interview Preparation",
      icon: <WorkRounded color="secondary" />,
      path: "/interviews",
    },

    {
      title: "Study Logs",
      subtitle: "Today's learning",
      icon: <MenuBookRounded color="info" />,
      path: "/studylogs",
    },

  ];

  const openNotification = (event) => {
    setNotificationAnchor(event.currentTarget);
  };

  const closeNotification = () => {
    setNotificationAnchor(null);
  };

  const openProfile = (event) => {
    setProfileAnchor(event.currentTarget);
  };

  const closeProfile = () => {
    setProfileAnchor(null);
  };

  const logout = () => {

    authLogout();

    navigate("/login");

  };

  return (
    <AppBar
  position="fixed"
  elevation={0}
  sx={{
    width: "calc(100% - 260px)",
    ml: "260px",

    backdropFilter: "blur(18px)",

    background: dark
      ? "rgba(15,23,42,.78)"
      : "rgba(255,255,255,.82)",

    borderBottom: dark
      ? "1px solid rgba(255,255,255,.08)"
      : "1px solid rgba(0,0,0,.05)",

    transition: ".4s",

    boxShadow: dark
      ? "0 8px 30px rgba(0,0,0,.35)"
      : "0 8px 30px rgba(0,0,0,.08)",

    color: "text.primary",
  }}
>

  <Toolbar>

    {/* ================= LOGO ================= */}

    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        flexGrow: 1,
      }}
    >

      <Box
        sx={{
          width: 52,
          height: 52,
          borderRadius: "16px",

          display: "flex",
          justifyContent: "center",
          alignItems: "center",

          mr: 2,

          background:
            "linear-gradient(135deg,#2563EB,#7C3AED,#EC4899)",

          boxShadow:
            "0 10px 30px rgba(124,58,237,.45)",

          transition: ".35s",

          "&:hover":{

            transform:"rotate(-8deg) scale(1.08)",

          }

        }}
      >

        <AutoAwesomeRounded
          sx={{
            color:"#fff",
            fontSize:30
          }}
        />

      </Box>

      <Box>

        <Typography
          variant="h4"
          sx={{

            fontWeight:900,

            letterSpacing:1.2,

            fontFamily:"Poppins",

            background:
              "linear-gradient(90deg,#60A5FA,#7C3AED,#EC4899)",

            backgroundSize:"250%",

            WebkitBackgroundClip:"text",

            WebkitTextFillColor:"transparent",

            animation:"gradientMove 6s linear infinite",

            "@keyframes gradientMove":{

              "0%":{
                backgroundPosition:"0%"
              },

              "100%":{
                backgroundPosition:"250%"
              }

            }

          }}
        >

          CareerForge

        </Typography>

        <Typography
          variant="caption"
          sx={{
            color:"text.secondary",
            letterSpacing:2,
            fontWeight:600
          }}
        >

          AI Placement Tracker

        </Typography>

      </Box>

    </Box>

    {/* ================= THEME BUTTON ================= */}

    <Tooltip
      title={
        dark
          ? "Switch to Light Mode"
          : "Switch to Dark Mode"
      }
    >

      <IconButton

        onClick={toggleTheme}

        sx={{

          mr:2,

          width:46,

          height:46,

          borderRadius:"14px",

          bgcolor: dark
            ? "rgba(255,255,255,.06)"
            : "rgba(37,99,235,.08)",

          transition:".35s",

          "&:hover":{

            transform:"rotate(180deg)",

            bgcolor:"#2563EB",

            color:"#fff"

          }

        }}
      >

        {

          dark

            ? <Brightness7Rounded/>

            : <Brightness4Rounded/>

        }

      </IconButton>

    </Tooltip>
        {/* ================= NOTIFICATIONS ================= */}

    <Tooltip title="Notifications">

      <IconButton

        onClick={openNotification}

        sx={{

          mr:2,

          width:46,

          height:46,

          borderRadius:"14px",

          bgcolor: dark
            ? "rgba(255,255,255,.06)"
            : "rgba(37,99,235,.08)",

          transition:".35s",

          "&:hover":{

            bgcolor:"#2563EB",

            color:"#fff",

            transform:"translateY(-3px)"

          }

        }}

      >

        <Badge

          badgeContent={notifications.length}

          color="error"

          sx={{

            "& .MuiBadge-badge":{

              fontSize:11,

              fontWeight:700

            }

          }}

        >

          <NotificationsRounded/>

        </Badge>


      </IconButton>


    </Tooltip>


    {/* Notification Menu */}

    <Menu

      anchorEl={notificationAnchor}

      open={Boolean(notificationAnchor)}

      onClose={closeNotification}

      PaperProps={{

        sx:{

          width:340,

          mt:2,

          borderRadius:4,

          backdropFilter:"blur(20px)",

          background: dark

          ? "rgba(15,23,42,.95)"

          : "rgba(255,255,255,.95)",


          boxShadow:
          "0 20px 50px rgba(0,0,0,.15)"

        }

      }}

    >


      <Box

        sx={{

          px:2,

          py:1.5

        }}

      >

        <Typography

          fontWeight={800}

          fontSize={18}

        >

          Notifications 🔔

        </Typography>


        <Typography

          variant="caption"

          color="text.secondary"

        >

          Track your placement journey

        </Typography>


      </Box>


      <Divider/>


      {

        notifications.map((item,index)=>(


          <MenuItem

            key={index}

            onClick={()=>{

              navigate(item.path);

              closeNotification();

            }}


            sx={{

              mx:1,

              my:.5,

              borderRadius:3,

              py:1.3,


              transition:".3s",


              "&:hover":{

                bgcolor: dark

                ? "rgba(255,255,255,.08)"

                : "rgba(37,99,235,.08)",


                transform:"translateX(6px)"

              }


            }}

          >


            <ListItemIcon>

              {item.icon}

            </ListItemIcon>



            <Box>


              <Typography

                fontWeight={700}

              >

                {item.title}


              </Typography>



              <Typography

                variant="caption"

                color="text.secondary"

              >

                {item.subtitle}


              </Typography>


            </Box>



          </MenuItem>


        ))


      }


    </Menu>



    {/* ================= PROFILE ================= */}


    <Box

      onClick={openProfile}

      sx={{

        display:"flex",

        alignItems:"center",

        cursor:"pointer",

        px:1.2,

        py:.7,

        borderRadius:4,


        transition:".35s",


        "&:hover":{

          bgcolor:dark

          ? "rgba(255,255,255,.08)"

          : "rgba(37,99,235,.08)",


          transform:"translateY(-2px)"

        }


      }}

    >


      <Avatar

        sx={{

          width:46,

          height:46,


          background:

          "linear-gradient(135deg,#2563EB,#7C3AED)",


          fontWeight:900,


          boxShadow:

          "0 8px 20px rgba(37,99,235,.35)"

        }}

      >

        I

      </Avatar>



      <Box ml={1.5}>


        <Typography

          fontWeight={800}

          fontSize={15}

        >

          Ishita

        </Typography>


        <Typography

          variant="caption"

          color="text.secondary"

        >

          Java Full Stack Developer

        </Typography>


      </Box>



    </Box>



    {/* ================= PROFILE MENU ================= */}


    <Menu

      anchorEl={profileAnchor}

      open={Boolean(profileAnchor)}

      onClose={closeProfile}


      PaperProps={{

        sx:{

          width:250,

          mt:2,

          borderRadius:4,


          backdropFilter:"blur(20px)",


          background: dark

          ? "rgba(15,23,42,.95)"

          : "rgba(255,255,255,.95)",


          boxShadow:

          "0 20px 50px rgba(0,0,0,.18)"

        }

      }}

    >



      <MenuItem

        onClick={()=>{

          navigate("/profile");

          closeProfile();

        }}

        sx={{

          borderRadius:2,

          mx:1,

          my:.5

        }}

      >

        <ListItemIcon>

          <PersonRounded/>

        </ListItemIcon>


        My Profile


      </MenuItem>



      <MenuItem

        onClick={()=>{

          navigate("/settings");

          closeProfile();

        }}

        sx={{

          borderRadius:2,

          mx:1,

          my:.5

        }}

      >

        <ListItemIcon>

          <SettingsRounded/>

        </ListItemIcon>


        Settings


      </MenuItem>



      <Divider/>



      <MenuItem

        onClick={logout}


        sx={{

          color:"error.main",

          borderRadius:2,

          mx:1,

          my:.5

        }}

      >


        <ListItemIcon>

          <LogoutRounded

            color="error"

          />

        </ListItemIcon>


        Logout


      </MenuItem>


    </Menu>



  </Toolbar>


</AppBar>
);

}