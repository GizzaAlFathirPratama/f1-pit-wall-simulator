const express = require('express');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');
const methodOverride = require('method-override');
const { initDatabase } = require('./models');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('layout', 'layout');

app.use(expressLayouts);
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', routes);

initDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`F1 Pit Wall Simulator berjalan di http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('Gagal menginisialisasi database:', err);
  });
