const bcrypt = require("bcrypt");
const User = require("../models/user");


const createAdmin = async () => {
  const existingAdmin = await User.findOne({ role: "ADMIN" });

  if (existingAdmin) {
    console.log("Admin already exists");
    return;
  }

  const hashedPassword = await bcrypt.hash("Harsh99@", 10);

  await User.create({
    name: "Super Admin",
    email: "engineerharsh99@gmail.com",
    password: hashedPassword,
    role: "ADMIN"
  });

  console.log("Admin created: engineerharsh99@gmail.com / Harsh99@");
};

module.exports = createAdmin;