
const btnA1 = document.querySelector('#btnA1');
const btnA2 = document.querySelector('#btnA2');
const btnA3 = document.querySelector('#btnA3');
const btnA4 = document.querySelector('#btnA4');

const a1 = document.querySelector('#a1');
const a2 = document.querySelector('#a2');
const a3 = document.querySelector('#a3');
const a4 = document.querySelector('#a4');

const precioSpan = document.querySelector('#precio');
const cantidadSpan = document.querySelector('#cantidad');
const incrementarPrecioBtn = document.querySelector('#incrementarPrecio');
const incrementarCantidadBtn = document.querySelector('#incrementarCantidad');

btnA1.addEventListener("click", () => {

    let precio = 0;
    let cantidad = 0;
    precioSpan.innerHTML = precio;
    cantidadSpan.innerHTML = cantidad;   

    let message = `La suma de ${cantidad} a ${precio}€ es ${precio * cantidad}`;

    a1.innerHTML = message ;

    incrementarCantidadBtn.addEventListener("click", () => {
        cantidad++;
        cantidadSpan.innerHTML = cantidad;
        message = `La suma de ${cantidad} a ${precio}€ es ${precio * cantidad}`;
        a1.innerHTML = message ;
    });
    
    incrementarPrecioBtn.addEventListener("click", () => {
        precio++;
        precioSpan.innerHTML = precio;
        message = `La suma de ${cantidad} a ${precio}€ es ${precio * cantidad}`;
        a1.innerHTML = message ;
    });
    
});


btnA2.addEventListener("click", () => {

});

btnA3.addEventListener("click", () => {

});

btnA4.addEventListener("click", () => {

});