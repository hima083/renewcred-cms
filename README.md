# RenewCred CMS

A full-stack **Content Management System (CMS)** built using **Next.js**, **Express.js**, **MongoDB Atlas**, **Redux Toolkit**, and **Docker**. The application allows administrators to securely manage website content through an admin dashboard, while the public website dynamically retrieves published content from backend APIs instead of using hardcoded data.

---

# Design Reference

The public website was developed based on the **Figma design provided as part of the assignment**.

**Figma Design:**  
https://www.figma.com/design/oKCEM0ZarKowNcQEnxnwud/Tech-Interview-_-Frontend-engineer?node-id=0-1&p=f&t=QtODhER67iIur37L-0

The implementation closely follows the provided UI while integrating a fully functional Content Management System.

---

# Features

## Public Website

- Responsive landing page
- Dynamic Hero section powered by CMS
- About section
- Services section
- Contact CTA section
- Responsive navigation bar
- API-driven content rendering

---

## Admin Dashboard

- Secure Administrator Login
- JWT Authentication
- Dashboard Overview
- Create Content
- View Content
- Update Content
- Delete Content
- Publish content to the website

---

## Backend

- RESTful API Architecture
- JWT Authentication
- Protected Routes
- MongoDB Atlas Integration
- Error Handling
- Modular Project Structure

---

## Deployment

- Dockerized Frontend
- Dockerized Backend
- Docker Compose Support

---

# Technology Stack

## Frontend

- Next.js
- React
- TypeScript
- Redux Toolkit
- Tailwind CSS
- Axios

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

## Database

- MongoDB Atlas

## Infrastructure

- Docker
- Docker Compose

---

# Architecture Overview

The project follows a client-server architecture.

```
                Public Website
                       │
                       ▼
                 Next.js Frontend
                       │
          Redux Toolkit + Axios
                       │
                       ▼
               Express REST APIs
                       │
         JWT Authentication Middleware
                       │
                       ▼
                 MongoDB Atlas
```

---

## Architecture Decisions

- Next.js was chosen for building a modern and responsive frontend.
- Redux Toolkit is used for centralized application state management.
- Express.js provides RESTful APIs for authentication and content management.
- MongoDB Atlas stores administrator credentials and website content.
- JWT secures protected routes and authenticated API requests.
- Docker and Docker Compose simplify project setup and deployment.

---

# Project Structure

```
renewcred-cms/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── Dockerfile
│   └── .env.example
│
├── frontend/
│   ├── app/
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   └── .env.example
│
├── screenshots/
│   ├── homepage.png
│   ├── login.png
│   ├── dashboard.png
│   └── content-management.png
│
├── docker-compose.yml
└── README.md
```

---

# Installation

## Clone Repository

```bash
git clone <repository-url>

cd renewcred-cms
```

---

# Backend Setup

```bash
cd backend

npm install

npm run dev
```

---

# Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

# Docker Setup

Build and start the application:

```bash
docker compose up --build
```

Stop the application:

```bash
docker compose down
```

---

# Environment Variables

## Backend (.env)

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

## Frontend (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

# API Endpoints

## Authentication

```
POST   /api/auth/login
```

## Content

```
GET    /api/content
GET    /api/content/page/:page
POST   /api/content
PUT    /api/content/:id
DELETE /api/content/:id
```

---

# Authentication

- JWT-based Authentication
- Protected API Routes
- Secure Administrator Access

---

# Sample Credentials

Use the following administrator credentials to access the CMS dashboard.

| Field | Value |
|-------|-------|
| Email | himaja0805@gmail.com |
| Password | 123456 |

---

# Assumptions

- The CMS is designed for a single administrator.
- Website content is managed through the Admin Dashboard.
- The Hero section is dynamically managed through the CMS.
- About, Services, and Contact sections are implemented as static sections for this assignment.
- MongoDB Atlas is used as the primary database.
- JWT authentication is required to access protected API endpoints.

---

# Screenshots

## Public Website

### Home Page

![Home Page](screenshots/homepage.png)

---

## Admin Login

![Login](screenshots/login.png)

---

## Admin Dashboard

![Dashboard](screenshots/dashboard.png)

---

## Content Management

![Content Management](screenshots/content-management.png)

---

# Future Enhancements

- Rich Text Editor
- Multiple CMS Pages
- Image Upload Support
- Role-Based Access Control
- Search and Filtering
- Dashboard Analytics
- Media Library
- Content Version History

---

# Author

**Sarvepalli Sai Himaja**

Information Technology

---

# License

This project was developed as part of an academic assignment for learning **Full Stack Web Development** and **Content Management Systems**.