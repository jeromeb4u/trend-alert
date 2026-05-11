"use client";

import { useState, useEffect } from "react";
import { Bell, Menu, X } from "lucide-react";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-surface/90 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Bell className="w-4 h-4 text-bg" />
          </div>
          <span className="text-xl font-bold text-text">TrendAlert</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-muted hover:text-text transition-colors">
            Niches
          </a>
          <a href="#pricing" className="text-muted hover:text-text transition-colors">
            Pricing
          </a>
          <button className="text-text border border-border px-4 py-2 rounded-lg hover:border-primary transition-colors">
            Login
          </button>
          <button className="bg-primary text-bg px-4 py-2 rounded-lg font-semibold hover:brightness-110 transition-all">
            Get Alerts
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-text"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface border-t border-border px-6 py-4 flex flex-col gap-4">
          <a href="#features" className="text-muted hover:text-text transition-colors">
            Niches
          </a>
          <a href="#pricing" className="text-muted hover:text-text transition-colors">
            Pricing
          </a>
          <button className="text-text border border-border px-4 py-2 rounded-lg hover:border-primary transition-colors w-full">
            Login
          </button>
          <button className="bg-primary text-bg px-4 py-2 rounded-lg font-semibold hover:brightness-110 transition-all w-full">
            Get Alerts
          </button>
        </div>
      )}
    </nav>
  );
}