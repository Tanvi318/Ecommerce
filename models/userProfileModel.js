const db = require("../config/db");

// Get User Profile
const getUserProfile = (id) => {
    return db.promise().query(
        `SELECT
            id,
            name,
            email,
            points,
            role,
            profile_image
        FROM users
        WHERE id = ?`,
        [id]
    );
};

module.exports = {
    getUserProfile
};