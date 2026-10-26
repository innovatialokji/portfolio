"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0B1120] px-6 pb-16 pt-28 text-white md:flex md:min-h-screen md:items-center md:pt-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute right-0 top-1/4 h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px]" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl">
        <div className="max-w-4xl">

          {/* Small Intro */}
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400 sm:tracking-[0.3em]">
            B.Tech CSE Student • AI • Robotics • IoT
          </p>

          {/* Main Heading */}
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl">
            Building Technology.
            <br />
            <span className="text-blue-500">
              Creating Impact.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg sm:leading-8 md:text-xl">
            I&apos;m Alok Mishra, a B.Tech Computer Science & Engineering
            student passionate about Artificial Intelligence, Robotics,
            IoT, software development, and technology-driven innovation.
          </p>

          {/* Buttons */}
          
          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:-translate-y-1 hover:bg-blue-500"
            >
              Explore My Work →
            </a>

            <a
              href="#contact"
              className="rounded-xl border border-gray-700 px-6 py-3.5 font-semibold text-gray-200 transition hover:-translate-y-1 hover:border-blue-500 hover:text-blue-400"
            >
              Let&apos;s Connect
            </a>

            <a
              href="/Alok-Mishra-Resume.pdf"
              download="Alok-Mishra-Resume.pdf"
              className="rounded-xl border border-blue-500/50 bg-blue-500/10 px-6 py-3.5 font-semibold text-blue-300 transition hover:-translate-y-1 hover:border-blue-400 hover:bg-blue-500/20"
            >
              ↓ Download Resume
            </a>
          </div>


          {/* Bottom Stats */}
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-6 border-t border-white/10 pt-7 sm:gap-10">
            <div>
              <p className="text-2xl font-bold text-white">AI</p>
              <p className="mt-1 text-sm text-gray-500">
                Artificial Intelligence
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">IoT</p>
              <p className="mt-1 text-sm text-gray-500">
                Smart Systems
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">
                Robotics
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Hardware & Automation
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}