"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const navItems = [
  { name: "Home", href: "#top" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Research", href: "#research" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-[100] px-3 pt-3 sm:px-4 sm:pt-4">
      <nav
        className="
          mx-auto flex w-full max-w-6xl
          items-center justify-between
          rounded-2xl
          border border-white/10
          bg-[#0B1120]/85
          px-4 py-3
          shadow-2xl shadow-black/30
          backdrop-blur-xl
          sm:px-5
        "
      >
        {/* LOGO */}
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 font-bold text-white shadow-lg shadow-blue-600/30">
            A
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-bold text-white">
              Alok Mishra
            </p>

            <p className="text-[10px] uppercase tracking-widest text-blue-400">
              AI • Robotics • IoT
            </p>
          </div>
        </a>

        {/* DESKTOP MENU */}
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item, index) => (
            <motion.a
              key={item.name}
              href={item.href}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: index * 0.06,
              }}
              whileHover={{ y: -2 }}
              className="
                group relative rounded-xl
                px-3 py-2
                text-sm font-medium
                text-gray-400
                transition
                hover:bg-white/5
                hover:text-white
              "
            >
              {item.name}

              <span
                className="
                  absolute bottom-1 left-1/2
                  h-0.5 w-0
                  -translate-x-1/2
                  rounded-full
                  bg-blue-500
                  transition-all duration-300
                  group-hover:w-5/6
                "
              />
            </motion.a>
          ))}
        </div>

        {/* DESKTOP RIGHT SIDE */}
        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />

            <span className="text-xs text-gray-400">
              Available
            </span>
          </div>

          <motion.a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="
              rounded-xl
              bg-blue-600
              px-4 py-2
              text-sm font-semibold
              text-white
              shadow-lg shadow-blue-600/20
              transition
              hover:bg-blue-500
            "
          >
            Resume ↗
          </motion.a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="
            flex h-10 w-10
            items-center justify-center
            rounded-xl
            border border-white/10
            bg-white/5
            text-white
            md:hidden
          "
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <div className="relative h-5 w-5">
            <span
              className={`absolute left-0 top-1 block h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
                menuOpen ? "top-2 rotate-45" : ""
              }`}
            />

            <span
              className={`absolute left-0 top-2 block h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />

            <span
              className={`absolute left-0 top-3 block h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
                menuOpen ? "top-2 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="
              mx-auto mt-2 w-full max-w-6xl
              rounded-2xl
              border border-white/10
              bg-[#0B1120]/95
              p-3
              shadow-2xl shadow-black/40
              backdrop-blur-xl
              md:hidden
            "
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="
                    rounded-xl
                    px-4 py-3
                    text-sm font-medium
                    text-gray-300
                    transition
                    hover:bg-blue-500/10
                    hover:text-blue-400
                  "
                >
                  {item.name}
                </a>
              ))}

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="
                  mt-2
                  rounded-xl
                  bg-blue-600
                  px-4 py-3
                  text-center
                  text-sm font-semibold
                  text-white
                  transition
                  hover:bg-blue-500
                "
              >
                View Resume ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}