# EduScope – Training Evaluation System

EduScope is a training management and evaluation system built as a university team project. It manages departments, employees, trainers, courses, training sessions, agendas, attendance records and performance reports, with an admin login secured by JWT.

> **Project status: learning project, runs locally.** This was built to practise ASP.NET Core Web API, Entity Framework Core, SQL Server and React. It is not hosted online; follow the steps below to run it on your own machine.

## Tech Stack

- **Backend:** C#, ASP.NET Core 8 Web API, Entity Framework Core 8, SQL Server
- **Authentication:** JWT, passwords hashed with BCrypt
- **Frontend:** React 19 + Vite, Axios
- **API docs:** Swagger (Development only)

## Project Structure

```text
.
├── AHUProject.sln
├── AHUProject/                 # ASP.NET Core Web API
│   ├── Controllers/            # Agendas, Courses, Departments, Employees,
│   │                           # Sessions, Trainers, Records, PerformanceReports,
│   │                           # Login, Audio upload
│   ├── DTOs/                   # Login, Sessions and Trainer request/response models
│   ├── Helpers/JwtHelper.cs    # Creates the JWT for an admin login
│   ├── Models/                 # EF Core entities and AppDbContext
│   ├── Migrations/             # EF Core migrations
│   └── Program.cs              # Services, CORS, JWT, Swagger
└── frontend/                   # React + Vite admin dashboard
```

## Run Locally

### Requirements

- .NET 8 SDK
- SQL Server (or SQL Server Express / LocalDB, or SQL Server in Docker)
- Node.js 20+ and npm

### 1. Configure the backend

The default connection string in `AHUProject/appsettings.json` uses the local default SQL Server instance (`Server=.`). Change it, or override it with the `ConnectionStrings__DefaultConnection` environment variable.

Set a JWT signing key (at least 32 characters). It is **not** stored in `appsettings.json`, and the API refuses to start without it:

```bash
cd AHUProject
dotnet user-secrets set "Jwt:Key" "$(openssl rand -base64 48)"
```

Or use an environment variable instead: `export Jwt__Key="<long random value>"`.

### 2. Create the database and start the API

```bash
dotnet ef database update
dotnet run --urls http://localhost:5000
```

The frontend login page calls `http://localhost:5000`, so run the API on that port. Swagger UI is at `http://localhost:5000/swagger`.

### 3. Create an admin user

There is no seed data. Create an employee with `"isAdmin": true` through `POST /api/Employees` in Swagger; the password is hashed with BCrypt before it is saved.

### 4. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` and sign in with the admin account. The API allows this origin through `Cors:AllowedOrigins` in `appsettings.json`.

## Known Limitations

- Endpoints are not yet protected with `[Authorize]`; the JWT is issued at login but not enforced on the API.
- Controllers use `AppDbContext` directly; there is no separate service layer.
- No automated tests yet.
