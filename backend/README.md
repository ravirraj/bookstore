# Bookstore Backend - Phase 1

MERN Book Store backend setup with Node.js, Express, MongoDB, and Mongoose.

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

This installs:

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **dotenv** - Environment variables
- **cors** - Cross-Origin Resource Sharing
- **cookie-parser** - Parse HTTP request cookies

### 2. Start MongoDB

Make sure MongoDB is running on `127.0.0.1:27017`:

```bash
# If using MongoDB locally
mongod

# Or using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### 3. Run Development Server

```bash
npm run dev
```

Or production:

```bash
npm start
```

## API Endpoints

| Method | Endpoint      | Description  |
| ------ | ------------- | ------------ |
| GET    | `/api/health` | Health check |

## Response Examples

### Health Check

```json
GET http://localhost:5000/api/health

Response (200):
{
  "success": true,
  "message": "Server is healthy",
  "timestamp": "2026-04-07T10:30:45.123Z"
}
```

### Error Response

```json
{
  "success": false,
  "message": "Not Found - /api/invalid",
  "error": {}
}
```

## File Structure

```
backend/
├── src/
│   ├── config/
│   │   └── db.js          # MongoDB connection
│   ├── controllers/       # Business logic (empty for Phase 1)
│   ├── middlewares/
│   │   └── error.middleware.js  # Error handling
│   ├── models/            # Database schemas (empty for Phase 1)
│   ├── routes/
│   │   └── index.js       # API routes
│   ├── utils/             # Utility functions (empty for Phase 1)
│   ├── app.js             # Express app setup
│   └── server.js          # Server entry point
├── .env                   # Environment variables
├── .gitignore
└── package.json
```

## Environment Variables

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/bookstore_db
NODE_ENV=development
CLIENT_URL=http://localhost:5173
JWT_SECRET=supersecretchangethislater
```

## Testing with cURL

```bash
# Health Check
curl http://localhost:5000/api/health

# 404 Error
curl http://localhost:5000/api/invalid
```

## Troubleshooting

**MongoDB Connection Failed**

- Ensure MongoDB is running: `mongod`
- Check MONGO_URI in .env file
- Verify port 27017 is accessible

**Port Already in Use**

- Change PORT in .env file
- Or kill the process: `lsof -ti:5000 | xargs kill -9`

**CORS Errors**

- Ensure CLIENT_URL in .env matches your frontend URL
- Frontend must be running on http://localhost:5173
