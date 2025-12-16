
import ErrorHandler from "./ErrorHandler.js";

const errorMiddleware = (error, req, res, next) => {
  console.error("🔥 ERROR:", error);

  if (error instanceof ErrorHandler) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
};

export default errorMiddleware;