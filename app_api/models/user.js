
const mongoose = require('mongoose');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

// Password hashing configuration
const HASH_ITERATIONS = 210000;
const KEY_LENGTH = 64;
const DIGEST = 'sha512';

// Define the user database schema
const userSchema = new mongoose.Schema({
    email: {
        type: String,
        unique: true,
        required: true,
        lowercase: true,
        trim: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    hash: {
        type: String,
        required: true
    },
    salt: {
        type: String,
        required: true
    }
});

// Generate a random salt and hash the user's password
userSchema.methods.setPassword = function(password) {
    this.salt = crypto.randomBytes(16).toString('hex');

    this.hash = crypto.pbkdf2Sync(
        password,
        this.salt,
        HASH_ITERATIONS,
        KEY_LENGTH,
        DIGEST
    ).toString('hex');
};

// Verify the entered password against the stored hash
userSchema.methods.validPassword = function(password) {
    if (typeof password !== 'string' || !this.hash || !this.salt) {
        return false;
    }

    const hash = crypto.pbkdf2Sync(
        password,
        this.salt,
        HASH_ITERATIONS,
        KEY_LENGTH,
        DIGEST
    );

    const storedHash = Buffer.from(this.hash, 'hex');

    return storedHash.length === hash.length &&
        crypto.timingSafeEqual(storedHash, hash);
};

// Generate a JSON Web Token that expires after one hour
userSchema.methods.generateJWT = function() {
    return jwt.sign(
        {
            _id: this._id.toString(),
            email: this.email,
            name: this.name
        },
        process.env.JWT_SECRET,
        {
            algorithm: 'HS256',
            expiresIn: '1h'
        }
    );
};

// Register and export the user model
const User = mongoose.model('users', userSchema);

module.exports = User;
