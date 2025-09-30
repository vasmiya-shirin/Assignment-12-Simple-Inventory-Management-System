//  inventory array
let inventory = [
  { id: 1, name: "Laptop", quantity: 10, price: 60000 },
  { id: 2, name: "Mouse", quantity: 25, price: 800 },
  { id: 3, name: "Keyboard", quantity: 15, price: 1500 },
  { id: 4, name: "Monitor", quantity: 8, price: 12000 },
  { id: 5, name: "Printer", quantity: 5, price: 7000 },
]

// Get all items
exports.getAllItems = (req, res) => {
  res.status(200).json(inventory)
}

// Get item by ID
exports.getItem = (req, res) => {
  const { id } = req.params
  const item = inventory.find(i => i.id === parseInt(id))
  if (!item)
    return res.status(404).json({ message: "Item not found" })
  res.status(200).json(item)
}

// Add new item
exports.addNewItem = (req, res) => {
  const newitem = {
    id: inventory.length + 1,
    name: req.body.name,
    quantity: req.body.quantity,
    price: req.body.price,
  }
  inventory.push(newitem)
  res.status(201).json(inventory)
}

// Update item
exports.updateItem = (req, res) => {
  const { id } = req.params
  const item = inventory.find(i => i.id === parseInt(id))
  if (!item)
    return res.status(404).json({ message: "item not found" })
  item.name = req.body.name
  item.quantity = req.body.quantity
  item.price = req.body.price
  res.status(200).json(inventory)
}

// Delete item
exports.deleteItem = (req, res) => {
  const { id } = req.params
  const index = inventory.findIndex(i => i.id === parseInt(id))
  if (index === -1)
    return res.status(404).json({ message: "item not found" })
  const deletedItem = inventory.splice(index, 1)
  res.status(200).json(deletedItem)
}
