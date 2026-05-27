document.querySelector('#formProducte').addEventListener('submit', function(e) {
    let esValid = true;

    // Reset d'errors
    document.querySelectorAll('span[id^="error-"]').forEach(el => el.style.display = 'none');
    document.querySelectorAll('input').forEach(el => el.style.borderColor = '');

    // Validar Nom
    const name = document.querySelector('#name');
    if (name.value.trim().length < 3) {
        document.querySelector('#error-name').style.display = 'block';
        name.style.borderColor = 'red';
        esValid = false;
    }

    // Validar Categoria
    const category = document.querySelector('#category');
    if (category.value.trim() === "") {
        document.querySelector('#error-category').style.display = 'block';
        category.style.borderColor = 'red';
        esValid = false;
    }

    // Validar Preu
    const price = document.querySelector('#price');
    if (parseFloat(price.value) <= 0 || price.value === "") {
        document.querySelector('#error-price').style.display = 'block';
        price.style.borderColor = 'red';
        esValid = false;
    }

    // Validar Stock
    const stock = document.querySelector('#stock');
    if (stock.value === "" || parseInt(stock.value) < 0) {
        document.querySelector('#error-stock').style.display = 'block';
        stock.style.borderColor = 'red';
        esValid = false;
    }

    if (!esValid) {
        e.preventDefault(); // Atura l'enviament si alguna cosa falla
    }
});