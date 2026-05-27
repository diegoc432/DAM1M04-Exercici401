document.addEventListener("DOMContentLoaded", function() {
    const temaGuardat = localStorage.getItem("tema") || "clar";
    aplicarTema(temaGuardat);

    const selector = document.getElementById("selector-tema");
    if (selector) {
        selector.value = temaGuardat;
        selector.addEventListener("change", canviarTema);
    }

    if (document.getElementById('seccio-kpi')) {
        canviarPestanya('kpi');
    }

    const form = document.getElementById("form-producte");
    if (form) {
        form.addEventListener("submit", function(e) {
            let valid = true;
            const name = document.getElementById("name");
            const price = document.getElementById("price");

            if (name.value.trim().length < 3) {
                alert("El nom ha de tenir mínim 3 lletres");
                valid = false;
            }
            if (parseFloat(price.value) <= 0) {
                alert("El preu ha de ser major a 0");
                valid = false;
            }

            if (!valid) {
                e.preventDefault();
            }
        });
    }
});

function aplicarTema(tema) {
    document.body.className = "tema-" + tema;
    localStorage.setItem("tema", tema);
}

function canviarTema() {
    const selector = document.getElementById("selector-tema");
    if (selector) {
        aplicarTema(selector.value);
    }
}

function canviarPestanya(pestanya) {
    const continguts = document.querySelectorAll('.pestanya-contingut');
    continguts.forEach(el => el.style.display = 'none');
    
    const mostrar = document.getElementById('seccio-' + pestanya);
    if (mostrar) {
        mostrar.style.display = 'block';
    }
}

function toggleTauler() {
    const cards = document.querySelectorAll(".card.complet");
    cards.forEach(el => {
        el.style.display = (el.style.display === "none") ? "block" : "none";
    });
}

function toggleColors() {
    const trs = document.querySelectorAll("tr.fila-producte");
    trs.forEach(tr => {
        tr.classList.toggle("amb-colors");
    });
}