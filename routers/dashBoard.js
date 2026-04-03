const express = require("express");
const router = express.Router();

const {
  getSummary,
  categoryBreakdown,
  monthlyTrends,
  recentActivity
} = require("../controllers/dashboardController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.get("/summary", protect, getSummary);  //ADMIN , ANALYST AND VIEWER
router.get("/category", protect, authorizeRoles("ADMIN"),categoryBreakdown); // ADMIN ONLY
router.get("/monthly", protect,authorizeRoles("ADMIN"), monthlyTrends); //ADMIN ONLY
router.get("/recent", protect,authorizeRoles("ADMIN"), recentActivity); //ADMIN ONLY

module.exports = router;