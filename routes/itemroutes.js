const express = require('express')
const router = express.Router()
const itemcontroller = require("../controllers/itemcontrollers")

router.get("/", itemcontroller.getAllItems)      // Get all items
router.get("/:id", itemcontroller.getItem)       // Get item by ID
router.post("/", itemcontroller.addNewItem)      // Add new item
router.put("/:id", itemcontroller.updateItem)    // Update item
router.delete("/:id", itemcontroller.deleteItem)     //Delete item

module.exports = router