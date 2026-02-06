import "./Badge.css";

export function Badge({ text }) {
  const variant =
    text === "Internship"
      ? "internship"
      : text === "Remote"
      ? "remote"
      : "fulltime";

  return <span className={`badge badge--${variant}`}>{text}</span>;
}
