import { useEffect, useMemo, useState } from "react";
import LoginForm from "./components/LoginForm";
import ApplicationModal from "./components/ApplicationModal";
import CreateJobModal from "./components/CreateJobModal";
import Home from "./pages/Home";
import {
  loginUser,
  getJobs,
  createApplication,
  createJob,
} from "./services/api";
import "./App.css";

function getRoleFromToken(token) {
  try {
    const payloadPart = token.split(".")[1];

    const normalizedPayload = payloadPart
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const payload = JSON.parse(atob(normalizedPayload));

    return (
      payload.role ||
      payload[
        "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
      ] ||
      ""
    );
  } catch (error) {
    console.error("Token could not be decoded:", error);
    return "";
  }
}

function App() {
  const [token, setToken] = useState(
    () => localStorage.getItem("careerPortalToken") || ""
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [jobsError, setJobsError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("All");

  const [selectedJob, setSelectedJob] = useState(null);
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicationMessage, setApplicationMessage] = useState("");
  const [submittingApplication, setSubmittingApplication] = useState(false);

  const [showJobForm, setShowJobForm] = useState(false);
  const [jobTitle, setJobTitle] = useState("");
  const [jobLocation, setJobLocation] = useState("");
  const [jobSalary, setJobSalary] = useState("");
  const [companyId, setCompanyId] = useState("1");
  const [jobFormMessage, setJobFormMessage] = useState("");
  const [creatingJob, setCreatingJob] = useState(false);

  const userRole = token ? getRoleFromToken(token) : "";
  const isAdmin = userRole.toLowerCase() === "admin";

  const locations = useMemo(() => {
    const locationList = jobs
      .map((job) => job.location)
      .filter((location) => location && location.trim() !== "");

    return [...new Set(locationList)].sort();
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return jobs.filter((job) => {
      const title = job.title?.toLowerCase() || "";
      const companyName = job.companyName?.toLowerCase() || "";
      const location = job.location?.toLowerCase() || "";

      const matchesSearch =
        title.includes(normalizedSearch) ||
        companyName.includes(normalizedSearch) ||
        location.includes(normalizedSearch);

      const matchesLocation =
        locationFilter === "All" || job.location === locationFilter;

      return matchesSearch && matchesLocation;
    });
  }, [jobs, searchTerm, locationFilter]);

  function logoutUser() {
    localStorage.removeItem("careerPortalToken");

    setToken("");
    setJobs([]);
    setJobsError("");
    setSelectedJob(null);
    setShowJobForm(false);
    setSearchTerm("");
    setLocationFilter("All");
  }

  async function loadJobs(currentToken = token) {
    if (!currentToken) {
      return;
    }

    setLoading(true);
    setJobsError("");

    try {
      const data = await getJobs(currentToken);
      setJobs(data);
    } catch (error) {
      console.error(error);

      if (error.message === "UNAUTHORIZED") {
        logoutUser();
        return;
      }

      setJobsError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) {
      loadJobs(token);
    }
  }, [token]);

  async function handleLogin(event) {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      setLoginError("Please enter your email and password.");
      return;
    }

    setLoggingIn(true);
    setLoginError("");

    try {
      const data = await loginUser(email, password);

      localStorage.setItem("careerPortalToken", data.token);

      setToken(data.token);
      setEmail("");
      setPassword("");
    } catch (error) {
      console.error(error);
      setLoginError(error.message);
    } finally {
      setLoggingIn(false);
    }
  }

  function handleLogout() {
    logoutUser();
  }

  function clearFilters() {
    setSearchTerm("");
    setLocationFilter("All");
  }

  function openApplicationForm(job) {
    setSelectedJob(job);
    setApplicantName("");
    setApplicantEmail("");
    setApplicationMessage("");
  }

  function closeApplicationForm() {
    setSelectedJob(null);
    setApplicationMessage("");
  }

  async function handleApplicationSubmit(event) {
    event.preventDefault();

    if (!applicantName.trim() || !applicantEmail.trim()) {
      setApplicationMessage("Please fill in all fields.");
      return;
    }

    setSubmittingApplication(true);
    setApplicationMessage("");

    try {
      await createApplication({
        applicantName,
        applicantEmail,
        jobId: selectedJob.id,
      });

      setApplicationMessage(
        "Application submitted successfully!"
      );

      setApplicantName("");
      setApplicantEmail("");
    } catch (error) {
      console.error(error);
      setApplicationMessage(error.message);
    } finally {
      setSubmittingApplication(false);
    }
  }

  function openJobForm() {
    setShowJobForm(true);
    setJobTitle("");
    setJobLocation("");
    setJobSalary("");
    setCompanyId("1");
    setJobFormMessage("");
  }

  function closeJobForm() {
    setShowJobForm(false);
    setJobFormMessage("");
  }

  async function handleCreateJob(event) {
    event.preventDefault();

    if (
      !jobTitle.trim() ||
      !jobLocation.trim() ||
      !jobSalary ||
      !companyId
    ) {
      setJobFormMessage("Please fill in all fields.");
      return;
    }

    const salaryNumber = Number(jobSalary);
    const companyIdNumber = Number(companyId);

    if (salaryNumber <= 0) {
      setJobFormMessage("Salary must be greater than zero.");
      return;
    }

    if (companyIdNumber <= 0) {
      setJobFormMessage("Company ID must be greater than zero.");
      return;
    }

    setCreatingJob(true);
    setJobFormMessage("");

    try {
      await createJob(token, {
        title: jobTitle,
        location: jobLocation,
        salary: salaryNumber,
        companyId: companyIdNumber,
      });

      setJobFormMessage("Job created successfully!");

      await loadJobs(token);

      setTimeout(() => {
        setShowJobForm(false);
        setJobFormMessage("");
      }, 900);
    } catch (error) {
      console.error(error);

      if (error.message === "UNAUTHORIZED") {
        logoutUser();
        return;
      }

      if (error.message === "FORBIDDEN") {
        setJobFormMessage(
          "Only admins can create job listings."
        );
        return;
      }

      setJobFormMessage(error.message);
    } finally {
      setCreatingJob(false);
    }
  }

  if (!token) {
    return (
      <LoginForm
        email={email}
        password={password}
        loginError={loginError}
        loggingIn={loggingIn}
        setEmail={setEmail}
        setPassword={setPassword}
        handleLogin={handleLogin}
      />
    );
  }

  return (
    <>
      <Home
        isAdmin={isAdmin}
        jobs={jobs}
        filteredJobs={filteredJobs}
        loading={loading}
        jobsError={jobsError}
        searchTerm={searchTerm}
        locationFilter={locationFilter}
        locations={locations}
        setSearchTerm={setSearchTerm}
        setLocationFilter={setLocationFilter}
        clearFilters={clearFilters}
        openApplicationForm={openApplicationForm}
        openJobForm={openJobForm}
        handleLogout={handleLogout}
      />

      <ApplicationModal
        selectedJob={selectedJob}
        applicantName={applicantName}
        applicantEmail={applicantEmail}
        applicationMessage={applicationMessage}
        submittingApplication={submittingApplication}
        setApplicantName={setApplicantName}
        setApplicantEmail={setApplicantEmail}
        closeApplicationForm={closeApplicationForm}
        handleApplicationSubmit={handleApplicationSubmit}
      />

      <CreateJobModal
        showJobForm={showJobForm}
        jobTitle={jobTitle}
        jobLocation={jobLocation}
        jobSalary={jobSalary}
        companyId={companyId}
        jobFormMessage={jobFormMessage}
        creatingJob={creatingJob}
        setJobTitle={setJobTitle}
        setJobLocation={setJobLocation}
        setJobSalary={setJobSalary}
        setCompanyId={setCompanyId}
        closeJobForm={closeJobForm}
        handleCreateJob={handleCreateJob}
      />
    </>
  );
}

export default App; 