const http = require('http')
const app = require('./app')
require('dotenv').config()
const cors = require('cors')

app.use(cors())

const server = http.createServer(app)

server.listen(process.env.PORT, () => {
    console.log( "LISTENING FROM PORT: ", process.env.PORT)
})