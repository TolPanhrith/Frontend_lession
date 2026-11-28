let student=[];
function Add(){
    let id = parseInt(document.getElementById("id").value);
    let name=document.getElementById("name").value;
    let gender=document.getElementById("gender").value;
    let age = parseInt(document.getElementById("age").value);
    let skill = document.getElementById("skill").value;
    
    let obj={
        id:id,
        name:name,
        gender:gender,
        age:age,
        skill:skill
    };

    student.push(obj);

    show();
}
function show(){
    for (let i=0;i<student.length;i++) {
        document.getElementById("datas").innerHTML += `
            <tr>
                <td>${student[i].id}</td>
                <td>${student[i].name}</td>
                <td>${student[i].gender}</td>
                <td>${student[i].age}</td>
                <td>${student[i].skill}</td>
            </tr>
        `;
    }
}