export const responseFormator = (req, res, next) => {
  res.success = (data, message = "Success", statusCode = 200, meta = null) => {
    return res.status(statusCode).json({
      status: "success",
      message,
      meta,
      data,
    });
  };
  res.error = (error, message = "Error", statusCode = 500) => {
    return res.status(statusCode).json({
      status: "error",
      message,
      error,
    });
  };
  next();
};
