import Link from "next/link"

export default function Navbar() {
  return (
    <nav style={{
      display:"flex",
      justifyContent:"space-between",
      padding:"20px",
      background:"#1d4ed8",
      color:"white"
    }}>

      <h1>Psycogen Cabtab</h1>

      <div style={{display:"flex",gap:"20px"}}>
        <Link href="/">Home</Link>
        <Link href="/products">Medicines</Link>
        <Link href="/admin">Admin</Link>
      </div>

    </nav>
  )
}