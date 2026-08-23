const API_URL = "http://localhost:5248/api";

export async function loginUser(email, password) {
  const response = await fetch(`${API_URL}/Auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: email.trim(),
      password,
    }),
  });

  if (!response.ok) {
    throw new Error("Email or password is incorrect.");
  }

  return await response.json();
}

export async function getJobs(token) {
  const response = await fetch(`${API_URL}/Jobs`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 401) {
    throw new Error("UNAUTHORIZED");
  }

  if (!response.ok) {
    throw new Error(
      `Jobs could not be loaded. Error: ${response.status}`
    );
  }

  return await response.json();
}

export async function createApplication({
  applicantName,
  applicantEmail,
  jobId,
}) {
  const response = await fetch(`${API_URL}/Applications`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      applicantName: applicantName.trim(),
      applicantEmail: applicantEmail.trim(),
      jobId,
    }),
  });

  if (!response.ok) {
    throw new Error(
      `Application failed. Error: ${response.status}`
    );
  }

  return await response.json();
}

export async function createJob(
  token,
  {
    title,
    location,
    salary,
    companyId,
  }
) {
  const response = await fetch(`${API_URL}/Jobs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      title: title.trim(),
      location: location.trim(),
      salary: Number(salary),
      companyId: Number(companyId),
    }),
  });

  if (response.status === 401) {
    throw new Error("UNAUTHORIZED");
  }

  if (response.status === 403) {
    throw new Error("FORBIDDEN");
  }

  if (!response.ok) {
    throw new Error(
      `Job could not be created. Error: ${response.status}`
    );
  }

  return await response.json();
} 