

let students = ["Nataly", "Keyri", "Mauricio", "caleb", "carlos"];


let showBtn1 = document.getElementById("Btn1");
let showBtn2 = document.getElementById("Btn2");
let output = document.getElementById("output")

showBtn1.onclick = function(){
output.textContent="";



for (let i = 0; i <  students.length; i++) {
    let item = document.createElement("div");
       item.textContent = i + 1 + "." + students[i];
    output.appendChild(item);
    
    
}
}

/* EJERCICIO 2 */

let numbers = [10, 25, 8, 6, 35, 88, 41, 44 ];
showBtn2.onclick = function () {
    output.textContent = "";

    for (let i = 0; i < numbers.length; i++) {
        
        if (numbers [i] % 2 === 0 ) {
            let div = document.createElement("div");
            div.textContent = numbers[i] + " es par";
            output.appendChild(div);
        } else {
          let div = document.createElement("div")
          div.textContent = numbers[i] + "es impar"
          output.appendChild(div);
        }
        
    }
}