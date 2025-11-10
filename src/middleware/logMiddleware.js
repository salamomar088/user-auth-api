export const logMiddleware = (req, res, next) => {
  req.logger.info(`[Request] ${req.method} ${req.url}`);
  next();
};
