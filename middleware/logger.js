// Runs for every request. next() hands the request to the next step.
export function logger(req, res, next) {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
}
