import { motion } from "framer-motion";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  color?: "green" | "pink" | "cyan";
}

export function SectionHeader({ title, subtitle, align = "left", color = "green" }: SectionHeaderProps) {
  const colorClass = 
    color === "pink" ? "text-neon-pink glow-text-pink" : 
    color === "cyan" ? "text-neon-cyan" : 
    "text-neon-green glow-text-green";

  const borderColor = 
    color === "pink" ? "border-neon-pink" : 
    color === "cyan" ? "border-neon-cyan" : 
    "border-neon-green";

  return (
    <div className={`mb-12 ${align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left"}`}>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className={`text-3xl md:text-5xl font-bold font-mono tracking-tighter ${colorClass} mb-4`}>
          {title}
        </h2>
        {subtitle && (
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
            {subtitle}
          </p>
        )}
        <div className={`h-1 w-24 bg-current mt-4 ${borderColor} ${align === "center" ? "mx-auto" : align === "right" ? "ml-auto" : "mr-auto"}`} />
      </motion.div>
    </div>
  );
}
