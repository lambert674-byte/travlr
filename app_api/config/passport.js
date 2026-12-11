
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const User = require('../models/user');

// Configure local email and password authentication
passport.use(
    new LocalStrategy(
        {
            usernameField: 'email',
            passwordField: 'password'
        },
        async (email, password, done) => {
            try {
                // Find the user by email address
                const user = await User.findOne({
                    email: email.trim().toLowerCase()
                });

                // Reject invalid credentials
                if (!user || !user.validPassword(password)) {
                    return done(null, false, {
                        message: 'Invalid email or password'
                    });
                }

                // Authentication successful
                return done(null, user);

            } catch (error) {
                return done(error);
            }
        }
    )
);
