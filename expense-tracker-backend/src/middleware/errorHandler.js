const config = require('../config');

/**
 * Global error handling middleware
 * Catches all errors and formats consistent error responses
 */
const errorHandler = (err, req, res, next) => {
  // Log error details in development
  if (config.nodeEnv === 'development') {
    console.error('Error Details:', {
      message: err.message,
      stack: err.stack,
      code: err.code,
      path: req.path,
      method: req.method,
    });
  } else {
    // Log minimal info in production
    console.error('Error:', err.message);
  }

  // Handle PostgreSQL errors
  if (err.code) {
    switch (err.code) {
      case '23505': // Unique violation (duplicate key)
        return res.status(409).json({ 
          error: 'Resource already exists',
          message: 'This resource already exists. Please use a different value.' 
        });
      
      case '23503': // Foreign key violation
        return res.status(400).json({ 
          error: 'Referenced resource not found',
          message: 'One or more referenced resources do not exist.' 
        });
      
      case '23502': // Not null violation
        return res.status(400).json({ 
          error: 'Required field missing',
          message: 'A required field is missing or null.' 
        });
      
      case '23514': // Check constraint violation
        return res.status(400).json({ 
          error: 'Invalid data',
          message: 'The provided data does not meet the required constraints.' 
        });
      
      case '42P01': // Undefined table
        return res.status(500).json({ 
          error: 'Database configuration error',
          message: 'A database table is missing. Please check database setup.' 
        });
      
      case '28P01': // Invalid password
        return res.status(500).json({ 
          error: 'Database connection error',
          message: 'Invalid database credentials.' 
        });
      
      case 'ECONNREFUSED': // Connection refused
        return res.status(500).json({ 
          error: 'Database connection error',
          message: 'Unable to connect to database. Please check if database is running.' 
        });
      
      default:
        return res.status(500).json({ 
          error: 'Database error',
          message: 'An unexpected database error occurred.' 
        });
    }
  }

  // Handle validation errors
  if (err.name === 'ValidationError') {
    return res.status(400).json({ 
      error: 'Validation error',
      message: err.message 
    });
  }

  // Handle JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ 
      error: 'Invalid token',
      message: 'The provided token is invalid.' 
    });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ 
      error: 'Token expired',
      message: 'The provided token has expired. Please login again.' 
    });
  }

  // Handle custom application errors with status code
  if (err.status) {
    return res.status(err.status).json({ 
      error: err.message || 'Request error',
      message: err.message 
    });
  }

  // Default error response
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    message: config.nodeEnv === 'development' 
      ? err.message 
      : 'An unexpected error occurred. Please try again later.',
    ...(config.nodeEnv === 'development' && { stack: err.stack }),
  });
};

/**
 * Async error wrapper
 * Wraps async route handlers to catch errors automatically
 * Usage: router.get('/path', asyncHandler(async (req, res) => { ... }))
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

/**
 * 404 Not Found handler
 * Should be placed after all routes
 */
const notFoundHandler = (req, res) => {
  res.status(404).json({
    error: 'Not found',
    message: `The requested resource ${req.path} was not found.`,
  });
};

module.exports = {
  errorHandler,
  asyncHandler,
  notFoundHandler,
};
