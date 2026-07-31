import { useEffect, useState } from "react";

import interviewService from "../services/interviewService";

import {
    Box,
    Button,
    Card,
    CardContent,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    MenuItem,
    TextField,
    Typography,
    Chip,
    IconButton,
    Avatar,
} from "@mui/material";


import {
    AddRounded,
    EditRounded,
    DeleteRounded,
    WorkRounded,
    CalendarMonthRounded,
    CheckCircleRounded,
    CancelRounded,
    HourglassTopRounded,
    AutoAwesomeRounded,
} from "@mui/icons-material";


import { useTheme } from "@mui/material/styles";

import { motion } from "framer-motion";



export default function Interviews(){


const theme = useTheme();

const dark = theme.palette.mode==="dark";



const [interviews,setInterviews]=useState([]);

const [open,setOpen]=useState(false);

const [editingId,setEditingId]=useState(null);



const [form,setForm]=useState({

company:"",
role:"",
interviewDate:"",
result:"Pending"

});





useEffect(()=>{

loadInterviews();

},[]);





const loadInterviews=async()=>{


try{


const res=await interviewService.getAll();

setInterviews(res.data);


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

company:"",
role:"",
interviewDate:"",
result:"Pending"

});


setEditingId(null);


};






const handleSave=async()=>{


try{


if(editingId===null)

await interviewService.create(form);


else

await interviewService.update(editingId,form);



await loadInterviews();


setOpen(false);


resetForm();


}

catch(error){

console.error(error);

}


};







const handleEdit=(item)=>{


setEditingId(item.id);


setForm({

company:item.company,

role:item.role,

interviewDate:item.interviewDate,

result:item.result

});


setOpen(true);


};








const handleDelete=async(id)=>{


try{


await interviewService.delete(id);


loadInterviews();


}

catch(error){

console.error(error);

}


};








const resultColor=(result)=>{


if(result==="Selected")

return "success";


if(result==="Rejected")

return "error";


return "warning";


};




const resultIcon=(result)=>{


if(result==="Selected")

return <CheckCircleRounded/>;


if(result==="Rejected")

return <CancelRounded/>;


return <HourglassTopRounded/>;


};







return(


<Box

sx={{

p:4

}}

>





{/* HEADER */}



<motion.div

initial={{opacity:0,y:-25}}

animate={{opacity:1,y:0}}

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

Interview Tracker 🎯

</Typography>



<Typography

color="text.secondary"

>

Track your placement journey and interview progress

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


Add Interview


</Button>


</Box>


</motion.div>









{/* INTERVIEW CARDS */}




<Box

sx={{

display:"grid",

gridTemplateColumns:

"repeat(auto-fit,minmax(300px,1fr))",

gap:3

}}

>



{


interviews.map((item,index)=>(



<motion.div


key={item.id}



initial={{

opacity:0,

y:30

}}


animate={{

opacity:1,

y:0

}}


transition={{

delay:index*.1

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


<WorkRounded/>

</Avatar>




<Box>


<IconButton

color="primary"

onClick={()=>handleEdit(item)}

>

<EditRounded/>

</IconButton>




<IconButton

color="error"

onClick={()=>handleDelete(item.id)}

>

<DeleteRounded/>

</IconButton>


</Box>



</Box>







<Typography

variant="h6"

fontWeight={900}

mt={3}

>

{item.company}

</Typography>




<Typography

color="text.secondary"

mt={1}

>

{item.role}

</Typography>






<Box

sx={{

display:"flex",

alignItems:"center",

gap:1,

mt:2

}}

>


<CalendarMonthRounded

fontSize="small"

color="primary"

/>


<Typography>

{item.interviewDate}

</Typography>


</Box>






<Chip


sx={{mt:3}}


icon={resultIcon(item.result)}


label={item.result}


color={resultColor(item.result)}


/>





</CardContent>


</Card>


</motion.div>


))


}



</Box>








{/* EMPTY STATE */}



{

interviews.length===0 &&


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

No interviews tracked yet 🚀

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

"Add Interview"

:

"Edit Interview"

}

</DialogTitle>





<DialogContent>



<TextField

fullWidth

margin="normal"

label="Company"

name="company"

value={form.company}

onChange={handleChange}

/>




<TextField

fullWidth

margin="normal"

label="Role"

name="role"

value={form.role}

onChange={handleChange}

/>




<TextField

fullWidth

margin="normal"

type="date"

label="Interview Date"

name="interviewDate"

value={form.interviewDate}

onChange={handleChange}


InputLabelProps={{

shrink:true

}}


/>





<TextField

select

fullWidth

margin="normal"

label="Result"

name="result"

value={form.result}

onChange={handleChange}

>



<MenuItem value="Pending">

Pending

</MenuItem>



<MenuItem value="Selected">

Selected

</MenuItem>



<MenuItem value="Rejected">

Rejected

</MenuItem>



</TextField>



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