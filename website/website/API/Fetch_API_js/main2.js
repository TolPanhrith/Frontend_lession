const btnshowdatas = document.getElementById("btnshowdatas");
const productlist = document.getElementById("productlist");
const selectCategory = document.getElementById("selectCategory");
let allproduct = [];

btnshowdatas.addEventListener("click",()=>{
  fetchproducts();
  fetchcategory();
});
   

selectCategory.addEventListener("change",CategoryFilter);
// Display
function DisplayProduct(products) {
  productlist.innerHTML = "";

  if (products.length === 0) {
    productlist.innerHTML = `<p>Not Found</p>`;
    return;
  }

  products.forEach((pro) => {
    const col = document.createElement("div");
    col.classList.add("col-md-4", "mb-4");

    // Truncate title if too long
    const shortTitle =
      pro.title.length > 50 ? pro.title.substring(0, 50) + "..." : pro.title;

    col.innerHTML = `
        <div class="card h-100 shadow-sm">
            <div class="card-body d-flex flex-column">
                <img class="card-img-top mb-3" src="${pro.image}" style="height:250px;object-fit:cover" alt="${pro.title}" />
                <h5 class="card-title">${shortTitle}</h5>
                <p class="card-text mt-auto fw-bold">$${pro.price}</p>
                <button class="btn btn-outline-primary w-100 mt-2">Buy now</button>
            </div>
        </div>
        `;

    productlist.appendChild(col);
  });
}

// fetch
function fetchproducts() {
  fetch("https://fakestoreapi.com/products")
    .then((res) => res.json())
    .then((product) => {
      allproduct = product;
      DisplayProduct(product);
    })
    .catch((err) => {
      console.error("Fetch error:", err);
      productlist.innerHTML = `<p>Error fetching products</p>`;
    });
}


// function by category
function fetchcategory() {
  fetch("https://fakestoreapi.com/products/categories")
    .then(res => res.json())
    .then(categories => {
      selectCategory.innerHTML = `<option value="">All Product</option>`;

      categories.forEach(cat => {
        const option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        selectCategory.appendChild(option);
      })
    })
}

// fillter category
function CategoryFilter() {
  const category = selectCategory.value;

  if (category === "") {
    DisplayProduct(allproduct);
  } else {
    const filtered = allproduct.filter(prod =>
      prod.category === category
    );
    DisplayProduct(filtered);
  }
}
