import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";

function Home({
  isAdmin,
  jobs,
  filteredJobs,
  loading,
  jobsError,
  searchTerm,
  locationFilter,
  locations,
  setSearchTerm,
  setLocationFilter,
  clearFilters,
  openApplicationForm,
  openJobForm,
  handleLogout,
}) {
  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div>
            <h1>Career Portal</h1>
            <p>Find the right opportunity for your career.</p>
          </div>

          <button
            className="logout-button"
            type="button"
            onClick={handleLogout}
          >
            Log Out
          </button>
        </div>
      </header>

      <main className="jobs-section">
        <div className="jobs-heading">
          <div>
            <h2>Available Jobs</h2>

            {isAdmin && (
              <p className="admin-label">
                Admin account
              </p>
            )}
          </div>

          {isAdmin && (
            <button
              className="add-job-button"
              type="button"
              onClick={openJobForm}
            >
              + Add New Job
            </button>
          )}
        </div>

        <SearchBar
          searchTerm={searchTerm}
          locationFilter={locationFilter}
          locations={locations}
          setSearchTerm={setSearchTerm}
          setLocationFilter={setLocationFilter}
          clearFilters={clearFilters}
        />

        {!loading && !jobsError && (
          <p className="result-count">
            {filteredJobs.length} job
            {filteredJobs.length !== 1 ? "s" : ""} found
          </p>
        )}

        {loading && (
          <p className="status-message">
            Loading jobs...
          </p>
        )}

        {jobsError && (
          <p className="error-message">
            {jobsError}
          </p>
        )}

        {!loading &&
          !jobsError &&
          jobs.length === 0 && (
            <p className="status-message">
              No jobs available.
            </p>
          )}

        {!loading &&
          !jobsError &&
          jobs.length > 0 &&
          filteredJobs.length === 0 && (
            <div className="no-results">
              <h3>No matching jobs found</h3>

              <p>
                Try changing your search or location filter.
              </p>

              <button
                type="button"
                onClick={clearFilters}
              >
                Show All Jobs
              </button>
            </div>
          )}

        <div className="jobs-container">
          {filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onApply={openApplicationForm}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default Home; 