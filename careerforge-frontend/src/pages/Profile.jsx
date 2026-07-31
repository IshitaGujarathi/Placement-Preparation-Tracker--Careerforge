import { useEffect, useState } from "react";

import {
    Box,
    Button,
    Card,
    CardContent,
    Grid,
    TextField,
    Typography,
    Avatar,
    IconButton,
    MenuItem,
    Snackbar,
    Alert
} from "@mui/material";


import {
    AddRounded,
    DeleteRounded
} from "@mui/icons-material";


import { motion } from "framer-motion";

import { useTheme } from "@mui/material/styles";

import profileService from "../services/profileService";



export default function Profile(){


const theme = useTheme();

const dark = theme.palette.mode==="dark";



const platforms=[

    "GitHub",
    "LinkedIn",
    "LeetCode",
    "HackerRank",
    "CodeChef",
    "Codeforces",
    "Portfolio",
    "Twitter",
    "Medium"

];



const [profile,setProfile]=useState({

    fullName:"",
    email:"",
    college:"",
    branch:"",
    graduationYear:"",

    socialLinks:[

        {
            platform:"GitHub",
            url:""
        }

    ]

});



const [message,setMessage]=useState("");





useEffect(()=>{

    loadProfile();

},[]);






const loadProfile=async()=>{


try{


const res=await profileService.getProfile();


setProfile({

    ...res.data,

    socialLinks:
    res.data.socialLinks?.length
    ?
    res.data.socialLinks
    :
    [
        {
            platform:"GitHub",
            url:""
        }
    ]

});


}

catch(error){

console.log(error);

}



};









const handleChange=(e)=>{


setProfile({

    ...profile,

    [e.target.name]:e.target.value

});


};









const handleSocialChange=(index,field,value)=>{


const updated=[...profile.socialLinks];


updated[index][field]=value;



setProfile({

    ...profile,

    socialLinks:updated

});


};









const addSocial=()=>{


const usedPlatforms=
profile.socialLinks.map(
item=>item.platform
);



const available =
platforms.find(
item=>!usedPlatforms.includes(item)
);



if(!available){

setMessage(
"All platforms already added"
);

return;

}



setProfile({

...profile,


socialLinks:[

...profile.socialLinks,


{

platform:available,

url:""

}

]


});


};









const removeSocial=(index)=>{


const updated=
profile.socialLinks.filter(

(_,i)=>i!==index

);



setProfile({

...profile,

socialLinks:updated

});


};









const saveProfile=async()=>{


try{


await profileService.update(profile);


setMessage(
"Profile Updated Successfully 🚀"
);



}

catch(error){


console.log(error);


setMessage(
"Profile Update Failed"
);


}



};









return(


<Box p={4}>


<motion.div

initial={{
opacity:0,
y:30
}}

animate={{
opacity:1,
y:0
}}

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

width:65,

height:65,

fontSize:30,

fontWeight:900,


background:

"linear-gradient(135deg,#2563EB,#7C3AED,#EC4899)",



boxShadow:

"0 12px 30px rgba(124,58,237,.35)"

}}

>

I

</Avatar>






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

My Profile 🚀

</Typography>





<Typography

color="text.secondary"

>

Manage your developer identity and coding journey

</Typography>



</Box>



</Box>

<Card

sx={{


borderRadius:5,


background:

dark

?

"rgba(30,41,59,.85)"

:

"rgba(255,255,255,.9)",


backdropFilter:"blur(20px)"


}}

>



<CardContent>






<Box

display="flex"

justifyContent="center"

mb={4}

>


<Avatar

sx={{

width:130,

height:130,

fontSize:45,

background:
"linear-gradient(135deg,#2563EB,#7C3AED)"

}}

>


{

profile.fullName
?
profile.fullName.charAt(0)
:
"I"

}


</Avatar>


</Box>









<Grid container spacing={3}>


{


[

["fullName","Full Name"],

["email","Email"],

["college","College"],

["branch","Branch"],

["graduationYear","Graduation Year"]


].map(([name,label])=>(


<Grid

item

xs={12}

md={6}

key={name}

>


<TextField

fullWidth

label={label}

name={name}

value={profile[name] || ""}

onChange={handleChange}

/>


</Grid>


))


}



</Grid>









<Typography

variant="h5"

fontWeight="bold"

mt={5}

mb={3}

>

Coding Profiles 💻

</Typography>








{

profile.socialLinks.map(
(social,index)=>(


<Box

key={index}

display="flex"

gap={2}

mb={2}

>



<TextField

select

sx={{
width:200
}}

label="Platform"

value={social.platform}

onChange={(e)=>

handleSocialChange(

index,

"platform",

e.target.value

)

}

>



{

platforms.map(
(platform)=>(

<MenuItem

key={platform}

value={platform}

disabled={

profile.socialLinks.some(

(item,i)=>

item.platform===platform
&&
i!==index

)

}

>

{platform}

</MenuItem>

)

)

}


</TextField>







<TextField

fullWidth

label="Profile URL"

value={social.url}

onChange={(e)=>

handleSocialChange(

index,

"url",

e.target.value

)

}

/>








<IconButton

color="error"

onClick={()=>removeSocial(index)}

>

<DeleteRounded/>

</IconButton>





</Box>


)

)



}







<Button

startIcon={<AddRounded/>}

onClick={addSocial}

sx={{
mb:3
}}

>

Add Account

</Button>









<Box>

<Button

variant="contained"

onClick={saveProfile}


sx={{

px:4,

py:1.5,

borderRadius:3,


background:

"linear-gradient(135deg,#2563EB,#7C3AED)"

}}

>

Save Profile

</Button>

</Box>





</CardContent>


</Card>


</motion.div>








<Snackbar

open={Boolean(message)}

autoHideDuration={3000}

onClose={()=>setMessage("")}

>


<Alert severity="success">

{message}

</Alert>


</Snackbar>




</Box>


);


}