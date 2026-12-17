const counts = { total: 0, byMethod: {} };

export function countRequests(req, res, next) {
  counts.total++;
  counts.byMethod[req.method] = (counts.byMethod[req.method] || 0) + 1;
  next();
}

export function getStats(req, res) {
  res.json(counts);
}
