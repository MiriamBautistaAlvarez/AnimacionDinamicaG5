function Tarjeta () {
  this.x = 0;
  this.y = 0;
  this.color = "#ffff00";
  this.rotation = 0;
  this.scaleX = 1;
  this.scaleY = 1;
  this.pelota = new Image();
  this.pelota.src = "tarjeta-texto-v.png";
  this.radius = this.pelota.width / 2;
}

Tarjeta.prototype.draw = function (context) {
  context.save();
  context.translate(this.x, this.y);
  context.rotate(this.rotation);
  context.scale(this.scaleX, this.scaleY);
  
  context.drawImage(this.pelota, -this.pelota.width / 2, -this.pelota.height / 2, this.pelota.width, this.pelota.height);
  context.restore();
};
