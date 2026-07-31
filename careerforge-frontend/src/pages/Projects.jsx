import { useEffect, useState } from "react";

import projectService from "../services/projectService";


import {
    Box,
    Button,
    Card,
    CardContent,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    MenuItem,
    Typography,
    Avatar,
    IconButton,
    Chip
} from "@mui/material";


import {
    AddRounded,
    EditRounded,
    DeleteRounded,
    FolderRounded,
    AutoAwesomeRounded,
    GitHub
} from "@mui/icons-material";


import { motion } from "framer-motion";


import { useTheme } from "@mui/material/styles";





export default function Projects(){


const theme = useTheme();

const dark = theme.palette.mode==="dark";





const [projects,setProjects]=useState([]);

const [open,setOpen]=useState(false);

const [editingId,setEditingId]=useState(null);





const [form,setForm]=useState({

projectName:"",
description:"",
githubLink:"",
status:"PLANNING"

});








useEffect(()=>{

loadProjects();

},[]);







const loadProjects=async()=>{


try{


const response=await projectService.getAll();


setProjects(response.data);


}

catch(error){

console.error(error);

}


};








const handleOpen=()=>{


setEditingId(null);


setForm({

projectName:"",
description:"",
githubLink:"",
status:"PLANNING"

});


setOpen(true);


};








const handleClose=()=>{


setOpen(false);


};









const handleChange=(e)=>{


setForm({

...form,

[e.target.name]:e.target.value

});


};









const handleSave=async()=>{


try{


if(editingId===null)

await projectService.create(form);


else

await projectService.update(editingId,form);



loadProjects();


handleClose();


}

catch(error){

console.error(error);

alert("Unable to save project");

}


};








const handleEdit=(project)=>{


setEditingId(project.id);



setForm({

projectName:project.projectName,

description:project.description,

githubLink:project.githubLink,

status:project.status

});


setOpen(true);


};









const handleDelete=async(id)=>{


const confirmDelete=

window.confirm(

"Are you sure you want to delete this project?"

);



if(!confirmDelete)

return;



try{


await projectService.delete(id);


loadProjects();


}

catch(error){

console.error(error);

alert("Delete failed");

}


};









const statusColor=(status)=>{


if(status==="COMPLETED")

return "success";


if(status==="IN_PROGRESS")

return "warning";


return "info";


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

Projects 🚀

</Typography>





<Typography

color="text.secondary"

>

Manage your projects and development journey

</Typography>



</Box>







<Button

variant="contained"

startIcon={<AddRounded/>}

onClick={handleOpen}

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

Add Project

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

projects.map((project,index)=>(



<motion.div

key={project.id}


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

display="flex"

justifyContent="space-between"

>



<Avatar

sx={{


background:

"linear-gradient(135deg,#2563EB,#7C3AED)"

}}

>

<FolderRounded/>

</Avatar>







<Box>


<IconButton

color="primary"

onClick={()=>handleEdit(project)}

>

<EditRounded/>

</IconButton>






<IconButton

color="error"

onClick={()=>handleDelete(project.id)}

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

{project.projectName}

</Typography>







<Typography

color="text.secondary"

mt={2}

sx={{

minHeight:60

}}

>

{project.description}

</Typography>








<Chip

icon={<GitHub/>}

label="GitHub"

sx={{

mt:2

}}

/>







<Box

mt={2}

>


<Chip

label={project.status.replace("_"," ")}

color={statusColor(project.status)}

/>


</Box>







</CardContent>



</Card>




</motion.div>



))


}



</Box>













{

projects.length===0 &&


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

Start adding your projects 🚀

</Typography>



</Box>



}














{/* DIALOG */}



<Dialog

open={open}

onClose={handleClose}

fullWidth

maxWidth="sm"

>



<DialogTitle

fontWeight={800}

>

{

editingId===null

?

"Add Project"

:

"Edit Project"

}


</DialogTitle>






<DialogContent>




<TextField

margin="normal"

fullWidth

label="Project Name"

name="projectName"

value={form.projectName}

onChange={handleChange}

/>







<TextField

margin="normal"

fullWidth

multiline

rows={3}

label="Description"

name="description"

value={form.description}

onChange={handleChange}

/>







<TextField

margin="normal"

fullWidth

label="GitHub Link"

name="githubLink"

value={form.githubLink}

onChange={handleChange}

/>







<TextField

margin="normal"

fullWidth

select

label="Status"

name="status"

value={form.status}

onChange={handleChange}

>


<MenuItem value="PLANNING">

PLANNING

</MenuItem>


<MenuItem value="IN_PROGRESS">

IN_PROGRESS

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

onClick={handleClose}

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