const inventoryControl = require("../controllers/inventory.controller");
const express = require("express");
const route = express.Router();

route.get("/", inventoryControl.getInventories);

route.post("/create", inventoryControl.createInventories);

route.put("/:id", inventoryControl.updateInventory);

route.delete("/:id", inventoryControl.deleteInventory);

module.exports = route