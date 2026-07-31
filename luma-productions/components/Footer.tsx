"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";

// Shared type styles so headings and body copy stay consistent across columns.
const KICKER =
  "text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50 mb-3";
const BODY = "text-xs font-light text-white/75";
const LINK =
  "text-xs font-light text-white/75 hover:text-[#BE9E5C] hover:underline underline-offset-4 decoration-[#BE9E5C]/60 transition-colors duration-300";

const NAV_LINKS = [
  { name: "Česta pitanja", href: "/faq" },
  { name: "Maturalne večeri", href: "/maturalne-veceri" },
  { name: "Vjenčanja", href: "/vjencanja" },
  { name: "Sveto krštenje", href: "/krstenja" },
  { name: "Kontakt", href: "/kontakt" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();

  // One orchestrating parent drives everything, so the footer reveals as a
  // single cascade instead of five independently-timed animations.
  const container: Variants = {
    hidden: {},
    show: {
      transition: shouldReduceMotion
        ? {}
        : { staggerChildren: 0.07, delayChildren: 0.05 },
    },
  };

  const item: Variants = shouldReduceMotion
    ? { hidden: { opacity: 1, y: 0 }, show: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 14 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
      };

  const line: Variants = shouldReduceMotion
    ? { hidden: { scaleX: 1 }, show: { scaleX: 1 } }
    : {
        hidden: { scaleX: 0 },
        show: { scaleX: 1, transition: { duration: 0.7, ease: EASE } },
      };

  const logo: Variants = shouldReduceMotion
    ? { hidden: { opacity: 1, scale: 1 }, show: { opacity: 1, scale: 1 } }
    : {
        hidden: { opacity: 0, scale: 0.92 },
        show: {
          opacity: 1,
          scale: 1,
          transition: { duration: 0.6, ease: EASE },
        },
      };

  return (
    <footer className="relative w-full bg-black text-white overflow-hidden">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        // `amount` waits until a quarter of the footer is actually on screen —
        // the default fires on the first pixel, which meant the reveal was
        // mostly over before you could see it.
        viewport={{ once: true, amount: 0.25 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 py-5 md:py-8"
      >

        {/* Golden Line Above Footer */}
        <motion.div
          variants={line}
          className="w-12 h-px mx-auto mb-5 md:mb-7"
          style={{
            backgroundColor: '#BE9E5C',
            transformOrigin: 'center'
          }}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 items-center mb-5">

          {/* Left Section - Navigation */}
          <motion.div
            variants={container}
            className="flex flex-col items-center md:items-start justify-center"
          >
            <motion.h3 variants={item} className={KICKER}>
              Izbornik
            </motion.h3>
            <nav className="flex flex-col items-center md:items-start space-y-1.5">
              {NAV_LINKS.map((navItem) => (
                <motion.div key={navItem.href} variants={item}>
                  <Link href={navItem.href} className={LINK}>
                    {navItem.name}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>

          {/* Center Section - Logo */}
          <motion.div
            variants={logo}
            className="flex justify-center order-first md:order-none"
          >
            <div className="relative">
              <Image
                src="/luma-productions-logo-225x300.webp"
                alt="Luma Productions Logo"
                width={70}
                height={91}
                className="object-contain w-[70px] h-[91px] md:w-[77px] md:h-[105px] relative"
              />
            </div>
          </motion.div>

          {/* Right Section - Contact + Social */}
          <motion.div
            variants={container}
            className="flex flex-col items-center md:items-end justify-center gap-5"
          >
            {/* Contact */}
            <motion.div
              variants={container}
              className="flex flex-col items-center md:items-end"
            >
              <motion.h3 variants={item} className={KICKER}>
                Kontaktirajte nas
              </motion.h3>
              <div className={`space-y-1.5 text-center md:text-right ${BODY}`}>
                <motion.p
                  variants={item}
                  className="break-all hover:text-[#BE9E5C] transition-colors cursor-pointer"
                >
                  info@luma-productions.net
                </motion.p>
                <motion.p
                  variants={item}
                  className="hover:text-[#BE9E5C] transition-colors cursor-pointer"
                >
                  +385 97 6172 191
                </motion.p>
              </div>
            </motion.div>

            {/* Social */}
            <motion.div
              variants={container}
              className="flex flex-col items-center md:items-end"
            >
              <motion.h3 variants={item} className={KICKER}>
                Pratite nas
              </motion.h3>
              <div className="space-y-1.5">
                <motion.div variants={item}>
                  <Link
                    href="https://www.instagram.com/lumaproductions__/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 text-xs font-light text-white/75 hover:text-[#BE9E5C] transition-colors duration-300"
                  >
                    <div className="w-6 h-6 flex items-center justify-center rounded-full bg-white/10 group-hover:bg-[#BE9E5C]/20 transition-all duration-300">
                      <svg
                        className="w-3 h-3 md:w-4 md:h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    </div>
                    <span>Instagram</span>
                  </Link>
                </motion.div>

                <motion.div variants={item}>
                  <Link
                    href="https://www.tiktok.com/@lumaproductions__"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 text-xs font-light text-white/75 hover:text-[#BE9E5C] transition-colors duration-300"
                  >
                    <div className="w-6 h-6 flex items-center justify-center rounded-full bg-white/10 group-hover:bg-[#BE9E5C]/20 transition-all duration-300">
                      <svg
                        className="w-3 h-3 md:w-4 md:h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                      </svg>
                    </div>
                    <span>TikTok</span>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

        </div>

        {/* Divider */}
        <motion.div variants={item} className="border-t border-white/10 my-4 md:my-5" />

        {/* Bottom Copyright */}
        <motion.p variants={item} className="text-xs font-light text-white/50 text-center">
          &copy; {new Date().getFullYear()} Luma Productions. Sva prava pridržana.
        </motion.p>

      </motion.div>
    </footer>
  );
}
