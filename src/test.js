const { validarCedula } = require('./server');

// Ejemplos de cédulas (nota: estas son de ejemplo, pueden no ser reales)
const ejemplos = [
  '00113918205', // ejemplo típico válido en muchos ejemplos públicos
  '00113918206', // misma cédula pero inválida (dígito verificador cambiado)
  '12345678901', // probablemente inválida
  '001-13918205', // con guiones
  '00113A18205', // con letra
  '0011391820', // muy corta
];

console.log('=== PRUEBAS DE VALIDACIÓN DE CÉDULA ===');
for (const cedula of ejemplos) {
  const r = validarCedula(cedula);
  console.log(`Cédula: ${cedula} -> valida=${r.valida} | mensaje="${r.mensaje}"`);
}


