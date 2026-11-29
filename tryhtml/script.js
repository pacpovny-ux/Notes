const express = require('express')
const { root } = require('postcss')
const path = require('path')
const app = express()
const port = 3000
app.use(express.static(__dirname))
console.log(__dirname);

app.get('/', (req, res) => {
    console.log("Hey its a get request")
    res.sendFile(path.join(__dirname,'try.html'))
        })


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})