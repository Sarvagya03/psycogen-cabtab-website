import "./globals.css"
import Navbar from "../components/Navbar"

export const metadata = {
  title: "Psycogen Cabtab",
  description: "Neurology and Psychiatry Medicines"
}

export default function RootLayout({ children }: any) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  )
}