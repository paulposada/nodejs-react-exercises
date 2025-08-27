# IBM Node.js TypeScript Coding Challenges

Este repositorio contiene soluciones a varios retos de programación en TypeScript, diseñados para ejecutarse en Node.js. Cada archivo aborda un problema diferente, comúnmente encontrados en entrevistas técnicas o pruebas de habilidades.

## Estructura de Archivos

- **index.ts**: Implementa el clásico problema de FizzBuzz, imprimiendo diferentes cadenas según si un número es múltiplo de 3, 5 o ambos.
- **Index2.ts**: Resuelve un reto de validación de tokens de autenticación y parámetros CSRF en peticiones HTTP simuladas, devolviendo si cada petición es válida o no.
- **index3.ts**: Plantilla para el problema "twins", donde se debe comparar pares de cadenas de dos listas y determinar si cumplen cierta condición (la lógica está por implementar).

## Ejecución

1. Asegúrate de tener Node.js y TypeScript instalados.
2. Compila los archivos TypeScript:
   ```
   tsc index.ts Index2.ts index3.ts
   ```
3. Ejecuta cada archivo con Node.js, proporcionando la entrada estándar según el problema:
   ```
   node index.js < input.txt
   node Index2.js < input2.txt
   node index3.js < input3.txt
   ```

## Notas
- Los scripts están preparados para leer la entrada desde `stdin` y escribir la salida en consola o en un archivo, según el caso.
- Algunos retos pueden requerir archivos de entrada específicos. Consulta el encabezado de cada archivo para detalles sobre el formato de entrada.
- El archivo `index3.ts` está incompleto y requiere implementación de la función principal.

## Autor
- paulposada

---

¡Siéntete libre de modificar o mejorar las soluciones!
