let product=[];
let Updateindex=-1;
function Add(){
    let id=parseInt(document.getElementById("id").value);
    let name = document.getElementById("name").value;
    let qty=parseInt(document.getElementById("qty").value);
    let price = parseFloat(document.getElementById("price").value);

    if(Updateindex===-1){

     // create object array
    let pro={
        id:id,
        name:name,
        qty:qty,
        price:price,
    }  
    product.push(pro); 
    }
    else{
        product[Updateindex].id=id;
        product[Updateindex].name=name;
        product[Updateindex].gender=gender;
        product[Updateindex].age=age;
        Updateindex=-1;
    }
    

    
    // calling fuction
    show();

}

function show(){

    let row="";
    for(let i=0;i<product.length;i++){
        row += `
        <tr>
                <td>${product[i].id}</td>
                <td>${product[i].name}</td>
                <td>${product[i].qty}</td>
                <td>${product[i].price}</td>
                <td >
                    <button class="btn btn-primary" onclick="Update(${i})">Update</button>
                    <button class="btn btn-danger" onclick="Delete(${i})">delete</button>
                </td>
            </tr>
        `;
    }
    document.getElementById("datas").innerHTML = row;
}

function Delete(index){
    product.splice(index,1);
    show();
}



function Update(index){
    document.getElementById("id").value=product[index].id;
    document.getElementById("name").value = product[index].name;
    document.getElementById("qty").value = product[index].qty;
    document.getElementById("price").value = product[index].price;
    Updateindex=index;
    let modal = new bootstrap.Modal(document.getElementById("hi"));
    modal.show();

}