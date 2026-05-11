// URL de la API de Fake Store
const url_API = "https://fakestoreapi.com/";

// Obtenemos los argumentos pasados por consola, ignorando los primeros dos
const argumentos = process.argv.slice(2);
// Creamos una array con los métodos válidos de una consulta HTTP
const metodos_validos = ["GET", "POST", "DELETE"];

/* Los comandos válidos para la lógica de gestión de productos son:
    - npm run start GET products -> devuelve la lista completa de productos
    - npm run start GET products/<ID del producto> -> devuelve el producto con el ID indicado
    - npm run start POST products <titulo> <precio> <categoría> -> crea un nuevo producto con los datos proporcionados
    - npm run start DELETE products/<ID del producto> -> elimina el producto con el ID indicado
*/

// Realizamos una validación de los comandos pasados por consola, y luego ejecutamos la consulta según el comando
switch(argumentos[0]) {
    case "GET":
        // Verificamos si se desean obtener todos los productos o un producto específico
        if(argumentos[1] == "products"){
            // Efectuamos la consulta para obtener todos los productos
            fetch(`${url_API}/${argumentos[1]}`, {method: "GET"})
            .then(response => response.json())  // Convertimos la respuesta a formato JSON
            .then(data => {
                // Mostramos en pantalla la lista de productos, para lo cual recorremos el array de objetos devuelto por FakeStore
                console.log("------------ LISTA DE PRODUCTOS ------------");
                data.forEach(producto => {
                    // Usamos el operador de desestructurado para extraer las propiedades del producto
                    const {id, title, price, description, category, image, rating} = producto;
                    // Mostramos las propiedades del producto
                    console.log(`------------ Producto con ID ${id} ------------`);
                    console.log(`- Título: ${title}`);
                    console.log(`- Precio: ${price}`);
                    console.log(`- Descripción: ${description}`);
                    console.log(`- Categoría: ${category}`);
                    console.log(`- Imagen: ${image}`);
                    console.log(`- Rating: ${rating}`);
                });
            })
            .catch(error => console.log("Error:", error));
        }
        else if(argumentos[1].includes("/")){
            // Si el argumento incluye una barra /, separamos las cadenas que están antes y después de la barra
            const sub_arg = argumentos[1].split("/");
            // La cadena antes de la barra debe valer "products" y la cadena después de la barra debe ser el ID del producto
            if(sub_arg[0] == "products" && Number.isInteger(parseInt(sub_arg[1]))){
                // Efectuamos la consulta para obtener todos los productos
                fetch(`${url_API}/${argumentos[1]}`, {method: "GET"})
                .then(response => response.json())  // Convertimos la respuesta a formato JSON
                .then(data => {
                    // Mostramos en pantalla el producto devuelto por la API de FakeStore, para lo cual primero separamos las propiedades
                    const {id, title, price, description, category, image, rating} = data;
                    console.log(`------------ Producto con ID ${id} ------------`);
                    console.log(`- Título: ${title}`);
                    console.log(`- Precio: ${price}`);
                    console.log(`- Descripción: ${description}`);
                    console.log(`- Categoría: ${category}`);
                    console.log(`- Imagen: ${image}`);
                    console.log(`- Rating: ${rating}`);
                })
                .catch(error => console.log("Error: ", error));
            }
            else {
                console.log("Error: ID incorrecto y/o argumento erróneo");
            }
        }
        else {
            console.log("Error: Argumento erróneo");
        }
    break;
    case "POST":

    break;
    case "PUT":

    break;
    case "DELETE":

    break;
}