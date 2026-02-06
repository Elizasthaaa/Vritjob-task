import { AnimatePresence, motion } from "framer-motion";
import { Button } from "./Button";
import { Icon } from "@iconify/react";
import "./JobDetail.css";

export function JobDetail({ open, job, onClose, onApply }) {
  return (
    <AnimatePresence>
      {open && job && (
        <motion.div
          className="jobdetail-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.button
            aria-label="Close modal"
            className="jobdetail-backdrop"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="jobdetail-modal"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.25 }}
          >
            <div className="jobdetail-content">
              <div className="jobdetail-header">
                <div>
                  <h2 className="jobdetail-title">{job.title}</h2>
                  <p className="jobdetail-subtitle">
                    {job.company} • {job.location} • {job.experience} • {job.type}
                  </p>
                </div>

                <button
                  onClick={onClose}
                  className="jobdetail-close"
                  aria-label="Close"
                >
                  <Icon icon="mdi:close" />
                </button>
              </div>

              <div className="jobdetail-section jobdetail-description">
                <p className="jobdetail-section-title">
                  Job Description
                </p>

                <p className="jobdetail-text">
                  {job.description}{" "}
                </p>
              </div>

              <div className="jobdetail-section">
                <p className="jobdetail-section-title">
                  Required Skills
                </p>

                <div className="jobdetail-skills">
                  {job.skills.map((s) => (
                    <span key={s} className="jobdetail-skill">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="jobdetail-actions">
                <Button variant="secondary" onClick={onClose}>
                  Close
                </Button>
                <Button onClick={() => onApply(job)}>
                  Apply Now
                </Button>
              </div>
            </div>

            {/* Bottom gradient
            <div className="jobdetail-gradient" /> */}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
