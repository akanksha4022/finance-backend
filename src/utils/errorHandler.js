exports.errorHandler = (res, error, status = 500) => {
  res.status(status).json({
    message: error.message || "Something went wrong",
  });
};