import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-blue-50">
      <div className="text-center px-4">
        <div className="mb-10 flex justify-center items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-teal-500 blur-2xl opacity-30 rounded-full"></div>
            <div className="relative text-7xl font-bold text-teal-600 drop-shadow-lg">7</div>
          </div>
          <div className="ml-3 text-left">
            <div className="text-sm font-semibold text-gray-700">Advanced</div>
            <div className="text-sm font-semibold text-gray-700">Academy</div>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl shadow-2xl p-12 max-w-2xl mx-auto border border-gray-100">
          <h1 className="mb-4 text-5xl font-bold text-teal-600">
            Welcome to Seven Contacts!
          </h1>
          
          <p className="mb-8 text-lg text-gray-600">
            Manage your contacts efficiently with our modern contact management system
          </p>
          
          <p className="mb-10 text-sm text-gray-500 italic">
            By Seven Advanced Academy Students
          </p>
          
          <Link 
            href="/dashboard"
            className="inline-block rounded-lg bg-teal-500 px-10 py-4 text-lg font-semibold text-white shadow-lg hover:shadow-xl hover:bg-teal-600 transition-all transform hover:scale-105"
          >
            View Dashboard →
          </Link>
        </div>
      </div>
    </div>
  );
}
