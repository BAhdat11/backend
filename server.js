const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Парсинг формы
app.use(express.urlencoded({ extended: true }));
// Статические файлы (CSS)
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {
  const weight = parseFloat(req.body.weight);
  const height = parseFloat(req.body.height);

  if (weight <= 0 || height <= 0) {
    return res.send('<h2>Ошибка: введите положительные числа</h2><a href="/">Назад</a>');
  }

  const bmi = weight / (height * height);
  let category = '';
  let color = '';

  if (bmi < 18.5) {
    category = 'Underweight';
    color = 'blue';
  } else if (bmi < 24.9) {
    category = 'Normal';
    color = 'green';
  } else if (bmi < 29.9) {
    category = 'Overweight';
    color = 'orange';
  } else {
    category = 'Obese';
    color = 'red';
  }

  res.send(`
    <h2>Your BMI: ${bmi.toFixed(2)}</h2>
    <h3 style="color:${color}">${category}</h3>
    <a href="/">Calculate again</a>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
