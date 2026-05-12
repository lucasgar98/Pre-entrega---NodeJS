### Pre-entrega - Lógica de gestión de productos de una API
<p>Este proyecto consiste en un programa o script para gestionar los productos de una API ficticia llamada <strong>FakeStore</strong>. Para interactuar con dicha API, debemos correr comandos desde la consola. Los comandos disponibles son: </p>
<ul>
<li><strong>npm run start GET products</strong>: Devuelve todos los productos de la API y muestra todas sus propiedades en pantalla (título, precio, descripción, categoría, imagen y rating)</li>
<li><strong>npm run start GET products/"ID del producto"</strong>: Devuelve un producto con un determinado ID y lo muestra en pantalla. </li>
<li><strong>npm run start POST products "Título" "Precio" "Categoría"</strong>: Agrega un nuevo producto a la API. Se debe especificar el título, precio y categoría del producto, caso contrario no se agregará a la API.</li>
<li><strong>npm run start DELETE products/"ID del producto"</strong>: Elimina un producto con un determinado ID.</li>
</ul>

<p><strong>IMPORTANTE: </strong> Los comandos deben ejecutarse siguiendo la estructura mostrada anteriormente, ya que de lo contrario, se mostrarán mensajes de error en la consola. Si se ingresan argumentos adicionales (por ejemplo, npm run start GET products/2 4554), serán ignorados.</p>