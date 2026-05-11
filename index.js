// URL de la API de Fake Store
const url_API = "https://fakestoreapi.com/";

// Obtenemos los argumentos pasados por consola, ignorando los primeros dos
const argumentos = process.argv.slice(2);
// Creamos una array con los métodos válidos de una consulta HTTP
const metodos_validos = ["GET", "POST", "PUT", "DELETE"];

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
        /* Si la cantidad de argumentos es igual a 3, quiere decir que se pasó el ID del producto,
        por ende obtenemos un único producto */
        try {
            if(argumentos.length == 3) {
                const [metodo, nombre, id] = argumentos;
                fetch(url_API, {
                    method: "GET",
                    headers: 
                })
            }
        }
        catch {
            
        }
    break;
    case "POST":

    break;
    case "PUT":

    break;
    case "DELETE":

    break;
}