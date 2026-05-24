const express = require('express');
const qrcode = require('qrcode');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Маршрут для главной страницы
app.get('/', (req, res) => {
    res.render('index', {
        qr: null,
        error: null,
        text: '',
        dark: '#000000',
        light: '#ffffff'
    });
});

// Маршрут для генерации QR-кода
app.post('/generate', (req, res) => {
    const text = req.body.text;
    const dark = req.body.dark || '#000000';
    const light = req.body.light || '#ffffff';

    // Валидация: проверка на пустую строку
    if (!text || !text.trim()) {
        return res.render('index', {
            qr: null,
            error: 'Пожалуйста, введите текст или ссылку',
            text: '',
            dark,
            light
        });
    }

    // Генерация QR-кода с выбранными цветами
    qrcode.toDataURL(text, {
        color: {
            dark: dark,
            light: light
        }
    }, (err, url) => {
        if (err) {
            console.error(err);
            return res.status(500).render('index', {
                qr: null,
                error: 'Ошибка при генерации QR-кода',
                text,
                dark,
                light
            });
        }

        // Успешная генерация
        res.render('index', {
            qr: url,
            error: null,
            text,
            dark,
            light
        });
    });
});

// Запуск сервера
app.listen(3000, () => {
    console.log('🚀 Сервер запущен на http://localhost:3000');
});