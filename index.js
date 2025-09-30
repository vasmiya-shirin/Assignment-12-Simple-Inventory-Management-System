const express = require('express')
const app = express()
const Port = 3000
const itemroutes = require("./routes/itemroutes")

app.use(express.json())

app.get("/", (req, res) => {
    res.send("Inventory API is Running")
})

app.get("/health", (req, res) => {
    res.json({ status: "OK", message: "Server is healthy" })
})

app.use("/items", itemroutes)

app.listen(Port, () => {
    console.log(`Server running on http://localhost:${Port}`)
})