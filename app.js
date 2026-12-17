'use strict';
const D=window.POC_DATA, $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>new Intl.NumberFormat('es-MX',{style:'currency',currency:'USD'}).format(n);
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('nav button,section').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.getElementById(b.dataset.tab).classList.add('active')});
const pax=D.flights.reduce((s,f)=>s+f.pax,0), rev=D.flights.reduce((s,f)=>s+f.ingreso,0), unb=D.balance.filter(x=>x.balance_status==='UNBALANCED').length;
$('#kpis').innerHTML=[['Vuelos',D.flights.length],['Pasajeros',pax.toLocaleString()],['Ingreso estimado',money(rev)],['Desbalanceados',unb],['Ocupación media',(D.flights.reduce((s,f)=>s+f.ocupacion,0)/D.flights.length).toFixed(1)+'%']].map(x=>`<div class="card"><div class="muted">${x[0]}</div><div class="num">${x[1]}</div></div>`).join('');
$('#alerts').innerHTML=`<p><span class="badge bad">${unb} reservas desbalanceadas</span> requieren revisión por cola.</p><p><span class="badge">${D.flights.filter(f=>f.ocupacion>90).length} vuelos</span> superan 90% de ocupación.</p>`;
function speak(f){if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(`Vuelo ${f.vuelo}. Punto de salida: ${f.origen}. Punto de llegada: ${f.destino}. Ocupación ${f.ocupacion} por ciento.`);u.lang='es-MX';u.rate=.95;speechSynthesis.speak(u)}
function selectFlight(f){$('#flightDetail').innerHTML=`<div class="gold">Vuelo ${esc(f.vuelo)}</div><div class="route"><span>${esc(f.origen)}</span><div class="line"></div><span>${esc(f.destino)}</span></div><p>Salida: <strong>${esc(f.origen)}</strong> · Llegada: <strong>${esc(f.destino)}</strong></p><p>${f.pax}/${f.capacidad} pasajeros · ${f.reservas} reservas</p><div class="bar"><i style="width:${Math.min(100,f.ocupacion)}%"></i></div><p>Ocupación ${f.ocupacion}% · Ingreso estimado ${money(f.ingreso)}</p><button id="speakBtn">🔊 Escuchar ruta</button>`;$('#speakBtn').onclick=()=>speak(f);if($('#voiceAuto').checked)speak(f)}
function renderFlights(){const q=$('#q').value.toUpperCase();const rows=D.flights.filter(f=>!q||`${f.vuelo} ${f.origen} ${f.destino}`.includes(q)).slice(0,80);$('#flightRows').innerHTML=rows.map(f=>`<tr data-i="${D.flights.indexOf(f)}"><td>${esc(f.vuelo)}</td><td>${esc(f.origen)} → ${esc(f.destino)}</td><td>${f.ocupacion}%</td><td>${f.pax}</td><td>${money(f.ingreso)}</td></tr>`).join('');document.querySelectorAll('[data-i]').forEach(r=>r.onclick=()=>selectFlight(D.flights[Number(r.dataset.i)]))}
$('#q').oninput=renderFlights;renderFlights();
function renderBal(){const q=$('#balQ').value.toUpperCase(),s=$('#balFilter').value;$('#balRows').innerHTML=D.balance.filter(x=>(!s||x.balance_status===s)&&(!q||`${x.pnr_id} ${x.passenger_name} ${x.route}`.toUpperCase().includes(q))).slice(0,100).map(x=>`<tr><td>${esc(x.pnr_id)}</td><td>${esc(x.passenger_name)}</td><td>${esc(x.flight_number)}</td><td>${esc(x.route)}</td><td>${money(x.total_fare)}</td><td>${money(x.total_paid)}</td><td><span class="badge ${x.balance_status==='BALANCED'?'ok':'bad'}">${esc(x.balance_status)}</span></td><td>${esc(x.queue)}</td></tr>`).join('')}
$('#balQ').oninput=renderBal;$('#balFilter').onchange=renderBal;renderBal();
$('#ideaCards').innerHTML=D.ideas.map(i=>`<div class="card"><div class="gold">${esc(i.estado)}</div><h2>${esc(i.titulo)}</h2><p class="muted">${esc(i.descripcion)}</p></div>`).join('');
$('#ocrDemo').onclick=()=>{$('#ocrOut').textContent='Extracción demo: folio A-10237, total MXN $13,920, confianza 98%. Sin subir archivos ni enviar datos fuera del navegador.'};
$('#exportFlights').onclick=()=>{const csv='vuelo,origen,destino,ocupacion,pasajeros,ingreso\n'+D.flights.map(f=>[f.vuelo,f.origen,f.destino,f.ocupacion,f.pax,f.ingreso].join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='vuelos.csv';a.click();URL.revokeObjectURL(a.href)};
const IA2027=[
['Operaciones','Copiloto de operaciones','Agente que resume disrupciones, propone reasignaciones de flota/tripulación y explica impacto.','Bedrock Agents · EventBridge','Alta'],
['Operaciones','Predicción de demoras y cancelaciones','Modelo por vuelo con clima, rotación, aeropuerto y mantenimiento para alertar antes.','SageMaker · Forecast','Alta'],
['Operaciones','Optimización de tripulaciones','Asignación legal y eficiente con fatiga, descansos, bases y contingencias.','Optimization · Step Functions','Alta'],
['Ingresos','Revenue management dinámico','Precios y disponibilidad por demanda, competencia, eventos y elasticidad.','Forecast · SageMaker','Alta'],
['Ingresos','Detección de fuga de ingresos','Balanceo inteligente de PNR, pagos, ancillaries y reembolsos anómalos.','Bedrock · Anomaly Detection','Alta'],
['Cliente','Agente conversacional multilingüe','Atención por voz/chat para cambios, equipaje, reembolsos y estado de vuelo.','Bedrock · Transcribe · Translate','Alta'],
['Cliente','Reaccommodation inteligente','Reubicación automática de pasajeros con preferencias, conexiones y hoteles.','Agents · Personalize','Media'],
['Cliente','Experiencia personalizada','Ofertas de asiento, equipaje, lounge y upgrades según contexto y consentimiento.','Personalize · Pinpoint','Media'],
['Mantenimiento','Mantenimiento predictivo','Sensores y bitácoras para anticipar fallas y planear repuestos.','IoT · SageMaker · Lookout','Alta'],
['Mantenimiento','Visión para inspección','Rekognition/custom vision para daños, FOD y revisión de cabina.','Rekognition · Edge','Media'],
['Finanzas','Facturación electrónica global','CFDI y reglas por país, OCR, validación fiscal y conciliación automática.','Textract · Bedrock · Step Functions','Alta'],
['Finanzas','Tesorería y fraude','Predicción de flujo, chargebacks y patrones fraudulentos en pagos.','Fraud Detector · Forecast','Media'],
['Seguridad','IA responsable y guardrails','Evaluación, red teaming, PII, auditoría, permisos por herramienta y human-in-the-loop.','Bedrock Guardrails · CloudTrail','Alta'],
['Seguridad','Ciberseguridad predictiva','Detección de anomalías en APIs, bots de inventario y abuso de promociones.','GuardDuty · WAF · Macie','Alta'],
['Operaciones','Gemelo digital de aeropuerto','Simulación de puertas, turnaround, equipaje y cuellos de botella.','IoT TwinMaker · SimSpace','Media'],
['Cliente','Accesibilidad por voz','Navegación hablada de rutas, puertas, cambios y asistencia especial.','Polly · Transcribe','Media']];
function renderIA(){const f=$('#iaFilter').value;$('#iaCards').innerHTML=IA2027.filter(x=>!f||x[0]===f).map(x=>`<div class="card"><div class="gold">${esc(x[0])} · Prioridad ${esc(x[4])}</div><h2>${esc(x[1])}</h2><p class="muted">${esc(x[2])}</p><p><strong>Tecnología AWS:</strong> ${esc(x[3])}</p><p class="muted"><strong>Implementación:</strong> API segura + datos en S3/RDS/DynamoDB + modelo/agente + revisión humana + auditoría CloudTrail.</p><span class="badge">Fase ${x[4]==='Alta'?'1 · 2027 Q1-Q2':'2 · 2027 Q3-Q4'}</span></div>`).join('')}
$('#iaFilter').onchange=renderIA;renderIA();
$('#iaVoice').onclick=()=>{if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance('Roadmap IA 2027 para aviación: copiloto de operaciones, predicción de demoras, revenue dinámico, agente multilingüe, mantenimiento predictivo, facturación global y guardrails de seguridad.');u.lang='es-MX';speechSynthesis.speak(u)};
const delayRisk=D.flights.map(f=>({...f,risk:Math.min(96,Math.round(f.ocupacion*.7+(f.pax>140?18:0)))})).sort((a,b)=>b.risk-a.risk).slice(0,6);
const leak=D.balance.filter(x=>x.balance_status==='UNBALANCED').map(x=>({...x,leak:Math.max(0,x.total_fare-x.total_paid)})).sort((a,b)=>b.leak-a.leak);
const leakTotal=leak.reduce((s,x)=>s+x.leak,0);
$('#copilotCards').innerHTML=`<div class="card"><div class="muted">Riesgo demora alto</div><div class="num">${delayRisk.filter(f=>f.risk>=80).length}</div><p>${delayRisk.slice(0,3).map(f=>`${esc(f.vuelo)} ${esc(f.origen)}→${esc(f.destino)} ${f.risk}%`).join('<br>')}</p></div><div class="card"><div class="muted">Fuga potencial</div><div class="num">${money(leakTotal)}</div><p>${leak.length} reservas desbalanceadas</p></div><div class="card"><div class="muted">Mayor caso</div><div class="num">${leak[0]?esc(leak[0].pnr_id):'-'}</div><p>${leak[0]?money(leak[0].leak)+' · cola '+esc(leak[0].queue):''}</p></div>`;
const answers={demoras:()=>`Mayor riesgo: ${delayRisk.slice(0,3).map(f=>`${f.vuelo} ${f.origen} a ${f.destino} (${f.risk}%)`).join(', ')}. Recomiendo revisar rotación, tripulación y puerta antes de la salida.`,
fuga:()=>`Fuga potencial total ${money(leakTotal)} en ${leak.length} reservas. Prioriza colas UBPPMT/DELDEV y los PNR de mayor diferencia.`,
acciones:()=>`1) Atender vuelos con riesgo mayor a 80%. 2) Conciliar PNR desbalanceados de mayor importe. 3) Activar alertas EventBridge y revisión humana antes de reembolsos.`};
document.querySelectorAll('[data-ask]').forEach(b=>b.onclick=()=>{$('#copilotAnswer').textContent=answers[b.dataset.ask]()});
$('#copilotVoice').onclick=()=>{if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(answers.acciones());u.lang='es-MX';speechSynthesis.speak(u)};
const MODULES=[
['Executive Dashboard','KPIs, alertas e ingresos','Datos POC','Activo demo'],
['Reservations','PNR, estados y búsqueda','reservations_150','Activo demo'],
['Ticket Management','Tickets, balanceo y trazabilidad','rbr/rutas','Activo demo'],
['Passenger Management','Pasajeros demo y contacto','Balanceo','Activo demo'],
['Flight Operations','Vuelos, rutas y voz','150 vuelos','Activo demo'],
['Revenue Management','Ocupación, tarifa e ingreso','Forecast demo','Activo demo'],
['Financial Management','Facturas, impuestos y cobros','CFDI ejemplo','Activo demo'],
['Reconciliation','Diferencias y colas UBPPMT/DELDEV/SLRCVR','330 registros','Activo demo'],
['Reports & Analytics','CSV y reportes','Exportación local','Activo demo'],
['Integrations','AWS Bedrock/Textract/Transcribe/Polly','Sin credenciales','Inventariado'],
['Audit & Compliance','Guardrails, auditoría y seguridad','Cabeceras + CSP','Activo demo'],
['Administration','Usuarios y roles demo','Pendiente configurar','Siguiente punto'],
['Settings','Aerolínea, moneda, idioma y voz','Configuración local','Siguiente punto']];
$('#moduleCards').innerHTML=MODULES.map(m=>`<div class="card"><div class="gold">${esc(m[3])}</div><h2>${esc(m[0])}</h2><p>${esc(m[1])}</p><p class="muted">Fuente: ${esc(m[2])}</p></div>`).join('');
