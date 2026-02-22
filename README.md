# BusBuddy

A full-stack web application for university students to check bus schedules and track their routes in real-time.

![BusBuddy](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 🚌 Features

### For Students
- **User Authentication**: Sign up and log in with email verification
- **Route Selection**: Select up to 2 bus routes to track
- **Real-time Countdown**: See countdown timer until next bus arrival
- **Dashboard**: View today's bus times and next bus countdown
- **Profile Management**: Edit personal information and manage selected routes
- **Light/Dark Mode**: Toggle between themes for comfortable viewing
- **Mobile Responsive**: Optimized for mobile devices

### For Admins
- **Route Management**: Add, edit, and delete bus routes
- **Schedule Management**: Create and update bus schedules
- **Analytics Dashboard**: View student counts per route
- **Student Management**: View all registered students

## 🛠️ Tech Stack

### Frontend
- **React 18** with Vite
- **React Router** for navigation
- **Tailwind CSS** for styling
- **React Hot Toast** for notifications
- **Axios** for API calls

### Backend
- **Node.js** with Express
- **PostgreSQL** (Neon) database
- **Prisma ORM** for database operations
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Nodemailer** for email verification

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- PostgreSQL database (Neon recommended)

## 🚀 Setup Instructions

### 1. Clone the Repository

```bash
cd busbuddy
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file (already configured with your Neon database)
# Edit the following values in .env:
# - JWT_SECRET (change to a secure random string)
# - EMAIL_USER (your Gmail address)
# - EMAIL_PASS (your Gmail app password)

# Generate Prisma client
npx prisma generate

# Push schema to database (creates tables)
npx prisma db push

# Start the server
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create .env file from .env.example
cp .env.example .env

# Start the development server
npm run dev
```

The frontend will run on `http://localhost:5173`

## 📁 Project Structure

```
busbuddy/
├── backend/
│   ├── config/
│   │   └── db.js              # Database connection
│   ├── controllers/
│   │   ├── authController.js  # Authentication logic
│   │   ├── userController.js  # User operations
│   │   ├── routeController.js # Route operations
│   │   ├── scheduleController.js # Schedule operations
│   │   └── adminController.js # Admin operations
│   ├── middleware/
│   │   └── auth.js            # JWT authentication middleware
│   ├── models/
│   │   ├── User.js            # User model functions
│   │   ├── Route.js           # Route model functions
│   │   └── Schedule.js        # Schedule model functions
│   ├── prisma/
│   │   └── schema.prisma      # Database schema
│   ├── routes/
│   │   ├── auth.js            # Auth routes
│   │   ├── users.js           # User routes
│   │   ├── routes.js          # Route routes
│   │   ├── schedules.js       # Schedule routes
│   │   └── admin.js           # Admin routes
│   ├── utils/
│   │   └── email.js           # Email utilities
│   ├── .env                   # Environment variables
│   ├── .env.example           # Example environment variables
│   ├── package.json
│   └── server.js              # Entry point
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Spinner.jsx
    │   │   ├── CountdownTimer.jsx
    │   │   └── RouteCard.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx
    │   │   └── ThemeContext.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── VerifyEmail.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Profile.jsx
    │   │   ├── Routes.jsx
    │   │   └── admin/
    │   │       ├── AdminDashboard.jsx
    │   │       └── AdminRoutes.jsx
    │   ├── api.js             # API client
    │   ├── App.jsx            # Main app component
    │   ├── index.css          # Global styles
    │   └── main.jsx           # Entry point
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.js
```

## 🔐 Environment Variables

### Backend (.env)

```env
PORT=5000
DATABASE_URL=your-postgresql-connection-string
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000/api
```

## 📱 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify-email/:token` - Verify email
- `POST /api/auth/resend-verification` - Resend verification email
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `POST /api/users/routes/:routeId` - Add selected route
- `DELETE /api/users/routes/:routeId` - Remove selected route
- `GET /api/users/my-schedules` - Get user's schedules

### Routes
- `GET /api/routes` - Get all routes
- `GET /api/routes/:id` - Get single route
- `GET /api/routes/:id/next-bus` - Get next bus time

### Schedules
- `GET /api/schedules/route/:routeId` - Get schedules by route
- `GET /api/schedules/today` - Get today's schedules
- `GET /api/schedules/countdown` - Get countdown for user

### Admin (Protected)
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/routes` - Get all routes
- `POST /api/admin/routes` - Create route
- `PUT /api/admin/routes/:id` - Update route
- `DELETE /api/admin/routes/:id` - Delete route
- `GET /api/admin/students` - Get all students
- `POST /api/admin/schedules` - Create/update schedule

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Email verification required
- Protected API endpoints
- CORS configuration
- Input validation

## 🎨 UI Features

- Responsive design (mobile-first)
- Light/Dark mode toggle
- Clean, modern interface
- Loading states and spinners
- Toast notifications
- Form validation
- Countdown timers

## 📝 Usage Guide

### For Students

1. **Register**: Create an account with your university email
2. **Verify Email**: Check your email and click the verification link
3. **Login**: Sign in with your credentials
4. **Select Routes**: Choose up to 2 routes from the available list
5. **View Dashboard**: See countdown timers and next bus information

### For Admins

1. **Access Admin Panel**: Navigate to `/admin` (admin role required)
2. **Manage Routes**: Add, edit, or delete bus routes
3. **Set Schedules**: Define morning, afternoon, and evening schedules
4. **View Analytics**: See student usage statistics per route

## 🐛 Troubleshooting

### Database Connection Issues
- Verify your Neon database connection string
- Ensure your IP is allowed in Neon's settings
- Run `npx prisma generate` after any schema changes

### Email Verification Not Working
- Use a Gmail app password, not your regular password
- Enable "Less secure app access" or use OAuth2
- Check spam folder for verification emails

### Port Already in Use
- Backend: Change `PORT` in `.env`
- Frontend: Change port in `vite.config.js`

## 📄 License

MIT License - feel free to use this project for educational purposes.

## 👨‍💻 Author

BusBuddy - University Bus Schedule Management System

---

**Note**: This is a portfolio project for MIS (Management Information Systems). For production use, implement additional security measures, rate limiting, and proper error handling.
