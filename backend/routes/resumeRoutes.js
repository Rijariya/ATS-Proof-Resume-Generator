const express = require("express");

const router = express.Router();

const { optimizeResume } = require("../controllers/resumeController");

router.post("/optimize", optimizeResume);

module.exports = router;