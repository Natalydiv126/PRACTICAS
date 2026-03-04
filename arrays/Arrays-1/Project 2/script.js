
let prices = [25, 50, 60, 12];

let showBtn2 = document.getElementById("Btn2")
let output = document.getElementById("output");

showBtn2.onclick = function () {
    output.textContent = "";
 
    for (let i= 1; i< prices.length; i++) {
        let item = document.createElement("div");
        item.textContent = "$" + prices[i];
        output.appendChild(div);
        
    }
}









// EJERCICIO 3
// 1. Crear un array llamado prices con al menos 4 números.
// 2. Obtener el botón totalBtn.
// 3. Obtener el output.
// 4. Asignar onclick al botón.
// 5. Cuando se haga click:
//      - Limpiar el output.
//      - Crear una variable total = 0.
//      - Usar un for para recorrer el array.
//      - En cada vuelta usar total += prices[i].
//      - Después del for:
//            - Mostrar el total en el output.



// EJERCICIO 4
// 1. Crear un array llamado grades con al menos 5 notas.
// 2. Obtener el botón gradeBtn.
// 3. Obtener el output.
// 4. Asignar onclick al botón.
// 5. Cuando se haga click:
//      - Limpiar el output.
//      - Usar un for para recorrer el array.
//      - Para cada nota usar:
//
//          if nota >= 90 → "Excellent"
//          else if nota >= 70 → "Good"
//          else if nota >= 60 → "Pass"
//          else → "Fail"
//
//      - Mostrar cada resultado en el output.