# Alumni Connect Platform

A full-stack alumni networking platform designed to bridge the gap between alumni and students by enabling networking, mentorship, communication, and career opportunities through a centralized digital ecosystem.

#Live 
https://adityaparashar619.github.io/Alumini-Connect-2/


## Overview

Alumni Connect is a web-based platform that helps educational institutions maintain strong connections between alumni and current students. The system allows users to connect, share updates, explore opportunities, receive notifications, and engage within the alumni community through an intuitive and responsive interface.

## Features

### User Management
- Secure user registration and authentication
- Role-based access control
- Profile creation and management
- Alumni and student account support

### Networking & Community
- Connect with alumni and students
- Search and discover community members
- Professional networking capabilities
- User interaction and engagement features

### Notifications
- Real-time notification system
- Event and activity updates
- Important community announcements

### Content Management
- Create and manage posts
- Share achievements and updates
- Community-driven content sharing

### Responsive Design
- Mobile-friendly interface
- Optimized user experience across devices
- Modern and clean UI design

---

## Tech Stack

### Frontend
- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Bootstrap

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose ODM

### Authentication & Security
- JWT Authentication
- Password Hashing
- Protected Routes

### Development Tools
- Git
- GitHub
- Postman
- VS Code

---

## System Architecture

```text
Frontend (React.js)
        │
        ▼
REST API (Express.js)
        │
        ▼
Business Logic Layer
        │
        ▼
MongoDB Database
```

---

## Key Highlights

- Built using MVC Architecture
- RESTful API implementation
- Secure authentication system
- Database schema design using MongoDB
- Notification management functionality
- Scalable backend architecture
- Responsive frontend development

---

## Installation

### Clone Repository

```bash
git clone https://github.com/AdityaParashar619/Alumini-Connect-2.git
```

### Navigate to Project

```bash
cd Alumini-Connect-2
```

### Install Dependencies

Frontend:

```bash
npm install
```

Backend:

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file inside the backend directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Run Backend

```bash
npm start
```

### Run Frontend

```bash
npm run dev
```

---

## API Capabilities

- User Authentication
- User Registration
- Login & Logout
- Profile Management
- Notification Management
- Alumni Directory Operations
- Community Interaction Features

---

## Project Structure

```text
Alumini-Connect-2
│
├── client/
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── assets/
│
├── server/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   └── config/
│
├── package.json
├── README.md
└── .env
```

---

## Future Enhancements

- Alumni mentorship matching
- Real-time chat system
- Job and internship portal
- Video meeting integration
- Event registration management
- AI-powered alumni recommendations

---

## Author

### Aditya Parashar

- GitHub: https://github.com/AdityaParashar619
- LinkedIn: https://www.linkedin.com/in/aditya-parashar-527b232b6

---

## License

This project is developed for educational and portfolio purposes.
