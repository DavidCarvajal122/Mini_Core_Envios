# Mini Core de Envíos

Aplicación para calcular el costo total de los envíos realizados por cada repartidor dentro de un rango de fechas.

## Tecnologías y MVC

- Modelo: SQLite y envio.model.js
- Controlador: envio.controller.js
- Vista: Angular
- Backend: Node.js + Express
- Base de datos: SQLite


## Ejecutar localmente

### 1. Backend


1. cd backend
2. npm install
3. npm run dev


### 2. Frontend


1. cd frontend
2. npm install
3. npm start

## Endpoint principal

GET /api/envios/resumen?fechaInicio=2025-05-01&fechaFin=2025-05-31

## Video

https://youtu.be/eAQOKkhwFM8?si=7_YeuFSfb_jmlg_A

## Proyecto desplegado

Backend (Tiene una consulta): https://mini-core-envios-api.onrender.com/api/envios/resumen?fechaInicio=2025-05-01&fechaFin=2025-05-31
Frontend: https://mini-core-envios.netlify.app/

## Contacto

david.carvajal.delrosario@udla.edu.ec
