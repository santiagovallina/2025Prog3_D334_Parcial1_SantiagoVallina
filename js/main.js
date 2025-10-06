const frutas = [
    {
        id:1, 
        nombre:"arandano", 
        precio: 5000, 
        ruta_img: "img/arandano.jpg",
        cantidad: 0
    },
    {
        id:2, 
        nombre:"banana", 
        precio: 1000, 
        ruta_img: "img/banana.jpg",
        cantidad: 0
    },
    {
        id:3, 
        nombre:"frambuesa", 
        precio: 4000, 
        ruta_img: "img/frambuesa.png",
        cantidad: 0
    },
    {
        id:4, 
        nombre:"frutilla", 
        precio: 3000, 
        ruta_img: "img/frutilla.jpg",
        cantidad: 0
    },
    {
        id:5, 
        nombre:"kiwi", 
        precio: 2000, 
        ruta_img: "img/kiwi.jpg",
        cantidad: 0
    },
    {
        id:6, 
        nombre:"mandarina", 
        precio: 800, 
        ruta_img: "img/mandarina.jpg",
        cantidad: 0
    },
    {
        id:7, 
        nombre:"manzana", 
        precio: 1500, 
        ruta_img: "img/manzana.jpg",
        cantidad: 0
    },
    {
        id:8, 
        nombre:"naranja", 
        precio: 9000, 
        ruta_img: "img/naranja.jpg",
        cantidad: 0
    },
    {
        id:9, 
        nombre:"pera", 
        precio: 2500, 
        ruta_img: "img/pera.jpg",
        cantidad: 0
    },
    {
        id:10, 
        nombre:"anana", 
        precio: 3000, 
        ruta_img: "img/anana.jpg",
        cantidad: 0
    },
    {
        id:11, 
        nombre:"pomelo-amarillo", 
        precio: 2000, 
        ruta_img: "img/pomelo-amarillo.jpg",
        cantidad: 0
    },
    {
        id:12, 
        nombre:"pomelo-rojo", 
        precio: 2000, 
        ruta_img: "img/pomelo-rojo.jpg",
        cantidad: 0
    },
];



/* VARIABLES DEL DOM */
let carrito = [];
let htmlCarrito = "";

/* VARIABLES DEL DOM */
const barraBusqueda = document.getElementById("barra-busqueda");

const contenedorProductos = document.getElementById("contenedor-productos");

const contenedorCarrito = document.getElementById("contenedor-carrito");

const botonVaciarCarrito = document.getElementById("vaciar-carrito");

/* ESCUCHADORES DE EVENTOS */
barraBusqueda.addEventListener("input", filtrarProducto);


/* Ejercicio 2 */
const alumno = {
    dni: "42375241",
    nombre: "Santiago",
    apellido: "Vallina"
};

function imprimirDatosAlumno() {
    const divNombre = document.getElementById("nombre");
    divNombre.textContent = `${alumno.nombre} ${alumno.apellido}`;
    console.log(`Alumno: ${alumno.nombre} ${alumno.apellido} - DNI: ${alumno.dni}`);
}




/* Ejercicio 3 */

/* recorro todos los elementos del array y con cada uno creo un bloque
de código html */
function mostrarLista(array){
    let htmlProductos = "";
    array.forEach(fruta => { 
        htmlProductos += `
        <div class="card-producto">
            <img src="${fruta.ruta_img}" alt="${fruta.nombre}">
            <h3>${fruta.nombre}</h3>
            <p>${fruta.precio}$</p>
            <button id="boton-productos" onclick="agregarACarrito(${fruta.id})">Agregar al carrito</button>
        </div>
        `
    })
    contenedorProductos.innerHTML = htmlProductos;
}


/* Ejercicio 4 */

//recorro con filter y muestro los que su nombre coincida con lo ingresado
function filtrarProducto(){
    let valorBusqueda = barraBusqueda.value.toLowerCase(); 
    let productosFiltrados = frutas.filter(fruta => { 
        return fruta.nombre.toLowerCase().includes(valorBusqueda)
    }) 
    mostrarLista(productosFiltrados);
}


/* Ejercicio 5 */

/* Recorro el carrito. Si la fruta ya se encuentra en este, le sumo uno a la cantidad.
    Si no está en el array, lo agrega. Muestra el carrito y lo actualiza.*/
function agregarACarrito(idFruta){
    let frutaEnCarrito = carrito.find(fruta => fruta.id == idFruta);

    if(frutaEnCarrito){
        frutaEnCarrito.cantidad += 1;
    } else{
        let frutaEnCarrito = frutas.find(fruta => fruta.id === idFruta);
        carrito.push({ ...frutaEnCarrito, cantidad: 1 }); //SPREAD: ... copia todas las propiedades de fruta y le cambia el valor a cantidad
    }

    console.log(carrito);
    mostrarCarrito();
    actualizarCarrito();
    imprimirContador(carrito)
}


/* Recorro el carrito, por cada elemento de este creo un bloque de código
html con algunos de sus datos. También muestro en pantalla el valor total del carrito.
*/
function mostrarCarrito(){
    htmlCarrito = "<ul>";
    carrito.forEach( (fruta, index) => {
        htmlCarrito += 
        `
        <li class="bloque-item">
        <p class="nombre-item">${fruta.nombre} - ${fruta.precio} x${fruta.cantidad}</p>
        <button class="boton-eliminar" onclick="eliminarDelCarrito(${index})">Eliminar del carrito</button>
        </li>   
        `;
    })
    htmlCarrito += 
    `
            </ul>
            <div id="precio-y-vaciar"> 
                <button id="vaciar-carrito" onclick="vaciarCarrito()">Vaciar carrito</button>
                <p class="precio">Precio total: ${precioTotal()}$</p>
            </div>
    `;

    contenedorCarrito.innerHTML = htmlCarrito;
}

//recibo el indice del producto, lo elimino del carrito, y luego muestro y actualizo el carrito
function eliminarDelCarrito(indiceDelObj)
{
    carrito.splice(indiceDelObj, 1);
    mostrarCarrito();
    actualizarCarrito();
    imprimirContador(carrito)
}



/* Ejercicio 6 */

//guardo el estado del carrito
function actualizarCarrito() 
{
    localStorage.setItem("carrito", JSON.stringify(carrito));
}



/* Ejercicio 7 */
//cuento el total de productos en el carrito 
function imprimirContador(lista) {
    const divContador = document.getElementById("carrito-texto");
    const totalProductos = lista.reduce((acumulador, fruta) => acumulador + fruta.cantidad, 0);
    divContador.textContent = `Carrito: ${totalProductos}`;
}



// recorro los productos del carrito y sumo los precios de cada uno
function precioTotal(){
    let precioTotal = 0;
    carrito.forEach(fruta => {
        precioTotal += fruta.precio * fruta.cantidad;
    });
    return precioTotal;
}





/* Ejercicio 9 */

//vacío el carrito iniciando el array sin nada, lo muestro y lo actualizo
function vaciarCarrito(){
    carrito = [];
    mostrarCarrito();
    actualizarCarrito();
    imprimirContador(carrito)
}



function init (){
    imprimirDatosAlumno()
    imprimirContador(carrito)
    mostrarLista(frutas)
    mostrarCarrito()
}

init()