document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  // Obtener los valores del formulario
  const nombre = document.getElementById('nombre').value.trim();
  const apellido = document.getElementById('apellido').value.trim();
  const telefono = document.getElementById('telefono').value.trim();
  const email = document.getElementById('email').value.trim();
  const direccion = document.getElementById('direccion').value.trim();

  // Generar texto vCard
  const vcard = `
BEGIN:VCARD
VERSION:3.0
N:${apellido};${nombre}
FN:${nombre} ${apellido}
TEL;TYPE=CELL:${telefono}
EMAIL:${email}
ADR;TYPE=HOME:;;${direccion}
END:VCARD
`.trim();

  // Mostrar contenedor QR
  document.getElementById('qrContainer').classList.remove('hidden');

  // Limpiar QR anterior
  document.getElementById('qrcode').innerHTML = "";

  // Generar QR
  new QRCode(document.getElementById('qrcode'), {
    text: vcard,
    width: 200,
    height: 200
  });
});
