import React, { useState, Suspense } from "react";

// Dynamically import the logo microfrontend
// Example: remote name is "logoApp" and exposes "./Logo"


export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        {/* LOGO (from remote app) */}
        <h2>MicroFrontend </h2>
      </div>

    </header>
  );
}
