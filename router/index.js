const express = require('express')

const initRouter = (app) => {
    const userRouter = require('./user')
    const goodsRouter = require('./goods')
    const router = express.Router()

    router.get('/test', (req, res) => {
        res.send('测试')
    })
    router.get('/', (req, res) => {
        res.send('首页')
    })

    app.use('/', router)
    app.use('/user', userRouter)
    app.use('/goods', goodsRouter)
}

module.exports = initRouter
