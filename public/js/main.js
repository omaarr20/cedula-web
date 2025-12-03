const input = document.getElementById('cedula-input');
const btn = document.getElementById('validar-btn');
const status = document.getElementById('status');

async function validar() {
  const cedula = input.value.trim();
  status.className = 'status';
  status.style.display = 'none';

  if (!cedula) {
    status.textContent = 'Por favor escriba una cédula.';
    status.classList.add('error');
    status.style.display = 'block';
    return;
  }

  try {
    const res = await fetch('/validar-cedula', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cedula })
    });

    const data = await res.json();

    if (data.valida) {
      status.textContent = data.mensaje || 'Cédula válida.';
      status.classList.add('ok');
    } else {
      status.textContent = data.mensaje || 'Cédula inválida.';
      status.classList.add('error');
    }
    status.style.display = 'block';
  } catch (err) {
    console.error(err);
    status.textContent = 'Error al conectarse con el servidor.';
    status.classList.add('error');
    status.style.display = 'block';
  }
}

btn.addEventListener('click', validar);
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') validar();
});

