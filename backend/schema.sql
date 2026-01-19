CREATE DATABASE IF NOT EXISTS rps_db;
USE rps_db;

CREATE TABLE IF NOT EXISTS scores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    player_score INT NOT NULL,
    computer_score INT NOT NULL,
    rounds_played INT NOT NULL,
    result VARCHAR(10) NOT NULL,
    played_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
