import app from "./src/app.js"
import userRoute from "./src/routes/userRoute.js"

app.use("/api/users", userRoute)

app.get("/", (req, res) => {
  res.send("API working")
})


app.listen(3000, ()=> {
    console.log("server running")
})

