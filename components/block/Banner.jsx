"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import {
  ChevronDown,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Star,
  Code,
  Palette,
  Zap,
} from "lucide-react";

export default function PortfolioBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentRole, setCurrentRole] = useState(0);

  const roles = [
    "Full Stack Developer",
    "UI/UX Designer",
    "Creative Problem Solver",
    "Digital Innovator",
  ];

  useEffect(() => {
    setIsVisible(true);
    if (roles.length > 1) {
      const roleInterval = setInterval(() => {
        setCurrentRole((prev) => (prev + 1) % roles.length);
      }, 3000);
      return () => clearInterval(roleInterval);
    }
  }, [roles.length]);

  const handleScrollDown = () => {
    window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
  };

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
      <div
        className={`mb-8 transform transition-all duration-1000 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
      >
        
      </div>

      <div
        className={`mb-6 transform transition-all duration-1000 delay-300 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
      >
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            RYAN DAVE
          </span>
        </h1>
        <div className="h-8 mb-6">
          <p className="text-xl md:text-2xl text-slate-300 font-light">
            <span className="text-purple-400 font-medium">
              {roles[currentRole]}
            </span>
          </p>
        </div>
      </div>

      <div
        className={`mb-8 max-w-2xl transform transition-all duration-1000 delay-500 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
      >
        <p className="text-lg text-slate-400 leading-relaxed">
          Crafting beautiful, functional digital experiences with cutting-edge
          technology. Passionate about clean code, innovative design, and
          turning ideas into reality.
        </p>
      </div>

      <div
        className={`mb-10 transform transition-all duration-1000 delay-700 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
      >
        <div className="flex gap-6">
          {[
            { icon: Code, label: "Development", color: "text-blue-400" },
            { icon: Palette, label: "Design", color: "text-pink-400" },
            { icon: Zap, label: "Performance", color: "text-yellow-400" },
            { icon: Star, label: "Quality", color: "text-purple-400" },
          ].map((skill) => (
            <div key={skill.label} className="group relative">
              <div className="p-4 rounded-full bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 hover:scale-110 cursor-pointer">
                <skill.icon
                  className={`w-6 h-6 ${skill.color} group-hover:scale-110 transition-transform duration-300`}
                />
              </div>
              <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                {skill.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        className={`mb-12 transform transition-all duration-1000 delay-900 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full overflow-hidden hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105">
            <span className="relative z-10 flex items-center gap-2">
              View My Work
              <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-pink-700 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>

          <button className="px-8 py-4 bg-slate-800/50 backdrop-blur-sm text-white font-semibold rounded-full border border-slate-700/50 hover:border-purple-500/50 hover:bg-slate-700/50 transition-all duration-300 hover:scale-105">
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Get In Touch
            </span>
          </button>
        </div>
      </div>

      {/* Social Links */}
      <div
        className={`mb-8 transform transition-all duration-1000 delay-1100 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
      >
        <div className="flex gap-6">
          {[
            { icon: Github, href: "https://github.com/npm-run-dave", label: "GitHub" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/do%C3%B1o-ryan-dave-p-bba305346/", label: "LinkedIn" },
            { icon: Mail, href: "#", label: "Email" },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              className="p-3 rounded-full bg-slate-800/30 backdrop-blur-sm border border-slate-700/30 text-slate-400 hover:text-white hover:border-purple-500/50 hover:bg-slate-700/50 transition-all duration-300 hover:scale-110 group"
              aria-label={social.label}
            >
              <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            </a>
          ))}
        </div>
      </div>

      <div
        className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-1300  ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
      >
        <button
          onClick={handleScrollDown}
          className="group flex flex-col items-center gap-2 text-slate-400 hover:text-purple-400 transition-colors duration-300 cursor-pointer"
        >
          <span className="text-sm font-medium">Scroll to explore</span>
          <div className="w-8 h-12 border-2 border-current rounded-full flex justify-center relative">
            <div className="w-1 h-3 bg-current rounded-full mt-2 animate-bounce"></div>
          </div>
          <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-300" />
        </button>
      </div>
    </div>
  );
}
