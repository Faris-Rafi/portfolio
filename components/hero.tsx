"use client";

import { ArrowDown, Github, Linkedin, LucideIcon, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Button } from "./ui/button";

type SosmedLink = {
  icon: LucideIcon;
  href: string;
  label: string;
};

export default function Hero() {
  const t = useTranslations();
  const sosmedLinks: SosmedLink[] = [
    { icon: Github, href: "https://github.com/Faris-Rafi", label: "GitHub" },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/muhammad-faris-rafi-230a2022b/",
      label: "LinkedIn",
    },
    { icon: Mail, href: "mailto:mfarisrafi048@gmail.com", label: "Email" },
  ];

  return (
    <section
      id="hero-section"
      className="flex justify-center items-center min-h-80 w-full pt-28"
    >
      <div className="max-w-7xl px-9 py-5 mt-20 mb-32">
        <div className="w-full text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: 0.3 }}
            className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-foreground to-primary inline-block bg-clip-text text-transparent"
          >
            Muhammad Faris Rafi
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 1 }}
            className="text-lg md:text-xl text-center mt-5 max-w-3xl"
          >
            {t("hero.sub")}
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1.2, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex gap-6 justify-center mt-20 animate-fade-in [animation-delay:0.8s]"
        >
          {sosmedLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              className="p-3 rounded-full border hover:border-primary transition-all duration-300 hover:shadow-[var(--shadow-glow)] hover:scale-110 group"
              aria-label={label}
              target="_blank"
            >
              <Icon className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1.2, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex gap-6 justify-center mt-20 animate-fade-in [animation-delay:0.8s]"
        >
          <Button
            variant="outline"
            className="px-8 py-6"
            onClick={() => (window.location.href = "#projects-section")}
          >
            {t("hero.buttons.project")}
          </Button>
          <Button
            className="px-8 py-6"
            onClick={() => (window.location.href = "#contact-section")}
          >
            {t("hero.buttons.contact")}
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="mt-20 animate-fade-in [animation-delay:1s]"
        >
          <div className="flex flex-col items-center">
            <span className="text-sm text-muted-foreground mb-2">
              {t("common.scroll_explore")}
            </span>
            <ArrowDown className="h-6 w-6 text-primary animate-bounce" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
