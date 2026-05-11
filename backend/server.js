const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

let data = []

app.get("/", (req, res) => {
  res.send("Backend Working")
})

app.post("/study", (req, res) => {

  data.push(req.body)

  res.send("Added")
})

app.get("/study", (req, res) => {

  res.send(data)
})

app.listen(5000, () => {
  console.log("Server Running on 5000")
})