"use client";

import { deleteSliderImage } from "../actions";

export default function DeleteSliderForm({ id }: { id: number }) {
  return (
    <form
      action={async () => {
        if (!confirm("Are you sure you want to delete this slider image?")) return;
        await deleteSliderImage(id);
      }}
    >
      <button type="submit" className="btn btn-danger btn-sm">
        Delete
      </button>
    </form>
  );
}
