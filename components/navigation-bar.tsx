"use client";

import { Download, Menu, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "next/navigation";

type NavbarItem = {
  name: string;
  link: string;
  isActive: boolean;
};

export default function NavigationBar() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const { scrollY } = useScroll();

  const isID = locale === "id";
  const t = useTranslations();
  const [hidden, setHidden] = useState(false);
  const [isDownloadLoading, setDownloadLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;

    // Hide navbar when scrolling down past 150px, show when scrolling up
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  const navbarItems: NavbarItem[] = [
    {
      name: t("nav.about"),
      link: "#about-section",
      isActive: false,
    },
    {
      name: t("nav.projects"),
      link: "#projects-section",
      isActive: false,
    },
    {
      name: t("nav.experience"),
      link: "#experience-section",
      isActive: false,
    },
    {
      name: t("nav.contact"),
      link: "#contact-section",
      isActive: false,
    },
  ];

  const handleToggle = () => {
    const nextLocale = isID ? "en" : "id";

    const newPath = pathname.replace(`/${locale}`, `/${nextLocale}`);

    router.replace(newPath);
  };

  const downloadPdf = async () => {
    setDownloadLoading(true);

    try {
      const response = await fetch(
        isID ? "/resume/resume_id.pdf" : "/resume/resume_en.pdf",
      );
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = "Resume - Muhammad Faris Rafi - Full-Stack Developer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Download failed:", error);
    } finally {
      setDownloadLoading(false);
    }
  };

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: "-150%", opacity: 0 },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed top-8 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-7xl px-4 bg-transparent"
      >
        <nav className="flex justify-between items-center px-9 py-5 bg-accent/40 rounded-lg border-accent border backdrop-blur-sm">
          <div className="text-white text-2xl font-bold w-full max-w-3xs">
            <p onClick={() => (window.location.href = "#hero-section")}>
              M<span className="text-primary cursor-pointer">FR</span>
            </p>
          </div>
          <div
            className="w-full max-w-3xs justify-end flex md:hidden"
            onClick={() => setIsOpen(true)}
          >
            <Menu />
          </div>
          <div className="gap-8 hidden md:flex">
            {navbarItems.map((item, i: number) => (
              <Link
                key={i}
                href={item.link}
                className={`${
                  item.isActive
                    ? "text-primary"
                    : "text-white hover:text-primary duration-200"
                } text-lg`}
              >
                {item.name}
              </Link>
            ))}
          </div>
          <div className="w-full max-w-3xs justify-end items-center hidden md:flex gap-4 cursor-pointer">
            <button
              onClick={handleToggle}
              className="relative flex items-center h-8 w-20 rounded-full border bg-accent p-0 overflow-hidden select-none focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
              aria-label="Toggle language"
            >
              {/* Sliding Active White Pill */}
              <motion.div
                className="absolute top-0 bottom-0 w-1/2 rounded-full bg-white shadow-sm"
                animate={{ left: isID ? "0%" : "50%" }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />

              {/* ID Label */}
              <span
                className={`relative z-10 w-1/2 text-xs font-bold font-mono transition-colors duration-200 text-center ${
                  isID ? "text-cyan-900" : "text-white/80 hover:text-white"
                }`}
              >
                ID
              </span>

              {/* EN Label */}
              <span
                className={`relative z-10 w-1/2 text-xs font-bold font-mono transition-colors duration-200 text-center ${
                  !isID ? "text-cyan-900" : "text-white/80 hover:text-white"
                }`}
              >
                EN
              </span>
            </button>
            <Button
              variant="outline"
              className="hover:border-primary transition-all duration-300 hover:shadow-[var(--shadow-glow)]"
              onClick={() => downloadPdf()}
              disabled={isDownloadLoading}
            >
              {t("nav.resume")}{" "}
              {isDownloadLoading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <Download />
              )}
            </Button>
          </div>
        </nav>
      </motion.header>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Clickable Backdrop (Fills the left side, clicking closes sidebar) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm md:hidden"
            />

            {/* Right Drawer Panel with Blur & Semi-transparent Dark/Accent Background */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "115%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed top-0 right-0 z-50  w-72 border-l border-white/10 h-full bg-accent/80 p-6 flex flex-col justify-between md:hidden shadow-2xl overflow-y-auto"
            >
              <div>
                {/* Header (MFR Logo & Close X Button) */}
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <div
                    className="text-xl font-bold tracking-wider text-white"
                    onClick={() => {
                      window.location.href = "#hero-section";
                      closeMenu();
                    }}
                  >
                    M<span className="text-cyan-400">FR</span>
                  </div>
                  <button
                    onClick={closeMenu}
                    className="text-gray-400 hover:text-white p-1 transition"
                    aria-label="Close Menu"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>

                {/* Vertical Navigation Links with Icons */}
                <nav className="flex flex-col gap-2 mt-6">
                  {/* Home / About Link */}
                  <a
                    href="#about-section"
                    onClick={closeMenu}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:text-white hover:bg-cyan-500/10 transition"
                  >
                    <span>{t("nav.about")}</span>
                  </a>

                  {/* Projects Link */}
                  <a
                    href="#projects-section"
                    onClick={closeMenu}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:text-white hover:bg-cyan-500/10 transition"
                  >
                    <span>{t("nav.projects")}</span>
                  </a>

                  {/* Experience Link */}
                  <a
                    href="#contact-section"
                    onClick={closeMenu}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:text-white hover:bg-cyan-500/10 transition"
                  >
                    <span>{t("nav.experience")}</span>
                  </a>

                  {/* Contact Link */}
                  <a
                    href="#contact-section"
                    onClick={closeMenu}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:text-white hover:bg-cyan-500/10 transition"
                  >
                    <span>{t("nav.contact")}</span>
                  </a>

                  <button
                    onClick={handleToggle}
                    className="relative flex items-center h-8 w-20 rounded-full border bg-accent p-0 overflow-hidden select-none focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
                    aria-label="Toggle language"
                  >
                    {/* Sliding Active White Pill */}
                    <motion.div
                      className="absolute top-0 bottom-0 w-1/2 rounded-full bg-white shadow-sm"
                      animate={{ left: isID ? "0%" : "50%" }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />

                    {/* ID Label */}
                    <span
                      className={`relative z-10 w-1/2 text-xs font-bold font-mono transition-colors duration-200 text-center ${
                        isID
                          ? "text-cyan-900"
                          : "text-white/80 hover:text-white"
                      }`}
                    >
                      ID
                    </span>

                    {/* EN Label */}
                    <span
                      className={`relative z-10 w-1/2 text-xs font-bold font-mono transition-colors duration-200 text-center ${
                        !isID
                          ? "text-cyan-900"
                          : "text-white/80 hover:text-white"
                      }`}
                    >
                      EN
                    </span>
                  </button>

                  <Button
                    variant="outline"
                    onClick={() => {
                      downloadPdf();
                    }}
                    className="border-primary! text-primary"
                    disabled={isDownloadLoading}
                  >
                    {t("nav.resume")}{" "}
                    {isDownloadLoading ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      <Download />
                    )}
                  </Button>
                </nav>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
