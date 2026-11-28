let id=parseInt(prompt("Enter ID"));
let name=(prompt("Enter Name"));
let gender=(prompt("Enter gender"));
let age=parseInt(prompt("Enter age"));
let score1=parseFloat(prompt("Enter score1 :"));
let score2=parseFloat(prompt("Enter score2 :"));
let score3=parseFloat(prompt("Enter score3 :"));
let total = score1 + score2 + score3;
let avg=total/3;

document.writeln(`
      
<table class="table table-primary">                                                                                                     
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Gender</th>
            <th>Age</th>
            <th>score1</th>
            <th>score2</th>
            <th>score3</th>
            <th>Total</th>
            <th>Average</th>
        </tr>
        <tr>
            <td>${id}</td>
            <td>${name}</td>
            <td>${gender}</td>
            <td>${age}</td>
            <td>${score1}</td>
            <td>${score2}</td>
            <td>${score3}</td>
            <td>${total}</td>
            <td>${avg}</td>
        </tr>
    </table>
    `);