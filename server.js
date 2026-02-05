const express = require('express');
const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

let letterData = {}; // Хранение данных для простоты

app.get('/letter', (req, res) => {
  res.render('letter', { error:false   });
});

app.post('/letter', (req, res) => {
  const { name, age, wish } = req.body;
  
  // Валидация
  if (!name || !wish) {
    return res.render('letter', { error: 'Все поля обязательны!' });
  }
  if (isNaN(age) ||  (age > 12) ){
    return res.render('letter', { error: 'Возраст от 3 до 12 лет!' });
  }
  if (wish.length > 200) {
    return res.render('letter', { error: 'Желание до 200 символов!' });
  }
  
  letterData = { name, age, wish };
  res.redirect('/result');
});

app.get('/result', (req, res) => {
  res.render('result', letterData);
});

app.get('/letter', (req, res) => { 
  res.render('letter');
});

app.listen(port, () => {
  
});