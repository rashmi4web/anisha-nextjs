import Link from "next/link";
import UniversityLoginForm from "./ui";
import IpBypassInfo from "./ip-bypass-info";

export const runtime = "nodejs";

export default function UniversityLoginPage() {
  return (
    <div className="login-container min-h-screen flex items-center justify-center bg-pattern px-4 pb-5">
      <div className="w-full max-w-md fade-in">
        {/* Logo and Header */}
        <div className="text-center mb-4">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl mb-3">
            <img src="/website/logo.png" width={'100'} alt="" />
          </div>
          <h2 className="font-semibold text-gray-900 mb-2">University Library</h2>
          <p className="text-gray-600 text-lg">Sign in to access your books</p>
        </div>

        {/* ✅ Safe: client-side IP check (no redirect loops) */}
        <IpBypassInfo />

        <div className="bg-white rounded-3xl shadow-2xl border p-7 slide-in">
          <UniversityLoginForm />
        </div>

        <div className="m-3 flex justify-content-between">
          <Link href="/university/forgot-password" className="nav-link">Forgot password?</Link>
          <Link href="/" className="nav-link">Back to website</Link>
        </div>
      </div>
    </div>
  );
}
