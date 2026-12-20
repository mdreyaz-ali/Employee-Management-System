# Employee Management System

A full-stack web application built to simplify employee administration, attendance tracking, leave management, payroll and employee analytics.

## 🚀 Features

### Admin Dashboard
- Admin login and dashboard
- Add, view and update employee records
- Soft delete employees while preserving historical records
- Manage employee attendance
- View and manage leave requests
- Generate and manage employee payroll
- Dashboard statistics and analytics charts

### Employee Dashboard
- Employee login and dashboard
- View personal employee information
- View attendance records
- Apply for leave
- View monthly salary details
- Check salary payment status

### Authentication
- Separate Admin and Employee roles
- Session-based authentication
- Protected frontend routes

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, Bootstrap, CSS |
| Backend | Java, Spring Boot, Spring Data JPA |
| Database | MySQL |
| API Communication | Axios, REST API |
| Tools | STS, VS Code, MySQL Workbench, Git, GitHub |

## 📁 Project Structure

```text
Project_EXCELR/
│
├── Employee_management_System/
│   ├── src/
│   ├── pom.xml
│   └── mvnw
│
├── employee-management-react-app/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Database Setup

1. Open MySQL Workbench.
2. Create a database named `newproject`.
3. Configure your MySQL username and password in the backend configuration.
4. Make sure MySQL Server is running.

### 3. Run Backend

1. Open `Employee_management_System` in Spring Tool Suite.
2. Configure the database connection.
3. Run the main Spring Boot application class.

Backend URL:

```text
http://localhost:8080
```

### 4. Run Frontend

Open the frontend folder in VS Code.

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 📸 Application Screenshots

Screenshots of the following sections will be added:

- Admin Dashboard
- Employee Dashboard
- Employee Management
- Attendance Management
- Leave Management
- Payroll Management

## 💡 Key Highlights

- Full-stack development using React and Spring Boot.
- REST API integration between frontend and backend.
- MySQL database integration.
- Separate Admin and Employee functionality.
- Soft deletion to preserve employee-related history.
- Employee attendance, leave and payroll management.

## 👨‍💻 Author

Developed as a Full Stack Development Project.

**Technologies:** Java | Spring Boot | React.js | MySQL