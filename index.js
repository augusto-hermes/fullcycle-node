const express = require("express");
const mysql = require("mysql2");

const app = express();

const connection = mysql.createConnection({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE
});

const names = [
    "Astolfo",
    "Luiz",
    "Maria",
    "João",
    "Carlos",
    "Ana",
    "Pedro",
    "Julia"
];

function initDatabase(callback) {
    connection.query(`
        CREATE TABLE IF NOT EXISTS people (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255)
        )
    `, (err) => {
        if (err) {
            return callback(err);
        }

        const randomName = names[Math.floor(Math.random() * names.length)];

        connection.query(
            "INSERT INTO people(name) VALUES (?)",
            [randomName],
            callback
        );
    });
}

app.get("/", (req, res) => {

    initDatabase((err) => {
        if (err) {
            return res.status(500).send(err);
        }

        connection.query(
            "SELECT name FROM people",
            (err, results) => {

                if (err) {
                    return res.status(500).send(err);
                }

                let html = `
                    <h1>Full Cycle Rocks!</h1>
                `;

                results.forEach(person => {
                    html += `<p>- ${person.name}</p>`;
                });

                res.send(html);
            }
        );
    });

});

app.listen(3000, () => {
    console.log("Running...");
});