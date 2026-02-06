import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@iconify/react";
import "./Toast.css";

export function Toast({ open, message, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="toast-wrapper"
          initial={{ opacity: 0, y: -20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.98 }}
          transition={{ duration: 0.25 }}
        >
          <div className="toast">
            <div className="toast-content">
              <div className="toast-indicator" />

              <div className="toast-text">
                <p className="toast-title">Success</p>
                <p className="toast-message">{message}</p>
              </div>

              <button
                onClick={onClose}
                className="toast-close"
                aria-label="Close toast"
              >
                <Icon icon="mdi:close" className="text-lg" />
              </button>

            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
