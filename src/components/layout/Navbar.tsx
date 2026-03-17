import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "솔루션", href: "#solutions" },
  { label: "기술 스택", href: "#tech" },
  { label: "회사 소개", href: "#about" },
  { label: "프로세스", href: "#process" },
  { label: "문의", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-800/50 bg-[#0a0f1e]/90 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#hero");
          }}
          className="text-xl font-bold tracking-wider text-white"
        >
          <span className="text-blue-400">W</span>DOT
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/50 hover:text-white"
            >
              {link.label}
            </button>
          ))}
          <Button
            size="sm"
            className="ml-2 cursor-pointer bg-blue-600 text-white hover:bg-blue-700"
            onClick={() => handleNavClick("#contact")}
          >
            상담 신청
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="cursor-pointer text-white md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-slate-800 bg-[#0a0f1e]/95 backdrop-blur-md md:hidden"
        >
          <div className="space-y-1 px-6 py-4">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="block w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/50 hover:text-white"
              >
                {link.label}
              </button>
            ))}
            <Button
              size="sm"
              className="mt-2 w-full cursor-pointer bg-blue-600 text-white hover:bg-blue-700"
              onClick={() => handleNavClick("#contact")}
            >
              상담 신청
            </Button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
