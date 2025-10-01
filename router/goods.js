const express = require('express')

const router = express.Router()

router.get('/list', (req, res) => {
    res.send('商品列表')
})

router.post('add', (req, res) => {
    console.log('添加商品', req.body)
    res.send('添加商品')
})

router.get('/info/:id', (req, res) => {
    console.log('商品详情', req.params)
    res.send('商品详情')
})

module.exports = router
