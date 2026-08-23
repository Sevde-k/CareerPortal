function CreateJobModal({
  showJobForm,
  jobTitle,
  jobLocation,
  jobSalary,
  companyId,
  jobFormMessage,
  creatingJob,
  setJobTitle,
  setJobLocation,
  setJobSalary,
  setCompanyId,
  closeJobForm,
  handleCreateJob,
}) {
  if (!showJobForm) {
    return null;
  }

  return (
    <div
      className="modal-overlay"
      onMouseDown={closeJobForm}
    >
      <div
        className="application-modal"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          className="close-button"
          type="button"
          onClick={closeJobForm}
          aria-label="Close job form"
        >
          ×
        </button>

        <h2>Create New Job</h2>

        <p className="modal-company">
          Admin Panel
        </p>

        <form onSubmit={handleCreateJob}>
          <label htmlFor="jobTitle">
            Job Title
          </label>

          <input
            id="jobTitle"
            type="text"
            value={jobTitle}
            onChange={(event) =>
              setJobTitle(event.target.value)
            }
            placeholder="Example: Software Developer"
          />

          <label htmlFor="jobLocation">
            Location
          </label>

          <input
            id="jobLocation"
            type="text"
            value={jobLocation}
            onChange={(event) =>
              setJobLocation(event.target.value)
            }
            placeholder="Example: Istanbul"
          />

          <label htmlFor="jobSalary">
            Salary
          </label>

          <input
            id="jobSalary"
            type="number"
            min="1"
            value={jobSalary}
            onChange={(event) =>
              setJobSalary(event.target.value)
            }
            placeholder="Example: 75000"
          />

          <label htmlFor="companyId">
            Company ID
          </label>

          <input
            id="companyId"
            type="number"
            min="1"
            value={companyId}
            onChange={(event) =>
              setCompanyId(event.target.value)
            }
          />

          <p className="field-help">
            Sektor Soft için Company ID: 1
          </p>

          <button
            className="submit-button"
            type="submit"
            disabled={creatingJob}
          >
            {creatingJob
              ? "Creating..."
              : "Create Job"}
          </button>
        </form>

        {jobFormMessage && (
          <p className="application-message">
            {jobFormMessage}
          </p>
        )}
      </div>
    </div>
  );
}

export default CreateJobModal; 