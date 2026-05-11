export default function requestResponseLogger(req, res, next) {
  const start = Date.now();

  // assign a lightweight request id for tracing
  req.id = `${Date.now()}-${Math.random().toString(36).slice(2,8)}`;

  // Clone headers and mask Authorization for safety
  const headers = { ...req.headers };
  if (headers.authorization) {
    headers.authorization = headers.authorization.replace(/.(?=.{4})/g, '*');
  }

  const remoteAddr = req.ip || req.socket?.remoteAddress || 'unknown';

  console.log(`[REQ] id=${req.id} time=${new Date().toISOString()} ${req.method} ${req.originalUrl} ip=${remoteAddr}`);
  console.log(`Request headers (id=${req.id}):`, headers);
  if (req.params && Object.keys(req.params).length) {
    console.log(`Request params (id=${req.id}):`, req.params);
  }
  if (req.query && Object.keys(req.query).length) {
    console.log(`Request query (id=${req.id}):`, req.query);
  }
  if (req.body && Object.keys(req.body).length) {
    console.log(`Request body (id=${req.id}):`, req.body);
  }

  const oldSend = res.send;
  let responseBody;

  res.send = function sendOverridden(body) {
    responseBody = body;
    // restore original send and call it
    res.send = oldSend;
    const result = res.send.call(this, body);
    const duration = Date.now() - start;

    let parsedBody = responseBody;
    try {
      if (typeof responseBody === 'string') parsedBody = JSON.parse(responseBody);
    } catch (e) {
      // leave as-is if not JSON
    }

    console.log(
      `[RES] id=${req.id} time=${new Date().toISOString()} ${req.method} ${req.originalUrl} status=${res.statusCode} duration=${duration}ms`
    );
    console.log(`Response body (id=${req.id}):`, parsedBody);

    return result;
  };

  // also log when response finishes (covers streams, etc.)
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`FINISH id=${req.id} ${req.method} ${req.originalUrl} status=${res.statusCode} duration=${duration}ms`);
  });

  next();
}
