# Pagos COC: frontend

Portal de pagos digitales **simulados** y panel administrativo.

**Autor:** David Quisbert Mollo

## Tecnologías

- Vue 3, TypeScript y Vite
- Tailwind CSS 4
- Vue Router y Axios

## Requisitos

- Node.js 24.12 o superior (o 22.18 en adelante dentro de la versión 22)
- npm
- El backend `evaluacion-coc-payment-backend` en ejecución

## Instalación

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Copia `.env.example` como `.env`:

   | Variable       | Para qué sirve      |
   | -------------- | ------------------- |
   | `VITE_API_URL` | Dirección de la API |

3. Inicia la aplicación:

   ```bash
   npm run dev
   ```

- Portal: `http://localhost:5173`
- Panel administrativo: `http://localhost:5173/admin`

El backend solo acepta peticiones del origen definido en su variable `CORS_ORIGIN`. Si cambias el puerto del frontend, cámbialo también allí.

## Comandos

| Comando         | Qué hace                                   |
| --------------- | ------------------------------------------ |
| `npm run dev`   | Inicia el entorno de desarrollo            |
| `npm run build` | Revisa los tipos y compila para producción |

## Pantallas

### Portal

| Ruta        | Función                                      |
| ----------- | -------------------------------------------- |
| `/`         | Recarga de crédito                           |
| `/paquetes` | Compra de paquetes por operador              |
| `/facturas` | Consulta y pago de deudas                    |
| `/consulta` | Detalle de una transacción por su referencia |

### Panel administrativo

| Ruta                   | Función                                               |
| ---------------------- | ----------------------------------------------------- |
| `/admin`               | Dashboard con cantidad y monto por estado             |
| `/admin/operadores`    | Crear, editar, activar y desactivar operadores        |
| `/admin/servicios`     | Crear, editar, activar y desactivar servicios         |
| `/admin/paquetes`      | Crear, editar, activar y desactivar paquetes          |
| `/admin/transacciones` | Lista con filtros por estado, tipo y fecha, y detalle |
| `/admin/clientes`      | Datos básicos y número de operaciones                 |

## Estructura

```text
src/
├── components/
│   ├── ui/          Botones, campos, tablas y ventanas reutilizables
│   └── admin/       Componentes comunes del panel
├── composables/     usePayment (pasos del pago) y useCrud (panel)
├── layouts/         Marco del portal y del panel
├── router/          Rutas
├── services/        Llamadas a la API
├── types/           Tipos de los datos
├── utils/           Formato de dinero, fechas y transacciones
└── views/           Pantallas del portal y del panel
```

## Estado del proyecto

### Completo

- Recarga, compra de paquetes, pago de facturas y consulta de transacciones
- Panel con dashboard, operadores, servicios, paquetes, transacciones y clientes

### Pendiente

- **Inicio de sesión del panel.** `/admin` todavía es accesible sin contraseña. Depende de la autenticación con JWT del backend. El plan es guardar la sesión con Pinia, que ya está instalado, y proteger las rutas con un guard de Vue Router.
