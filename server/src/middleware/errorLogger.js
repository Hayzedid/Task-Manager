export default function errorLogger(err, req, res, next) {
  const id = req?.id || 'no-id';
  console.error(`[ERROR] id=${id} time=${new Date().toISOString()} message=${err.message}`);
  if (err.stack) console.error(err.stack);

  // avoid leaking sensitive details to clients
  const status = err.status || 500;
  res.status(status).json({ message: status === 500 ? 'Internal server error' : err.message });
}
