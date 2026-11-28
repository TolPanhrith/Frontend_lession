function Add() {
  let id = document.getElementById("id").value;
  let name = document.getElementById("name").value;
  let gender = document.getElementById("gender").value;
  let age = document.getElementById("age").value;
  let num = document.getElementById("num").value;

  document.getElementById("dates").innerHTML += `
                      <tr>
                        <td>${id}</td>
                        <td>${name}</td>
                        <td>${gender}</td>
                        <td>${age}</td>
                        <td>${num}</td>
                        <td class="">
                            <button class="btn btn-danger">Update</button>
                            <button class="btn btn-primary">Update</button>
                        </td>
                    </tr>
    `;
}
