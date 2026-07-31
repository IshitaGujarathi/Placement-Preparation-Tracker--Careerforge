import {
  Drawer,
  Toolbar,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Box,
} from "@mui/material";

import {
  Dashboard,
  Folder,
  Code,
  Work,
  MenuBook,
  WorkspacePremium,
  Person,
  SmartToy,
  AutoAwesome,
} from "@mui/icons-material";

import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

import { useEffect, useState } from "react";


const drawerWidth = 260;


const menus = [
  { text:"Dashboard", icon:<Dashboard/>, path:"/dashboard" },
  { text:"Projects", icon:<Folder/>, path:"/projects" },
  { text:"DSA", icon:<Code/>, path:"/dsa" },
  { text:"Interviews", icon:<Work/>, path:"/interviews" },
  { text:"Study Logs", icon:<MenuBook/>, path:"/studylogs" },
  { text:"Certifications", icon:<WorkspacePremium/>, path:"/certifications" },
  { text:"Profile", icon:<Person/>, path:"/profile" },
  { text:"AI Assistant", icon:<SmartToy/>, path:"/ai" },
];



export default function Sidebar({mode}){


const dark = mode==="dark";


// animation state

const [animate,setAnimate]=useState(false);


useEffect(()=>{

setAnimate(true);

const timer=setTimeout(()=>{

setAnimate(false);

},600);


return ()=>clearTimeout(timer);


},[dark]);



return (

<Drawer

variant="permanent"


sx={{


width:drawerWidth,

flexShrink:0,



"& .MuiDrawer-paper":{


width:drawerWidth,



/*
LIGHT THEME
MAIN SCREEN WHITE
SIDEBAR DARK

DARK THEME
MAIN SCREEN DARK
SIDEBAR LIGHT
*/


background: dark

?

"linear-gradient(180deg,#FFFFFF,#F1F5F9,#E0E7FF)"

:

"linear-gradient(180deg,#020617,#111827,#1E1B4B)",



color: dark

?

"#0F172A"

:

"#F8FAFC",



backdropFilter:"blur(25px)",



borderRight:

dark

?

"1px solid rgba(15,23,42,.08)"

:

"1px solid rgba(255,255,255,.12)",



boxShadow:

dark

?

"8px 0 35px rgba(0,0,0,.12)"

:

"8px 0 45px rgba(0,0,0,.45)",



transition:

"background 0.6s ease,color 0.6s ease,box-shadow .6s ease",



animation:

animate

?

"themeChange .6s ease"

:

"none",



"@keyframes themeChange":{

"0%":{

opacity:.4,

transform:"translateX(-10px)"

},

"100%":{

opacity:1,

transform:"translateX(0)"

}

}



}

}}

>


<Toolbar/>




{/* LOGO */}


<Box sx={{p:3}}>


<Box

sx={{

display:"flex",

alignItems:"center",

gap:1.5

}}

>


<motion.div

animate={{

rotate:animate ? 360:0

}}

transition={{

duration:.6

}}

>


<Box

sx={{

width:48,

height:48,

borderRadius:3,


display:"flex",

alignItems:"center",

justifyContent:"center",


background:

"linear-gradient(135deg,#2563EB,#7C3AED,#EC4899)",



boxShadow:

"0 10px 30px rgba(124,58,237,.45)"

}}

>


<AutoAwesome

sx={{

color:"#fff",

fontSize:28

}}

/>


</Box>


</motion.div>



<Box>


<Typography

variant="h5"

sx={{

fontWeight:900,

letterSpacing:1,


background:

"linear-gradient(90deg,#2563EB,#7C3AED,#EC4899)",


WebkitBackgroundClip:"text",

WebkitTextFillColor:"transparent"

}}

>

CareerForge

</Typography>



<Typography

sx={{

fontSize:12,

fontWeight:600,

letterSpacing:1.5,


color:

dark

?

"#64748B"

:

"#CBD5E1"

}}

>

AI Placement Tracker

</Typography>


</Box>


</Box>


</Box>





{/* MENU */}


<List sx={{px:2}}>


{

menus.map((item,index)=>(


<motion.div

key={item.text}


initial={{

opacity:0,

x:-30

}}


animate={{

opacity:1,

x:0

}}


transition={{

delay:index*.08,

duration:.4

}}



whileHover={{

x:6

}}



>


<ListItemButton


component={NavLink}

to={item.path}



sx={{


borderRadius:3,

mb:1,


transition:"all .35s",




color:

dark

?

"#334155"

:

"#E2E8F0",




"& .MuiListItemIcon-root":{


minWidth:42,


color:

dark

?

"#475569"

:

"#A5B4FC",


transition:".3s"

},




"&.active":{


background:

"linear-gradient(135deg,#2563EB,#7C3AED)",



color:"#fff",



boxShadow:

"0 10px 30px rgba(124,58,237,.5)",




"& .MuiListItemIcon-root":{

color:"#fff"

}

},




"&:hover":{


background:

dark

?

"rgba(37,99,235,.12)"

:

"rgba(255,255,255,.12)",




"& .MuiListItemIcon-root":{

transform:"scale(1.2)",

color:"#60A5FA"

}


}



}}

>


<ListItemIcon>

{item.icon}

</ListItemIcon>



<ListItemText

primary={item.text}

primaryTypographyProps={{

fontWeight:600,

fontSize:15

}}

/>


</ListItemButton>


</motion.div>


))


}


</List>


</Drawer>


);

}