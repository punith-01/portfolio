import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api, type InsertMessage } from "@shared/routes";
import { useContactForm } from "@/hooks/use-contact";
import { Loader2, Send } from "lucide-react";
import { motion } from "framer-motion";

export function ContactForm() {
  const mutation = useContactForm();
  
  const form = useForm<InsertMessage>({
    resolver: zodResolver(api.contact.submit.input),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const onSubmit = (data: InsertMessage) => {
    mutation.mutate(data, {
      onSuccess: () => {
        form.reset();
      }
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="bg-card/50 backdrop-blur-sm border border-white/10 p-8 md:p-12 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-green via-neon-cyan to-neon-pink" />
      
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-mono text-neon-cyan mb-2">
            01. YOUR NAME
          </label>
          <input
            {...form.register("name")}
            className="w-full bg-black/50 border border-white/10 p-4 text-white focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all"
            placeholder="Jane Doe"
          />
          {form.formState.errors.name && (
            <p className="mt-1 text-xs text-neon-pink font-mono">{form.formState.errors.name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-mono text-neon-cyan mb-2">
            02. YOUR EMAIL
          </label>
          <input
            {...form.register("email")}
            type="email"
            className="w-full bg-black/50 border border-white/10 p-4 text-white focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all"
            placeholder="jane@example.com"
          />
          {form.formState.errors.email && (
            <p className="mt-1 text-xs text-neon-pink font-mono">{form.formState.errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-mono text-neon-cyan mb-2">
            03. MESSAGE
          </label>
          <textarea
            {...form.register("message")}
            rows={5}
            className="w-full bg-black/50 border border-white/10 p-4 text-white focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all resize-none"
            placeholder="Let's build something awesome..."
          />
          {form.formState.errors.message && (
            <p className="mt-1 text-xs text-neon-pink font-mono">{form.formState.errors.message.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={mutation.isPending}
          className="w-full py-4 bg-neon-cyan/10 border border-neon-cyan text-neon-cyan font-mono font-bold hover:bg-neon-cyan hover:text-black transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="animate-spin" /> TRANSMITTING...
            </>
          ) : (
            <>
              SEND MESSAGE <Send size={18} className="group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
}
