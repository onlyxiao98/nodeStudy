const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/myDB', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      // 如果你使用MongoDB的用户认证，可以添加以下选项
      // auth: { authSource: "admin" },
      // user: 'yourUsername',
      // pass: 'yourPassword'
    });
    console.log('MongoDB Connected...');
  } catch (err) {
    console.error(err.message);
    // 退出进程，避免应用在无数据库连接的情况下运行
    process.exit(1);
  }
};

module.exports = connectDB;