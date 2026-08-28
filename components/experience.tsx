"use client";

import { motion } from "framer-motion";
import { CircleDot } from "lucide-react";
import { useTranslations } from "next-intl";
import { Badge } from "./ui/badge";

interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  description: string;
  skills: string[];
}

export default function Experience() {
  const t = useTranslations();
  const experiences: ExperienceItem[] = [
    {
      period: "experience.experiences.eksam.date_range",
      role: "Full-Stack Web Developer",
      company: "experience.experiences.eksam.company",
      description: "experience.experiences.eksam.description",
      skills: [
        "Laravel",
        "React",
        "TypeScript",
        "Flutter",
        "REST APIs",
        "MySQL",
        "Nginx",
      ],
    },
    {
      period: "experience.experiences.smk.date_range",
      role: "Full-Stack Web Developer",
      company: "experience.experiences.smk.company",
      description: "experience.experiences.smk.description",
      skills: ["JavaScript", "PHP", "MySQL"],
    },
  ];
  return (
    <section id="experience-section" className="flex justify-center w-full">
      <div className="max-w-7xl w-full px-9 py-5 mt-20 mb-32">
        <div className="w-full text-center">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "all" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-4xl md:text-5xl font-semibold"
          >
            {t("experience.title")}
          </motion.h2>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex justify-center items-center w-full mt-20"
        >
          <div className="relative pl-6 space-y-10 before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-white/10">
            {experiences.map((item, idx) => (
              <div key={idx} className="relative px-6 py-12 group">
                {/* Custom Target Node Icon */}
                <div className="absolute -left-[22px] top-0.5 bg-[#0d1117] text-primary ring-4 ring-[#0d1117]">
                  <CircleDot className="w-5 h-5 fill-cyan-400/20" />
                </div>

                {/* Date Badge */}
                <span className="text-xs font-mono font-semibold text-primary">
                  {t(item.period)}
                </span>

                {/* Role Title */}
                <h3 className="text-lg font-bold text-white mt-0.5 group-hover:text-primary transition-colors">
                  {item.role}
                </h3>

                {/* Company / Subtitle */}
                <p className="text-sm font-medium text-gray-400 mt-0.5">
                  {t(item.company)}
                </p>

                {/* Description */}
                <p className="text-sm text-gray-300/90 mt-2.5 leading-relaxed max-w-5xl">
                  {t(item.description)}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 mt-3.5">
                  {item.skills.map((tech, tIdx) => (
                    <Badge
                      key={tIdx}
                      className="px-3 py-1 rounded-full"
                      variant="muted"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
