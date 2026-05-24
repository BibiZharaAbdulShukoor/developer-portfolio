/**
 * This page will define Navbar Component
 * Let's explain the Modern Minimalist Design: Clean navigation with teal accent on hover
 * Features: Static links (Home, About, Projects, Contact), Dark mode toggle in the below
 * Responsive:Mobile Navigation Menu
 */

import { useState } from "react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="container flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center">
          <a
            href="#home"
            className="text-xl font-bold text-foreground hover:text-accent transition-colors duration-200"
          >
            Creative Developer Portfolio
          </a>
        </div>

        {/*Let's define Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="link-underline text-foreground hover:text-accent transition-colors duration-200 font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Let's defineRight Side: Theme Toggle + Mobile Menu Button */}
        <div className="flex items-center gap-4">
          {/* Let's define Dark Mode Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-secondary rounded-lg transition-colors duration-200"
            aria-label="Toggle theme"
            title={
              theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"
            }
          >
            {theme === "light" ? (
              <Moon size={24} className="text-foreground" />
            ) : (
              <Sun size={24} className="text-foreground" />
            )}
          </button>

          {/* Let's define Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors duration-200"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Let's define Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-secondary border-t border-border">
          <div className="container py-4 flex flex-col gap-4">
            {navLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                className="text-foreground hover:text-accent transition-colors duration-200 font-medium py-2"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
