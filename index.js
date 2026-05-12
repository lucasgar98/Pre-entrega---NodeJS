// URL de la API de Fake Store
const url_API = "https://fakestoreapi.com/";

// Obtenemos los argumentos pasados por consola, ignorando los primeros dos
const argumentos = process.argv.slice(2);

/* Los comandos válidos para la lógica de gestión de productos son:
    - npm run start GET products -> devuelve la lista completa de productos
    - npm run start GET products/<ID del producto> -> devuelve el producto con el ID indicado
    - npm run start POST products <titulo> <precio> <categoría> -> crea un nuevo producto con los datos proporcionados
    - npm run start DELETE products/<ID del producto> -> elimina el producto con el ID indicado
*/

// Realizamos una validación de los comandos pasados por consola, y luego ejecutamos la consulta según el comando
if(argumentos.length > 0){
    switch(argumentos[0]) {
        case "GET":
            if(argumentos.length > 1){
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
                        // Efectuamos la consulta para obtener un solo producto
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
            }
            else {
                console.log("Error: faltan argumentos (se debe ingresar products o products/<ID del producto>)");
            }
        break;
        case "POST":
            if(argumentos.length > 1){
                // Verificamos que el argumento 1 valga products
                if(argumentos[1] == "products"){
                    /* En este caso, habrá 3 argumentos adicionales, los cuales son el título, el precio y la categoría del producto.
                    Debemos verificar que estén esos argumentos */
                    const sub_arg = argumentos.slice(2, 5);  // Creamos un sub-array con los 3 argumentos adicionales
                    if(sub_arg.length == 3){
                        const [titulo, precio, categoria] = sub_arg;
                        /* Validamos los 3 argumentos antes de hacer la petición HTTP. El título y la categoría deben ser cadenas
                        (no números) mientras que el precio debe ser un número */
                        if(isNaN(titulo) && !isNaN(precio) && isNaN(categoria)){
                            // Creamos un objeto con las propiedades del producto
                            const producto = {title: titulo, price: precio, category: categoria};
                            // Efectuamos la consulta HTTP para agregar un producto
                            fetch(`${url_API}/${argumentos[1]}`, {
                                method: "POST",
                                headers: {'Content-Type': 'application/json'},
                                body: JSON.stringify(producto)  // Convertimos el producto a formato JSON
                            })
                            .then(response => response.json())  // Convertimos la respuesta a formato JSON
                            .then(data => {
                                // Mostramos en pantalla el producto agregado, el cual es retornado por la API si fue agregado exitosamente
                                const {id, title, price, category} = data;
                                console.log(`Producto con ID ${id} agregado exitosamente`);
                                console.log(`- Título: ${title}`);
                                console.log(`- Precio: ${price}`);
                                console.log(`- Categoría: ${category}`);
                            })
                            .catch(error => console.log("Error: ", error));
                        }
                        else {
                            console.log("Error: el precio debe ser un número y el título y la categoría deben ser cadenas de texto");
                        }
                    }
                    else if(sub_arg.length < 3){
                        console.log("Error: Faltan argumentos (se debe ingresar <título>, <precio> y <categoría>, en ese orden)");
                    }
                }
                else {
                    console.log("Error: argumento erróneo");
                }
            }
            else {
                console.log("Error: faltan argumentos (se debe ingresar products seguido de <título> <precio> <categoría>)");
            }
        break;
        case "DELETE":
            if(argumentos.length > 1){
                // Verificamos si el argumento pasado por consola contiene una barra /, la cual separa products del ID del producto a eliminar
                if(argumentos[1].includes("/")){
                    // Si el argumento incluye una barra /, separamos las cadenas que están antes y después de la barra
                    const sub_arg = argumentos[1].split("/");
                    // La cadena antes de la barra debe valer "products" y la cadena después de la barra debe ser el ID del producto
                    if(sub_arg[0] == "products" && Number.isInteger(parseInt(sub_arg[1]))){
                        // Efectuamos la consulta para eliminar un producto
                        fetch(`${url_API}/${argumentos[1]}`, {method: "DELETE"})
                        .then(response => response.json())
                        .then(data => {
                            // Mostramos en pantalla el producto agregado, el cual es retornado por la API si fue agregado exitosamente
                            const {id, title, price, description, category, image, rating} = data;
                            console.log(`Producto con ID ${id} eliminado exitosamente`);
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
            }
            else {
                console.log("Error: faltan argumentos (se debe ingresar products/<ID del producto>)");
            }
        break;
        default:
            console.log("Error: método HTTP incorrecto. Los métodos válidos son GET, POST y DELETE");
    }
}
else {
    console.log("Error: faltan argumentos (se debe ingresar el método HTTP y argumentos adicionales)");
}