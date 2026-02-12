import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-black text-slate-100 px-6">
      <div className="bg-transparent rounded-2xl p-10 text-center max-w-xl w-full">
        <img src="/SA logo.png" alt="Logo" width={200} height={140} className="mx-auto" />
        <h1 className="font-semibold text-4xl mt-8">Welcome to Seven Contacts!</h1>
        <p className="text-lg text-slate-300 mt-2">By Seven Advanced Academy Students</p>
        <Link
          href="/dashboard"
          className="inline-flex items-center justify-center px-6 py-2 mt-6 rounded-full bg-indigo-500 text-white font-medium hover:bg-indigo-400 transition"
        >
          View Dashboard
        </Link>
      </div>
    </div>
  )
}
