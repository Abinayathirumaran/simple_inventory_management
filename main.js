const express = require("express");
const app = express();
const inventoryRoute = require("./routes/inventory.route")
const authRoute = require("./routes/auth.route")

app.use(express.json());
app.use("/api/inventory", inventoryRoute)
app.use("/api/user", authRoute)

let port = 3000;

app.listen(port, () => {
    console.log(`Server is running on ${port}`)
})

