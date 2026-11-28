const btnshowuser=document.getElementById("btnshowuser");
const Datas=document.getElementById("datas");

btnshowuser.addEventListener("click", fetchuser);

function fetchuser(){
    Datas.innerHTML="";
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        data.forEach(datas => {
          const col = document.createElement("div");
          col.className = "col-3 mt3";
          col.innerHTML = `
                <div class="card">
                    <div class="card-body">
                        <h5>Name:${datas.name}</h5>
                        <h5>Username:${datas.username}</h5>
                        <h5>Email:${datas.email}</h5>
                    </div>
                </div>
                
                `;
          Datas.appendChild(col);
        });
      });
      
}