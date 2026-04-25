# Zerodha Clone — Full Stack MERN Project

A production-ready stock trading platform clone built with MongoDB, Express, React, and Node.js.



Live Demo:- https://zerodha-trading-platform-snowy.vercel.app/

## Features
- JWT Authentication (Signup, Login, Logout)
- Real-time stock price simulation (25 NSE stocks)
- Buy/Sell stocks with balance management
- Portfolio page with live P&L calculation
- Transaction history with filters
- Wallet system with fund management
- Search stocks by name, symbol, or sector
- Responsive dark UI inspired by Zerodha Kite

## Tech Stack
- **Frontend**: React 18, Vite, Tailwind CSS, Axios, React Router v6
- **Backend**: Node.js, Express.js, JWT, bcryptjs
- **Database**: MongoDB, Mongoose

## Quick Start

### Prerequisites
- Node.js v18+
- MongoDB (running locally)

### 1. Clone and Setup Backend
```bash
cd server
npm install
# Copy .env content from below
npm run dev
```

### 2. Setup Frontend
```bash
cd client
npm install
npm run dev
```

### Backend .env
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/zerodha_clone
JWT_SECRET=zerodha_super_secret_jwt_key_2024
CLIENT_URL=http://localhost:5173
```

### Frontend .env
```
VITE_API_URL=http://localhost:5000/api
```

## API Reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | No | Register user |
| POST | /api/auth/login | No | Login |
| GET | /api/auth/me | Yes | Current user |
| GET | /api/stocks | Yes | All stocks |
| GET | /api/stocks/:symbol | Yes | Single stock |
| POST | /api/trade/buy | Yes | Buy stock |
| POST | /api/trade/sell | Yes | Sell stock |
| GET | /api/trade/history | Yes | Order history |
| GET | /api/portfolio | Yes | Holdings + P&L |
| GET | /api/wallet | Yes | Wallet balance |
| POST | /api/wallet/add | Yes | Add funds |

## Resume Points
- Built full-stack MERN trading platform with JWT authentication and real-time price simulation
- Implemented portfolio management system with live P&L calculation using MongoDB aggregation
- Designed RESTful API with MVC architecture handling 10+ endpoints
- Created responsive React UI with Tailwind CSS, React Router, and Context API for state management
- Implemented wallet/balance system with buy/sell transaction logic and validation
