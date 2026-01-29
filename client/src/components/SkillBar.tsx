import { motion } from "framer-motion";

interface SkillBarProps {
  name: string;
  percentage: number;
  color?: string;
  delay?: number;
}

export function SkillBar({ name, percentage, color = "bg-neon-green", delay = 0 }: SkillBarProps) {
  return (
    <div className="mb-6">
      <div className="flex justify-between mb-2 font-mono text-sm">
        <span className="text-white font-bold">{name}</span>
        <span className="text-muted-foreground">{percentage}%</span>
      </div>
      <div className="h-2 w-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className={`h-full ${color} shadow-[0_0_10px_rgba(57,255,20,0.5)] relative`}
        >
          <div className="absolute right-0 top-0 bottom-0 w-1 bg-white animate-pulse" />
        </motion.div>
      </div>
    </div>
  );
}
