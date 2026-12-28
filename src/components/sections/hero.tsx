import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { File, Mail, Phone } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

// preloader overlay covers hero while loading -> render plain so server html carries the text,
// then swap to the animated wrappers at the same moment they used to mount
const Blur = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.ReactNode }) =>
  animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>;
const Box = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.JSX.Element }) =>
  animate ? (
    <BoxReveal delay={delay} width="100%">{children}</BoxReveal>
  ) : (
    <div style={{ width: "100%" }}>{children}</div>
  );

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full min-h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "min-h-[calc(100dvh-3rem)] md:min-h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "pt-28 pb-16 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          <div className="flex flex-col max-w-xl">
            <div>
              <Blur animate={!isLoading} delay={0.7}>
                <p
                  className={cn(
                    "md:self-start mt-4 font-medium text-md text-slate-500 dark:text-zinc-400",
                    "cursor-default sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                  )}
                >
                  Hi, I am
                  <br className="md:hidden" />
                </p>
              </Blur>

              <Blur animate={!isLoading} delay={1}>
                <Tooltip delayDuration={300}>
                  <TooltipTrigger asChild>
                    <h1
                      className={cn(
                        "-ml-[6px] leading-none text-transparent text-slate-800 text-left",
                        "font-bold text-6xl sm:text-7xl md:text-7xl lg:text-8xl xl:text-9xl",
                        "cursor-default text-edge-outline font-display "
                      )}
                    >
                      {config.author.split(" ")[0]}
                      <br className="md:block hiidden" />
                      {config.author.split(" ")[1]}
                    </h1>
                  </TooltipTrigger>
                  <TooltipContent
                    side="top"
                    className="dark:bg-white dark:text-black"
                  >
                    theres something waiting for you in devtools
                  </TooltipContent>
                </Tooltip>
              </Blur>

              <Blur animate={!isLoading} delay={1.2}>
                <p
                  className={cn(
                    "md:self-start mt-3 md:mt-4 font-medium text-base text-slate-600 dark:text-zinc-300",
                    "cursor-default sm:text-lg md:text-xl"
                  )}
                >
                  {config.tagline}
                </p>
              </Blur>

              <Blur animate={!isLoading} delay={1.35}>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {config.summary}
                </p>
              </Blur>
            </div>
            <div className="mt-8 flex flex-col gap-3 w-fit">
              <Link href="/resume" className="flex-1">
                <Box animate={!isLoading} delay={1.6}>
                  <Button className="flex items-center gap-2 w-full">
                    <File size={20} />
                    <p>Resume</p>
                  </Button>
                </Box>
              </Link>
              <div className="md:self-start flex gap-3">
                <Tooltip delayDuration={300}>
                  <TooltipTrigger asChild>
                    <Link href={"#contact"}>
                      <Button
                        variant={"outline"}
                        className="block w-full overflow-hidden"
                      >
                        Contact
                      </Button>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    <p>Open to entry-level SWE roles</p>
                  </TooltipContent>
                </Tooltip>
                <div className="flex items-center h-full gap-2">
                  <Link
                    href={config.social.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="cursor-can-hover"
                  >
                    <Button variant={"outline"}>
                      <SiGithub size={22} />
                    </Button>
                  </Link>
                  <Link
                    href={config.social.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="cursor-can-hover"
                  >
                    <Button variant={"outline"}>
                      <SiLinkedin size={22} />
                    </Button>
                  </Link>
                  {config.email && (
                    <Link
                      href={`mailto:${config.email}`}
                      aria-label="Email"
                      className="cursor-can-hover"
                    >
                      <Button variant={"outline"}>
                        <Mail size={22} />
                      </Button>
                    </Link>
                  )}
                  {config.phone && (
                    <Link
                      href={`tel:${config.phone}`}
                      aria-label="Phone"
                      className="cursor-can-hover"
                    >
                      <Button variant={"outline"}>
                        <Phone size={22} />
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
