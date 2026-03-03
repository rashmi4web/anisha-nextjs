import ResetUi from "./ui";

export const runtime = "nodejs";

export default function ResetPasswordPage({ params }: { params: { token: string } }) {
  return (
    <div className="card border-dark">
      <div className="card-body">
        <h4 className="mb-3">Reset Password</h4>
        <ResetUi token={params.token} />
      </div>
    </div>
  );
}
