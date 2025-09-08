const express = require('express')
const app = express()
const db = require('./config/db')
const port = 3000

app.use(express.urlencoded({ extended: true }));

app.use('/', require('./router/router'));


app.listen(port, () => console.log(`Example app listening on port ${port}!`))