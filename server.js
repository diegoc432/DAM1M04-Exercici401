const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');
const rutes = require('./routes/rutes');

const app = express();
const PORT = 3000;

app.engine('hbs', engine({
    extname: '.hbs',
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views/layouts'),
    partialsDir: path.join(__dirname, 'views/partials')
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', rutes);

app.listen(PORT, () => {
    console.log('Servidor funcionant a http://localhost:' + PORT);
});