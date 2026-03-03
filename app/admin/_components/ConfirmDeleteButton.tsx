"use client";

import { useTransition } from "react";

export default function ConfirmDeleteButton({
  action,
  message = "Are you sure you want to delete this record?",
  className = "btn btn-sm btn-outline-danger",
  children = "Delete",
}: {
  action: () => Promise<void>;
  message?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      className={className}
      disabled={isPending}
      onClick={() => {
        if (!confirm(message)) return;
        startTransition(async () => {
          await action();
        });
      }}
    >
      {isPending ? "Deleting..." : children}
    </button>
  );
}
