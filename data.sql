-- 1️⃣ Create the database
CREATE DATABASE IF NOT EXISTS dhiren_db;
USE dhiren_db;

-- 2️⃣ Table: gallery
CREATE TABLE gallery (
    id INT AUTO_INCREMENT PRIMARY KEY,
    media_url VARCHAR(255) NOT NULL,
    media_type ENUM('image','video') DEFAULT 'image',
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    title VARCHAR(50),
    description VARCHAR(50),
    category ENUM('latest','popular','main')DEFAULT 'latest'
);

-- 3️⃣ Table: review (linked to gallery)
CREATE TABLE review (
    id INT AUTO_INCREMENT PRIMARY KEY,
    gallery_id INT NOT NULL UNIQUE,
    likes INT DEFAULT 0,
    dislikes INT DEFAULT 0,
    FOREIGN KEY (gallery_id) REFERENCES gallery(id) ON DELETE CASCADE
);


-- 4️⃣ Table: comment (linked to gallery)
CREATE TABLE comment (
    id INT AUTO_INCREMENT PRIMARY KEY,
    gallery_id INT NOT NULL,
    comment TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (gallery_id) REFERENCES gallery(id) ON DELETE CASCADE
);


-- 5️⃣ Table: user_query
CREATE TABLE IF NOT EXISTS user_query (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6️⃣ Table: user (admin only)
CREATE TABLE IF NOT EXISTS user (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,   -- store hashed password
    email VARCHAR(150),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7️⃣ Table: appointment
CREATE TABLE IF NOT EXISTS appointment (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone_number VARCHAR(20) NOT NULL,
    email VARCHAR(150) NOT NULL,
    message TEXT,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
