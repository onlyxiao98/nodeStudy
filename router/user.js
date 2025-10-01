const express = require('express')

const router = express.Router()

router.get('/info', (req, res) => {
    res.send('用户信息')
})

router.post('/add', (req, res) => {
    console.log('添加用户', req.body)
    res.send('添加用户' + req.body )
})


module.exports = router
