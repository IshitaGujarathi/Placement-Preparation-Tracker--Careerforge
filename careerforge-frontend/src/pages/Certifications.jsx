import { useEffect, useState } from "react";

import certificationService from "../services/certificationService";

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
  Chip,
} from "@mui/material";


import {
  AddRounded,
  EditRounded,
  DeleteRounded,
  WorkspacePremiumRounded,
  OpenInNewRounded,
} from "@mui/icons-material";


import { useTheme } from "@mui/material/styles";

import { motion } from "framer-motion";



export default function Certifications(){


const theme = useTheme();

const dark = theme.palette.mode==="dark";



const [certifications,setCertifications]=useState([]);

const [open,setOpen]=useState(false);

const [editingId,setEditingId]=useState(null);



const [form,setForm]=useState({

certificateName:"",
organization:"",
completionDate:"",
certificateUrl:""

});




useEffect(()=>{

loadCertifications();

},[]);





const loadCertifications=async()=>{


try{


const response=await certificationService.getAll();

setCertifications(response.data);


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

certificateName:"",
organization:"",
completionDate:"",
certificateUrl:""

});


setEditingId(null);


};






const handleSave=async()=>{


try{


if(editingId===null){

await certificationService.create(form);

}

else{

await certificationService.update(
editingId,
form
);

}



await loadCertifications();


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

certificateName:item.certificateName,

organization:item.organization,

completionDate:item.completionDate,

certificateUrl:item.certificateUrl

});


setOpen(true);


};







const handleDelete=async(id)=>{


try{


await certificationService.delete(id);

loadCertifications();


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

Certifications 🏆

</Typography>



<Typography

color="text.secondary"

>

Showcase your achievements and skills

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


borderRadius:4,


px:3,


height:48,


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


Add Certification


</Button>



</Box>


</motion.div>







{/* CERTIFICATE CARDS */}



<Box

sx={{

display:"grid",

gridTemplateColumns:

"repeat(auto-fit,minmax(280px,1fr))",

gap:3

}}

>


{

certifications.map((item,index)=>(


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


height:"100%",


borderRadius:5,



background:

dark

?

"rgba(30,41,59,.75)"

:

"rgba(255,255,255,.85)",



backdropFilter:"blur(20px)",



border:"1px solid",

borderColor:

dark

?

"rgba(255,255,255,.08)"

:

"rgba(0,0,0,.08)",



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


<WorkspacePremiumRounded

color="warning"

sx={{

fontSize:40

}}

/>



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

fontWeight={800}

mt={2}

>


{item.certificateName}


</Typography>



<Chip

label={item.organization}

sx={{

mt:2

}}

/>



<Typography

mt={2}

color="text.secondary"

>


Completed:

{" "}

{item.completionDate}


</Typography>




{

item.certificateUrl &&


<Button

fullWidth

endIcon={<OpenInNewRounded/>}


href={item.certificateUrl}

target="_blank"



sx={{

mt:3,

borderRadius:3

}}

>


View Certificate


</Button>


}



</CardContent>



</Card>


</motion.div>


))


}


</Box>









{/* EMPTY STATE */}


{

certifications.length===0 &&


<Box

sx={{

textAlign:"center",

mt:8

}}

>


<WorkspacePremiumRounded

sx={{

fontSize:70,

color:"text.secondary"

}}

/>


<Typography

variant="h6"

mt={2}

>

No certifications added yet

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

"Add Certification"

:

"Edit Certification"

}


</DialogTitle>




<DialogContent>



<TextField

fullWidth

margin="normal"

label="Certificate Name"

name="certificateName"

value={form.certificateName}

onChange={handleChange}

/>




<TextField

fullWidth

margin="normal"

label="Organization"

name="organization"

value={form.organization}

onChange={handleChange}

/>




<TextField

fullWidth

margin="normal"

type="date"

label="Completion Date"

name="completionDate"

value={form.completionDate}

onChange={handleChange}


InputLabelProps={{

shrink:true

}}


/>



<TextField

fullWidth

margin="normal"

label="Certificate URL"

name="certificateUrl"

value={form.certificateUrl}

onChange={handleChange}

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