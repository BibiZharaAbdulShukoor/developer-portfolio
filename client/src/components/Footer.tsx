/**
 * This page will define Footer Component
 * Let's explain the Modern Minimalist Design: Clean footer with social links in below
 * Features: Dynamic year, social media links
 */

import { Github, Linkedin, Twitter, Mail } from "lucide-react";

interface FooterProps {
  name: string;
  socialLinks?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}

export default function Footer({ name, socialLinks = {} }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const socialIcons = [
    {
      icon: Github,
      url: socialLinks.github,
      label: "GitHub",
    },
    {
      icon: Linkedin,
      url: socialLinks.linkedin,
      label: "LinkedIn",
    },
    {
      icon: Twitter,
      url: socialLinks.twitter,
      label: "Twitter",
    },
    {
      icon: Mail,
      url: socialLinks.email ? `mailto:${socialLinks.email}` : undefined,
      label: "Email",
    },
  ];

  return (
    <footer id="contact" className="bg-background border-t border-border">
      <div className="container py-16 md:py-20">
        {/* Let's define Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-2">{name}</h3>
            <p className="text-muted-foreground">
              Full-stack developer building scalable applications with clean
              design and seamless functionality.
            </p>
          </div>

          {/* Let's define Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#home"
                  className="link-underline text-foreground hover:text-accent transition-colors duration-200"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="link-underline text-foreground hover:text-accent transition-colors duration-200"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="link-underline text-foreground hover:text-accent transition-colors duration-200"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="link-underline text-foreground hover:text-accent transition-colors duration-200"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Let's define Social Links */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-4">
              Connect
            </h4>
            <div className="flex gap-4">
              {socialIcons.map(social => {
                if (!social.url) return null;
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-secondary rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200 hover:scale-110"
                    aria-label={social.label}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Let's define Divider */}
        <div className="h-px bg-border mb-8"></div>

        {/* Let's define Copyright */}
        <div className="text-center text-muted-foreground">
          <p>
            © {currentYear} {name}. All rights reserved.
          </p>
          <p className="text-sm mt-2">
            Developed with React, Tailwind CSS, and a focus on performance and
            simplicity.
          </p>
        </div>
      </div>
    </footer>
  );
}
