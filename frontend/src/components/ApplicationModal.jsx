function ApplicationModal({
  selectedJob,
  applicantName,
  applicantEmail,
  applicationMessage,
  submittingApplication,
  setApplicantName,
  setApplicantEmail,
  closeApplicationForm,
  handleApplicationSubmit,
}) {
  if (!selectedJob) {
    return null;
  }

  return (
    <div
      className="modal-overlay"
      onMouseDown={closeApplicationForm}
    >
      <div
        className="application-modal"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          className="close-button"
          type="button"
          onClick={closeApplicationForm}
          aria-label="Close application form"
        >
          ×
        </button>

        <h2>Apply for {selectedJob.title}</h2>

        <p className="modal-company">
          {selectedJob.companyName}
        </p>

        <form onSubmit={handleApplicationSubmit}>
          <label htmlFor="applicantName">
            Full Name
          </label>

          <input
            id="applicantName"
            type="text"
            value={applicantName}
            onChange={(event) =>
              setApplicantName(event.target.value)
            }
            placeholder="Enter your full name"
          />

          <label htmlFor="applicantEmail">
            Email
          </label>

          <input
            id="applicantEmail"
            type="email"
            value={applicantEmail}
            onChange={(event) =>
              setApplicantEmail(event.target.value)
            }
            placeholder="Enter your email"
          />

          <button
            className="submit-button"
            type="submit"
            disabled={submittingApplication}
          >
            {submittingApplication
              ? "Submitting..."
              : "Submit Application"}
          </button>
        </form>

        {applicationMessage && (
          <p className="application-message">
            {applicationMessage}
          </p>
        )}
      </div>
    </div>
  );
}

export default ApplicationModal;