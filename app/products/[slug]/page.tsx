"use client"
import { medicines } from "../../../lib/medicines"
import { QRCodeCanvas } from "qrcode.react"

export default function Medicine({params}:any){

const med = medicines.find(m => m.slug === params.slug)

if(!med) return <div style={{padding:"40px"}}>Medicine not found</div>

const url = `${typeof window !== "undefined" ? window.location.origin : ""}/products/${med.slug}`

return(

<div style={{padding:"60px",maxWidth:"900px"}}>

<h1 style={{fontSize:"36px",fontWeight:"bold"}}>
{med.name}
</h1>

<img
src={med.image}
style={{
width:"100%",
maxHeight:"300px",
objectFit:"cover",
marginTop:"20px"
}}
/>

<h2 style={{marginTop:"30px",fontWeight:"bold"}}>
Indication
</h2>

<p>{med.indication}</p>

<h2 style={{marginTop:"30px",fontWeight:"bold"}}>
Dosage
</h2>

<p>{med.dosage}</p>

<h2 style={{marginTop:"30px",fontWeight:"bold"}}>
Variants
</h2>

<table border={1} cellPadding={10} style={{marginTop:"10px"}}>
<thead>
<tr>
<th>Strength</th>
<th>Composition</th>
</tr>
</thead>

<tbody>

{med.variants.map((v:any,i:number)=>(
<tr key={i}>
<td>{v.strength}</td>
<td>{v.composition}</td>
</tr>
))}

</tbody>

</table>

<h2 style={{marginTop:"40px"}}>
Doctor QR Code
</h2>

<p>Doctors can scan this to open medicine info</p>

<QRCodeCanvas value={url} size={150} />

</div>

)

}