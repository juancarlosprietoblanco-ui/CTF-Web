import AppRoutes from "./routes";

const App = () => <AppRoutes />;

export default App;

// let numeros = [1, 2, 3, 4, 5];

// // map → transforma cada elemento y devuelve un NUEVO array
// let dobles = numeros.map((n) => n * 2); // [2, 4, 6, 8, 10]

// // filter → devuelve un nuevo array con los que cumplen la condición
// let pares = numeros.filter((n) => n % 2 === 0); // [2, 4]
// const productos = [
//   { keyId: "abc123", nombre: "Teclado" },
//   { keyId: "def456", nombre: "Ratón" },
//   { keyId: "def456", nombre: "Ratón inalámbrico" },
//   { keyId: "ghi789", nombre: "Pantalla" }
// ];

// // Filtrar todos los que tengan keyId = "def456"
// const filtrados = productos.filter(p => p.keyId === "def456");

// console.log(filtrados);
// /*
// [
//   { keyId: "def456", nombre: "Ratón" },
//   { keyId: "def456", nombre: "Ratón inalámbrico" }
// ]
// */
// // reduce → reduce a un único valor
// let suma = numeros.reduce((acum, n) => acum + n, 0); // 15

// // find → devuelve el primer elemento que cumpla la condición
// let primerPar = numeros.find((n) => n % 2 === 0); // 2

// const usuarios = [
//   { id: 1, nombre: "Ana" },
//   { id: 2, nombre: "Luis" },
//   { id: 3, nombre: "María" },
// ];

// // Buscar el usuario con id = 2
// const encontrado = usuarios.find((u) => u.id === 2);

// console.log(encontrado);

// const productos = [
//   { keyId: "abc123", nombre: "Teclado" },
//   { keyId: "def456", nombre: "Ratón" },
//   { keyId: "ghi789", nombre: "Pantalla" },
// ];

// // Buscar producto por keyId
// const buscado = productos.find((p) => p.keyId === "def456");

// console.log(buscado);
// // 👉 { keyId: "def456", nombre: "Ratón" }
