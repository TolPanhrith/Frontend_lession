function Add() {
  let code = parseInt(document.getElementById("code").value);
  let name = document.getElementById("name").value;
  let qty = parseInt(document.getElementById("qty").value);
  let price = parseInt(document.getElementById("price").value);

  document.getElementById("dates").innerHTML += `
    <tr>
                <td>${code}</td>
                <td>${name}</td>
                <td>${qty}</td>
                <td>${price}</td>
                <td>
                    <button class="btn btn-danger">Updete</button>
                    <button class="btn btn-primary" onclick="deleteRow(this)">delete</button>
                </td>
            </tr>
    `;
}
function deleteRow(btn) {
  btn.closest("tr").remove();
}