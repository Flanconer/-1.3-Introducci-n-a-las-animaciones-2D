const canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

//Obtiene las dimensiones de la pantalla actual
const window_height = 400;
const window_width = 400;

//El canvas tiene las mismas dimensiones que la pantalla
canvas.height = window_height;
canvas.width = window_width;

canvas.style.background = "#ff8";

class Circle {
  constructor(x, y, radius, color, text, speed) {
    this.posX = x;
    this.posY = y;
    this.radius = radius;
    this.color = color;
    this.text = text;

    this.speed = speed;

    this.dx = 1 * this.speed;
    this.dy = 1 * this.speed;
  }

  draw(context) {
    context.beginPath();

    context.strokeStyle = this.color;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "20px Arial";
    context.fillText(this.text, this.posX, this.posY);

    context.lineWidth = 2;
    context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2, false);
    context.stroke();
    context.closePath();
  }

  update(context) {
    //context.clearRect(0, 0, window_width, window_height);

    this.draw(context);

    //Si el círculo supera el margen derecho entonces se mueve a la izquierda
    if (this.posX + this.radius > window_width) {
      this.dx = -this.dx;
    }

    //Si el círculo supera el margen izquierdo entonces se mueve a la derecha
    if (this.posX - this.radius < 0) {
      this.dx = -this.dx;
    }

    //Si el círculo supera el margen superior entonces se mueve hacia abajo
    if (this.posY - this.radius < 0) {
      this.dy = -this.dy;
    }

    //Si el círculo supera el margen inferior entonces se mueve hacia arriba
    if (this.posY + this.radius > window_height) {
      this.dy = -this.dy;
    }

    this.posX += this.dx;
    this.posY += this.dy;
  }
}

let arrayCircle = [];

// Generar 10 círculos aleatorios
for (let i = 0; i < 10; i++) {
  let randomRadius = Math.floor(Math.random() * 50 + 20); // radio entre 20 y 70
  let randomX = Math.random() * (window_width - 2 * randomRadius) + randomRadius;
  let randomY = Math.random() * (window_height - 2 * randomRadius) + randomRadius;
  let randomSpeed = Math.floor(Math.random() * 5 + 1); // velocidad entre 1 y 5

  // Crear círculo
  let miCirculo = new Circle(randomX, randomY, randomRadius, "blue", i + 1, randomSpeed);

  // Dirección aleatoria inicial (positivo o negativo)
  miCirculo.dx = (Math.random() < 0.5 ? -1 : 1) * miCirculo.speed;
  miCirculo.dy = (Math.random() < 0.5 ? -1 : 1) * miCirculo.speed;

  arrayCircle.push(miCirculo);
}

// Función de animación
let updateCircle = function () {
  requestAnimationFrame(updateCircle);

  // Limpiar canvas en cada frame
  ctx.clearRect(0, 0, window_width, window_height);

  // Actualizar y dibujar todos los círculos
  for (let i = 0; i < arrayCircle.length; i++) {
    arrayCircle[i].update(ctx);
  }
};
updateCircle();

