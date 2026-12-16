// PRECIOS.JS - Fuente unica de precios para todos los cotizadores Neobind
// Para actualizar un precio: cambia el numero aca y se actualiza en todos.
// Ultima actualizacion: 16/12/2026 (envio a domicilio por provincia)

const PRECIOS = {
financiero: {
// Recargo sobre el precio de transferencia para pagar en cuotas con cualquier tarjeta. 0.11 = 11%.
// Referencia (29/10/2026): para cubrir Mercado Pago + IVA + 2% de cobro con tarjeta hacia falta
// 10,5% en 3 cuotas (tasa MP 6,20%) y 34,4% en 12 cuotas (tasa MP 19,50%). Si MP cambia las tasas, revisar.
recargo3: 0.11,
recargo12: 0.35,
// 18 cuotas: dejar en null para que NO aparezca. Para mostrarla, poner el recargo (ej: 0.58).
recargo18: null,
// Promo de la tarjeta de credito Mercado Pago: 3 cuotas sin interes pagando con QR,
// al MISMO precio que por transferencia. Si la promo termina, poner activa: false.
promoTarjetaMP: { activa: true, cuotas: 3, montoMinimo: 150000 }
},
rendimientos: {
cemenpoxM2PorBolsa: 6.5,
cementoBlancoM2PorBolsa: 25
},
consumidorFinal: {
venecita: 21980,
cemenpox: 37000,
cementoBlanco: 44500
},
comercio1: {
distri105: { nombre: "DISTRI 10.5", venecita: 17000, cemenpox: 28000, cementoBlanco: 32000 }
},
comercio2: {
venecita: 18755,
cemenpox: 33880,
cementoBlanco: 38720
},
distribuidorDefault: {
venecita: 21980,
materiales: 8400,
colocacion: 30000
},
paraguay: {
// Cuantos guaranies vale 1 peso argentino. ACTUALIZAR cuando cambie el tipo de cambio.
cotizacionGsPorArs: 3.7646,
// Recargo sobre el precio convertido (fletes y demas). 0.30 = 30%. Solo afecta a los precios por defecto.
recargo: 0.30,
// Se redondea al multiplo de este numero (1000 = al millar de guaranies)
redondeo: 1000
},
// Envio a domicilio (Andreani) a todo el pais. Se ofrece en el cotizador oficial.
envio: {
// Con materiales (pallet completo): 1 pallet alcanza para 130 m2. Mas m2 = mas pallets.
m2PorPallet: 130,
// Precio POR PALLET segun la zona de la provincia (ver "provincias" mas abajo).
precioPalletPorZona: { centro: 165000, sur: 195000, norte: 195000 },
// Solo venecitas: se envian en bultos de 20 m2 y cada bulto cuesta lo mismo a cualquier punto del pais.
m2PorBulto: 20,
precioBulto: 30000,
// Zona de cada provincia. Para cambiar una provincia de zona, cambiar la palabra de la derecha.
provincias: {
"Buenos Aires (GBA y provincia)": "centro",
"Catamarca": "norte",
"Chaco": "norte",
"Chubut": "sur",
"Ciudad Autónoma de Buenos Aires": "centro",
"Córdoba": "centro",
"Corrientes": "norte",
"Entre Ríos": "centro",
"Formosa": "norte",
"Jujuy": "norte",
"La Pampa": "sur",
"La Rioja": "norte",
"Mendoza": "sur",
"Misiones": "norte",
"Neuquén": "sur",
"Río Negro": "sur",
"Salta": "norte",
"San Juan": "sur",
"San Luis": "sur",
"Santa Cruz": "sur",
"Santa Fe": "centro",
"Santiago del Estero": "norte",
"Tierra del Fuego": "sur",
"Tucumán": "norte"
}
}
};

// Precio en cuotas: precio de transferencia + recargo, redondeado a $50.
function precioCuotas(base, recargo) {
return Math.round(base * (1 + recargo) / 50) * 50;
}

// Convierte un precio en pesos argentinos a guaranies con la cotizacion y el recargo de arriba
function precioGs(precioArs) {
const r = PRECIOS.paraguay.redondeo;
return Math.round(precioArs * PRECIOS.paraguay.cotizacionGsPorArs * (1 + PRECIOS.paraguay.recargo) / r) * r;
}

// Calcula el envio a domicilio. Devuelve null si no hay provincia valida.
// Solo venecitas -> bultos de 20 m2. Con materiales -> pallets de 130 m2.
function calcularEnvio(provincia, m2, soloVenecitas) {
const e = PRECIOS.envio;
const zona = e.provincias[provincia];
if (!zona || !(m2 > 0)) return null;
if (soloVenecitas) {
const cantidad = Math.ceil(m2 / e.m2PorBulto);
return { tipo: "bulto", cantidad: cantidad, monto: cantidad * e.precioBulto, zona: zona };
}
const cantidad = Math.ceil(m2 / e.m2PorPallet);
return { tipo: "pallet", cantidad: cantidad, monto: cantidad * e.precioPalletPorZona[zona], zona: zona };
}
