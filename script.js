// HTML cargado
document.addEventListener('DOMContentLoaded', () => {

//  botón y div por id
    const boton = document.getElementById('iniciarBtn');
    const divResultados = document.getElementById('resultados');

// añadir un "oyente" de evento.
    boton.addEventListener('click', () => {
        
        ordenarNumeros();
    });

// función principal
    function ordenarNumeros() {

        //solicitamos los 3 números al usuario.
        //parseFloat() para convertir el texto del prompt en un número (con decimales)
        const num1 = parseFloat(prompt("Ingresa el primer número:"));
        const num2 = parseFloat(prompt("Ingresa el segundo número:"));
        const num3 = parseFloat(prompt("Ingresa el tercer número:"));

        // Verificamos si usuario canceló o escribió letras
        // isNaN (is Not a Number) comprueba si el valor NO es un número.
        if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
            divResultados.innerHTML = `<p class="text-danger">Error: Tienes que ingresar tres números válidos.</p>`;
            return; // Detenemos la función aquí
        }

        // Verificamos si todos los números son iguales
        if (num1 === num2 && num2 === num3) {
            
            divResultados.innerHTML = `
                <p class="text-info">Los tres números son iguales:</p>
                <ul>
                    <li>${num1}, ${num2}, ${num3}</li>
                </ul>
            `;
        
        } else {
            
            const numeros = [num1, num2, num3];

            const ordenadosMenorAMayor = [...numeros].sort((a, b) => a - b);
            
            const ordenadosMayorAMenor = [...numeros].sort((a, b) => b - a);

// imprimimos resultados en el DOM
           
            divResultados.innerHTML = `
                <p><strong>Número mayor:</strong> ${ordenadosMayorAMenor[0]}</p>
                <p><strong>Número del centro:</strong> ${ordenadosMayorAMenor[1]}</p>
                <p><strong>Número menor:</strong> ${ordenadosMayorAMenor[2]}</p>
                <hr>
                <p><strong>Ordenados de mayor a menor:</strong></p>
                <p>${ordenadosMayorAMenor.join(', ')}</p>
                
                <p><strong>Ordenados de menor a mayor:</strong></p>
                <p>${ordenadosMenorAMayor.join(', ')}</p>
            `;
            
// para mostrarlo en la consola
            console.log("De mayor a menor:", ordenadosMayorAMenor);
            console.log("De menor a mayor:", ordenadosMenorAMayor);
        }
    }
});