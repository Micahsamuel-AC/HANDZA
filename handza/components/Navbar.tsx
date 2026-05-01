"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";
import { Menu, X, Zap } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-white shadow-lg shadow-navy/10" : "bg-transparent"
    }`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-handza rounded-lg flex items-center justify-center">
            <Zap size={18} className="text-white" />
          </div>
          <span className="font-heading font-800 text-xl text-navy group-hover:text-handza transition-colors">
            HANDZA
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/jobs" className="text-sm font-medium text-gray-600 hover:text-navy transition-colors">Browse Jobs</Link>
          <Link href="/workers" className="text-sm font-medium text-gray-600 hover:text-navy transition-colors">Find Workers</Link>
          {user ? (
            <>
              <Link href="/dashboard" className="text-sm font-medium text-navy hover:text-handza transition-colors">Dashboard</Link>
              <button onClick={handleSignOut} className="text-sm font-medium text-gray-500 hover:text-red-500 transition-colors">Sign Out</button>
            </>
          ) : (
            <>
              <Link href="/auth/login" className="text-sm font-medium text-navy hover:text-handza transition-colors">Log In</Link>
              <Link href="/auth/signup" className="bg-handza text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-orange-600 transition-colors shadow-lg shadow-handza/30">
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-lg hover:bg-lgray text-navy">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          <Link href="/jobs" onClick={() => setOpen(false)} className="text-sm font-medium text-gray-700 py-2">Browse Jobs</Link>
          <Link href="/workers" onClick={() => setOpen(false)} className="text-sm font-medium text-gray-700 py-2">Find Workers</Link>
          {user ? (
            <>
              <Link href="/dashboard" onClick={() => setOpen(false)} className="text-sm font-medium text-navy py-2">Dashboard</Link>
              <button onClick={handleSignOut} className="text-sm font-medium text-red-500 py-2 text-left">Sign Out</button>
            </>
          ) : (
            <>
              <Link href="/auth/login" onClick={() => setOpen(false)} className="text-sm font-medium text-navy py-2">Log In</Link>
              <Link href="/auth/signup" onClick={() => setOpen(false)} className="bg-handza text-white text-sm font-semibold px-5 py-3 rounded-xl text-center">
                Get Started Free
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
