// app/page.tsx
"use client";

import React from "react";
import Image from "next/image";

const Home: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="px-8 py-4 bg-white shadow-md">
        <h1 className="text-2xl font-bold text-blue-600">MyWebsite</h1>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <h2 className="text-4xl font-extrabold text-gray-800">
          Welcome to My Website
        </h2>
        <p className="mt-4 text-gray-600">
          Built with <b>Next.js 15</b> and <b>Tailwind CSS</b>.
        </p>

        <div className="mt-8">
          <Image
            src="/ee.png" // ← اپنی image کو public/hero.jpg میں رکھنا ہے
            alt="Hero"
            width={400}
            height={300}
            className="rounded-xl shadow-lg"
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 bg-gray-900 text-gray-400 text-center">
        <p>© {new Date().getFullYear()} MyWebsite. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
