const express = require('express');
const router = express.Router();
const db = require('../db/connexio');

// --- DASHBOARD ---
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT SUM(total) as total FROM sales WHERE sale_date = CURDATE()');
        const [ultimesVendes] = await db.query('SELECT * FROM sales ORDER BY sale_date DESC LIMIT 5');
        const [topProductes] = await db.query('SELECT name, stock AS total_venut FROM products ORDER BY stock DESC LIMIT 5');
        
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
        console.error(err);
        res.render('dashboard', { error: "Error carregant dades" }); 
    }
});

// --- CLIENTS ---
router.get('/clients', async (req, res) => {
    const [clients] = await db.query('SELECT * FROM customers');
    res.render('clients', { clients });
});

router.post('/clients/delete', async (req, res) => {
    await db.query('DELETE FROM sales WHERE customer_id = ?', [req.body.id]);
    await db.query('DELETE FROM customers WHERE id = ?', [req.body.id]);
    res.redirect('/clients');
});

// --- VENDES ---
router.get('/vendes', async (req, res) => {
    const [vendes] = await db.query('SELECT s.*, c.name as customer_name FROM sales s JOIN customers c ON s.customer_id = c.id');
    res.render('vendes', { vendes });
});

// --- PRODUCTES ---
router.get('/productes', async (req, res) => {
    const pagina = parseInt(req.query.pagina) || 1;
    const cerca = req.query.cerca || '';
    const limit = 10;
    const offset = (pagina - 1) * limit;

    const query = 'SELECT * FROM products WHERE name LIKE ? OR category LIKE ? LIMIT ? OFFSET ?';
    const searchTerm = `%${cerca}%`;
    
    const [productes] = await db.query(query, [searchTerm, searchTerm, limit + 1, offset]);

    const hiHaMes = productes.length > limit;
    const productesFinals = productes.slice(0, limit);

    res.render('productes', { 
        productes: productesFinals, 
        cerca,
        paginaActual: pagina, 
        paginaAnterior: pagina > 1 ? pagina - 1 : null,
        paginaSeguent: pagina + 1,
        hiHaMes
    });
});

// --- CRUD PRODUCTES ---
router.get('/producteAfegir', (req, res) => {
    res.render('producteAfegir'); 
});

router.get('/producteEditar', async (req, res) => {
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [req.query.id]);
    res.render('producteEditar', { producte: rows[0] });
});

router.post('/create', async (req, res) => {
    const { name, category, price, stock, active } = req.body;
    await db.query('INSERT INTO products (name, category, price, stock, active) VALUES (?, ?, ?, ?, ?)', 
        [name, category, price, stock, active ? 1 : 0]);
    res.redirect('/productes');
});

router.post('/update', async (req, res) => {
    const { id, name, category, price, stock, active } = req.body;
    await db.query('UPDATE products SET name=?, category=?, price=?, stock=?, active=? WHERE id=?', 
        [name, category, price, stock, active ? 1 : 0, id]);
    res.redirect('/productes');
});

router.post('/delete', async (req, res) => {
    await db.query('DELETE FROM sales WHERE product_id = ?', [req.body.id]);
    await db.query('DELETE FROM products WHERE id = ?', [req.body.id]);
    res.redirect('/productes');
});

module.exports = router;