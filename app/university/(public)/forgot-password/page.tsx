import ForgotUi from "./ui";

export const runtime = "nodejs";

export default function ForgotPasswordPage() {
  return (
    <div className="card shadow">
      <div className="card-body">
        <h4 className="mb-3">Forgot Password</h4>
        <ForgotUi />
      </div>
    </div>
  );
}
