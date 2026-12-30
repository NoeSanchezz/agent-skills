**Asked:** qué es una API?

> Una **API** (*Application Programming Interface*, o interfaz de programación de aplicaciones) es un conjunto de reglas que permite que un programa use funciones o datos de otro sin conocer cómo funciona por dentro.
>
> **Una analogía:** en un restaurante, tú (el cliente) no entras a la cocina. Le haces el pedido al camarero, que lo lleva a la cocina y te trae el plato. La API es como el camarero, con el menú como lista de lo que puedes pedir.
>
> **Un ejemplo real:** una app del tiempo no mide la temperatura, sino que se la pide a un servicio meteorológico a través de su API:
>
> ```
> GET https://api.ejemplo.com/clima?ciudad=Madrid
> ```
>
> Y el servicio responde con datos, normalmente en formato JSON:
>
> ```json
> {
>   "ciudad": "Madrid",
>   "temperatura": 12,
>   "estado": "nublado"
> }
> ```
>
> La app solo tiene que mostrar esos datos en pantalla.
>
> **Usos comunes:**
> - Pagar en una tienda online con PayPal o Stripe
> - Iniciar sesión con tu cuenta de Google
> - Mostrar un mapa de Google Maps dentro de otra app
>
> **En la web**, las operaciones más habituales son:
>
> | Método | Para qué sirve |
> |---|---|
> | `GET` | Obtener datos |
> | `POST` | Crear o enviar datos |
> | `PUT` / `PATCH` | Modificar datos |
> | `DELETE` | Borrar datos |
>
> Aunque hoy "API" suele referirse a las API web, el término es más amplio: las funciones que ofrece una librería o un sistema operativo también son una API.
>
> Si quieres, te muestro cómo llamar a una API real con código. ¿Usas algún lenguaje en particular?
