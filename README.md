# AWS POC · Inteligencia Aérea

Panel delicado y actualizado para analizar reservas aéreas, balanceo, facturación/OCR e ideas AWS.

## Funcionalidades
- Panel con KPIs y alertas operativas.
- Pestaña de vuelos con búsqueda, detalle de ruta y **voz automática** que anuncia punto de salida y punto de llegada al seleccionar un vuelo (Web Speech API, es-MX; se puede desactivar).
- Balanceo con filtros por estado y búsqueda.
- Factura CFDI de ejemplo y flujo OCR seguro propuesto con AWS Textract.
- Exportación CSV de vuelos.

## Seguridad
- Sin secretos ni claves en el repositorio.
- CSP estricta, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, `Permissions-Policy` restrictiva y `Cache-Control: no-store`.
- Servidor estático con lista blanca de archivos (sin directory traversal).
- Escape HTML de todos los datos renderizados.
- Para AWS real: S3 cifrado con KMS, IAM de mínimo privilegio, Secrets Manager, CloudTrail y revisión humana de OCR.

## Ejecutar
```bash
npm start
```
