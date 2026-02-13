import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export function ScrollIndicator() {
    return (
        <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            onClick={() => {
                window.scrollTo({
                    top: window.innerHeight,
                    behavior: 'smooth',
                });
            }}
        >
            <span className="text-sm text-gray-400 uppercase tracking-widest">Scroll</span>
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
                <ChevronDown className="w-6 h-6 text-gray-400" />
            </motion.div>
        </motion.div>
    );
}
