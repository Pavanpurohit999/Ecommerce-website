const AsyncHandler = (functionHandler) => {
  return (req, res, next) => {
    Promise.resolve(functionHandler(req, res, next)).catch((err) => next(err));
  };
};

export default AsyncHandler;
