"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Globe,
  Mail,
  Phone,
} from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";

const ContactSection = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      /* ignore clipboard errors */
    }
  };

  const contactLinks = [
    ...(config.phone
      ? [
          {
            label: "Phone",
            value: config.phone,
            href: `tel:${config.phone.replace(/\s+/g, "")}`,
            icon: <Phone className="h-5 w-5 text-primary" />,
            external: false,
            copyable: true,
          },
        ]
      : []),
    ...(config.email
      ? [
          {
            label: "Email",
            value: config.email,
            href: `mailto:${config.email}`,
            icon: <Mail className="h-5 w-5 text-primary" />,
            external: false,
            copyable: true,
          },
        ]
      : []),
    {
      label: "LinkedIn",
      value: "linkedin.com/in/thelakshyamittal",
      href: config.social.linkedin,
      icon: <SiLinkedin className="h-5 w-5 text-primary" />,
      external: true,
      copyable: false,
    },
    {
      label: "GitHub",
      value: "github.com/Lakshya-star",
      href: config.social.github,
      icon: <SiGithub className="h-5 w-5 text-primary" />,
      external: true,
      copyable: false,
    },
    {
      label: "Portfolio",
      value: "lakshya-star.github.io/portfolio",
      href: config.social.portfolio,
      icon: <Globe className="h-5 w-5 text-primary" />,
      external: true,
      copyable: false,
    },
    {
      label: "Résumé",
      value: "View & download CV (PDF)",
      href: "/resume",
      icon: <FileText className="h-5 w-5 text-primary" />,
      external: false,
      copyable: false,
    },
  ];

  return (
    <SectionWrapper id="contact" className="min-h-screen max-w-7xl mx-auto">
      <SectionHeader
        id="contact"
        className="relative mb-14"
        title={
          <>
            LET&apos;S WORK <br />
            TOGETHER
          </>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-2 z-[9999] mx-4">
        <Card className="bg-white/75 dark:bg-black/75 backdrop-blur-sm rounded-xl mt-10 md:mt-20 border-border">
          <CardHeader>
            <CardTitle className="text-3xl md:text-4xl">
              Contact Details
            </CardTitle>
            <CardDescription className="text-sm md:text-base">
              Final-year BCA student seeking an entry-level software engineering
              role. Reach out directly through any of the links below.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {contactLinks.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-3 rounded-lg border border-border/60 bg-secondary/20 px-4 py-3 transition-colors hover:border-primary/40 hover:bg-secondary/40"
              >
                <Link
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                  className="flex flex-1 items-center gap-3 min-w-0 cursor-can-hover"
                >
                  <span className="shrink-0">{item.icon}</span>
                  <div className="min-w-0">
                    <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="truncate text-sm font-medium text-foreground">
                      {item.value}
                    </p>
                  </div>
                  <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground" />
                </Link>
                {item.copyable && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => copyValue(item.label, item.value)}
                    aria-label={`Copy ${item.label.toLowerCase()}`}
                    className="shrink-0"
                  >
                    {copiedKey === item.label ? (
                      <Check className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};

export default ContactSection;
