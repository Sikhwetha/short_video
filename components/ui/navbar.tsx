"use client";

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white dark:bg-zinc-900 shadow">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-black dark:text-zinc-50">
              VidShort
            </Link>
          </div>
          <div className="hidden sm:flex sm:items-center sm:space-x-6">
            <Link href="/features" className="text-zinc-700 hover:text-black dark:text-zinc-300 dark:hover:text-zinc-50">
              Features
            </Link>
            <Link href="/pricing" className="text-zinc-700 hover:text-black dark:text-zinc-300 dark:hover:text-zinc-50">
              Pricing
            </Link>
            <Link href="/about" className="text-zinc-700 hover:text-black dark:text-zinc-300 dark:hover:text-zinc-50">
              About
            </Link>
            <Link href="/login" className="rounded-full border border-blue-600 px-4 py-1 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-800">
              Login
            </Link>
          </div>
          <div className="flex items-center sm:hidden">
            <button
              onClick={() => setOpen(!open)}
              className="inline-flex items-center justify-center p-2 rounded-md text-zinc-700 hover:text-black dark:text-zinc-300 dark:hover:text-zinc-50 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {open ? (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="sm:hidden">
          <div className="space-y-1 px-2 pt-2 pb-3">
            <Link
              href="/features"
              className="block rounded-md px-3 py-2 text-base font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              Features
            </Link>
            <Link
              href="/pricing"
              className="block rounded-md px-3 py-2 text-base font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              Pricing
            </Link>
            <Link
              href="/about"
              className="block rounded-md px-3 py-2 text-base font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              About
            </Link>
            <Link
              href="/login"
              className="block rounded-md px-3 py-2 text-base font-medium text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-800"
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
