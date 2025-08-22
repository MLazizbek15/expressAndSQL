const db = require("../config/db.config");

const createGasStationFuelType = (req, res) => {
  const { gas_station_branch_id, fuel_type_id, price, is_exists } = req.body;
  db.query(
    `INSERT INTO gas_station_fuel_type (gas_station_branch_id, fuel_type_id, price, is_exists) VALUES (?, ?, ?, ?)`,
    [gas_station_branch_id, fuel_type_id, price, is_exists],
    (error, results) => {
      if (error) return res.status(500).json({ message: "Error adding Gas Station Fuel Type" });
      res.status(201).json({ statusCode: 201, message: "New Fuel Type added to Branch", id: results.insertId });
    }
  );
};

const getGasStationFuelTypes = (req, res) => {
  db.query(
    `SELECT gft.*, ft.name as fuel_name, gsb.name as branch_name 
     FROM gas_station_fuel_type gft
     JOIN fuel_types ft ON gft.fuel_type_id = ft.id
     JOIN gas_station_branch gsb ON gft.gas_station_branch_id = gsb.id`,
    (error, results) => {
      if (error) return res.status(500).json({ message: "Error getting Gas Station Fuel Types" });
      res.json({ statusCode: 200, data: results });
    }
  );
};

const getOneGasStationFuelType = (req, res) => {
  const id = req.params.id;
  db.query(`SELECT * FROM gas_station_fuel_type WHERE id = ?`, [id], (error, results) => {
    if (error) return res.status(500).json({ message: "Error getting Fuel Type" });
    if (!results.length) return res.status(404).json({ message: "Fuel Type not found" });
    res.json({ statusCode: 200, data: results[0] });
  });
};

const updateGasStationFuelType = (req, res) => {
  const id = req.params.id;
  const { price, is_exists } = req.body;
  db.query(
    `UPDATE gas_station_fuel_type SET price = ?, is_exists = ? WHERE id = ?`,
    [price, is_exists, id],
    (error, result) => {
      if (error) return res.status(500).json({ message: "Error updating Fuel Type" });
      res.json({ statusCode: 200, message: "Fuel Type updated", data: result.affectedRows });
    }
  );
};

const deleteGasStationFuelType = (req, res) => {
  const id = req.params.id;
  db.query(`DELETE FROM gas_station_fuel_type WHERE id = ?`, [id], (error, result) => {
    if (error) return res.status(500).json({ message: "Error deleting Fuel Type" });
    res.json({ statusCode: 200, message: "Fuel Type deleted", data: result.affectedRows });
  });
};

module.exports = { 
    createGasStationFuelType, 
    getGasStationFuelTypes, 
    getOneGasStationFuelType, 
    updateGasStationFuelType, 
    deleteGasStationFuelType 
};
