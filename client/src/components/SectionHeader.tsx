import { motion } from "framer-motion";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  color?: "blue" | "purple" | "pink" | "emerald" | "green" | "cyan";
}

export function SectionHeader({ title, subtitle, align = "left", color = "blue" }: SectionHeaderProps) {
  const gradients: Record<string, string> = {
    blue: "from-blue-600 to-cyan-500",
    purple: "from-purple-600 to-pink-500",
    pink: "from-pink-500 to-rose-500",
    emerald: "from-emerald-500 to-teal-500",
    green: "from-green-500 to-emerald-500",
    cyan: "from-cyan-500 to-blue-500",
  };

  const bgGradients: Record<string, string> = {
    blue: "from-blue-500 to-cyan-400",
    purple: "from-purple-500 to-pink-400",
    pink: "from-pink-500 to-rose-400",
    emerald: "from-emerald-500 to-teal-400",
    green: "from-green-500 to-emerald-400",
    cyan: "from-cyan-500 to-blue-400",
  };

  return (
    <div className={`mb-12 ${align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left"}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2
          className={`text-3xl md:text-5xl font-bold tracking-tight mb-4 bg-gradient-to-r ${gradients[color]} bg-clip-text text-transparent`}
        >
          {title}
        </h2>
        {subtitle && (
          <p className="text-gray-600 text-lg max-w-2xl mx-auto font-light">
            {subtitle}
          </p>
        )}
        <motion.div
          className={`h-1.5 w-24 rounded-full bg-gradient-to-r ${bgGradients[color]} mt-4 ${align === "center" ? "mx-auto" : align === "right" ? "ml-auto" : "mr-auto"}`}
          initial={{ width: 0 }}
          whileInView={{ width: 96 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        />
      </motion.div>
    </div>
  );
}
