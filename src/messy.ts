import express from "express"

const app = express()
const message = "Hello, World!"

app.get("/", (_req, res) => {
	res.json({ message: message, time: new Date() })
})

console.log("ready")
