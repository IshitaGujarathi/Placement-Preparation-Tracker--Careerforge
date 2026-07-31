import { useEffect, useState } from "react";

import studyLogService from "../services/studyLogService";


import {
    Box,
    Button,
    Card,
    CardContent,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    TextField,
    Typography,
    IconButton,
    Avatar,
    Chip
} from "@mui/material";


import {
    AddRounded,
    EditRounded,
    DeleteRounded,
    MenuBookRounded,
    AccessTimeRounded,
    AutoAwesomeRounded
} from "@mui/icons-material";


import { useTheme } from "@mui/material/styles";

import { motion } from "framer-motion";





export default function StudyLogs(){


const theme = useTheme();

const dark = theme.palette.mode==="dark";



const [logs,setLogs]=useState([]);

const [open,setOpen]=useState(false);

const [editingId,setEditingId]=useState(null);





const [form,setForm]=useState({

subject:"",
hoursStudied:"",
studyDate:""

});







useEffect(()=>{

loadLogs();

},[]);







const loadLogs=async()=>{


try{


const res = await studyLogService.getAll();

setLogs(res.data);


}

catch(error){

console.error(error);

}


};








const handleChange=(e)=>{


setForm({

...form,

[e.target.name]:e.target.value

});


};








const resetForm=()=>{


setForm({

subject:"",
hoursStudied:"",
studyDate:""

});


setEditingId(null);


};









const handleSave=async()=>{


try{


if(editingId===null)

{

await studyLogService.create(form);

}

else

{

await studyLogService.update(editingId,form);

}




await loadLogs();


setOpen(false);


resetForm();


}

catch(error){

console.error(error);

}


};









const handleEdit=(log)=>{


setEditingId(log.id);


setForm({

subject:log.subject,

hoursStudied:log.hoursStudied,

studyDate:log.studyDate

});


setOpen(true);


};









const handleDelete=async(id)=>{


try{


await studyLogService.delete(id);


loadLogs();


}

catch(error){

console.error(error);

}


};









return(


<Box

sx={{

p:4

}}

>





{/* HEADER */}



<motion.div

initial={{

opacity:0,

y:-25

}}

animate={{

opacity:1,

y:0

}}

>


<Box

sx={{

display:"flex",

justifyContent:"space-between",

alignItems:"center",

mb:4

}}

>


<Box>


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

Study Logs 📚

</Typography>



<Typography

color="text.secondary"

>

Track your daily learning progress and consistency

</Typography>



</Box>







<Button

variant="contained"

startIcon={<AddRounded/>}

onClick={()=>{

resetForm();

setOpen(true);

}}

sx={{


height:48,

px:3,

borderRadius:4,

fontWeight:700,


background:

"linear-gradient(135deg,#2563EB,#7C3AED)",



boxShadow:

"0 10px 30px rgba(124,58,237,.4)",



"&:hover":{

transform:"translateY(-3px)"

},


transition:".3s"

}}

>

Add Study Log

</Button>



</Box>


</motion.div>









{/* CARDS */}



<Box

sx={{


display:"grid",

gridTemplateColumns:

"repeat(auto-fit,minmax(300px,1fr))",


gap:3


}}

>


{


logs.map((log,index)=>(



<motion.div

key={log.id}


initial={{

opacity:0,

y:30

}}


animate={{

opacity:1,

y:0

}}


transition={{

delay:index*0.1

}}


whileHover={{

y:-8

}}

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

borderColor:"divider",



boxShadow:

"0 20px 45px rgba(0,0,0,.12)"

}}



>



<CardContent>





<Box

sx={{

display:"flex",

justifyContent:"space-between"

}}

>



<Avatar

sx={{


background:

"linear-gradient(135deg,#2563EB,#7C3AED)"


}}

>


<MenuBookRounded/>


</Avatar>







<Box>


<IconButton

color="primary"

onClick={()=>handleEdit(log)}

>

<EditRounded/>

</IconButton>





<IconButton

color="error"

onClick={()=>handleDelete(log.id)}

>

<DeleteRounded/>

</IconButton>



</Box>



</Box>









<Typography

variant="h6"

fontWeight={800}

mt={3}

>

{log.subject}

</Typography>







<Box

sx={{

display:"flex",

gap:1,

mt:2,

flexWrap:"wrap"

}}

>



<Chip

icon={<AccessTimeRounded/>}

label={`${log.hoursStudied} Hours`}

color="primary"

/>




<Chip

label={log.studyDate}

color="success"

/>



</Box>







</CardContent>



</Card>




</motion.div>



))


}



</Box>













{/* EMPTY STATE */}



{

logs.length===0 &&


<Box

sx={{

textAlign:"center",

mt:8

}}

>


<AutoAwesomeRounded

sx={{

fontSize:70,

color:"text.secondary"

}}

/>




<Typography

variant="h6"

mt={2}

>

Start tracking your study journey 🚀

</Typography>


</Box>


}















{/* DIALOG */}



<Dialog

open={open}

onClose={()=>setOpen(false)}

fullWidth

maxWidth="sm"

>



<DialogTitle

fontWeight={800}

>


{

editingId===null

?

"Add Study Log"

:

"Edit Study Log"

}


</DialogTitle>







<DialogContent>





<TextField

fullWidth

margin="normal"

label="Subject"

name="subject"

value={form.subject}

onChange={handleChange}

/>







<TextField

fullWidth

margin="normal"

label="Hours Studied"

name="hoursStudied"

type="number"

value={form.hoursStudied}

onChange={handleChange}

/>







<TextField

fullWidth

margin="normal"

type="date"

label="Study Date"

name="studyDate"

value={form.studyDate}

onChange={handleChange}


InputLabelProps={{

shrink:true

}}


/>







</DialogContent>









<DialogActions

sx={{p:3}}

>



<Button

onClick={()=>setOpen(false)}

>

Cancel

</Button>





<Button

variant="contained"

onClick={handleSave}

sx={{

borderRadius:3

}}
>
Save
</Button>

</DialogActions>

</Dialog>

</Box>
);

}