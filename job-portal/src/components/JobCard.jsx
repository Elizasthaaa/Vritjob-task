import { motion } from "framer-motion";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { Icon } from "@iconify/react";
import "./JobCard.css";

function initials(name = "") {
  const parts = name.trim().split(" ").filter(Boolean);
  const a = parts[0]?.[0] ?? "C";
  const b = parts[1]?.[0] ?? "";
  return (a + b).toUpperCase();
}

function IconText({ icon, text }) {
  return (
    <span className="jobcard-icon-text">
      <Icon icon={icon} className="jobcard-icon" />
      {text}
    </span>
  );
}

export function JobCard({ job, onSelect }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.18 }}
      className="jobcard"
    >
      <div className="jobcard-header">
        <div className="jobcard-company">
          {/* Logo */}
          <div className="jobcard-avatar">
            <span>{initials(job.company)}</span>
          </div>

          <div>
            <h3 className="jobcard-title">{job.title}</h3>
            <p className="jobcard-company-name">{job.company}</p>

            <div className="jobcard-meta">
              <IconText icon="mdi:map-marker-outline" text={job.location} />
              <IconText icon="mdi:briefcase-outline" text={job.experience} />
              <IconText icon="mdi:clock-outline" text={job.type} />
            </div>
          </div>
        </div>

        <Badge text={job.type} />
      </div>

      <p className="jobcard-description">{job.description}</p>

      <div className="jobcard-footer">
        <div className="jobcard-skills">
          {job.skills.slice(0, 3).map((s) => (
            <span key={s} className="jobcard-skill">
              {s}
            </span>
          ))}
        </div>

        <Button onClick={() => onSelect(job)}>View Details</Button>
      </div>
    </motion.div>
  );
}
