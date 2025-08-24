// server.js
const express = require('express');
const app = express();
app.use(express.json());

let users = []; // لتخزين بيانات المستخدمين مؤقتاً

// استقبال البيانات من الموقع الأول
app.post('/submit', (req, res) => {
    const { name, email, password } = req.body;
    users.push({ name, email, password }); // تخزين البيانات
    console.log('بيانات جديدة:', { name, email, password });
    res.json({ message: '✅ تم تسجيل البيانات بنجاح' });
});

// إرسال جميع المستخدمين للموقع الثاني
app.get('/users', (req, res) => {
    res.json(users);
});

app.listen(3000, () => console.log('🚀 Server running on http://localhost:3000'));
