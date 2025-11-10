import React, { Suspense } from "react";
import { Header } from "./components/header";

const Profile = React.lazy(() => import("profile/Profile"));


export const App: React.FC = () => {
  return (
    <div className="font-sans bg-gray-50 min-h-screen p-10">
      <Header />

      <main className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <Suspense fallback={<p className="text-gray-500">Loading profile...</p>}>
          <Profile />
        </Suspense>
      </main>
    </div>
  );
};
