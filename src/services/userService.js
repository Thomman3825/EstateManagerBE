const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.registerUser = async ({ name, email, password }) => {
    // 1. Check if user exists
    let user = await User.findOne({ email });
    if (user) {
        throw new Error('User already exists');
    }

    // 2. Create User (Password hashing is handled in Model 'pre-save' hook, 
    //    but if you prefer service layer logic, you can hash here)
    user = new User({ name, email, password });
    await user.save();

    // 3. Generate Token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    
    return { token, user: { id: user._id, name: user.name, email: user.email } };
};

exports.loginUser = async ({ email, password }) => {
    // 1. Find User
    const user = await User.findOne({ email });
    if (!user) {
        throw new Error('Invalid Credentials');
    }

    // 2. Check Password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new Error('Invalid Credentials');
    }

    // 3. Generate Token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    
    return { token, user: { id: user._id, name: user.name, email: user.email } };
};