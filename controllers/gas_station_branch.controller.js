const db = require("../config/db.config");

const createGasStationBranch = (req, res) => {
  const { gas_station_id, name, address, location, phone_number } = req.body;
  db.query(
    `INSERT INTO gas_station_branch (gas_station_id, name, address, location, phone_number) VALUES (?, ?, ?, ?, ?)`,
    [gas_station_id, name, address, location, phone_number],
    (error, results) => {
      if (error) return res.status(500).json({ message: "Error adding Gas Station Branch" });
      res.status(201).json({ statusCode: 201, message: "New Gas Station Branch added", id: results.insertId });
    }
  );
};

const getGasStationBranches = (req, res) => {
  db.query(`SELECT * FROM gas_station_branch`, (error, results) => {
    if (error) return res.status(500).json({ message: "Error getting Gas Station Branches" });
    res.json({ statusCode: 200, data: results });
  });
};

const getOneGasStationBranch = (req, res) => {
  const id = req.params.id;
  db.query(`SELECT * FROM gas_station_branch WHERE id = ?`, [id], (error, results) => {
    if (error) return res.status(500).json({ message: "Error getting Gas Station Branch" });
    if (!results.length) return res.status(404).json({ message: "Branch not found" });
    res.json({ statusCode: 200, data: results[0] });
  });
};

const updateGasStationBranch = (req, res) => {
  const id = req.params.id;
  const { name, address, location, phone_number } = req.body;
  db.query(
    `UPDATE gas_station_branch SET name = ?, address = ?, location = ?, phone_number = ? WHERE id = ?`,
    [name, address, location, phone_number, id],
    (error, result) => {
      if (error) return res.status(500).json({ message: "Error updating Branch" });
      res.json({ statusCode: 200, message: "Branch updated", data: result.affectedRows });
    }
  );
};


const deleteGasStationBranch = (req, res) => {
  const id = req.params.id;
  db.query(`DELETE FROM gas_station_branch WHERE id = ?`, [id], (error, result) => {
    if (error) return res.status(500).json({ message: "Error deleting Branch" });
    res.json({ statusCode: 200, message: "Branch deleted", data: result.affectedRows });
  });
};

module.exports = { 
    createGasStationBranch,
    getGasStationBranches,
    getOneGasStationBranch,
    updateGasStationBranch,
    deleteGasStationBranch
 };
