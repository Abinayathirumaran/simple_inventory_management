const express = require("express");
const route = express.Router();

const authSecurity = require("../security/authentication.security");

route.post("/register", authSecurity.registerUser);
route.post("/login", authSecurity.loginUser);
route.get("/",authSecurity.getUser)

module.exports = route;
