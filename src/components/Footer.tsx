import React from 'react';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-200 bg-white py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="font-bold text-gray-900">Table<span className="text-blue-600">Genius</span></span>
          <p className="mt-1 text-xs text-gray-500">
            &copy; {new Date().getFullYear()} TableGenius. AI-powered timetable optimization for academic excellence.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-gray-500">
          <a href="#terms" className="hover:text-blue-600 transition">Terms of Service</a>
          <a href="#privacy" className="hover:text-blue-600 transition">Privacy Policy</a>
          <a href="#disclaimer" className="hover:text-blue-600 transition">Institutional Disclaimer</a>
        </div>
      </div>
    </footer>
  );
}
