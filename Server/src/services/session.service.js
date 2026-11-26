
const sessionModel = require('../models/session.model');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const ApiError = require('../utils/ApiError');

const generateTokens = (userId) => {
    const accessToken = jwt.sign(
        { id: userId },
        process.env.JWT_SECRET,
        { expiresIn: '15m' }
    );

    const refreshToken = crypto.randomBytes(64).toString('hex');

    return { accessToken, refreshToken };
};

const createSession = async (userId, refreshToken) => {
    const refreshTokenHash = crypto
        .createHash('sha256')
        .update(refreshToken)
        .digest('hex');

    await sessionModel.create({
        user: userId,
        refreshTokenHash,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });
};

const deleteSession = async (refreshToken) => {
    const refreshTokenHash = crypto
        .createHash('sha256')
        .update(refreshToken)
        .digest('hex');

    await sessionModel.findOneAndDelete({ refreshTokenHash });
};

const refreshAccessToken = async (refreshToken) => {
    if (!refreshToken) {
        throw new ApiError(401, 'Refresh token required');
    }

    const refreshTokenHash = crypto
        .createHash('sha256')
        .update(refreshToken)
        .digest('hex');

    const session = await sessionModel
        .findOne({ refreshTokenHash })
        .select('+refreshTokenHash');

    if (!session || session.expiresAt <= new Date()) {
        throw new ApiError(401, 'Invalid or expired refresh token');
    }

    const { accessToken, refreshToken: newRefreshToken } =
        generateTokens(session.user);

    await sessionModel.findByIdAndUpdate(session._id, {
        refreshTokenHash: crypto
            .createHash('sha256')
            .update(newRefreshToken)
            .digest('hex'),
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });

    return { accessToken, refreshToken: newRefreshToken };
};

module.exports = { generateTokens, createSession, deleteSession, refreshAccessToken };
