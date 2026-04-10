# Renofield - Construction Project Management System

A full-stack construction project management application built with React, Node.js/Express, and MySQL. Renofield helps construction companies manage projects, workers, daily reports, safety checks, delays, and more.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Dependency List](#dependency-list)
  - [Frontend Dependencies](#frontend-dependencies)
  - [Backend Dependencies](#backend-dependencies)
- [Environment Variables](#environment-variables)
  - [Frontend (.env)](#frontend-env)
  - [Backend](#backend)
- [Database Schema](#database-schema)
  - [Core Models](#core-models)
- [API Endpoints](#api-endpoints)
  - [Authentication](#authentication)
  - [Projects](#projects)
  - [Workers](#workers)
  - [Reports](#reports)
- [Running the Application](#running-the-application)
- [Deployment Notes](#deployment-notes)

---

## Project Overview

Renofield is a construction project management system that enables:
- Project creation and management
- Worker tracking and assignment
- Daily progress reporting
- Safety checklists
- Delay tracking and causes
- Material delivery management
- Quality control documentation
- Support/ticketing system

---

## Tech Stack

| Layer | Technology |
|-------|-------------|
| Frontend | React 18, Vite, Tailwind CSS, Redux Toolkit |
| Backend | Node.js, Express.js |
| Database | MySQL, Sequelize ORM |
| Authentication | JWT (JSON Web Tokens) |
| File Upload | express-fileupload |
| Session | express-session |

---

## Project Structure

```
renofield/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── redux/          # Redux state management
│   │   ├── utils/          # API utilities
│   │   ├── hooks/          # Custom React hooks
│   │   ├── images/         # Static images
│   │   └── layout/         # Layout components
│   ├── public/             # Public assets
│   ├── package.json
│   └── vite.config.js
│
└── backend/                 # Express backend application
    ├── controller/          # Request handlers
    ├── models/             # Sequelize models
    ├── routes/             # API routes
    ├── middleware/        # Custom middleware
    ├── helpers/            # Helper functions
    ├── config/             # Configuration files
    ├── public/            # Static files
    ├── dist/              # Built frontend
    ├── package.json
    └── renofield.js       # Entry point
```

---

## Setup Instructions

### Prerequisites

- Node.js (v14+ recommended)
- MySQL (v5.7+)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create the MySQL database:
   ```sql
   CREATE DATABASE renofield;
   ```

4. Configure database connection in `config/config.json`:
   ```json
   {
     "development": {
       "username": "your_mysql_username",
       "password": "your_mysql_password",
       "database": "renofield",
       "host": "127.0.0.1",
       "dialect": "mysql"
     }
   }
   ```

5. (Optional) Create a `.env` file for environment variables:
   ```
   PORT=2345
   DB_HOST=127.0.0.1
   DB_USER=your_username
   DB_PASS=your_password
   DB_NAME=renofield
   JWT_SECRET=your_jwt_secret
   ```

6. Run the backend server:
   ```bash
   npm start
   ```

   The server runs on `http://localhost:2345`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables in `.env` (if needed):
   ```
   VITE_BASE_URL_SECRET_KEY=your_secret_key
   VITE_BASE_URL_PUBLISH_KEY=your_publish_key
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend runs on `http://localhost:5173`

5. For production build:
   ```bash
   npm run build
   ```

---

## Dependency List

### Frontend Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^18.2.0 | UI framework |
| react-dom | ^18.2.0 | React DOM renderer |
| react-router-dom | ^6.14.2 | Routing |
| @reduxjs/toolkit | ^2.2.1 | State management |
| react-redux | ^9.1.0 | React Redux bindings |
| axios | ^1.6.7 | HTTP client |
| tailwindcss | ^3.4.1 | CSS framework |
| apexcharts | ^3.41.0 | Charts |
| react-apexcharts | ^1.4.1 | React ApexCharts wrapper |
| @mui/x-charts | ^6.19.8 | Material UI Charts |
| mui-datatables | ^4.3.0 | Data tables |
| @ckeditor/ckeditor5-react | ^6.2.0 | Rich text editor |
| flatpickr | ^4.6.13 | Date picker |
| react-hot-toast | ^2.4.1 | Toast notifications |
| sweetalert2 | ^11.6.13 | Alert dialogs |
| react-icons | ^4.10.1 | Icons |
| moment | ^2.30.1 | Date utilities |
| flowbite-react | ^0.7.5 | UI components |

### Backend Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| express | ~4.16.1 | Web framework |
| mysql2 | ^3.6.3 | MySQL driver |
| sequelize | ^6.34.0 | ORM |
| jsonwebtoken | ^9.0.2 | JWT authentication |
| bcrypt | ^5.1.1 | Password hashing |
| cors | ^2.8.5 | CORS middleware |
| express-session | ^1.17.3 | Session management |
| express-fileupload | ^1.4.2 | File uploads |
| dotenv | ^16.4.5 | Environment variables |
| nodemailer | ^7.0.5 | Email sending |
| twilio | ^5.8.0 | SMS notifications |
| googleapis | ^140.0.1 | Google APIs |
| firebase-admin | ^13.6.0 | Firebase cloud messaging |

---

## Environment Variables

### Frontend (.env)

Create a `.env` file in the `frontend/` directory:

```env
VITE_BASE_URL_SECRET_KEY=2bfdb99389a53941f85307af2ea2651a6c97ee33cef1bf69107ff9cee70016c0
VITE_BASE_URL_PUBLISH_KEY=911a408834cab595756ad4244ed51fc0e227a657d9b418326f192030a78cec69
```

### Backend

The backend uses `config/config.json` for database configuration. For additional environment variables, create a `.env` file:

```env
PORT=2345
NODE_ENV=development
DB_HOST=127.0.0.1
DB_USER=newuser
DB_PASS=password
DB_NAME=renofield
JWT_SECRET=asafdadfa1231asdfaakf123124o1i24bcd
ENCRYPTION_KEY=mobile_encryption_nastyness_#123@321#
```

---

## Database Schema

### Core Models

The application uses Sequelize ORM with the following main models:

#### Users (`users`)
| Field | Type | Description |
|-------|------|-------------|
| id | INTEGER | Primary key |
| company_id | INTEGER | Company reference |
| role | INTEGER | 0=admin, 1=user |
| first_name | STRING | First name |
| last_name | STRING | Last name |
| email | STRING | Email address |
| password | STRING | Hashed password |
| phone_number | STRING | Phone number |
| image | STRING | Profile image URL |
| status | INTEGER | Account status |
| otp | STRING | OTP for verification |
| otp_verified | INTEGER | OTP verification status |

#### Project Details (`project_details`)
| Field | Type | Description |
|-------|------|-------------|
| id | INTEGER | Primary key |
| user_id | INTEGER | Owner user ID |
| project_name | STRING | Project name |
| project_number | STRING | Project number |
| project_address | STRING | Full address |
| project_latitude | DECIMAL | GPS latitude |
| project_longitude | DECIMAL | GPS longitude |
| project_country | STRING | Country |
| project_city | STRING | City |
| start_date | DATE | Start date |
| end_date | DATE | End date |
| project_status | INTEGER | Status |
| workers | INTEGER | Worker count |

#### Workers (`workers`)
| Field | Type | Description |
|-------|------|-------------|
| id | INTEGER | Primary key |
| company_id | INTEGER | Company reference |
| first_name | STRING | First name |
| last_name | STRING | Last name |
| email | STRING | Email |
| phone_number | STRING | Phone |
| job_title | STRING | Role/position |
| wage_rate | DECIMAL | Hourly rate |
| status | INTEGER | Active/inactive |

#### Daily Reports (`daily_reports`)
| Field | Type | Description |
|-------|------|-------------|
| id | INTEGER | Primary key |
| project_id | INTEGER | Project reference |
| user_id | INTEGER | User reference |
| report_date | DATE | Report date |
| work_description | TEXT | Work description |
| progress | INTEGER | Progress percentage |

#### Safety Check (`safety_check`)
| Field | Type | Description |
|-------|------|-------------|
| id | INTEGER | Primary key |
| project_id | INTEGER | Project reference |
| user_id | INTEGER | User reference |
| check_date | DATE | Check date |
| items | TEXT | JSON of check items |
| status | INTEGER | Pass/fail status |

#### Delays (`delays`)
| Field | Type | Description |
|-------|------|-------------|
| id | INTEGER | Primary key |
| project_id | INTEGER | Project reference |
| cause | STRING | Delay cause |
| description | TEXT | Details |
| delay_date | DATE | Date of delay |

#### Additional Models
- `roles` - User roles
- `category` - Project categories
- `project_workers` - Worker-project assignments
- `work_progress` - Work tracking
- `material_delivery` - Material deliveries
- `rental_items` - Equipment rentals
- `quality_control` - QC documentation
- `support` - Support tickets
- `cms` - Content management
- `faq` - FAQ entries
- `notifications` - Push notifications

---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/singup` | Register new user |
| POST | `/login` | User login |
| POST | `/logout` | User logout |
| POST | `/verifyotp` | Verify OTP |
| POST | `/resendOtp` | Resend OTP |
| POST | `/forgot_password` | Request password reset |
| POST | `/forgotChangePassword` | Change password |

### Projects
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/addProject` | Create project |
| GET | `/projectListing` | List projects |
| POST | `/editProject` | Update project |
| POST | `/deleteProject` | Delete project |
| POST | `/addMedia` | Add project media |
| GET | `/gallery` | Get project gallery |

### Workers
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/addWorker` | Add worker |
| POST | `/editWorker` | Update worker |
| POST | `/companyworkerList` | List company workers |
| POST | `/addProjectWorker` | Assign worker to project |
| POST | `/deleteWorker` | Remove worker |

### Reports
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/addDailyReport` | Create daily report |
| POST | `/listDailyReport` | List reports |
| POST | `/saveReport` | Save report |
| POST | `/viewDailyReport` | View report details |
| POST | `/projectReport` | Project reports |

### User
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/editprofile` | Update profile |
| GET | `/getprofile` | Get profile |
| POST | `/changePassword` | Change password |
| GET | `/notificationList` | Get notifications |

---

## Running the Application

### Development Mode

1. Start MySQL server
2. Start backend:
   ```bash
   cd backend && npm start
   ```
3. Start frontend:
   ```bash
   cd frontend && npm run dev
   ```

4. Access at `http://localhost:5173`

### Production Build

1. Build frontend:
   ```bash
   cd frontend && npm run build
   ```

2. The built files are served by the backend from `backend/dist/`

3. Start production server:
   ```bash
   cd backend && npm start
   ```

---

## Deployment Notes

### Backend Deployment
- Set `NODE_ENV=production`
- Configure production database credentials
- Use PM2 or similar for process management
- Set up reverse proxy (nginx) for HTTPS
- Configure environment variables in production

### Frontend Deployment
- Run `npm run build` to generate production files
- The backend serves the built frontend from `backend/dist/`
- Configure CORS for production domain
- Set up CDN for static assets in production

### Database Migrations
- Models auto-load from `models/` directory
- Run `npx sequelize-cli db:migrate` if using CLI migrations
- Ensure database user has proper permissions

### Security Considerations
- Change JWT secret in production
- Use HTTPS in production
- Configure CORS properly
- Store sensitive credentials in environment variables
- Implement rate limiting for API endpoints