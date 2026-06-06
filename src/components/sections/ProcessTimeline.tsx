"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  MessageSquare,
  FileSearch,
  FolderOpen,
  Send,
  HeadphonesIcon,
} from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { SectionBackdrop } from "@/components/shared/SectionBackdrop";
import { useMotionConfig } from "@/lib/animations";

const steps = [
  { icon: MessageSquare, title: "Consultation", description: "Understand your goals and requirements" },
  { icon: FileSearch, title: "Document Review", description: "Assess existing documents and gaps" },
  { icon: FolderOpen, title: "File Preparation", description: "Organize and prepare complete files" },
  { icon: Send, title: "Submission Guidance", description: "Coordinate submission with authorities" },
  { icon: HeadphonesIcon, title: "Follow-up Support", description: "Ongoing coordination until completion" },
];

export function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.75], ["0%", "100%"]);
  const { prefersReducedMotion, hydrated } = useMotionConfig();

  return (
    <section className="relative overflow-hidden section-padding bg-ice" ref={ref}>
      <SectionBackdrop variant="light" showMap={false} showRoutes />
      <Container className="relative z-10">
        <SectionHeader
          badge="Our Process"
          title="A Clear, Structured Approach"
          description="Five professional steps from initial consultation to dedicated follow-up support."
        />
        <div className="relative mx-auto max-w-3xl">
          <div
            className="absolute left-[1.35rem] top-2 hidden h-[calc(100%-1rem)] w-px bg-border md:left-6 md:block"
            aria-hidden
          >
            <motion.div
              className="w-full origin-top bg-gradient-to-b from-teal via-aqua to-gold/80"
              style={{
                height:
                  !hydrated || prefersReducedMotion
                    ? prefersReducedMotion
                      ? "100%"
                      : "0%"
                    : lineHeight,
              }}
            />
          </div>
          <div className="space-y-5 sm:space-y-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={i * 0.08} direction="left">
                  <div className="relative flex gap-4 sm:gap-6">
                    <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-teal/20 bg-navy text-white shadow-lg shadow-navy/20 sm:h-12 sm:w-12">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="glass-card flex-1 p-4 sm:p-5">
                      <span className="text-[0.65rem] font-bold uppercase tracking-widest text-teal sm:text-xs">
                        Step {i + 1}
                      </span>
                      <h3 className="mt-1 text-base font-semibold text-navy sm:text-lg">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
