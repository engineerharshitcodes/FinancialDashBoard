const express = require("express");
const router = express.Router();

const {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord
} = require("../controllers/recordController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");


router.post("/", protect, authorizeRoles("ADMIN"), createRecord);

router.get("/", protect, authorizeRoles("ADMIN", "ANALYST"), getRecords);

router.put("/:id", protect, authorizeRoles("ADMIN"), updateRecord);
router.delete("/:id", protect, authorizeRoles("ADMIN"), deleteRecord);

module.exports = router;