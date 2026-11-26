const authService = require('../services/auth.service')
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const {  accessCookieOptions, refreshCookieOptions } = require('../config/cookie')

const SignUp = asyncHandler(async (req, res) => {
        const { user, accessToken, refreshToken } = await authService.userSignUp(req.body);

        res.cookie('accessToken', accessToken, accessCookieOptions);
        res.cookie('refreshToken', refreshToken, refreshCookieOptions);

        return res.status(201).json(new ApiResponse(201, { user }, "User created successfully"));
})

const Login = asyncHandler(async (req, res) => {
        const { user, accessToken, refreshToken } =
                await authService.userLogin(req.body);

        res.cookie('accessToken', accessToken, accessCookieOptions);
        res.cookie('refreshToken', refreshToken, refreshCookieOptions);

        return res.status(200).json(new ApiResponse(200, { user }, "User logged in successfully"));

})

const GetMe = asyncHandler(async (req, res) => {
        const user = await authService.getMe(req.user._id);

        res.status(200).json(new ApiResponse(200, user, 'User fetched successfully'));
});

module.exports = { SignUp, Login,GetMe}