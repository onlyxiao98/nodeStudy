const mongoose = require('mongoose')

mongoose.connect('mongodb://localhost:27017/myDB', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => {
        console.log('数据库连接成功')
    })
    .catch((err) => {
        console.log('数据库连接失败', err)
    })

mongoose.connection.on('error', (err) => {
    console.log('数据库连接失败', err)
})
mongoose.connection.on('disconnected', () => {
    console.log('数据库连接断开')
})
mongoose.connection.on('connected', () => {
    console.log('数据库连接成功')
})

const mySchema = new mongoose.Schema({
    name: String,
    age: Number,
}, {
    collection: 'myDB',
})

const myDBModel = mongoose.model('myDB', mySchema)

// myDBModel.create({
//     name: '张三',
//     age: 18,
// })
//     .then(() => {
//         console.log('数据创建成功')
//     })
//     .catch((err) => {
//         console.log('数据创建失败', err)
//     })

// new myDBModel({
//     name: '李四',
//     age: 20,
// })
//     .save()
//     .then(() => {
//         console.log('数据创建成功')
//     })
//     .catch((err) => {
//         console.log('数据创建失败', err)
//     })

myDBModel.deleteOne({
    name: '李四',
})
    .then(() => {
        console.log('数据删除成功')
    })
    .catch((err) => {
        console.log('数据删除失败', err)
    })

myDBModel.updateOne({
    name: '张三',
}, {
    age: 20,
})
    .then(() => {
        console.log('数据更新成功')
    })
    .catch((err) => {
        console.log('数据更新失败', err)
    })

myDBModel.find()
    .then((data) => {
        console.log('数据查询成功', data)
    })
    .catch((err) => {
        console.log('数据查询失败', err)
    })