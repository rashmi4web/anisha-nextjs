"use client";

import { useEffect } from "react";

export default function BootstrapInit() {
  useEffect(() => {
    // Loads Bootstrap JS (modal, dropdown, etc.)
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return null;
}
