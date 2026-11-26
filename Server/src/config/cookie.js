const cookieBaseOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
};

const accessCookieOptions = {
  ...cookieBaseOptions,
  maxAge: 15 * 60 * 1000, // 15 minutes
};

const refreshCookieOptions = {
  ...cookieBaseOptions,
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

module.exports = { accessCookieOptions, refreshCookieOptions, cookieBaseOptions };