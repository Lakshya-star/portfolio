"use client";

import React from "react";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import {
  CERTIFICATES,
  CORE_CS,
  EDUCATION,
  LANGUAGES,
} from "@/data/constants";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Cpu, GraduationCap, Languages } from "lucide-react";
import { motion } from "motion/react";
import { usePreloader } from "../preloader";
import { cn } from "@/lib/utils";

const AboutSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper
      id="about"
      className="flex flex-col items-center justify-center py-20 md:py-28"
    >
      <div className="w-full max-w-5xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="about"
          title="Background"
          desc="Education, certifications, and core fundamentals."
          className="mb-12 md:mb-16 mt-0 static"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Education */}
          <motion.div
            key={isLoading ? "edu-static" : "edu-reveal"}
            initial={isLoading ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <Card
              className={cn(
                "h-full bg-card text-card-foreground border-border",
                "hover:border-primary/20 transition-colors duration-300 shadow-sm hover:shadow-md"
              )}
            >
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2.5 text-xl font-bold tracking-tight">
                  <GraduationCap className="h-5 w-5 text-primary" />
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                {EDUCATION.map((edu, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "space-y-1",
                      idx !== EDUCATION.length - 1 &&
                        "pb-4 border-b border-border/60"
                    )}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-semibold text-base text-foreground">
                        {edu.degree}
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {edu.institution}
                    </p>
                    {edu.score && (
                      <Badge
                        variant="outline"
                        className="mt-1 font-mono text-xs bg-secondary/40 border-transparent"
                      >
                        Score: {edu.score}
                      </Badge>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Certificates */}
          <motion.div
            key={isLoading ? "cert-static" : "cert-reveal"}
            initial={isLoading ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <Card
              className={cn(
                "h-full bg-card text-card-foreground border-border",
                "hover:border-primary/20 transition-colors duration-300 shadow-sm hover:shadow-md"
              )}
            >
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2.5 text-xl font-bold tracking-tight">
                  <Award className="h-5 w-5 text-primary" />
                  Certificates
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {CERTIFICATES.map((cert, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "flex items-start justify-between gap-3",
                      idx !== CERTIFICATES.length - 1 &&
                        "pb-3 border-b border-border/60"
                    )}
                  >
                    <div>
                      <p className="font-medium text-sm text-foreground">
                        {cert.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {cert.issuer}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      {cert.date}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Core Fundamentals & Spoken Languages */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <motion.div
            key={isLoading ? "core-static" : "core-reveal"}
            initial={isLoading ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <Card className="h-full bg-card text-card-foreground border-border hover:border-primary/20 transition-colors duration-300 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
                  <Cpu className="h-4 w-4 text-primary" />
                  Core CS &amp; AI Focus
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {CORE_CS.map((item) => (
                  <Badge
                    key={item}
                    variant="outline"
                    className="text-xs font-normal bg-secondary/30 border-border/60"
                  >
                    {item}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            key={isLoading ? "lang-static" : "lang-reveal"}
            initial={isLoading ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <Card className="h-full bg-card text-card-foreground border-border hover:border-primary/20 transition-colors duration-300 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
                  <Languages className="h-4 w-4 text-primary" />
                  Languages
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {LANGUAGES.map((lang) => (
                  <Badge
                    key={lang}
                    variant="outline"
                    className="text-xs font-normal bg-secondary/30 border-border/60"
                  >
                    {lang}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;
