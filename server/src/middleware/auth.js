import jwt from 'jsonwebtoken';

export const requireAuth = (req, res, next) => {
  const header = req.headers.authorization;

  console.log(`[AUTH] id=${req.id || 'no-id'} time=${new Date().toISOString()} authAttempt ${req.method} ${req.originalUrl}`);

  if (!header || !header.startsWith('Bearer ')) {
    console.log(`[AUTH] id=${req.id || 'no-id'} missing-or-malformed-header`);
    return res.status(401).json({ message: 'Missing authorization token' });
  }

  const token = header.slice(7);

  
  try {
    if (!process.env.JWT_SECRET) {
      console.error(`[AUTH] id=${req.id || 'no-id'} JWT_SECRET missing in environment`);
      throw new Error('JWT_SECRET is required');
    }

    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    console.log(`[AUTH] id=${req.id || 'no-id'} verified user=${verified && verified.id ? verified.id : JSON.stringify(verified)}`);
    next();
  } catch (err) {
    console.log(`[AUTH] id=${req.id || 'no-id'} verification-failed`, err?.message || err);
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};