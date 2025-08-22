const express = require("express")
require('dotenv').config()
const indexRouter = require("./routes/index.routes")

const PORT = process.env.PORT || 4000

const app = express()
app.use(express.json())

app.use("/api", indexRouter)

app.listen(PORT, ()=> {console.log(`SERVER STARTED localhost: ${PORT}`)})