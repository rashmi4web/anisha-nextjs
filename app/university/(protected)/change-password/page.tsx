import ChangePasswordUi from "./ui";

export const runtime = "nodejs";

export default function ChangePasswordPage() {
  return (
    <div className="card shadow">
      <div className="card-body">
        <h5 className="mb-3">Change Password</h5>
        <ChangePasswordUi />
      </div>
    </div>
  );
}
