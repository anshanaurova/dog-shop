fetch("./data/shop.json")
  .then(response => {
    if (!response.ok) { throw new Error("HTTP " + response.status) }
    return response.json()
  })
  .then(data => {
    document.querySelector("#node_for_insert").innerHTML = data
      .map(product => `
        <li class="shop-item d-flex flex-column m-1 p-1 border bg-body">
          <img class="align-self-center" src="${product.img}" alt="${product.title}">
          <h6 class="card-subtitle">${product.title}</h6>
          <p class="card-text">${product.description} Материал: ${product.material}. Цена ${product.price} р.</p>
          <input type="hidden" name="vendor_code" value="${product.vendor_code}">
          <p class="card-text">Заказать
            <input class="w-25" type="number" name="amount" value="0" min="0">
          </p>
        </li>
      `)
      .join("");
  })

.catch(error => {
    console.error("Не удалось загрузить каталог товаров.", error);
    document.querySelector("#node_for_insert").innerHTML =
      'Не удалось загрузить каталог товаров.';
  });
