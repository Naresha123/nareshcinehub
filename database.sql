-- MK Shows Database Schema
-- Create database and tables for movie booking system

-- Create database
CREATE DATABASE IF NOT EXISTS movie_booking_db;
USE movie_booking_db;

-- Movies table
CREATE TABLE IF NOT EXISTS movies (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    poster_url VARCHAR(500),
    price FLOAT NOT NULL,
    show_time VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bookings table
CREATE TABLE IF NOT EXISTS bookings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    movie_id INT NOT NULL,
    user_name VARCHAR(255) NOT NULL,
    tickets INT NOT NULL,
    total_price FLOAT NOT NULL,
    seats TEXT,
    booking_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE
);

-- Insert sample movie data (only if they don't exist)
INSERT IGNORE INTO movies (title, description, poster_url, price, show_time) VALUES
('Baahubali: The Beginning', 
 'In the kingdom of Mahishmati, while pursuing his love, Shivudu learns about the conflict-ridden past of his family and his legacy. He must now prepare himself to face his newfound arch-enemy.',
 'https://m.media-amazon.com/images/M/MV5BM2YxZThhZmEtYzM0Yi00OWYxLWI4NGYtM2Y2ZDNmOGE0ZWQzXkEyXkFqcGc@._V1_.jpg',
 190.00,
 '2025-01-20 18:00:00'),

('Pushpa: The Rise',
 'A laborer rises through the ranks of a red sandalwood smuggling syndicate, making enemies along the way.',
 'https://m.media-amazon.com/images/M/MV5BNzliZGNhNDQtMjcxMC00YmMzLWE1NzktOGFjOGEzMzUyNDZlXkEyXkFqcGc@._V1_.jpg',
 180.00,
 '2025-01-20 20:30:00'),

('KGF: Chapter 2',
 'Rocky takes control of the Kolar Gold Fields, and his newfound power makes the government as well as his enemies jittery. However, he must tackle Adheera and Ramika Sen.',
 'https://m.media-amazon.com/images/M/MV5BZmQzZjVkZTUtYjI4ZC00ZDJmLWI0ZDUtZTFmMGM1Mzc5ZjIyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
 200.00,
 '2025-01-20 22:00:00');

