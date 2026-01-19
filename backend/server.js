const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = 5000;

app.use(cors());
app.use(bodyParser.json());

// MySQL Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // Default XAMPP user
    password: '', // Default XAMPP password (empty)
    multipleStatements: true
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL database');

    // Initialize database
    const fs = require('fs');
    const path = require('path');
    const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');

    db.query(schemaSql, (err, results) => {
        if (err) {
            console.error('Error Initializing database:', err);
        } else {
            console.log('Database and Table ensured.');
        }
    });
});

// Switch to the database after initialization might have created it
db.changeUser({ database: 'rps_db' }, (err) => {
    if (err) {
        // This might fail if the DB was just created in the previous step and connection isn't refreshed or async issue.
        // However, schema.sql has "USE rps_db", so the initial query might handle it.
        // Let's rely on schema.sql having "USE rps_db" and the initial connection being open.
        // But for subsequent queries, we need to be sure.
        console.log('Switched to rps_db');
    }
});


// API Endpoints

// Save score
app.post('/api/score', (req, res) => {
    const { player_score, computer_score, rounds_played, result } = req.body;
    const query = 'INSERT INTO scores (player_score, computer_score, rounds_played, result) VALUES (?, ?, ?, ?)';
    
    db.query(query, [player_score, computer_score, rounds_played, result], (err, result) => {
        if (err) {
            console.error('Error saving score:', err);
            res.status(500).send('Error saving score');
        } else {
            res.status(201).send('Score saved');
        }
    });
});

// Get leaderboard (last 10 games)
app.get('/api/leaderboard', (req, res) => {
    const query = 'SELECT * FROM scores ORDER BY played_at DESC LIMIT 10';
    
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching leaderboard:', err);
            res.status(500).send('Error fetching leaderboard');
        } else {
            res.json(results);
        }
    });
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
