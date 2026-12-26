# CareerTrack – Placement Tracker

CareerTrack is a MERN stack web application that helps students manage and track their job applications in one place.

## Features

- Dashboard with application statistics.
- Add new job applications.
- Track application statuses:
  - Applied
  - Assessment
  - Interview
  - Selected
  - Rejected
- Search applications by company or job role.
- Filter applications by status.
- Update application status.
- Delete applications.
- Store application data in MongoDB Atlas.
- Form validation and API error handling.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Vite | Frontend development server |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB Atlas | Database |
| Mongoose | Database modeling |
| CSS | User interface styling |

## Project Structure

```text
placement-tracker/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Application Architecture

1. The user interacts with the React frontend.
2. React sends HTTP requests to the Express REST API.
3. Express processes requests using the application routes.
4. Mongoose communicates with MongoDB Atlas.
5. The backend returns JSON responses to the frontend.
6. React updates the dashboard based on the API response.

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/DivyankaBehera/CareerTrack-Placement-Tracker.git
cd CareerTrack-Placement-Tracker
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Set up the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

Base URL: `http://localhost:5000/api/applications`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Fetch all applications |
| POST | `/` | Add an application |
| PUT | `/:id` | Update an application |
| DELETE | `/:id` | Delete an application |

## Code0 AI-Assisted Development

Code0 was used as an AI development assistant during the development and review of CareerTrack.

### Activity 1: Project Architecture Analysis
- Asked Code0 to analyze the MERN project structure.
- Reviewed how React, Express, Node.js, and MongoDB interact.
- Independently examined the project files and application flow.
- Outcome: Improved understanding of the complete application architecture.

### Activity 2: Backend API Code Review
- Used Code0 to review backend routes, database configuration, and Mongoose schema.
- Identified possible improvements in validation, error handling, and API security.
- Reviewed the suggestions against the existing backend implementation.
- Outcome: Better understanding of backend reliability and API design.

### Activity 3: Frontend Code Review
- Used Code0 to analyze React components and CSS.
- Identified possible improvements in API handling, loading states, error messages, and accessibility.
- Reviewed the recommendations and compared them with the existing frontend.
- Outcome: Improved understanding of React application structure and frontend debugging.

**Note:** Code0 was used for analysis and code-review assistance. Its suggestions were reviewed rather than automatically accepted.

## Learning Outcomes

- Hands-on experience with MERN stack development.
- Understanding REST API development and integration.
- Working with MongoDB Atlas and Mongoose.
- Implementing CRUD operations.
- Managing frontend state and API responses.
- Using AI-assisted development tools for code analysis and review.

## Future Improvements

- Edit complete application details.
- Add user authentication.
- Add charts and application analytics.
- Deploy the frontend and backend.

## Repository

[GitHub – CareerTrack Placement Tracker](https://github.com/DivyankaBehera/CareerTrack-Placement-Tracker)

---

Developed as a MERN stack placement tracking project.

## Application Screenshots

### Dashboard
![CareerTrack Dashboard](screenshots/dashboard.png)

### Add Application
![Add Application Form](screenshots/add-application.png)

### Search and Filter
![Search and Filter Applications](screenshots/search-filter.png)

## Code0 Development Evidence

The following screenshots document my actual Code0-assisted development activities. Code0 was used to analyze and review the existing implementation. I independently reviewed the suggestions and verified the project functionality.

### Activity 1: Project Architecture Analysis

Code0 analyzed the project structure and explained the communication between React, Express and MongoDB.

![Architecture Analysis 1](screenshots/code0-activity-1-arch1.png)

![Architecture Analysis 2](screenshots/code0-activity1-arch2.png)

![Architecture Analysis 3](screenshots/code0-activity1-arch3.png)

![Architecture Analysis 4](screenshots/code0-activity1-arch4.png)

![Architecture Analysis 5](screenshots/code0-activity1-arch5.png)

### Activity 2: Backend API Code Review

Code0 reviewed the backend implementation, including MongoDB connectivity, CRUD operations, validation and error handling.

![Backend Review 1](screenshots/code0-activity2-backend1.png)

![Backend Review 2](screenshots/code0-activity2-backend2.png)

![Backend Review 3](screenshots/code0-activity2-backend3.png)

### Activity 3: React Frontend Code Review

Code0 reviewed React state management, API integration, forms, search, filtering and error handling.

![Frontend Review 1](screenshots/code0-activity3-frontend1.png)

![Frontend Review 2](screenshots/code0-activity3-frontend2.png)

![Frontend Review 3](screenshots/code0-activity3-frontend3.png)