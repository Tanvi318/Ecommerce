const db = require("../config/db");

// Create User
const createUser = (name, email, password, role = "user") => {
    return db.promise().query(
        "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
        [name, email, password, role]
    );
};

// Find User By Email
const findUserByEmail = (email) => {
    return db.promise().query(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );
};

// Get User By ID
const getUserById = (id, connection) => {
    return connection.query(
        "SELECT id, points, role FROM users WHERE id = ?",
        [id]
    );
};

// Deduct User Points
const deductPoints = (user_id, points, connection) => {
    return connection.query(
        "UPDATE users SET points = points - ? WHERE id = ?",
        [points, user_id]
    );
};

// Update User Profile
const updateProfile = (id, name, email) => {
    return db.promise().query(
        `UPDATE users
         SET name = ?, email = ?
         WHERE id = ?`,
        [name, email, id]
    );
};

// Get Password By User ID
const getPasswordById = (id) => {
    return db.promise().query(
        "SELECT password FROM users WHERE id = ?",
        [id]
    );
};

// Update Password
const updatePassword = (id, password) => {
    return db.promise().query(
        "UPDATE users SET password = ? WHERE id = ?",
        [password, id]
    );
};

// Update Profile Image
const updateProfileImage = (id, image) => {
    return db.promise().query(
        "UPDATE users SET profile_image = ? WHERE id = ?",
        [image, id]
    );
};

// Get Profile Image
const getProfileImage = (id) => {
    return db.promise().query(
        "SELECT profile_image FROM users WHERE id = ?",
        [id]
    );
};

// Admin - Get All Users
const getAllUsers = async (search, limit, offset) => {

    let query = `
        SELECT 
        id,
        name,
        email,
        role,
        points,
        created_at
        FROM users
    `;


    let params = [];


    if(search){

        query += `
        WHERE name LIKE ?
        OR email LIKE ?
        `;

        params.push(
            `%${search}%`,
            `%${search}%`
        );

    }


    query += `
        ORDER BY id DESC
        LIMIT ?
        OFFSET ?
    `;


    params.push(
        Number(limit),
        Number(offset)
    );


    return db.promise().query(
        query,
        params
    );

};



// Admin - Count Users
const countUsers = async(search)=>{

    let query = `
        SELECT COUNT(*) AS total
        FROM users
    `;


    let params=[];


    if(search){

        query += `
        WHERE name LIKE ?
        OR email LIKE ?
        `;


        params.push(
            `%${search}%`,
            `%${search}%`
        );

    }


    return db.promise().query(
        query,
        params
    );

};



// Admin - Get Single User

const getUserDetails = async(id)=>{

    return db.promise().query(
        `
        SELECT
        id,
        name,
        email,
        role,
        points,
        created_at
        FROM users
        WHERE id=?
        `,
        [id]
    );

};


// Admin - Update User Role
const updateUserRole = async (id, role) => {

    return db.promise().query(
        `
        UPDATE users
        SET role = ?
        WHERE id = ?
        `,
        [role, id]
    );

};


// Admin - Count User Orders
const countUserOrders = async (userId) => {

    return db.promise().query(
        `
        SELECT COUNT(*) AS totalOrders
        FROM orders
        WHERE user_id = ?
        `,
        [userId]
    );

};


// Admin - Delete User
const deleteUser = async (userId) => {

    return db.promise().query(
        `
        DELETE FROM users
        WHERE id = ?
        `,
        [userId]
    );

};

// Admin - Get Total Orders of User
const getUserTotalOrders = async (userId) => {

    return db.promise().query(
        `
        SELECT COUNT(*) AS totalOrders
        FROM orders
        WHERE user_id = ?
        `,
        [userId]
    );

};


// Admin - Get Total Points Redeemed by User
const getUserTotalPointsRedeemed = async (userId) => {

    return db.promise().query(
        `
        SELECT COALESCE(SUM(total_points), 0) AS totalPointsRedeemed
        FROM orders
        WHERE user_id = ?
        `,
        [userId]
    );

};
module.exports = {
    createUser,
    findUserByEmail,
    getUserById,
    deductPoints,
    updateProfile,
    getPasswordById,
    updatePassword,
    updateProfileImage,
    getProfileImage,
    getAllUsers,
    countUsers,
    getUserDetails,
    updateUserRole,
    countUserOrders,
    deleteUser,
    getUserTotalOrders,
    getUserTotalPointsRedeemed
};