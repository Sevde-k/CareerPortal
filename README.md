# Career Portal

Career Portal is a full-stack web application developed for managing job listings and job applications.

The project includes a React frontend, an ASP.NET Core Web API backend, and a Microsoft SQL Server database.

## Features

### Authentication
- User registration
- User login
- JWT-based authentication
- Role-based authorization
- Persistent login using local storage
- Logout functionality

### Job Management
- View available job listings
- Search jobs by title, company, or location
- Filter jobs by location
- View company, location, and salary information
- Admin users can create new job listings

### Job Applications
- Apply for available jobs
- Enter applicant name and email
- Applications are stored in the database
- Application status support

### Admin Features
- Admin role detection using JWT
- Role-based protected API endpoints
- Create new job listings
- Admin-only controls in the frontend

## Technologies

### Frontend
- React
- JavaScript
- Vite
- HTML
- CSS
- Fetch API

### Backend
- ASP.NET Core Web API
- C#
- Entity Framework Core
- JWT Authentication
- Serilog
- Swagger / OpenAPI

### Database
- Microsoft SQL Server
- Docker
- Entity Framework Core Migrations

## Project Structure

```text
CareerPortal/
│
├── backend/
│   └── CareerPortal.API/
│       ├── Controllers/
│       ├── Data/
│       ├── DTOs/
│       ├── Middleware/
│       ├── Migrations/
│       ├── Models/
│       ├── Repositories/
│       ├── Services/
│       └── Program.cs
│
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── ApplicationModal.jsx
│       │   ├── CreateJobModal.jsx
│       │   ├── JobCard.jsx
│       │   ├── LoginForm.jsx
│       │   └── SearchBar.jsx
│       │
│       ├── pages/
│       │   └── Home.jsx
│       │
│       ├── services/
│       │   └── api.js
│       │
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
│
├── database/
├── .gitignore
└── README.md
```

## Architecture

The backend follows a layered structure:

```text
Controller
    ↓
Service
    ↓
Repository
    ↓
Entity Framework Core
    ↓
SQL Server
```

DTOs are used to control the data transferred between the API and the client.

The frontend is divided into reusable React components, pages, and API services.

## API Endpoints

### Authentication

```text
POST /api/Auth/register
POST /api/Auth/login
```

### Jobs

```text
GET    /api/Jobs
POST   /api/Jobs
DELETE /api/Jobs/{id}
```

Creating and deleting job listings requires an Admin account.

### Applications

```text
GET    /api/Applications
POST   /api/Applications
DELETE /api/Applications/{id}
```

## Running the Project

### 1. Start the Database

Make sure the SQL Server Docker container used by the project is running.

### 2. Start the Backend

Navigate to:

```bash
cd backend/CareerPortal.API
```

Run:

```bash
dotnet run
```

The API runs locally on:

```text
http://localhost:5248
```

### 3. Start the Frontend

Open another terminal and navigate to:

```bash
cd frontend
```

Install dependencies if necessary:

```bash
npm install
```

Then run:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Tested Functionality

The following functionality has been manually tested:

- Successful admin login
- Invalid login rejection
- JWT authentication
- Job listing retrieval
- Job search
- Location filtering
- Clear filters
- Job application submission
- Admin job creation
- Logout
- Session removal after logout

## Security

The application uses JWT Bearer authentication.

Protected backend endpoints use ASP.NET Core authorization, including role-based authorization for Admin operations.

Passwords are stored as password hashes rather than plain-text passwords.

Sensitive configuration and generated files should not be committed to source control.

## Future Improvements

Possible future improvements include:

- Applicant dashboard
- Admin application management interface
- Job editing
- Company management
- Pagination
- Improved form validation
- Automated tests
- Deployment to a cloud environment

## Purpose

This project was developed as a full-stack software development project to practice:

- REST API development
- Database integration
- Authentication and authorization
- Layered backend architecture
- React component architecture
- Frontend/backend communication 

## Screenshots

### Login Screen

![Login Screen](screenshots/login.png)

### Job Listings

![Job Listings](screenshots/jobs.png)

### Admin - Create New Job

![Admin Create Job](screenshots/admin.png) 