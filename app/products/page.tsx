import { medicines } from "../../lib/medicines"
import Link from "next/link"

export default function Products(){

return(

<div style={{
padding:"40px",
display:"grid",
gridTemplateColumns:"repeat(3,1fr)",
gap:"20px"
}}>

{medicines.map((med)=>(
<Link
key={med.slug}
href={`/products/${med.slug}`}
style={{
border:"1px solid #ddd",
borderRadius:"10px",
overflow:"hidden"
}}
>

<img
src={med.image}
style={{width:"100%",height:"180px",objectFit:"cover"}}
/>

<div style={{padding:"20px"}}>

<h2 style={{fontWeight:"bold"}}>
{med.name}
</h2>

<p>{med.indication}</p>

</div>

</Link>
))}

</div>

)

}