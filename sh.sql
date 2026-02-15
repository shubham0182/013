
CREATE DATABASE shubham;


USE shubham;

CREATE TABLE registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    interest ENUM('parties', 'games', 'both') NOT NULL,
    registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
