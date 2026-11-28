const btnshowdatas = document.getElementById("btnshowdatas");
const productlist = document.getElementById("productlist");

let allproduct = [];

btnshowdatas.addEventListener("click", fetchproducts);

// Display
function DisplayProduct(products) {
    productlist.innerHTML = "";

    if (products.length === 0) {
        productlist.innerHTML = `<p>Not Found </p>`;
        return;
    }
    products.forEach(pro => {
        const col = document.createElement("div");
        col.classList.add("col-4", "mb-3");
        col.innerHTML = `<div class="card">
                    <div class="card-body">
                        <img class="w-100" src="${pro.image}" style="height:250px;object-fit:cover" alt="" />
                    </div>
                    <div class="card-footer">
                        <h4>${pro.title.substring(0.25)}.....</h4>
                        <p>$${pro.price}</p>
                        <button class="btn btn-outline-primary w-100">Buy now</button>
                    </div>
                </div>`;
        productlist.appendChild(col);
    })
}

// fetch
function fetchproducts() {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((product) => {
        allproduct = product;
        DisplayProduct(product);
      });
}