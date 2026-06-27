# TechSphere

## Overview
This is a full-stack IT company website inspired by Zoho, built using React.js, Node.js, Express.js, and MongoDB. The website showcases the company's services, products, solutions, customer testimonials, careers, and includes a contact form that stores user details in MongoDB.

## Features
- Responsive and modern UI
- Interactive navigation
- Hero section
- Services section
- Products section
- Solutions section
- Customer showcase
- Statistics section
- Testimonials
- Careers section
- Contact form
- MongoDB database integration
- REST API using Express.js

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

## Project Structure

```
zohoProject/
│
├── src/
│   ├── Components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── Products.jsx
│   │   ├── Solutions.jsx
│   │   ├── Customers.jsx
│   │   ├── Statistics.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Careers.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
└── Server/
    ├── server.js
    ├── package.json
    └── .env
```

## Installation

### Clone the repository

```bash
git clone <repository-url>
```

### Install Frontend Dependencies

```bash
npm install
```

### Install Backend Dependencies

```bash
cd Server
npm install
```

## Configure Environment Variables

Create a `.env` file inside the `Server` folder.

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ZohoDB
```

## Run the Backend

```bash
cd Server
npm run dev
```

## Run the Frontend

```bash
npm run dev
```

## API Endpoint

### Save Contact Details

```
POST /api/contact
```

Request Body

```json
{
  "name": "John",
  "email": "john@example.com",
  "company": "ABC Ltd",
  "phone": "9876543210",
  "message": "Interested in your services."
}
```

## Future Enhancements

- Authentication
- Admin Dashboard
- Email Notifications
- Live Chat
- Dark Mode
- Blog Section

