# ShipNow API — Pre-entrega Módulo 2

Sistema de mocking y carga controlada de datos de prueba, respetando la arquitectura Controller → Service → Repository.

## Requisitos
- Node.js 20 o superior
- MongoDB local o Atlas

## Instalación
```bash
git clone URL_DEL_REPOSITORIO
cd shipnow-modulo2
npm install
cp .env.example .env
npm run dev
```
En Windows PowerShell, para copiar el entorno:
```powershell
Copy-Item .env.example .env
```
Completar `MONGODB_URI` en `.env`. No subir `.env` a GitHub.

## Variables de entorno
| Variable | Descripción |
|---|---|
| PORT | Puerto HTTP (1–65535) |
| MONGODB_URI | Cadena de conexión MongoDB |
| NODE_ENV | development, production o test |

## Endpoints
Todos los endpoints de mocking están bajo `/api/mocks`.

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/users?qty=2` | Genera usuarios en memoria; no persiste |
| GET | `/drivers?qty=2` | Genera repartidores en memoria; no persiste |
| GET | `/preview?qty=5` | Genera un conjunto relacionado de usuarios, repartidores, pedidos y entregas; no persiste |
| POST | `/seed?qty=10` | Inserta usuarios, pedidos y entregas relacionados en MongoDB |
| DELETE | `/seed` | Elimina entregas y pedidos y usuarios de prueba con email `@shipnow-test.com` |

`qty` es opcional (por defecto 5) y debe ser un entero entre 1 y 100. En `POST /seed` también se acepta `{ "qty": 10 }` en el body JSON.

### Ejemplos
```bash
curl "http://localhost:8080/api/mocks/users?qty=2"
curl "http://localhost:8080/api/mocks/preview?qty=3"
curl -X POST "http://localhost:8080/api/mocks/seed?qty=10"
curl -X DELETE "http://localhost:8080/api/mocks/seed"
```

La respuesta de seed informa la cantidad insertada por colección:
```json
{
  "inserted": { "users": 14, "orders": 10, "deliveries": 10 },
  "collections": ["users", "orders", "deliveries"]
}
```

## Arquitectura
- **Routes:** solo conectan paths con métodos del controller.
- **Controller:** recibe req/res y delega al service.
- **Service:** genera datos, valida cantidades y mantiene las relaciones entre entidades.
- **Repository:** único módulo de mocking que conoce los modelos y ejecuta operaciones MongoDB.
- **Models:** definen esquemas y validaciones con enums importados desde constantes.

Los endpoints GET son simulaciones en memoria. El endpoint POST `/seed` persiste datos. Los usuarios generados son exclusivamente de prueba y utilizan una contraseña fija de laboratorio; no reutilizar en producción.

## Decisiones y límites
La carga crea `qty` clientes, al menos un repartidor, `qty` pedidos y `qty` entregas. Cada pedido referencia un usuario cliente existente y cada entrega referencia un pedido insertado; algunas entregas quedan sin repartidor y otras se asignan a usuarios con rol `DRIVER`. El borrado elimina los documentos de pedidos y entregas de la base y solo usuarios cuyo email termina en `@shipnow-test.com`; usar únicamente en una base de desarrollo.

## Verificación
1. Arrancar MongoDB.
2. Ejecutar `npm run dev`.
3. Confirmar `GET /api/health`.
4. Probar GET `/api/mocks/preview?qty=2` y comprobar que no se crean documentos.
5. Probar POST `/api/mocks/seed?qty=2` y verificar las colecciones en MongoDB.
