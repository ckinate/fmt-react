import { Link } from "react-router-dom";


export default function SignupPage() {
  return (
      <div className="min-h-screen bg-white flex items-center justify-center">
    <div className="text-center">
      <h1 className="text-4xl font-bold text-emerald-600 mb-4">Sign Up</h1>
      <p className="text-gray-600 mb-8">Sign up page coming soon...</p>
      <Link to="/" className="bg-emerald-600 text-white px-6 py-3 rounded-md hover:bg-emerald-700 transition-colors">
        Back to Home
      </Link>
    </div>
  </div>
  )
}
