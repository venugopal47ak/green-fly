# Super Admin Dashboard Setup Guide

This guide explains how to set up and use the Super Admin Dashboard for managing customer orders, products, and admin users.

## Features

### Super Admin Dashboard (`/admin/super-admin`)
- **Overview Tab**: View key statistics, recent orders, top products, and admin access summaries
- **Customer Orders Tab**: View all customer orders with delivery locations, quantities, contact info, and product details
- **Admin Access Tab**: Review super admins/admins and jump straight into admin creation

### Admin Management (`/admin/manage-admins`)
- Add new admin users
- Edit existing admin details
- Delete admin users (except super admins)
- View all admin accounts with their roles
- Reset admin passwords when needed

## Setup Instructions

### 1. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# On Windows (if MongoDB is installed as a service)
net start MongoDB

# On Mac/Linux
sudo systemctl start mongod
# or
brew services start mongodb-community
```

### 2. Start the Backend Server
```bash
cd org/backend

# Install dependencies (if not already done)
npm install

# Copy environment variables
cp .env.example .env

# Edit .env and set your JWT_SECRET
# JWT_SECRET=your_secure_random_string_here

# Start the server
npm run dev
```

The backend will be available at `http://localhost:3000`

### 3. Seed Initial Data
Open your browser or use curl to seed the initial data:
```bash
curl -X POST http://localhost:3000/api/seed
```

This creates:
- Sample products
- Sample orders
- Default users including a super admin

### 4. Start the Frontend
```bash
cd org/frontend

# Install dependencies (if not already done)
npm install

# Start the development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

## Default Login Credentials

### Super Admin Account
- **Email**: `super@gopalpickels.com`
- **Password**: `password`

### Regular Admin Account
- **Email**: `admin@gopalpickels.com`
- **Password**: `password`

### Regular User Account
- **Email**: `user@gopalpickels.com`
- **Password**: `password`

## Accessing the Super Admin Dashboard

1. Navigate to `http://localhost:5173/login`
2. Log in with the super admin credentials
3. You will see additional navigation options:
   - **Dashboard**: Full super-admin overview with orders, products, and analytics
   - **Manage Admins**: Add, edit, and delete admin users

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Register new user

### Admin Orders
- `GET /api/admin/orders` - Get all orders (requires admin/superadmin role)

### Admin Management (Super Admin Only)
- `GET /api/admin/admins` - Get all admin users
- `POST /api/admin/admins` - Add new admin
- `DELETE /api/admin/admins/:id` - Delete admin user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:slug` - Get product by slug

## Role-Based Access

### Super Admin (`superadmin`)
- Access to all admin features
- Can manage other admin accounts
- Can view all orders with detailed analytics
- Can manage products

### Admin (`admin`)
- Access to basic admin features
- Can view and manage orders
- Can manage products
- Cannot access admin management features

### User (`user`)
- Standard customer features
- Can browse products
- Can place orders
- Cannot access admin dashboard

## Troubleshooting

### Backend Connection Issues
If the frontend cannot connect to the backend:
1. Ensure MongoDB is running
2. Check that the backend is running on port 3000
3. Verify the API client baseURL in `src/services/api.js`

### Authentication Issues
If you cannot log in:
1. Make sure you've seeded the data using `/api/seed`
2. Check that the JWT_SECRET is set in `.env`
3. Clear browser localStorage and try again

### Database Issues
If you encounter MongoDB connection errors:
1. Verify MongoDB is running
2. Check the connection string in `.env`
3. Ensure the database name matches

## Security Notes

- Change the default passwords after initial setup
- Use a strong, random JWT_SECRET in production
- Enable HTTPS in production
- Implement rate limiting for API endpoints
- Add proper input validation and sanitization
