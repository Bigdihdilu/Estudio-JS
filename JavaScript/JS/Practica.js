// Map mapea el contenido del array para crear un array nuevo con distintos valores segun lo que nececites.

const valorUSD = [25, 45, 34, 28, 60];

const tasa = valorUSD.map(valorUSD => valorUSD * 60.75);

console.log(tasa);

//Filter filtra el contenido del array, selecciona lo que esta dentro de los parametros establecidos y conserva los valores que cumplen con la condicion.
const precios = [159, 124, 28, 45, 219, 79, 50, 98];

const barato = precios.filter(precios => precios < 60);

function filterArray(array) {
    for (let index = 0; index < array.length; index++) {
        const element = array[index];
        console.log(element);
    }
}

console.log(barato);


//Find busca un valor dentro del array y devuelve el primer valor que cumpla con la condicion establecida.
const productos = [
    {id: 34637, nombre: 'tortillas princesa 300g'},
    {id: 34638, nombre: 'pan integral 500g'},
    {id: 34639, nombre: 'galletas de avena 200g'},
    {id: 34640, nombre: 'leche deslactosada 1L'},
    {id: 34641, nombre: 'yogurt natural 1L'},
];

const searchProduct = productos.find( p => p.id === 34639);

console.log(searchProduct);


//ForEach recorre el array y ejecuta una funcion por cada elemento que se encuentre dentro del array, no devuelve un array nuevo, solo ejecuta la funcion.
const Employees = [ "john", "juan", "maria", "pedro", "luis", "carlos" ];

const employeesList = Employees.forEach(Employee => {
    console.log(Employee);
});

//Reduce agrupa todos los valores del array y los acumula a un solo resultado. Ese resultado puede ser numero, texto, objeto e incluso otro array.
const bills = [ 120, 246, 33, 40, 120 ];

const totalBills = bills.reduce((total, bill) => total + bill, 0)



console.log(totalBills);

//Some identifica si dentro del array existen elementos que cumplan la condicion impuesta.
const Temp = [36.6, 38.2, 40, 37];

const fever = Temp.some(temp => temp >= 38)

console.log(fever)

//Every funciona para saber si todos los elementos de un array cumplen con una condicion
const notas = [72, 89, 87, 92, 98, 90]

const aprobado = notas.every(notas => notas >= 70)

console.log(aprobado);

//Includes sirve para identificar si el array contiene un valor en especifico, sea texto o numero.
const rangos = ["Admin", "Editar", "Leer"]

console.log(rangos.includes("Admin"))


//Sort Sirve para organizar los elementos dentro del array, el texto lo organiza alfabeticamente, para los numeros hay que usar una ecuacion dependiendo lo deseado.
const prices = [189, 283, 22, 4374, 88, 91, 327, 21, 19];

const minorPrices = prices.sort((a, b) => a - b);
// const mayorPrices = prices.sort((a, b) => b - a);

console.log(minorPrices);

//Slice toma una parte de un array y los representa, este metodo no afecta al array original, solo representa lo que este tiene.
const components = ["Ram", "SSD", "MotherBoard", "Graphic", "HDD"]

const wantedComponents = components.slice(1, 3)

console.log(wantedComponents);


const nose = ' http://localhost:8000/api/client/'

console.log(nose.slice(18,22))

const caja = document.getElementById("caja")
const boton = document.getElementById('buttonxd')
boton.addEventListener("click", () => {console.log('hola')})