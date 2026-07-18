# BUJJI - Food Delivery Application

A full-stack food delivery application built with React and Node.js/Express.

## 📁 Project Structure

```
BUJJI/
├── client/                 # React frontend application
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── firebase/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── api/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   └── README.md
│
├── server/                 # Express backend API
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── addressController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Address.js
│   │   └── Store.js
│   ├── routes/
│   │   └── addressRoutes.js
│   ├── utils/
│   │   └── distance.js
│   ├── package.json
│   ├── server.js
│   └── .env
│
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- MongoDB (local or Atlas)

### Installation

#### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with:
```env
MONGO_URI=mongodb://localhost:27017/bujji
PORT=5000
```

4. Start the server:
```bash
npm run dev
```

Server runs on `http://localhost:5000`

#### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the dev server:
```bash
npm run dev
```

Frontend runs on `https://localhost:5173`

## 📦 Available Scripts

### Client
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run linter

### Server
- `npm run dev` - Start server
- `npm start` - Start server

## 🗄️ Database

The application uses MongoDB with Mongoose ODM.

**Models:**
- Address - User delivery addresses
- Store - Restaurant/store information

**Connection:** Configure `MONGO_URI` in `server/.env`

## 🔐 Authentication

- Firebase authentication for user login/signup
- JWT middleware for protected routes (in `middleware/authMiddleware.js`)

## 📍 Features

- **Location Management** - Save and manage delivery addresses
- **Product Catalog** - Browse restaurants and products
- **Shopping Cart** - Add/remove items
- **Wishlist** - Save favorite items
- **Checkout** - Complete orders
- **Map Integration** - Location-based services with Google Maps API
- **Distance Calculation** - Calculate delivery distance

## 🛠️ Tech Stack

**Frontend:**
- React 19
- Vite
- React Router v7
- Axios
- Firebase
- Framer Motion
- React Icons
- Google Maps API

**Backend:**
- Express.js
- MongoDB
- Mongoose
- CORS

## 📝 API Routes

Base URL: `http://localhost:5000/api`

- `GET /addresses` - Get all addresses
- `POST /addresses` - Create new address
- `PUT /addresses/:id` - Update address
- `DELETE /addresses/:id` - Delete address

## 🤝 Contributing

1. Create a feature branch
2. Commit changes
3. Push to branch
4. Open a pull request

## 📄 License

This project is private.

## 📧 Contact

For questions, contact the development team.
