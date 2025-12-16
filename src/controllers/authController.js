const userService = require('../services/userService');

exports.register = async (req, res) => {
    try {
        const result = await userService.registerUser(req.body);
        res.status(201).json(result);
    } catch (err) {
        console.error(err.message);
        // Distinguish between "User exists" (400) and Server Error (500)
        const status = err.message === 'User already exists' ? 400 : 500;
        res.status(status).json({ msg: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const result = await userService.loginUser(req.body);
        res.json(result);
    } catch (err) {
        console.error(err.message);
        const status = err.message === 'Invalid Credentials' ? 400 : 500;
        res.status(status).json({ msg: err.message });
    }
};