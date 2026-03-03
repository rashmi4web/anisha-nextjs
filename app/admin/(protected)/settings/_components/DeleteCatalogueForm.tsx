"use client";

import { deleteCatalogue } from "../actions";

export default function DeleteCatalogueForm() {
  return (
    <form
      action={async () => {
        if (!confirm("Are you sure you want to remove the catalogue file?")) return;
        await deleteCatalogue();
      }}
    >
      <button className="btn btn-danger btn-sm" type="submit">
        Remove
      </button>
    </form>
  );
}
