# Publicar en hosting compartido (cPanel, HostGator)

El sitio se exporta a archivos estáticos. Lo único que corre en el servidor es `registro.php`, que guarda la lista de espera.

## Primera vez

1. En cPanel, **MySQL Databases**: crea una base de datos y un usuario, y asígnale el usuario con permisos `SELECT`, `INSERT` y `UPDATE`.
2. En **phpMyAdmin**: abre esa base e importa `hosting/waitlist.sql`.
3. En **Email Accounts**: crea la cuenta que envía los avisos, por ejemplo `no-reply@vidadelsuelo.com`.
4. Copia `hosting/cvs-config.example.php` como `cvs-config.php`, llena los datos y súbelo a la carpeta que **contiene** a `public_html`, no dentro de ella.
5. En **MultiPHP Manager**: usa PHP 8.1 o superior.
6. Agrega esta línea al final de `public_html/.htaccess`. Si el archivo ya existe, no lo reemplaces: cPanel guarda ahí la versión de PHP.

   ```apache
   ErrorDocument 404 /404.html
   ```

## Cada publicación

1. `npm run build`
2. Sube el **contenido** de `out/` a `public_html`.
3. Envía un registro de prueba desde el formulario y revisa la tabla `waitlist` y el correo.

Si el sitio no vive en `https://www.vidadelsuelo.com`, define `NEXT_PUBLIC_SITE_URL` en `.env.local` antes del build.

## Vercel

Solo para mostrar avances. `vercel.json` pide a los buscadores no indexar esa copia. Ahí no corre PHP, así que el formulario muestra su mensaje de error.
