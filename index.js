
const express = require('express')
const app = express()

app.use(express.urlencoded({ extended: false }))
app.use(express.json())

const initRouter = require('./router')
initRouter(app)

app.listen(8080, () => {
    console.log('服务启动成功')
})