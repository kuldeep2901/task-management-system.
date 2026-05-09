function notFound(req, res, next) {
  res.status(404).json({
    message: `Not found: ${req.originalUrl}`,
  });
}

// Centralized error handler
function errorHandler(err, req, res, next) {
  console.error(err);

  // Mongoose validation
  if (err && err.name === 'ValidationError') {
    return res.status(400).json({
      message: err.message || 'Validation failed',
    });
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  const details = err.details;

  res.status(statusCode).json({
    message,
    ...(details ? { details } : {}),
  });
}


module.exports = { notFound, errorHandler };

