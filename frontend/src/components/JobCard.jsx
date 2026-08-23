function JobCard({ job, onApply }) {
  return (
    <article className="job-card">
      <h3>{job.title}</h3>

      <p className="company">
        {job.companyName || "Company information unavailable"}
      </p>

      <div className="job-details">
        <p>
          <strong>Location:</strong> {job.location}
        </p>

        <p>
          <strong>Salary:</strong>{" "}
          {job.salary
            ? `${job.salary.toLocaleString("tr-TR")} TL`
            : "Not specified"}
        </p>
      </div>

      <button
        className="apply-button"
        type="button"
        onClick={() => onApply(job)}
      >
        Apply Now
      </button>
    </article>
  );
}

export default JobCard;  