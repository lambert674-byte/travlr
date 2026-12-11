
const passport = require('passport');
const User = require('../models/user');

// Register a new user
const register = async (req, res) => {
    try {
        const { name, email, password } = req.body || {};

        // Validate required fields
        if (
            typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !name.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: 'All fields required'
            });
        }

        // Normalize email address
        const normalizedEmail = email.trim().toLowerCase();

        // Validate email format
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                message: 'Invalid email address'
            });
        }

        // Enforce password length requirements
        if (password.length < 12 || password.length > 128) {
            return res.status(400).json({
                message: 'Password must be between 12 and 128 characters'
            });
        }

        // Check for an existing account
        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: 'Email is already registered'
            });
        }

        // Create the new user
        const user = new User({
            name: name.trim(),
            email: normalizedEmail
        });

        // Securely hash the password
        user.setPassword(password);

        // Save the user to MongoDB
        await user.save();

        // Generate authentication token
        const token = user.generateJWT();

        return res.status(201).json({ token });

    } catch (error) {
        // Handle duplicate email registration
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Email is already registered'
            });
        }

        console.error('User registration failed');

        return res.status(500).json({
            message: 'Unable to register user'
        });
    }
};


// Authenticate an existing user
const login = (req, res, next) => {
    const { email, password } = req.body || {};

    // Validate required credentials
    if (
        typeof email !== 'string' ||
        typeof password !== 'string' ||
        !email.trim() ||
        !password ||
        password.length > 128
    ) {
        return res.status(400).json({
            message: 'Valid email and password required'
        });
    }

    // Authenticate using Passport's local strategy
    passport.authenticate(
        'local',
        { session: false },
        (err, user, info) => {
            if (err) {
                console.error('Authentication failed');

                return res.status(500).json({
                    message: 'Authentication failed'
                });
            }

            if (!user) {
                return res.status(401).json({
                    message: 'Invalid email or password'
                });
            }

            try {
                // Generate a secure authentication token
                const token = user.generateJWT();

                return res.status(200).json({ token });

            } catch (error) {
                return res.status(500).json({
                    message: 'Unable to generate token'
                });
            }
        }
    )(req, res, next);
};

// Export authentication controllers
module.exports = {
    register,
    login
};
