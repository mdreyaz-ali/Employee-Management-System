# Employee Management System

A full-stack web application built to simplify employee administration, attendance tracking, leave management, payroll management, and employee analytics.

## 🚀 Features

### Admin Dashboard
- Admin login and dashboard
- Add, view, update, and manage employee records
- Soft delete employees while preserving historical records
- Manage employee attendance
- View and manage employee leave requests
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
| Tools | Spring Tool Suite (STS), VS Code, MySQL Workbench, Git, GitHub |

## 📁 Project Structure

```text
Project_EXCELR/
│
├── screenshots/
│   ├── admin-dashboard.png
│   ├── employee-dashboard.png
│   ├── attendance.png
│   ├── leave-management.png
│   └── payroll-management.png
│
├── Employee_mangement_System/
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
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/mdreyaz-ali/Employee-Management-System.git
```

### 2. Database Setup

1. Open MySQL Workbench.
2. Create a database named `newproject`.
3. Make sure MySQL Server is running.
4. Configure the following environment variables for the backend:

   - `DB_URL` = `jdbc:mysql://localhost:3306/newproject`
   - `DB_USERNAME` = Your MySQL username
   - `DB_PASSWORD` = Your MySQL password

**Note:** Keep database credentials private. Do not upload actual passwords to GitHub.

### 3. Run Backend

1. Open the `Employee_mangement_System` folder in Spring Tool Suite.
2. Configure the database environment variables.
3. Run the main Spring Boot application class.

Backend URL:

```text
http://localhost:8080
```

### 4. Run Frontend

Open the `employee-management-react-app` folder in VS Code.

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

### Admin Dashboard

![Admin Dashboard](screenshots/admin-dashboard.png)

### Employee Dashboard

![Employee Dashboard](screenshots/employee-dashboard.png)

### Attendance Management

![Attendance Management](screenshots/attendance.png)

### Leave Management

![Leave Management](screenshots/leave-management.png)

### Payroll Management

![Payroll Management](screenshots/payroll-management.png)

## 💡 Key Highlights

- Full-stack application developed using React.js and Spring Boot.
- REST API integration between frontend and backend.
- MySQL database integration using Spring Data JPA.
- Separate Admin and Employee functionality.
- Employee soft deletion to preserve historical records.
- Employee attendance and leave management.
- Payroll generation and salary tracking.
- Dashboard analytics and visual reporting.

## 👨‍💻 Author

Developed as a Full Stack Development Project.

**Technologies:** Java | Spring Boot | React.js | MySQL | JavaScript