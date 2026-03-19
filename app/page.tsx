import Link from "next/link"

export default function Home() {

  return (
    <main className="p-16">

      <h1 className="text-5xl font-bold">
        Psycogen Cabtab
      </h1>

      <p className="mt-6 text-gray-600">
        Professional neurological and psychiatric medicines.
      </p>

      <Link
        href="/products"
        className="bg-blue-600 text-white px-6 py-3 rounded mt-8 inline-block"
      >
        View Medicines
      </Link>

    </main>
  )
}