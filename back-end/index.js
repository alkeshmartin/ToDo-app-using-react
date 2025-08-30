// 1. Import json server file
const jsonServer = require('json-server')

// 2. create server
const TDServer = jsonServer.create() //Returns an express server

// middleware is a function which have ability to break the request response cycle.
//5. middleware to parse json format 
const middleware = jsonServer.defaults()

// 7.setup path to store data
const router = jsonServer.router("db.json")

// 6. use middleware
TDServer.use(middleware)
TDServer.use(router)

//3. set port number for the server
const PORT = 4000 || process.env.PORT

// 4. listen to the request from the frontend to resolve the request.
TDServer.listen(PORT,()=>{
    console.log(`Server running successfully at port number ${PORT}`)
})

