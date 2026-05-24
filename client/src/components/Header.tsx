/**
 * This page will define Header Component
 * Let's explain the Modern Minimalist Design: Large hero section with name and welcome message in the below
 * Features: Props-based content, random motivational quote
 */

import { useState, useEffect } from "react";

interface HeaderProps {
  name: string;
  welcomeMessage: string;
}

export default function Header({ name, welcomeMessage }: HeaderProps) {
  const [quote, setQuote] = useState("");

  const motivationalQuotes = [
    "Programming is creativity expressed through logic.",
    "Create solutions that make an impact.",
    "Great developers start as curious learners.",
    "Real innovation comes from blending imagination with technology.",
    "Quality code improves people's lives.",
    "Stay curious, keep creating, never stop evolving.",
    "Every line of code leaves a mark.",
    "Solve bugs calmly and build with purpose.",
  ];

  useEffect(() => {
    const randomQuote =
      motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
    setQuote(randomQuote);
  }, []);

  return (
    <section id="home" className="py-20 md:py-32 bg-background">
      <div className="container">
        <div className="space-y-6 max-w-3xl">
          {/* Let's explain Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-foreground">
            {name}
          </h1>

          {/* Let's explain Welcome Message */}
          <p className="text-xl md:text-2xl text-muted-foreground font-medium">
            {welcomeMessage}
          </p>

          {/* Let's explain Motivational Quote */}
          {quote && (
            <div className="pt-4 border-l-4 border-accent pl-6">
              <p className="text-lg text-foreground italic">"{quote}"</p>
            </div>
          )}

          {/* Let's explain CTA Button */}
          <div className="pt-8">
            <a
              href="#projects"
              className="inline-block px-8 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:shadow-lg transition-all duration-200 hover:scale-105"
            >
              View Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
