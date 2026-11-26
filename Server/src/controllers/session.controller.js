const sessionService = require('../services/session.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { cookieBaseOptions, accessCookieOptions, refreshCookieOptions } = require('../config/cookie');

const LogOut = asyncHandler(async (req, res) => {
    const refreshToken = req.cookies?.refreshToken;

    if (refreshToken) {
        await sessionService.deleteSession(refreshToken);
    }

    res.clearCookie('accessToken', cookieBaseOptions);
    res.clearCookie('refreshToken', cookieBaseOptions);

    return res.status(200).json(
        new ApiResponse(200, null, 'User logged out successfully')
    );
});

const Refresh = asyncHandler(async (req, res) => {
    const refreshToken = req.cookies?.refreshToken;

    const { accessToken, refreshToken: newRefreshToken } =
        await sessionService.refreshAccessToken(refreshToken);

    res.cookie('accessToken', accessToken, accessCookieOptions);
    res.cookie('refreshToken', newRefreshToken, refreshCookieOptions);

    return res.status(200).json(
        new ApiResponse(200, null, 'Token refreshed successfully')
    );
});

module.exports = { LogOut, Refresh };
