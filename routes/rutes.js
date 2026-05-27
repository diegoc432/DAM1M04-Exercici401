const express = require('express');
const router = express.Router();
const db = require('../db/connexio');

router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT SUM(total) as total FROM sales WHERE sale_date = CURDATE()');
        const [ultimesVendes] = await db.query('SELECT * FROM sales ORDER BY sale_date DESC LIMIT 5');
        const [topProductes] = await db.query(`
            SELECT p.name, SUM(s.quantity) as total_venut 
            FROM products p 
            JOIN sales s ON p.id = s.product_id 
            GROUP BY p.id 
            ORDER BY total_venut DESC 
            LIMIT 5
        `);

        res.render('dashboard', { 
            kpi: { 
                vendesAvui: rows[0]?.total || 0, 
                vendesMes: 1250, 
                comandesAvui: 5, 
                stockBaix: 2 
            },
            ultimesVendes,
            topProductes
        });
    } catch (err) {
        res.render('dashboard');
    }
});

router.get('/clients', async (req, res) => {
    try {
        const [clients] = await db.query('SELECT * FROM customers');
        res.render('clients', { clients });
    } catch (err) { res.status(500).send("Error"); }
});

router.get('/vendes', async (req, res) => {
    try {
        const [vendes] = await db.query('SELECT * FROM sales');
        res.render('vendes', { vendes });
    } catch (err) { res.status(500).send("Error"); }
});

router.get('/productes', async (req, res) => {
    try {
        const pagina = parseInt(req.query.pagina) || 0;
        const cerca = req.query.cerca || '';
        const limit = 10;
        const offset = pagina * limit;
        const sql = `SELECT * FROM products WHERE name LIKE ? LIMIT ? OFFSET ?`;
        const [productes] = await db.query(sql, [`%${cerca}%`, limit, offset]);

        res.render('productes', { 
            productes, 
            pagina, 
            cerca,
            paginaAnterior: pagina > 0 ? pagina - 1 : 0,
            paginaSeguent: pagina + 1
        });
    } catch (err) { res.status(500).send("Error"); }
});

router.post('/create', async (req, res) => {
    const { name, category, price, stock, active } = req.body;
    try {
        await db.query('INSERT INTO products (name, category, price, stock, active) VALUES (?, ?, ?, ?, ?)', 
            [name, category, price, stock, active ? 1 : 0]);
        res.redirect('/productes');
    } catch (err) { res.status(500).send("Error"); }
});

router.post('/update', async (req, res) => {
    const { id, name, category, price, stock, active } = req.body;
    try {
        await db.query('UPDATE products SET name=?, category=?, price=?, stock=?, active=? WHERE id=?', 
            [name, category, price, stock, active ? 1 : 0, id]);
        res.redirect('/productes');
    } catch (err) { res.status(500).send("Error"); }
});

router.post('/delete', async (req, res) => {
    const { id } = req.body;
    try {
        await db.query('DELETE FROM products WHERE id=?', [id]);
        res.redirect('/productes');
    } catch (err) { res.status(500).send("Error"); }
});

router.post('/clients/delete', async (req, res) => {
    const { id } = req.body;
    try {
        await db.query('DELETE FROM customers WHERE id=?', [id]);
        res.redirect('/clients');
    } catch (err) { res.status(500).send("Error"); }
});

module.exports = router;