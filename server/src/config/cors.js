const normalizeOrigin = (value) => {
  const trimmed = value.trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(trimmed)
    ? `http://${trimmed}`
    : `https://${trimmed}`;
};

const getAllowedOrigins = () => {
  const raw = process.env.CLIENT_URL || 'http://localhost:5173';
  return raw.split(',').map(normalizeOrigin).filter(Boolean);
};

const createCorsOptions = (extra = {}) => ({
  origin: (origin, callback) => {
    const allowedOrigins = getAllowedOrigins();
    if (!origin || allowedOrigins.includes(origin.replace(/\/+$/, ''))) {
      return callback(null, true);
    }
    return callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  credentials: true,
  ...extra
});

module.exports = { normalizeOrigin, getAllowedOrigins, createCorsOptions };
