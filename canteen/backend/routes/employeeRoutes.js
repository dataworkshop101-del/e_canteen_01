const express = require("express");
const router = express.Router();
const employeeRouter = require("../models/Employee");

// Mount the Employee router which handles raw SQL queries
router.use("/", employeeRouter);

module.exports = router;