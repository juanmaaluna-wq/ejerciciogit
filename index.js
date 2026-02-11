const boton = document.getElementById('miBoton');
const div = document.getElementById('miDiv');

function generarColorAleatorio() {
  const letras = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letras[Math.floor(Math.random() * 16)];
  }
  return color;
}

boton.addEventListener('click', function() {
    const colorAleatorio = generarColorAleatorio();
    div.style.backgroundColor = colorAleatorio;
});