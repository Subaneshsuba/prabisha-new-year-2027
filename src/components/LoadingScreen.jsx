import { motion, AnimatePresence } from 'framer-motion';
import GoldenStar from './GoldenStar';
import { siteConfig } from '../config/siteConfig';

export default function LoadingScreen({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loading-screen"
          role="status"
          aria-live="polite"
          aria-label="Preparing a special surprise for PRABISHA"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ scale: 0.65, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <GoldenStar size={72} />
          </motion.div>

          <motion.h1
            className="loading-name gold-shimmer-text"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
          >
            {siteConfig.brand.recipientName}
          </motion.h1>

          <motion.p
            className="loading-caption"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.7 }}
          >
            Preparing New Year {siteConfig.brand.year}
          </motion.p>

          <div className="loading-bar" aria-hidden="true">
            <div className="loading-bar__fill" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
