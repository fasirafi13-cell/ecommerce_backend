const router = require("express").Router();
const User = require("../models/User");

// signup
router.post("/signup", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json("User Registered ✅");
});

// login
router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) return res.status(400).json("User not found");
  if (user.password !== req.body.password)
    return res.status(400).json("Wrong password");

  res.json(user);
});

module.exports = router;