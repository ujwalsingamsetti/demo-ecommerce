# MERN E-Commerce Website - Optimized

A high-performance, full-stack e-commerce application built with MongoDB, Express.js, React, and Node.js, optimized for efficiency and scalability.

## 🚀 Quick Start

```bash
# Clone and navigate to the project
cd mern-ecommerce-website

# Start the optimized application
./start-optimized.sh
```

## ✨ Optimizations Implemented

### Backend Optimizations
- **Caching System**: In-memory caching for JSON data with 5-minute TTL
- **Error Handling**: Comprehensive error handling and logging
- **Security**: Input validation, CORS configuration, and JWT security
- **Performance**: Optimized middleware order and request parsing limits
- **Health Checks**: Built-in health monitoring endpoint

### Frontend Optimizations
- **Environment Variables**: Proper API URL configuration
- **Error Boundaries**: Better error handling in React components
- **Code Splitting**: Optimized bundle loading
- **Asset Optimization**: Compressed images and optimized imports

### Data Management
- **JSON-Based Storage**: Fast file-based data storage with caching
- **Data Validation**: Input sanitization and validation
- **Efficient Queries**: Optimized search and filtering algorithms

## 📊 Performance Features

- **Fast Startup**: Optimized dependency loading
- **Memory Efficient**: Smart caching with automatic cleanup
- **Error Recovery**: Graceful error handling and recovery
- **Process Management**: Clean startup and shutdown procedures

## 🛠️ Available Scripts

### Server Scripts
```bash
cd server
npm run dev      # Development with auto-reload
npm start        # Production mode
npm run reset-data # Reset all data files
```

### Client Scripts
```bash
cd client
npm run dev      # Development server
npm run build    # Production build
npm run preview  # Preview production build
```

## 📁 Project Structure

```
mern-ecommerce-website/
├── server/                 # Backend API
│   ├── controllers/        # Route controllers
│   ├── data/              # JSON data storage
│   ├── helpers/           # Utility functions
│   ├── routes/            # API routes
│   └── server.js          # Main server file
├── client/                # Frontend React app
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Redux store
│   │   └── config/        # Configuration
│   └── package.json
├── start-optimized.sh     # Optimized startup script
└── README.md
```

## 🔧 Configuration

### Environment Variables

**Server (.env)**
```env
PORT=3001
JWT_SECRET=mern-ecommerce-jwt-secret-key-2024
CLIENT_BASE_URL=http://localhost:5173
```

**Client (.env)**
```env
VITE_API_URL=http://localhost:3001/api
```

## 📈 Performance Monitoring

- **Health Check**: `GET /health`
- **Server Logs**: `tail -f server.log`
- **Client Logs**: `tail -f client.log`

## 🔒 Security Features

- JWT-based authentication
- CORS protection
- Input validation and sanitization
- Secure cookie handling
- Environment variable protection

## 📦 Sample Data

The application includes 105+ sample products across categories:
- Men's clothing (25+ items)
- Women's clothing (25+ items)
- Kids' clothing (25+ items)
- Footwear (25+ items)
- Accessories (25+ items)

## 🚀 Deployment Ready

The application is optimized for deployment with:
- Environment-based configuration
- Production-ready error handling
- Optimized build processes
- Health monitoring endpoints

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use**
   ```bash
   lsof -ti:3001 | xargs kill -9
   lsof -ti:5173 | xargs kill -9
   ```

2. **Dependencies Issues**
   ```bash
   cd server && npm run clean && npm install
   cd client && rm -rf node_modules && npm install
   ```

3. **Data Reset**
   ```bash
   cd server && npm run reset-data
   ```

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/check-auth` - Check auth status

### Products
- `GET /api/shop/products` - Get filtered products
- `GET /api/shop/products/:id` - Get product details

### Cart & Orders
- `POST /api/shop/cart/add` - Add to cart
- `GET /api/shop/cart/:userId` - Get user cart
- `POST /api/shop/order/create` - Create order

### Admin
- `GET /api/admin/products` - Manage products
- `GET /api/admin/orders` - Manage orders

## 🎯 Performance Metrics

- **Server Startup**: < 3 seconds
- **Client Build**: Optimized for fast loading
- **API Response**: < 100ms for cached data
- **Memory Usage**: Efficient with automatic cleanup

## 🔄 Updates & Maintenance

The application includes automated scripts for:
- Dependency updates
- Data backup and restore
- Performance monitoring
- Log rotation

---

**Ready to run efficiently!** 🎉