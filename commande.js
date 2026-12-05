emailjs.init({
    publicKey: "5S89ekjHvKYTR3wp7"
});
/* ==================================================
   La Sainte-Pâtisserie
   SYSTÈME COMPLET DE COMMANDE
================================================== */


// ==================================================
// 1. CATALOGUE
// ==================================================

const products = [

    {
        id: 1,
        name: "Kouign-amann",
        price: 4.50,
        description: "Une spécialité bretonne, généreuse et caramélisée.",
        image: "https://petitsfrenchies.com"
    },

    {
        id: 2,
        name: "Tiramisu",
        price: 6.00,
        description: "Un dessert gourmand et généreusement crémeux.",
        image: "https://unsplash.com"
    },

    {
        id: 3,
        name: "Flan pâtissier",
        price: 5.50,
        description: "Un flan onctueux à la belle vanille.",
        image: "9d4fd8b45e47c510982ac49b3599316c.jpg"
    },

    {
        id: 4,
        name: "Cookies",
        price: 3.50,
        description: "Des cookies généreux et gourmands.",
        image: "https://unsplash.com"
    },

    {
        id: 5,
        name: "Croissants",
        price: 1.50,
        description: "De délicieux croissants pur beurre.",
        image: "https://unsplash.com"
    },

    {
        id: 6,
        name: "Pains au chocolat",
        price: 1.50,
        description: "Une pâte feuilletée avec un cœur chocolaté.",
        image: "https://philippeconticini.fr"
    }

];


// ==================================================
// 2. PANIER
// ==================================================

let cart = {};


// ==================================================
// 3. FORMAT DES PRIX
// ==================================================

function formatPrice(price) {

    return price.toLocaleString("fr-FR", {
        style: "currency",
        currency: "EUR"
    });

}


// ==================================================
// 4. AFFICHAGE DES PRODUITS
// ==================================================

function displayProducts() {

    const productList = document.getElementById("product-list");

    productList.innerHTML = products.map(product => `

        <article class="product-card">

            <div class="product-image-wrap">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    class="product-image"
                    loading="lazy"
                >

                <span class="product-tag">
                    FAIT AVEC PASSION
                </span>

            </div>

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <div class="product-bottom">

                    <span class="product-price">
                        ${formatPrice(product.price)}
                    </span>

                    <div class="quantity-control">

                        <button
                            type="button"
                            onclick="changeQuantity(${product.id}, -1)"
                            aria-label="Retirer un ${product.name}"
                        >−</button>

                        <span id="quantity-${product.id}">0</span>

                        <button
                            type="button"
                            onclick="changeQuantity(${product.id}, 1)"
                            aria-label="Ajouter un ${product.name}"
                        >+</button>

                    </div>

                </div>

            </div>

        </article>

    `).join("");

}


// ==================================================
// 5. MODIFIER LES QUANTITÉS
// ==================================================

function changeQuantity(productId, amount) {

    const currentQuantity = cart[productId] || 0;

    const newQuantity = Math.max(0, currentQuantity + amount);

    if (newQuantity === 0) {

        delete cart[productId];

    } else {

        cart[productId] = newQuantity;

    }

    updateCart();

}


// ==================================================
// 6. CALCUL DU TOTAL
// ==================================================

function calculateTotal() {

    let total = 0;

    products.forEach(product => {

        const quantity = cart[product.id] || 0;

        total += product.price * quantity;

    });

    return total;

}


// ==================================================
// 7. AFFICHAGE DU PANIER
// ==================================================

function updateCart() {

    const basketContent = document.getElementById("basket-content");

    let html = "";

    products.forEach(product => {

        const quantity = cart[product.id] || 0;

        const quantityElement = document.getElementById(
            `quantity-${product.id}`
        );

        if (quantityElement) {
            quantityElement.textContent = quantity;
        }

        if (quantity > 0) {

            const subtotal = product.price * quantity;

            html += `

                <div class="basket-item">

                    <div>

                        <div class="basket-item-name">
                            ${product.name}
                        </div>

                        <div class="basket-item-detail">
                            ${quantity} × ${formatPrice(product.price)}
                        </div>

                    </div>

                    <span class="basket-item-price">
                        ${formatPrice(subtotal)}
                    </span>

                </div>

            `;

        }

    });

    if (html === "") {

        basketContent.innerHTML = `
            <p class="empty-basket">
                Votre panier est encore vide.
            </p>
        `;

    } else {

        basketContent.innerHTML = html;

    }

    document.getElementById("basket-total").textContent =
        formatPrice(calculateTotal());

}


// ==================================================
// 8. CRÉATION DU RÉCAPITULATIF
// ==================================================

function createOrderSummary() {

    let summary = "";

    summary += "LA SAINTE-PÂTISSERIE\n";
    summary += "RÉCAPITULATIF DE LA DEMANDE\n\n";

    summary += "PRODUITS :\n";

    let hasProduct = false;

    products.forEach(product => {

        const quantity = cart[product.id] || 0;

        if (quantity > 0) {

            hasProduct = true;

            summary +=
                `${product.name} : ${quantity} x ${formatPrice(product.price)} = ${formatPrice(product.price * quantity)}\n`;

        }

    });

    if (!hasProduct) {
        summary += "Aucun produit classique sélectionné.\n";
    }

    summary += `\nTOTAL ESTIMÉ : ${formatPrice(calculateTotal())}\n`;

    summary += "\nCRÉATION PERSONNALISÉE :\n";

    summary +=
        document.getElementById("custom-description").value.trim()
        || "Aucune";

    summary += "\nNombre de personnes : ";

    summary +=
        document.getElementById("custom-people").value
        || "Non précisé";

    const budget = document.getElementById("custom-budget").value;

    summary += "\nBudget souhaité : ";

    summary += budget
        ? formatPrice(Number(budget))
        : "Non précisé";

    summary += "\n\nINFORMATIONS CLIENT :\n";

    summary += "Nom : " +
        document.getElementById("customer-name").value.trim();

    summary += "\nTéléphone : " +
        document.getElementById("customer-phone").value.trim();

    summary += "\nE-mail : " +
        document.getElementById("customer-email").value.trim();

    summary += "\nDate souhaitée : " +
        document.getElementById("customer-date").value;

    summary += "\n\nCOMMENTAIRES :\n";

    summary +=
        document.getElementById("customer-message").value.trim()
        || "Aucun";

    return summary;

}


// ==================================================
// 9. VALIDATION DE LA COMMANDE
// ==================================================

async function submitOrder() {

    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const email = document.getElementById("customer-email").value.trim();
    const date = document.getElementById("customer-date").value;

    const customDescription =
        document.getElementById("custom-description").value.trim();

    const hasProduct = Object.keys(cart).length > 0;

    if (!hasProduct && !customDescription) {
        alert("Ajoutez au moins un produit ou une création personnalisée.");
        return;
    }

    if (!name || !phone || !email || !date) {
        alert("Merci de remplir tous les champs obligatoires.");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Veuillez saisir une adresse e-mail valide.");
        return;
    }

    const selectedDate = new Date(date + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        alert("Veuillez choisir une date future.");
        return;
    }

    const summary = createOrderSummary();

    const people =
        document.getElementById("custom-people")?.value || "Non précisé";

    const budget =
        document.getElementById("custom-budget")?.value || "Non précisé";

    const message =
        document.getElementById("customer-message")?.value.trim() || "";

    const button = document.getElementById("submit-order");
    const originalText = button.textContent;

    button.disabled = true;
    button.textContent = "ENVOI EN COURS...";

    try {

