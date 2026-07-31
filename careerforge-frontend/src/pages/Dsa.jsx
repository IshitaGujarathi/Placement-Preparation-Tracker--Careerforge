import { useEffect, useState } from "react";

import dsaService from "../services/dsaService";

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
    CodeRounded,
    CheckCircleRounded,
    PendingRounded,
    AutoAwesomeRounded,
} from "@mui/icons-material";


import { useTheme } from "@mui/material/styles";

import { motion } from "framer-motion";



export default function Dsa(){


const theme = useTheme();

const dark = theme.palette.mode==="dark";



const [problems,setProblems]=useState([]);

const [open,setOpen]=useState(false);

const [editingId,setEditingId]=useState(null);



const [form,setForm]=useState({

title:"",
platform:"",
difficulty:"EASY",
status:"NOT_STARTED"

});





useEffect(()=>{

loadProblems();

},[]);





const loadProblems=async()=>{

try{

const res=await dsaService.getAll();

setProblems(res.data);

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

title:"",
platform:"",
difficulty:"EASY",
status:"NOT_STARTED"

});


setEditingId(null);


};






const handleSave=async()=>{


try{


if(editingId===null)

await dsaService.create(form);


else

await dsaService.update(editingId,form);



await loadProblems();


setOpen(false);


resetForm();


}

catch(error){

console.error(error);

}


};







const handleEdit=(problem)=>{


setEditingId(problem.id);


setForm({

title:problem.title,

platform:problem.platform,

difficulty:problem.difficulty,

status:problem.status

});


setOpen(true);


};







const handleDelete=async(id)=>{


try{


await dsaService.delete(id);


loadProblems();


}

catch(error){

console.error(error);

}


};









const difficultyColor=(difficulty)=>{


if(difficulty==="EASY")
return "success";


if(difficulty==="MEDIUM")
return "warning";


return "error";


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

DSA Tracker 💻

</Typography>



<Typography

color="text.secondary"

>

Track your coding journey and interview preparation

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

Add Problem

</Button>


</Box>


</motion.div>









{/* PROBLEM CARDS */}



<Box


sx={{


display:"grid",

gridTemplateColumns:

"repeat(auto-fit,minmax(300px,1fr))",


gap:3


}}



>



{


problems.map((problem,index)=>(


<motion.div


key={problem.id}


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


<CodeRounded/>

</Avatar>





<Box>


<IconButton

color="primary"

onClick={()=>handleEdit(problem)}

>

<EditRounded/>

</IconButton>



<IconButton

color="error"

onClick={()=>handleDelete(problem.id)}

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

{problem.title}

</Typography>




<Chip

label={problem.platform}

sx={{

mt:2

}}

/>





<Box

sx={{

display:"flex",

gap:1,

mt:2

}}

>


<Chip

label={problem.difficulty}

color={difficultyColor(problem.difficulty)}

/>



<Chip

icon={

problem.status==="COMPLETED"

?

<CheckCircleRounded/>

:

<PendingRounded/>

}


label={problem.status.replace("_"," ")}


color={

problem.status==="COMPLETED"

?

"success"

:

"info"

}


/>



</Box>




</CardContent>


</Card>


</motion.div>


))


}


</Box>








{/* EMPTY */}



{

problems.length===0 &&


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

Start adding your DSA problems 🚀

</Typography>


</Box>


}











{/* ADD EDIT DIALOG */}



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

"Add DSA Problem"

:

"Edit DSA Problem"

}


</DialogTitle>





<DialogContent>



<TextField

fullWidth

margin="normal"

label="Problem Title"

name="title"

value={form.title}

onChange={handleChange}

/>




<TextField

fullWidth

margin="normal"

label="Platform"

name="platform"

value={form.platform}

onChange={handleChange}

/>




<TextField

select

fullWidth

margin="normal"

label="Difficulty"

name="difficulty"

value={form.difficulty}

onChange={handleChange}

>


<MenuItem value="EASY">
EASY
</MenuItem>


<MenuItem value="MEDIUM">
MEDIUM
</MenuItem>


<MenuItem value="HARD">
HARD
</MenuItem>


</TextField>





<TextField

select

fullWidth

margin="normal"

label="Status"

name="status"

value={form.status}

onChange={handleChange}

>


<MenuItem value="NOT_STARTED">
NOT STARTED
</MenuItem>


<MenuItem value="IN_PROGRESS">
IN PROGRESS
</MenuItem>


<MenuItem value="COMPLETED">
COMPLETED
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