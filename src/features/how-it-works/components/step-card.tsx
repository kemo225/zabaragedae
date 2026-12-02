import type { Step } from "@/src/features/how-it-works/data/steps-data";
import { motion } from "framer-motion";

interface StepCardProps {
  step: Step;
  t: (key: string) => string;
}

export function StepCard({ step, t }: StepCardProps) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="flex h-full min-h-[200px] sm:min-h-[250px] flex-col border border-[#D4AF37]/25 bg-[#0F4849] p-5 min-[380px]:p-6 md:p-8 lg:p-10 transition-colors duration-300 hover:border-[#C9A659]/60"
    >
      <span
        className="grid size-9 place-items-center border border-[#C9A659] font-sans text-xs font-medium tracking-[0.08em] text-[#C9A659]"
        aria-hidden="true"
      >
        {String(step.id).padStart(2, "0")}
      </span>
      <h3 className="mt-6 font-serif text-lg font-semibold leading-snug text-[#F8F9FA] md:text-xl">
        {t(step.titleKey)}
      </h3>
      <p className="mt-3 text-sm leading-[1.6] text-[#CBD5E1]">
        {t(step.descriptionKey)}
      </p>
    </motion.article>
  );
}
