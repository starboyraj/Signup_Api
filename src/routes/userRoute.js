import express from "express"
import { registerUser } from "../controllers/userController.js"

const router = express.Router()

router.get("/check", (req, res) => {
  res.send("Route is working")
})

router.post("/register", registerUser)

export default router