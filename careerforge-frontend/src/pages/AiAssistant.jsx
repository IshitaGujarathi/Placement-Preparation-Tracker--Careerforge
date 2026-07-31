import { useState } from "react";
import aiService from "../services/aiServices";

import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Paper,
  TextField,
  Typography,
  Avatar,
  Chip,
} from "@mui/material";

import {
  SmartToyRounded,
  SendRounded,
  AutoAwesomeRounded,
  CodeRounded,
  WorkRounded,
  SchoolRounded,
  StorageRounded,
} from "@mui/icons-material";

import { useTheme } from "@mui/material/styles";

import { motion } from "framer-motion";


function AiAssistant() {


  const theme = useTheme();

  const dark = theme.palette.mode === "dark";


  const [message,setMessage] = useState("");

  const [response,setResponse] = useState("");

  const [loading,setLoading] = useState(false);



  const askAI = async()=>{


    if(!message.trim()) return;


    setLoading(true);


    try{

      const res = await aiService.askAI(message);
      setResponse(res.response);
    }


    catch(err){
      console.error(err);
      if(err.response){


        setResponse(

          err.response.data.response ||

          JSON.stringify(err.response.data)

        );


      }

      else{


        setResponse(err.message);


      }


    }


    setLoading(false);


  };



  return (


<Box


sx={{


p:4,


minHeight:"100vh"



}}



>


{/* HEADER */}


<motion.div

initial={{opacity:0,y:-30}}

animate={{opacity:1,y:0}}

transition={{duration:.6}}

>


<Box

sx={{

display:"flex",

alignItems:"center",

gap:2,

mb:4

}}

>


<Avatar

sx={{

width:70,

height:70,


background:

"linear-gradient(135deg,#2563EB,#7C3AED,#EC4899)",


boxShadow:

"0 15px 35px rgba(124,58,237,.45)"

}}

>


<SmartToyRounded

sx={{

fontSize:40

}}

/>


</Avatar>



<Box>


<Typography

variant="h4"

fontWeight={900}

sx={{

background:

"linear-gradient(90deg,#2563EB,#7C3AED,#EC4899)",


WebkitBackgroundClip:"text",

WebkitTextFillColor:"transparent",

}}

>

CareerForge AI Assistant

</Typography>



<Typography

color="text.secondary"

>

Your intelligent placement preparation partner 🚀

</Typography>



</Box>


</Box>


</motion.div>





{/* AI TOPICS */}


<Box

sx={{

display:"flex",

gap:1,

flexWrap:"wrap",

mb:3

}}

>


<Chip

icon={<CodeRounded/>}

label="Java & DSA"

color="primary"

/>


<Chip

icon={<WorkRounded/>}

label="Interview Prep"

/>


<Chip

icon={<SchoolRounded/>}

label="Placement"

/>


<Chip

icon={<StorageRounded/>}

label="SQL"

/>


</Box>







{/* INPUT CARD */}



<motion.div

initial={{opacity:0,scale:.95}}

animate={{opacity:1,scale:1}}

transition={{duration:.5}}

>


<Card


sx={{


borderRadius:5,



background:

dark

?

"rgba(30,41,59,.75)"

:

"rgba(255,255,255,.9)",



backdropFilter:"blur(20px)",



border:"1px solid",


borderColor:

dark

?

"rgba(255,255,255,.08)"

:

"rgba(0,0,0,.08)",



boxShadow:

"0 20px 50px rgba(0,0,0,.12)"

}}



>



<CardContent

sx={{p:4}}

>



<Box

sx={{

display:"flex",

alignItems:"center",

gap:1,

mb:2

}}

>


<AutoAwesomeRounded

color="primary"

/>


<Typography

variant="h6"

fontWeight={800}

>

Ask CareerForge AI

</Typography>


</Box>



<TextField


fullWidth


multiline


rows={6}


placeholder="Ask your question here..."


value={message}


onChange={(e)=>setMessage(e.target.value)}



sx={{


"& .MuiOutlinedInput-root":{


borderRadius:4,


background:

dark

?

"rgba(255,255,255,.05)"

:

"#F8FAFC",



transition:".3s",



"&:hover":{


boxShadow:

"0 0 25px rgba(37,99,235,.25)"

}


}



}}



/>




<Button


fullWidth


variant="contained"


onClick={askAI}


endIcon={<SendRounded/>}



sx={{


mt:3,


height:55,


borderRadius:4,


fontSize:16,


fontWeight:700,



background:

"linear-gradient(135deg,#2563EB,#7C3AED)",



boxShadow:

"0 12px 35px rgba(124,58,237,.45)",



"&:hover":{


transform:"translateY(-3px)",



boxShadow:

"0 18px 45px rgba(124,58,237,.6)"

},


transition:".3s"


}}


>


Ask AI


</Button>



</CardContent>


</Card>


</motion.div>







{/* LOADING */}



{

loading &&

(


<motion.div

initial={{opacity:0}}

animate={{opacity:1}}

>


<Box

sx={{

mt:5,

textAlign:"center"

}}

>


<CircularProgress

size={45}

/>



<Typography

mt={2}

fontWeight={700}

>


AI is analyzing your question...


</Typography>



</Box>


</motion.div>


)

}







{/* RESPONSE */}



{

!loading && response &&

(


<motion.div

initial={{opacity:0,y:40}}

animate={{opacity:1,y:0}}

transition={{duration:.5}}

>



<Paper


sx={{


mt:5,


p:4,


borderRadius:5,



background:

dark

?

"linear-gradient(135deg,#1E293B,#312E81)"

:

"linear-gradient(135deg,#EFF6FF,#F5F3FF)",



border:"1px solid",

borderColor:"divider",



boxShadow:

"0 20px 50px rgba(0,0,0,.15)"


}}

>



<Box

sx={{

display:"flex",

alignItems:"center",

gap:1.5,

mb:3

}}

>


<SmartToyRounded

color="primary"

/>



<Typography

variant="h5"

fontWeight={900}

>

AI Response

</Typography>


</Box>




<Typography

sx={{

whiteSpace:"pre-wrap",

lineHeight:2,

fontSize:16

}}


>

{response}


</Typography>



</Paper>



</motion.div>


)


}



</Box>


  );

}


export default AiAssistant;