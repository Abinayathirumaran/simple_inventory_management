const inventoryModel = require("../models/inventory.model");

//Method - GET

const getInventories = (req, res) => {

    if (inventoryModel.length === 0) {
        res.status(200).json({ message: "No inventories are available" })
    }
    res.status(200).json(inventoryModel)
}

//Method - POST 

const createInventories = (req, res) => {

    const { product, quantity, price, category } = req.body;

    //validation
    if (!product || product.trim() === "") {
        res.status(400).json({ message: "Product name is required" })
    }
    if (!quantity || quantity === "") {
        res.status(400).json({ message: "Quantity of product is required" })
    }
    if (!price || price === "") {
        res.status(400).json({ message: "Price of the product is required" })
    }
    if (!category || category === "") {
        res.status(400).json({ message: "Category of product is required" })
    }

    const newInventory = {
        id: Date.now().toString(),
        product,
        quantity,
        price,
        category
    }

    inventoryModel.push(newInventory)
    res.status(201).json({ message: "New product was created" })
}

//Method - PUT

const updateInventory = (req, res) => {
    const id = req.params.id;
    const { product, quantity, price, category } = req.body;

    const searchInventory = inventoryModel.find(data => data.id === id)

    if (!searchInventory) {
        res.status(404).json({ message: "No inventory found" })
    }

    //update logic

    searchInventory.product = product || searchInventory.product;
    searchInventory.quantity = quantity || searchInventory.quantity;
    searchInventory.price = price || searchInventory.price;
    searchInventory.category = category || searchInventory.category;

    res.status(200).json({ message: "Inventory was updated" })

};


//Method - DELETE

const deleteInventory = (req, res) => {
    const id = req.params.id;

    const findInventory = inventoryModel.findIndex(data => data.id === id);

    if (findInventory === -1) {
        res.status(400).json({ message: " Inventory not found" })
    }
    inventoryModel.splice(findInventory, 1);
    res.status(200).json({ message: "Inventory deleted" })

};

module.exports = { getInventories, createInventories, updateInventory, deleteInventory }