# Unexo Demo Preview

Este repositorio contiene una demo navegable del frontend de **Unexo**. Su objetivo es mostrar la experiencia de producto, pantallas principales, roles y flujos de interacción sin depender de servicios externos.

La demo no usa servidor, base de datos ni API real. Las stores del frontend usan datos y servicios locales definidos en `src/mock/demoServices.ts`, por lo que todo funciona dentro del navegador.

## Función Del Repo

- Mostrar la landing, búsqueda de aportes, detalle de contribuciones y dashboards.
- Simular sesiones de usuario, administrador y fundador.
- Permitir probar interacciones como likes, guardados, reportes, descargas, filtros y gestión administrativa.
- Servir como preview o material de presentación del trabajo realizado en Unexo.

## Cómo Usarlo

Instalar dependencias:

```bash
npm install
```

Levantar la demo:

```bash
npm run dev
```

Abrir la URL que muestra Vite, normalmente:

```text
http://localhost:5173/
```

## Inicio De Sesión

En la pantalla de login se puede entrar con cualquiera de estos usuarios:

| Rol | Email |
| --- | --- |
| Usuario | `demo@unexo.demo` |
| Administrador | `admin@unexo.demo` |
| Fundador | `founder@unexo.demo` |

La contraseña puede ser cualquier texto de **8 caracteres o más**.

Ejemplo:

```text
Email: founder@unexo.demo
Password: demo1234
```

## Qué Está Mockeado

- Sesión y roles.
- Datos académicos para filtros.
- Contribuciones y detalles de aportes.
- Likes, guardados y descargas.
- Notificaciones.
- Reportes.
- Panel de administrador.
- Panel de fundador.
- Estadísticas.
- Anuncios.

Los cambios realizados durante la navegación se simulan en memoria/localStorage. Al refrescar o reiniciar la sesión, algunos estados pueden volver a los valores iniciales de la demo.

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Notas

- `.recursos/` está ignorado por Git y se usa solo como material de referencia local.
- Esta demo no debe considerarse una implementación productiva.
- No incluye datos reales de usuarios, pagos, donaciones ni credenciales.
