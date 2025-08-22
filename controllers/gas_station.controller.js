const db = require("../config/db.config");

const createGasStation = (req, res) => {
  const { name } = req.body;
  db.query(`INSERT INTO gas_station (name) VALUES (?)`, [name], (error, results) => {
    if (error) return res.status(500).json({ message: "Error adding Gas Station" });
    res.status(201).json({ statusCode: 201, message: "New Gas Station added", id: results.insertId });
  });
};

const getGasStations = (req, res) => {
  db.query(`SELECT * FROM gas_station`, (error, results) => {
    if (error) return res.status(500).json({ message: "Error getting Gas Stations" });
    res.json({ statusCode: 200, data: results });
  });
};

const getOneGasStation = (req, res) => {
  const id = req.params.id;
  db.query(`SELECT * FROM gas_station WHERE id = ?`, [id], (error, results) => {
    if (error) return res.status(500).json({ message: "Error getting Gas Station" });
    if (!results.length) return res.status(404).json({ message: "Gas Station not found" });
    res.json({ statusCode: 200, data: results[0] });
  });
};

const updateGasStation = (req, res) => {
  const id = req.params.id;
  const { name } = req.body;
  db.query(`UPDATE gas_station SET name = ? WHERE id = ?`, [name, id], (error, result) => {
    if (error) return res.status(500).json({ message: "Error updating Gas Station" });
    res.json({ statusCode: 200, message: "Gas Station updated", data: result.affectedRows });
  });
};

const deleteGasStation = (req, res) => {
  const id = req.params.id;
  db.query(`DELETE FROM gas_station WHERE id = ?`, [id], (error, result) => {
    if (error) return res.status(500).json({ message: "Error deleting Gas Station" });
    res.json({ statusCode: 200, message: "Gas Station deleted", data: result.affectedRows });
  });
};

module.exports = { 
    createGasStation, 
    getGasStations, 
    getOneGasStation, 
    updateGasStation, 
    deleteGasStation 
};
