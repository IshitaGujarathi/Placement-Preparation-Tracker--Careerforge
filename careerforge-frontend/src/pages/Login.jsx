import { useState } from "react";

import {
    Box,
    Button,
    Paper,
    TextField,
    Typography,
    InputAdornment,
    IconButton,
    Avatar,
} from "@mui/material";


import {
    Visibility,
    VisibilityOff,
    RocketLaunchRounded,
} from "@mui/icons-material";


import { Link, useNavigate } from "react-router-dom";

import authService from "../services/authService";

import { useAuth } from "../context/AuthContext";

import { useTheme } from "@mui/material/styles";

import { motion } from "framer-motion";



export default function Login() {


    const navigate = useNavigate();

    const { login } = useAuth();

    const theme = useTheme();

    const dark = theme.palette.mode === "dark";



    const [showPassword,setShowPassword]=useState(false);



    const [form,setForm]=useState({

        email:"",
        password:""

    });




    const handleChange=(e)=>{


        setForm({

            ...form,

            [e.target.name]:e.target.value

        });


    };





    const handleSubmit=async(e)=>{


        e.preventDefault();


        try{


            const res=await authService.login(form);


            login(res.data.token);


            alert(res.data.message);


            navigate("/dashboard");


        }

        catch(err){


            alert(

                err.response?.data?.message ||

                "Login Failed"

            );


        }


    };






    return (



<Box


sx={{


minHeight:"100vh",


display:"flex",


justifyContent:"center",


alignItems:"center",


p:3,



background:

dark

?

"linear-gradient(135deg,#020617,#1E1B4B,#0F172A)"

:

"linear-gradient(135deg,#EFF6FF,#EEF2FF,#FDF4FF)",



transition:"all .6s"


}}


>



<motion.div


initial={{

opacity:0,

y:40

}}


animate={{

opacity:1,

y:0

}}


transition={{

duration:.6

}}



>



<Paper


elevation={0}


sx={{


width:420,


maxWidth:"100%",


p:5,


borderRadius:6,



background:

dark

?

"rgba(30,41,59,.75)"

:

"rgba(255,255,255,.85)",



backdropFilter:"blur(25px)",



border:"1px solid",

borderColor:

dark

?

"rgba(255,255,255,.1)"

:

"rgba(0,0,0,.08)",



boxShadow:

"0 25px 60px rgba(0,0,0,.2)"

}}

>





{/* LOGO */}



<Box


sx={{


display:"flex",

flexDirection:"column",

alignItems:"center",

mb:4


}}



>


<Avatar


sx={{


width:75,

height:75,


mb:2,


background:

"linear-gradient(135deg,#2563EB,#7C3AED,#EC4899)",



boxShadow:

"0 15px 40px rgba(124,58,237,.5)"

}}



>


<RocketLaunchRounded

sx={{fontSize:40}}

/>


</Avatar>






<Typography


variant="h4"


fontWeight={900}


sx={{


background:

"linear-gradient(90deg,#2563EB,#7C3AED,#EC4899)",


WebkitBackgroundClip:"text",


WebkitTextFillColor:"transparent"


}}

>

CareerForge

</Typography>




<Typography

color="text.secondary"

mt={1}

>

AI Placement Tracker

</Typography>



</Box>







<Typography


variant="h5"


fontWeight={800}


mb={3}


>

Welcome Back 👋

</Typography>








<form onSubmit={handleSubmit}>



<TextField


fullWidth


margin="normal"


label="Email"


name="email"


value={form.email}


onChange={handleChange}



sx={{


"& .MuiOutlinedInput-root":{


borderRadius:3

}


}}


/>







<TextField


fullWidth


margin="normal"


type={showPassword?"text":"password"}


label="Password"


name="password"


value={form.password}


onChange={handleChange}



sx={{


"& .MuiOutlinedInput-root":{


borderRadius:3

}


}}



InputProps={{


endAdornment:(


<InputAdornment position="end">


<IconButton


onClick={()=>setShowPassword(!showPassword)}

edge="end"

>


{

showPassword

?

<VisibilityOff/>

:

<Visibility/>

}


</IconButton>


</InputAdornment>


)


}}



/>








<Button


type="submit"


fullWidth


variant="contained"


sx={{



mt:4,


height:55,


borderRadius:4,


fontSize:16,


fontWeight:800,



background:

"linear-gradient(135deg,#2563EB,#7C3AED)",



boxShadow:

"0 12px 35px rgba(124,58,237,.45)",



transition:".3s",



"&:hover":{


transform:"translateY(-3px)",



boxShadow:

"0 18px 45px rgba(124,58,237,.6)"

}



}}

>


Login 🚀

</Button>



</form>









<Typography


textAlign="center"


mt={4}


color="text.secondary"


>



Don't have an account?


<Box

component={Link}

to="/register"


sx={{


ml:1,


fontWeight:700,


color:"#7C3AED",


textDecoration:"none"


}}

>

Register

</Box>



</Typography>





</Paper>

</motion.div>

</Box>
    );
}