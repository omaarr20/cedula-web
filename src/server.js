const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

/**
 * Valida una cédula de identidad y electoral dominicana usando módulo 10.
 * Regla utilizada (algoritmo estándar):
 * - Debe tener exactamente 11 dígitos.
 * - Se multiplican los primeros 10 dígitos por 1 y 2 alternadamente.
 * - Si el producto es mayor que 9, se suman sus dígitos (equivalente a restar 9).
 * - Se suman todos los resultados.
 * - El dígito verificador (último dígito) debe ser igual a (10 - (suma % 10)) % 10.
 *
 * @param {string} cedula
 * @returns {{valida: boolean, mensaje: string}}
 */
function validarCedula(cedula) {
  if (typeof cedula !== 'string') {
    return { valida: false, mensaje: 'La cédula debe ser una cadena de texto.' };
  }

  // Eliminar guiones u otros caracteres no numéricos
  const limpia = cedula.replace(/\D/g, '');

  if (limpia.length !== 11) {
    return { valida: false, mensaje: 'La cédula debe tener exactamente 11 dígitos.' };
  }

  if (!/^\d{11}$/.test(limpia)) {
    return { valida: false, mensaje: 'La cédula solo debe contener dígitos.' };
  }

  const digitos = limpia.split('').map(Number);
  const verificadorReal = digitos[10];

  let suma = 0;

  for (let i = 0; i < 10; i++) {
    const factor = i % 2 === 0 ? 1 : 2; // 1,2,1,2,...
    let producto = digitos[i] * factor;
    if (producto > 9) {
      producto = producto - 9; // equivalente a sumar los dígitos
    }
    suma += producto;
  }

  const resto = suma % 10;
  const verificadorCalculado = (10 - resto) % 10;

  if (verificadorCalculado !== verificadorReal) {
    return { valida: false, mensaje: 'La cédula no es válida según el cálculo de módulo 10.' };
  }

  return { valida: true, mensaje: 'La cédula es válida.' };
}

// Endpoint de salud
app.get('/', (req, res) => {
  res.json({
    nombre: 'Servicio de Validación de Cédula',
    version: '1.0.0',
    descripcion: 'API para validar cédulas dominicanas usando módulo 10',
    rutas: [
      {
        metodo: 'POST',
        path: '/validar-cedula',
        descripcion: 'Valida una cédula enviada en el cuerpo de la petición'
      }
    ]
  });
});

// Endpoint principal de validación
app.post('/validar-cedula', (req, res) => {
  const { cedula } = req.body || {};

  if (!cedula) {
    return res.status(400).json({
      valida: false,
      mensaje: 'Debe enviar el campo "cedula" en el cuerpo (JSON).'
    });
  }

  const resultado = validarCedula(cedula);

  res.json({
    cedula,
    valida: resultado.valida,
    mensaje: resultado.mensaje
  });
});

// Exportamos para poder probar la función en otros archivos
module.exports = { app, validarCedula };

// Solo iniciar el servidor si este archivo es el punto de entrada
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor de validación de cédula escuchando en http://localhost:${PORT}`);
  });
}


