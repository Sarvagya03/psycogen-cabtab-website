"use client"

import { useState } from "react"
import { medicines } from "../../lib/medicines"

export default function Admin(){

const[name,setName]=useState("")
const[composition,setComposition]=useState("")
const[image,setImage]=useState("")

function addMedicine(){

medicines.push({

name,
slug:name.toLowerCase().replaceAll(" ","-"),
image:image,
indication:"As directed by physician",
dosage:"As directed by physician",

variants:[
{
strength:"Default",
composition:composition
}
]

})

alert("Medicine Added")

}

return(

<div style={{padding:"60px"}}>

<h1 style={{fontSize:"30px",fontWeight:"bold"}}>
Admin Panel
</h1>

<input
placeholder="Medicine Name"
style={{display:"block",marginTop:"20px",padding:"10px"}}
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Composition"
style={{display:"block",marginTop:"20px",padding:"10px"}}
onChange={(e)=>setComposition(e.target.value)}
/>

<input
placeholder="Image URL"
style={{display:"block",marginTop:"20px",padding:"10px"}}
onChange={(e)=>setImage(e.target.value)}
/>

<button
onClick={addMedicine}
style={{
marginTop:"20px",
background:"#2563eb",
color:"white",
padding:"10px 20px"
}}
>
Add Medicine
</button>

</div>

)

}