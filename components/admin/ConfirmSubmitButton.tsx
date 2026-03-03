"use client";

import { useFormStatus } from "react-dom";

export default function ConfirmSubmitButton({
  message,
  className = "btn btn-sm btn-danger",
  children = "Delete",
}: {
  message: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className={className}
      disabled={pending}
      onClick={(e) => {
        if (!confirm(message)) e.preventDefault();
      }}
    >
      {pending ? "Deleting..." : children}
    </button>
  );
}