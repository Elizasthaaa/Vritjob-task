import { useMemo, useState } from "react";
import { JOBS } from "../data/jobs";
import { SearchBar } from "../components/SearchBar";
import { JobCard } from "../components/JobCard";
import { JobDetail } from "../components/JobDetail";
import { Toast } from "../components/Toast";
import "./JobPage.css";

const FILTERS = ["All", "Remote", "Internship", "Full-time"];

function Logo() {
  return (
    <div className="logo">
      <div className="logo-icon">
        <span>JF</span>
      </div>
      <div>
        <p className="logo-title">JobFinder</p>
        <p className="logo-subtitle">Mini Job Portal</p>
      </div>
    </div>
  );
}

export default function JobsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [toast, setToast] = useState(false);

  const jobs = useMemo(() => {
    const q = search.toLowerCase().trim();

    return JOBS.filter((job) => {
      const matchesFilter = filter === "All" ? true : job.type === filter;

      const matchesSearch = q
        ? (
            job.title +
            job.company +
            job.location +
            job.type +
            job.skills.join(" ")
          )
            .toLowerCase()
            .includes(q)
        : true;

      return matchesFilter && matchesSearch;
    });
  }, [search, filter]);

  function onOpenJob(job) {
    setSelectedJob(job);
    setOpen(true);
  }

  function onApply() {
    setOpen(false);
    setToast(true);
    setTimeout(() => setToast(false), 2200);
  }

  return (
    <div className="jobs-page">
      {/* Top Bar */}
      <header className="topbar">
        <div className="topbar-inner">
          <Logo />
        </div>
      </header>

      <main className="page-container">
        {/* Hero */}
        <section className="hero">
          <div className="hero-blob hero-blob-indigo" />
          <div className="hero-blob hero-blob-emerald" />

          <div className="hero-content">
            <div className="hero-text">
              <h1>Find your dream job</h1>
              <p>Search, filter and apply</p>

              <div className="hero-stats">
                <Stat label="Open roles" value={JOBS.length} />
                <Stat
                  label="Remote"
                  value={JOBS.filter((j) => j.type === "Remote").length}
                />
                <Stat
                  label="Internships"
                  value={JOBS.filter((j) => j.type === "Internship").length}
                />
                <Stat
                  label="Full-time"
                  value={JOBS.filter((j) => j.type === "Full-time").length}
                />
              </div>
            </div>

            <div className="hero-search">
              <SearchBar value={search} onChange={setSearch} />
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="filters">
          <p className="filters-text">
            Showing <span>{jobs.length}</span> jobs
          </p>

          <div className="filter-chips">
            {FILTERS.map((f) => (
              <FilterChip
                key={f}
                active={f === filter}
                onClick={() => setFilter(f)}
              >
                {f}
              </FilterChip>
            ))}
          </div>
        </section>

        {/* Job List */}
        <section className="job-grid">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} onSelect={onOpenJob} />
          ))}
        </section>

        {/* Empty state */}
        {jobs.length === 0 && (
          <div className="empty-state">
            <p className="empty-title">No jobs found</p>
            <p className="empty-text">Try another search or filter.</p>
          </div>
        )}
      </main>

      {/* Modal */}
      <JobDetail
        open={open}
        job={selectedJob}
        onClose={() => setOpen(false)}
        onApply={onApply}
      />

      {/* Toast */}
      <Toast
        open={toast}
        message="Application submitted successfully."
        onClose={() => setToast(false)}
      />
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="stat">
      <p className="stat-label">{label}</p>
      <p className="stat-value">{value}</p>
    </div>
  );
}

function FilterChip({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`filter-chip ${active ? "active" : ""}`}
    >
      {children}
    </button>
  );
}
