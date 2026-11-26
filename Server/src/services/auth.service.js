
const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const ApiError = require('../utils/ApiError');
const categoryService = require('./category.service');
const sessionService = require('./session.service');

const userSignUp = async ({ name, email, password }) => {
    let user;

    try {
        user = await userModel.create({ name, email, password });
    } catch (err) {
        if (err.code === 11000) {
            throw new ApiError(409, 'User already exists');
        }
        throw err;
    }

    await categoryService.seedDefaultCategories(user._id);

    const { accessToken, refreshToken } =
        sessionService.generateTokens(user._id);

    await sessionService.createSession(user._id, refreshToken);

    return { user, accessToken, refreshToken };
};

const userLogin = async ({ email, password }) => {
    const user = await userModel.findOne({ email }).select('+password');

    if (!user) {
        throw new ApiError(401, 'Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        throw new ApiError(401, 'Invalid credentials');
    }

    const { accessToken, refreshToken } =
        sessionService.generateTokens(user._id);

    await sessionService.createSession(user._id, refreshToken);

    return { user, accessToken, refreshToken };
};

const getMe = async (userId) => {
    const user = await userModel.findById(userId).select('-password');

    if (!user) {
        throw new ApiError(404, 'User not found');
    }

    return user;
};

module.exports = {
    userSignUp,
    userLogin,
    getMe
};
