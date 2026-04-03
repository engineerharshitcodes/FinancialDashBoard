const express = require("express");
const router = express.Router();

const {
  createUser,
  getUsers,
  updateUserRole,
  updateUserStatus,
  deleteUser
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware"); 
const authorizeRoles = require("../middleware/roleMiddleware");


router.post("/", protect, authorizeRoles("ADMIN"), createUser);
router.get("/", protect, authorizeRoles("ADMIN"), getUsers);

router.put("/:id/role", protect, authorizeRoles("ADMIN"), updateUserRole);
router.put("/:id/status", protect, authorizeRoles("ADMIN"), updateUserStatus);

router.delete("/:id", protect, authorizeRoles("ADMIN"), deleteUser);

module.exports = router;