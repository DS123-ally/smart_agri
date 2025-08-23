# Smart Agriculture - Authentication System

This guide will help you set up and run the authentication system for the Smart Agriculture application.

## 🚀 Quick Start

### Prerequisites
- Node.js (version 14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn package manager

### Step 1: Install MongoDB

#### Option A: Local MongoDB Installation
1. Download and install MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Start MongoDB service
3. MongoDB will run on `mongodb://localhost:27017`

#### Option B: MongoDB Atlas (Cloud)
1. Create a free account at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get your connection string (it will look like: `mongodb+srv://username:password@cluster.mongodb.net/smart-agri`)

### Step 2: Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   - Edit `config.env` file
   - Update `MONGODB_URI` with your MongoDB connection string
   - Change `JWT_SECRET` to a secure random string

4. Start the backend server:
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

   The server will start on `http://localhost:5000`

### Step 3: Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd ..  # if you're in backend directory
   ```

2. Install dependencies (if not already done):
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm start
   ```

   The app will open on `http://localhost:3000`

## 📁 Project Structure

```
smart-agri-frontend/
├── backend/                 # Backend server
│   ├── server.js           # Main server file
│   ├── package.json        # Backend dependencies
│   └── config.env          # Environment variables
├── src/
│   ├── context/
│   │   └── AuthContext.js  # Authentication state management
│   ├── pages/
│   │   ├── Login.js        # Login page
│   │   └── Register.js     # Registration page
│   ├── components/
│   │   └── Navbar.jsx      # Navigation with logout
│   ├── api.js              # API functions
│   └── App.js              # Main app with routes
└── package.json            # Frontend dependencies
```

## 🔐 Authentication Features

### What's Included:
- ✅ User registration with email and password
- ✅ User login with email and password
- ✅ Password hashing with bcrypt
- ✅ JWT token-based authentication
- ✅ Protected routes (redirects to login if not authenticated)
- ✅ Persistent login state (stored in localStorage)
- ✅ Logout functionality
- ✅ Form validation and error handling
- ✅ Loading states and user feedback
- ✅ Responsive design with Tailwind CSS

### Security Features:
- Passwords are hashed using bcrypt
- JWT tokens for session management
- Protected routes prevent unauthorized access
- Input validation and sanitization
- CORS enabled for cross-origin requests

## 🛠️ API Endpoints

### Authentication Endpoints:
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/test` - Test API connection

### Request/Response Examples:

#### Register User:
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Login User:
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

## 🎨 Customization

### Styling:
- The app uses Tailwind CSS for styling
- Colors are themed around green (agriculture theme)
- All components are responsive

### Adding New Protected Routes:
1. Create your new page component
2. Import it in `App.js`
3. Wrap it with `<ProtectedRoute>` component
4. Add the route to the Routes section

### Environment Variables:
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `PORT`: Backend server port (default: 5000)

## 🐛 Troubleshooting

### Common Issues:

1. **MongoDB Connection Error:**
   - Make sure MongoDB is running
   - Check your connection string in `config.env`
   - For Atlas, ensure your IP is whitelisted

2. **CORS Error:**
   - Backend has CORS enabled for development
   - Check that backend is running on port 5000

3. **JWT Token Issues:**
   - Ensure `JWT_SECRET` is set in `config.env`
   - Check that tokens are being stored in localStorage

4. **Port Already in Use:**
   - Change the port in `config.env`
   - Update the API_BASE_URL in `src/api.js`

### Testing the Setup:

1. Start both servers (backend and frontend)
2. Open `http://localhost:3000`
3. You should be redirected to the login page
4. Click "Sign up here" to register
5. After registration, you'll be logged in and see the dashboard
6. Try logging out and logging back in

## 🔒 Security Notes

- Change the `JWT_SECRET` in production
- Use HTTPS in production
- Implement rate limiting for production
- Add password strength requirements
- Consider adding email verification
- Implement proper error logging

## 📚 Next Steps

After setting up authentication, you can:
1. Add user profile management
2. Implement password reset functionality
3. Add role-based access control
4. Create user-specific data storage
5. Add social login options
6. Implement session management

## 🤝 Support

If you encounter any issues:
1. Check the console for error messages
2. Verify all dependencies are installed
3. Ensure MongoDB is running
4. Check network connectivity
5. Review the troubleshooting section above

Happy coding! 🌱
