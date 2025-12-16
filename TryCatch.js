const TryCatch = (controller) => {
  return async (req, res, next) => {
    try {
      await controller(req, res, next);
    } catch (error) {
      next(error); // pass errors to global handler
    }
  };
};

export default TryCatch;
