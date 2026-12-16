const folderName = "smartphones";
let products;
let favorites = [];
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;

  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML

  let container = document.getElementById("productsContainer");    
  

  function createProductCard(product) {
    let carte = `<article class="product-card">
              <a href="product.html?id=${product.id}" class="product-link">

  <div class="product-image">
    <div class="favorite-button-wrapper hidden">
      <button class="favorite-button" type="button" data-id="${product.id}" aria-label="Ajouter ${product.title} aux favoris">
        <i class="fa-regular fa-heart" aria-hidden="true"></i>
        <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
      </button>
    </div>
    <img src="${product.images[0]}" alt="${product.title}"/>
  </div>
  <div class="product-info">
                <p class="product-brand">${product.brand}</p>

    <h3>${product.title}</h3>
    <p class="product-description">${product.description}</p>
                    <div class="product-meta flex align-center space-between">
                <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${product.rating}</span>
                <span class="product-stock">${product.stock} en stock </span>
              </div>
              <p class="product-price">${product.price} €</p>
            </div>

  </div>
</a>
</article>`;
    container.insertAdjacentHTML("beforeend", carte);

  };

  function afficherProduits(liste) {
  container.innerHTML = "";

  liste.forEach(product => {
    createProductCard(product);
  });
}

  /*   const productTest = products[1];
     console.log(productTest);
     createProductCard(productTest); */

afficherProduits(products);


  let boutons = document.querySelectorAll(".favorite-button");

  boutons.forEach(bouton => {
    bouton.addEventListener("click", () => {
       
    const carte = bouton.closest(".product-card");
    carte.classList.toggle("is-favorite");

    const productId = Number(bouton.dataset.id);
console.log(favorites);
if (favorites.includes(productId)) {
  // retirer le produit des favoris
  favorites = favorites.filter(id => id !== productId);
} else {
  // ajouter le produit aux favoris
  favorites.push(productId);
}
document.getElementById("favorites-count").textContent = favorites.length;
    })

  });


  document.getElementById("search-products").addEventListener("input", (event) => {
    const texte = event.target.value.toLowerCase();
    afficherProduits(products.filter((p) => p.title.toLowerCase().includes(texte)));
  })


document.getElementById("sort-products").addEventListener("change", (event) => {
  let choix = event.target.value;

  if (choix === "price-ascending") {
    products.sort((a, b) => a.price - b.price);
  }
  if (choix === "price-descending") {
    products.sort((a, b) => b.price - a.price);
  }
  if (choix === "rating-ascending") {
    products.sort((a, b) => a.rating - b.rating);
  }
  if (choix === "rating-descending") {
    products.sort((a, b) => b.rating - a.rating);
  }
  if (choix === "alphabetical") {
    products.sort((a, b) => a.title.localeCompare(b.title));
  }

  afficherProduits(products);
});

let boutonsMarque = document.querySelectorAll('input[name="brand"]');

boutonsMarque.forEach(bouton => {
  bouton.addEventListener("change", (event) => {
    let marque = event.target.value;
    afficherProduits(products.filter((p) => p.brand === marque));
  });
});

document.getElementById("max-price").addEventListener("change", (event) => {
  let MaxPrice = event.target.value;
  afficherProduits(products.filter((p) => p.price <= MaxPrice));
})

});



