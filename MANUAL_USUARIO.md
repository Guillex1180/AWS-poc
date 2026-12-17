# Manual de usuario · Enterprise Airline Management / AWS POC

Enlace: https://aws-poc-inteligencia.onrender.com

## Acceso
Abre el enlace. Si tarda, espera: el servicio gratuito puede dormir y despertar en ~50 segundos. No requiere contraseña en esta POC.

## Panel
KPIs de vuelos, pasajeros, ingreso estimado, desbalanceados y ocupación. Revisa alertas operativas.

## Vuelos y voz
Busca por vuelo, origen o destino. Toca un vuelo para ver ruta, ocupación e ingreso. Con “Voz automática” activada, anuncia punto de salida y llegada. Botón “Escuchar ruta” repite. Exporta CSV.

## Balanceo
Filtra BALANCED/UNBALANCED y busca PNR, pasajero o ruta. Revisa tarifa, pagado, estado y cola.

## Facturas / OCR
Ejemplo CFDI y flujo seguro propuesto con AWS Textract. La simulación no sube archivos.

## Ideas AWS e IA 2027
Roadmap de módulos con tecnología AWS, implementación y fase. Filtra por área y escucha resumen.

## Copiloto IA
Pregunta por riesgo de demoras, fuga de ingresos o acciones recomendadas. Escucha el resumen en voz. Es análisis demo con datos POC; en producción se conecta a Bedrock Agents + EventBridge con revisión humana.

## Seguridad
Sin secretos en la app, cabeceras de seguridad, escape de datos y análisis local. Para producción: autenticación, roles, auditoría, KMS, Secrets Manager y WAF.

## Problemas frecuentes
- No se escucha voz: sube volumen, toca Escuchar ruta y prueba Chrome/Edge/Safari actualizado.
- Tarda en abrir: espera el despertar de Render y recarga.
- Datos: son de prueba, no operar decisiones reales con ellos.
