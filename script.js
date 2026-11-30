static/
/* =====================================
   LES 2 LOUBARDS SUCRÉS
   INTERACTIONS DU SITE
===================================== */

// RETOUR EN HAUT AU CHARGEMENT

if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

window.addEventListener("load", () => {
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant"
    });
});

// MENU MOBILE

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

        navigation.classList.toggle("active");

        const ouvert = navigation.classList.contains("active");

        menuButton.textContent = ouvert ? "✕" : "☰";

        menuButton.setAttribute(
            "aria-label",
            ouvert ? "Fermer le menu" : "Ouvrir le menu"
        );

    });

    // FERMER LE MENU APRÈS UN CLIC

    document.querySelectorAll(".navigation a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("active");
            menuButton.textContent = "☰";
            menuButton.setAttribute("aria-label", "Ouvrir le menu");

        });

    });

}

// MESSAGES DE VÉRIFICATION

console.log("Bienvenue chez Les 2 Loubards Sucrés !");
console.log("Site chargé correctement !");

/* =====================================
   APPARITION DES PRODUITS AU DÉFILEMENT
===================================== */

const produits = document.querySelectorAll(".product-card");

const observateur = new IntersectionObserver((entrees) => {

    entrees.forEach((entree) => {

        if (entree.isIntersecting) {

            entree.target.classList.add("visible");

            observateur.unobserve(entree.target);

        }

    });

}, {
    threshold: 0.15
});

produits.forEach((produit) => {
    observateur.observe(produit);
});
