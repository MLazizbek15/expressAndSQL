const router = require("express").Router()
const fuelTypesRouter = require("./fuel_type.routes")
const gasStationRouter = require("./gas_station.routes");
const gasStationBranchRouter = require("./gas_station_branch.routes");
const gasStationFuelTypeRouter = require("./gas_station_fuel_type.routes");

router.use("/fuel_types", fuelTypesRouter)
router.use("/gas_stations", gasStationRouter);
router.use("/gas_station_branches", gasStationBranchRouter);
router.use("/gas_station_fuel_types", gasStationFuelTypeRouter);

module.exports = router