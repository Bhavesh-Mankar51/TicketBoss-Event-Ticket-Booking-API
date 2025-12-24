# TicketBoss - Node.js Event Booking System

[![Node.js](https://img.shields.io/badge/Node.js-v18-green?style=flat&logo=node.js)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4.4+-47A248?style=flat&logo=mongodb)](https://mongodb.com)
[![Express](https://img.shields.io/badge/Express-4.18+-000?style=flat&logo=express)](https://expressjs.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**TicketBoss** is a production-ready Node.js API for real-time event seat reservations using **optimistic concurrency control**. Handles concurrent bookings safely with zero overselling.

## ✨ Features

- **Reservations** - Optimistic locking prevents double-booking
- **JWT Authentication** - Secure user registration/login
- **Real-time Event Summary** - Live seat availability
- **Full CRUD** - Reserve/Cancel reservations

### 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB + Mongoose |
| **Auth** | JWT, bcrypt |

### 🚀 Quick Start

## Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)


### Installation

```
git clone https://github.com/Bhavesh-Mankar51/TicketBoss-Event-Ticket-Booking-API.git

cd TicketBoss

npm install
```


### Environment Variables

Create a `.env` file in the root directory with:

```bash

MONGO_URI=  your_mongodb_connection_string

JWT_SECRET_KEY=  your_jwt_secret_key

PORT=  your_port_number

```



### Run the Application

```bash
npm run dev
```

The application will be available at `http://localhost:PORT`




### 📡 API Endpoints – TicketBoss Reservation System

## Note : Login is compulsary for performing reservation or cancelation or to see event summary

### 1. Register External Partner
**POST:** `/api/auth/register`

```json
{
  "username": "your_username",
  "email": "your_email@example.com",
  "password": "your_password"
}
```

### 2. Login External Partner

**POST:** `/api/auth/login`

```json
{
  "username": "your_username",
  "password": "your_password"
}
```

Here after login user will get "AccessToken" which is a Bearer Token to be used for user authetication after login in postman for performing further operations.



### 3. Reservation for booking seats in Event  using partnerId as username

**POST:** `/api/reservations`

```json
{
  "partnerId": "your_username",
  "seats": number_of_seats_to_reserve
}
```

### 4. Cancel Resevation 

**DELETE:** `/api/reservations/<RESERVATION_ID>`

### 5. Event Summary

**GET:** `/api/reservations`





## Project Structure

```
TicketBoss
├── controllers               # business logic
│   ├── auth-controller.js    # Register, login, change password
│   └── reserve-controller.js # Reserve, cancel, event summary
├── database
│   └── db.js                 # Mongoose connection setup
├── middleware
│   ├── admin-middleware.js   # Admin role check
│   └── auth-middleware.js    # JWT auth
├── models
│   ├── Event.js              # Event schema 
│   ├── Reservation.js        # Reservation schema
│   └── User.js               # User schema
├── routes
│   ├── admin-routes.js       # Admin-only endpoints
│   ├── auth-routes.js        # /auth/register, /auth/login, /auth/change-password
│   └── reserve-routes.js     # /reservations endpoints
├── utils
│   └── seed.js               # Seed initial event data
├── .env                      # Environment variables (excluded from Git)
├── package.json              # Project metadata and dependencies
├── package-lock.json         # Locked dependency tree
├── README.md                 # Project documentation
└── server.js                 # App entry point 
```

