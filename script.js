const total = document.querySelector(".total");
const listProduits = document.querySelector(".list-products");

// Recalcule le total à partir des quantités présentes dans le panier.
function calculerTotal() {
  let somme = 0;
  const cartes = listProduits.querySelectorAll(":scope > .card-body .card");

  cartes.forEach(function (carte) {
    const prix = parseFloat(carte.querySelector(".unit-price").innerText);
    const quantite = parseInt(carte.querySelector(".quantity").innerText, 10);
    somme += prix * quantite;
  });

  total.innerText = somme + " $";
}

function addProduit(quantite, prix) {
  quantite.innerText = parseInt(quantite.innerText, 10) + 1;
  calculerTotal();
}

function delProduit(quantite, prix) {
  const valeurActuelle = parseInt(quantite.innerText, 10);

  if (valeurActuelle > 0) {
    quantite.innerText = valeurActuelle - 1;
  }

  calculerTotal();
}

function likeProduit(icone) {
  icone.classList.toggle("liked");
}

function removeProduit(carte) {
  // La carte est dans un .card-body extérieur : on retire le produit entier.
  carte.parentElement.remove();
  calculerTotal();
}

// Un seul écouteur gère les clics sur les boutons des trois produits.
listProduits.addEventListener("click", function (event) {
  const icone = event.target.closest("i");
  if (!icone || !listProduits.contains(icone)) return;

  const carte = icone.closest(".card");
  if (!carte) return;

  const quantite = carte.querySelector(".quantity");
  const prix = parseFloat(carte.querySelector(".unit-price").innerText);

  if (icone.classList.contains("fa-plus-circle")) {
    addProduit(quantite, prix);
  } else if (icone.classList.contains("fa-minus-circle")) {
    delProduit(quantite, prix);
  } else if (icone.classList.contains("fa-heart")) {
    likeProduit(icone);
  } else if (icone.classList.contains("fa-trash-alt")) {
    removeProduit(carte);
  }
});

calculerTotal();
