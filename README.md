# ApplyTrack – Smart Job & Internship Application Tracker

ApplyTrack is a MERN Stack web application designed to help job seekers organize, manage, and track their job and internship applications in one place.

It provides a centralized dashboard to monitor application progress, manage application details, and stay organized throughout the job search process.

## Features

### Authentication
- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected routes.
- Logout functionality.

### Dashboard
- View total job applications.
- Monitor application statuses.
- View recently added applications.

### Application Management
- Add new job and internship applications.
- View all saved applications.
- Edit existing application details.
- Delete applications.
- Track application status:
  - Applied
  - Assessment
  - Interview
  - Selected
  - Rejected
  - On Hold

### Search and Filtering
- Search applications by company name or job role.
- Filter applications by status.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | Axios |
| Routing | React Router DOM |
| Icons | Lucide React |
| Version Control | Git, GitHub |

## Project Structure

```text
ApplyTrack/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── Dashboard.jsx
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/DIVYASREEKOLAPALLI/ApplyTrack.git
cd ApplyTrack
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |

### Applications

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Get all user applications |
| POST | `/api/applications` | Create an application |
| GET | `/api/applications/:id` | Get an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard` | Get dashboard statistics |

Protected API requests require a valid JWT token in the Authorization header:

```text
Authorization: Bearer <your_token>
```

## Security

- Passwords are hashed before storage.
- JWT authentication protects private routes and APIs.
- User-specific application records are restricted to their owners.
- Environment variables are used for sensitive configuration.
- `.env` files are excluded from version control.

## Future Enhancements

- Advanced sorting and pagination.
- Detailed application analytics.
- Profile and settings management.
- Automated backend and frontend testing.
- Improved interview reminders and notifications.

## Author

**Divya Sree Kolapalli**

B.Tech – Artificial Intelligence and Data Science (2026)

GitHub: [DIVYASREEKOLAPALLI](https://github.com/DIVYASREEKOLAPALLI)

---

*ApplyTrack – Making job application tracking simpler and more organized.*
-----------------------------------------------


Code0 was used during the review stage of ApplyTrack development.

### Development Activity 1 – Project Architecture Review

- Reviewed the MERN project structure and folder organization.
- Examined React components, routing, authentication, backend APIs, controllers, middleware, and MongoDB models.
- Identified potential code-quality issues, security considerations, and missing validations.
- Independently reviewed the findings against the existing source files.
- **Outcome:** Gained a clearer understanding of the project architecture and identified areas for improvement.

### Development Activity 2 – Functional Workflow Review

- Reviewed registration, login, JWT authentication, and protected routes.
- Examined application creation, viewing, editing, and deletion.
- Reviewed dashboard statistics and user-specific data access.
- Identified an issue with clearing interview and follow-up dates and gaps in dashboard functionality.
- **Outcome:** Documented potential issues and manual verification steps for further testing.

### Independent Verification



Code0 was used during the review stage of ApplyTrack development.

### Development Activity 1 – Project Architecture Review

- Reviewed the MERN project structure and folder organization.
- Examined React components, routing, authentication, backend APIs, controllers, middleware, and MongoDB models.
- Identified potential code-quality issues, security considerations, and missing validations.
- Independently reviewed the findings against the existing source files.
- **Outcome:** Gained a clearer understanding of the project architecture and identified areas for improvement.

### Development Activity 2 – Functional Workflow Review

- Reviewed registration, login, JWT authentication, and protected routes.
- Examined application creation, viewing, editing, and deletion.
- Reviewed dashboard statistics and user-specific data access.
- Identified an issue with clearing interview and follow-up dates and gaps in dashboard functionality.
- **Outcome:** Documented potential issues and manual verification steps for further testing.

### Independent Verification

I reviewed Code0's findings against the relevant source files. Both reviews were read-only and source-based; they did not execute the application against MongoDB. Code0 provided manual verification steps for the identified workflows. No source files were modified during these reviews.