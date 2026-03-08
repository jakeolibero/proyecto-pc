function cpu(){
document.getElementById("info").innerHTML="El procesador ejecuta instrucciones y controla el funcionamiento del sistema.";
}

function ram(){
document.getElementById("info").innerHTML="La memoria RAM permite que varios programas funcionen al mismo tiempo.";
}

function gpu(){
document.getElementById("info").innerHTML="La tarjeta gráfica genera imágenes y gráficos para videojuegos y diseño.";
}

function ssd(){
document.getElementById("info").innerHTML="Los SSD almacenan datos mucho más rápido que los discos duros.";
}

function step1(){
document.getElementById("armado").innerHTML="Paso 1: Instalar el procesador en la placa base.";
document.getElementById("imagenPaso").src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7";
}

function step2(){
document.getElementById("armado").innerHTML="Paso 2: Colocar la memoria RAM.";
document.getElementById("imagenPaso").src="https://images.unsplash.com/photo-1563206767-5b18f218e8de";
}

function step3(){
document.getElementById("armado").innerHTML="Paso 3: Instalar el SSD.";
document.getElementById("imagenPaso").src="https://images.unsplash.com/photo-1591799265444-d66432b91588";
}

function step4(){
document.getElementById("armado").innerHTML="Paso 4: Instalar la tarjeta gráfica.";
document.getElementById("imagenPaso").src="https://images.unsplash.com/photo-1591488320449-011701bb6704";
}

const ctx=document.getElementById('grafica');

new Chart(ctx,{
type:'bar',
data:{
labels:['CPU','GPU','RAM','SSD'],
datasets:[{
label:'Precio Promedio USD',
data:[350,800,120,150],
borderWidth:1
}]
},
options:{
scales:{y:{beginAtZero:true}}
}
});