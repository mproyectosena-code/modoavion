* { margin:0; padding:0; box-sizing:border-box; scroll-behavior:smooth; }
* { font-family: apple_garamond , serif; }
@font-face {
  font-family: apple_garamond;
  src: url(fuentes/apple_garamond/AppleGaramond.ttf);
}
@font-face {
  font-family: cooper-black-five;
  src: url(fuentes/cooper-black-five/CooperFiveOpti-Black.otf);
}
body {cursor: url("imagenes/loguito.jpeg"),auto; background:#fff; color:#84B6CB; line-height:1.6; overflow-x:hidden; }
h1{color:rgb(97,145,150);font-size:40px; font-family: cooper-black-five;}
h2{color:rgb(97,145,150);font-size:50px;text-align: center;font-family: cooper-black-five}
h3{color:#000;font-size:25px; font-family: cooper-black-five; padding-bottom: 2em;}
p{color: #000;font-size:25px; line-height: 1; text-align: center; padding-top: 1em;}
img{max-width:100%; display:block; border-radius: 10px;}
a{text-decoration:none; color:inherit; font-size:30px;}
span{font-size:15px;font-family: cooper-black-five;}

header{
  position:fixed; top:0; width:100%;
  background:#ffffffee; backdrop-filter:blur(10px);
  display:flex; justify-content:space-between; align-items:center;
  padding:10px 20px; box-shadow:0 2px 10px rgba(0,0,0,.08); z-index:1000;
}
.logo img{height:45px;}
nav{display:flex; gap:18px;}
nav a{font-size:15px;font-family: cooper-black-five;}
.menu-toggle{display:none; font-size:22px; cursor:pointer; color:#000;}

#inicio{ text-align:center; padding-top: 65px; background:#000; }
#inicio video{ width: 100%; height: 100vh; display: block; object-fit: cover; background: #000; }
#inicio h1{max-width:850px; margin:0 auto 15px; font-size: 40px; line-height:1.3; font-weight:800;color:rgb(97,145,150);}
#inicio p{margin:0 auto 20px;font-size:25px;}
.video-wrapper { width: 100%; height: 500px; background: #000;position: relative; overflow: hidden;}
.video-wrapper video { width: 100%; height: 100%;object-fit: contain;display: block;}
.btn-sonido {position: absolute;bottom: 15px; left: 15px;padding: 8px 12px;border: none; border-radius: 20px; cursor: pointer; background: rgba(255,255,255,0.9);}

#ods{background:#fff; padding:60px 0; display:flex; flex-direction:column; align-items:center;}
.ods-intro{text-align:center; max-width:720px; padding:0 20px; margin-bottom:30px;}
.ods-intro h2{font-size:clamp(26px, 6vw, 38px);}
.ods-intro p{font-size:20px;}

.carrusel-ods{
  width:100%;
  overflow-x:auto;
  overflow-y:hidden;
  scrollbar-width:none;
  -webkit-overflow-scrolling:touch;
  scroll-snap-type:x mandatory;
  cursor:grab;
}
.carrusel-ods::-webkit-scrollbar{display:none;}
.carrusel-ods:active{cursor:grabbing}
.carrusel-track{
  display:flex;
  flex-wrap:nowrap;
  gap:14px;
  padding:20px;
  width:max-content;
  margin:0 auto;
  justify-content:flex-start;
}
.carta-ods{
  border-radius:20px;
  width:280px;
  min-width:280px;
  max-width:280px;
  min-height:310px;
  opacity:1;
  transform:none;
  transition:none;
  cursor:grab;
  padding:18px 16px;
  background:#F5B7B3;
  border:2px solid #F6DCD5;
  flex-shrink:0;
  scroll-snap-align:start;
  user-select:none;
}
.carta-ods.activa{
  width:280px;
  min-width:280px;
  max-width:280px;
  min-height:310px;
  opacity:1;
  transform:none;
  border:2px solid #F6DCD5;
  box-shadow:none;
}
.carta-ods h3{color:#fff; margin-top:14px; font-size:16px; font-weight:800; text-align:center;}

#seccion-transmedia{width:100%;background:#B3D9EB;display:flex;justify-content:center;border-radius:20px;font-family:system-ui,sans-serif;padding:30px 10px;}
#seccion-transmedia *{margin:0;padding:0;box-sizing:border-box}
#seccion-transmedia .envoltura{max-width:1300px;width:100%;text-align:center;background-color:#B3D9EB;}
#seccion-transmedia h1{color:rgb(97,145,150);font-size:38px;letter-spacing:4px;font-weight:900}
#seccion-transmedia h2{color:#111;font-size:18px;letter-spacing:5px}
#seccion-transmedia .subtitulo{color:#6b7280;font-size:10px;letter-spacing:3px;margin:10px 0 35px}
#seccion-transmedia .tarjeta{perspective:1200px;cursor:pointer;width:100%;min-height:380px}
#seccion-transmedia .interior{position:relative;width:100%;height:100%;min-height:380px;transition:transform .6s;transform-style:preserve-3d}
#seccion-transmedia .tarjeta.volteada .interior{transform:rotateY(180deg)}
#seccion-transmedia .frente,.reverso{position:absolute;inset:0;backface-visibility:hidden;border-radius:18px;padding:24px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;background:#fff;overflow:hidden;}
#seccion-transmedia .reverso{transform:rotateY(180deg)}
#seccion-transmedia .grande{width:60%;margin:0 auto 40px;height:auto;min-height:280px;}
#seccion-transmedia .grande .interior{min-height:280px;}
.imageninstagram {margin:0 auto 15px;height:180px;width:auto;max-width:100%;object-fit:contain;} 
.qr{margin:0 auto 15px;height:180px;width:auto;max-width:100%;object-fit:contain;} 
#seccion-transmedia .grande .frente,.grande .reverso{border:2px solid #111}
#seccion-transmedia .etiqueta{color:#111;font-weight:900;letter-spacing:2px;margin-bottom:12px;font-size:16px}
#seccion-transmedia .frente p{font-size:14px;line-height:1.6;color:#374151;max-width:88%}
#seccion-transmedia .cuadricula{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:100%}
#seccion-transmedia .cuadricula span{border:1.5px solid #111;border-radius:10px;padding:7px 4px;font-size:11px;font-weight:700;background:#f3f4f6;color:#111}
#seccion-transmedia .fila{display:grid;grid-template-columns:repeat(3,1fr);gap:30px;width:100%;align-items:stretch}
#seccion-transmedia .pequena .frente,.pequena .reverso{border:2px solid #111;background:#fff}
#seccion-transmedia .lista{display:flex;flex-direction:column;gap:8px;width:100%}
#seccion-transmedia .lista span{border:1.5px solid #111;border-radius:10px;padding:8px;font-size:12px;font-weight:700;color:#111;background:#f3f4f6}
#seccion-transmedia .centro-hub{margin-top:12px;color:#111;font-size:10px;font-weight:900;letter-spacing:1px}
#seccion-transmedia .frente small{color:#6b7280;font-weight:600}

@media(max-width:900px){
  #seccion-transmedia{padding:20px 10px;}
  #seccion-transmedia .envoltura{padding:0 5px;}
  #seccion-transmedia .grande{width:100%; height:auto; min-height:300px; margin-bottom:25px;}
  #seccion-transmedia .grande .interior{min-height:300px;}
  #seccion-transmedia .cuadricula{grid-template-columns:repeat(2,1fr)}
  #seccion-transmedia .fila{grid-template-columns:1fr;gap:25px}
  #seccion-transmedia .tarjeta{ min-height:340px; height:auto; }
  #seccion-transmedia .interior{ min-height:340px; height:auto; }
  #seccion-transmedia .frente,.reverso{ padding:18px 14px; }
  .imageninstagram, .qr{ height:150px; margin-bottom:10px; }
  #seccion-transmedia .frente p{font-size:13px; max-width:95%;}
}

#espacio-seguro{padding:60px 20px; background:#F6DCD5; text-align:center;}
#espacio-seguro .encabezado-muro{max-width:700px; margin:0 auto 20px;}
#espacio-seguro .encabezado-muro h1{letter-spacing:4px; margin-bottom:10px; font-size:32px; color:rgb(97,145,150);}
#espacio-seguro .contador-muro{color:rgb(97,145,150);}
#espacio-seguro .subtitulo-muro{color:#121212; font-size:25px; line-height:1.6;}
#espacio-seguro .muro{display:grid; grid-template-columns:repeat(10,70px); grid-auto-rows:70px; gap:8px; justify-content:center; padding:20px; max-width:900px; margin:0 auto;}
#espacio-seguro .ficha{width:70px; height:70px; border-radius:20px; border:none; cursor:pointer; font-size:32px; transition:.2s;}
#espacio-seguro .ficha.disponible{background:#1e1e1e; border:1px dashed #333;}
#espacio-seguro .ficha.disponible:hover{transform:scale(1.05);}
#espacio-seguro .ficha.sellada{animation:aparecer .4s ease;}
#espacio-seguro .modal-muro{display:none; position:fixed; inset:0; background:rgba(0,0,0,.6); z-index:2000; align-items:center; justify-content:center; padding:15px;}
#espacio-seguro .modal-muro.activo{display:flex;}
#espacio-seguro .modal-contenido-muro{background:rgb(97,145,150); padding:14px 16px 12px; border-radius:20px; max-width:560px; width:94%; position:relative; color:#5a23c8; display:flex; flex-direction:column; gap:6px;}
#espacio-seguro .modal-contenido-muro p, #espacio-seguro .modal-contenido-muro h3{padding:0; margin:0; line-height:1.2; font-size:16px;}
#espacio-seguro .modal-contenido-muro h3{font-size:20px; margin-bottom:2px;}
#espacio-seguro .cerrar-muro{position:absolute; top:10px; right:15px; background:none; border:none; color:white; font-size:28px; cursor:pointer;}
#espacio-seguro #textoPensamiento{width:100%; height:65px; background:#fff; border:1px solid #333; border-radius:12px; padding:8px 10px; color:#000; resize:none; font-size:16px; margin:0;}
#espacio-seguro .contador-caracteres{text-align:right; font-size:12px; color:#fff; margin:0; line-height:1;}
#espacio-seguro .fila-selectores{display:flex; flex-direction:row; gap:14px; width:100%;}
#espacio-seguro .col-selectores{flex:1; display:flex; flex-direction:column; gap:6px; align-items:center;}
#espacio-seguro .col-selectores p{font-size:14px; line-height:1.2; text-align:center;}
#espacio-seguro .selector-colores{display:flex; gap:6px; flex-wrap:wrap; justify-content:center; margin:0;}
#espacio-seguro .selector-emojis{display:flex; gap:6px; flex-wrap:wrap; justify-content:center; margin:0;}
#espacio-seguro .color-opcion{width:32px; height:32px; border-radius:50%; cursor:pointer; border:3px solid transparent;}
#espacio-seguro .color-opcion.seleccionado{border-color:white; transform:scale(1.1);}
#espacio-seguro .emoji-opcion{
  width:auto; min-width:48px; min-height:48px; padding:6px 8px;
  background:#2a2a2a; border-radius:12px; 
  display:flex; flex-direction:column; align-items:center; justify-content:center;
  cursor:pointer; border:2px solid transparent; transition:.2s;
}
#espacio-seguro .emoji-opcion .emoji{font-size:20px;}
#espacio-seguro .emoji-opcion .palabra{ display:none; font-size:9px; font-weight:800; margin-top:4px; background:#fff; color:#000; padding:2px 6px; border-radius:10px;text-transform:uppercase;font-family: cooper-black-five;
}
#espacio-seguro .emoji-opcion.seleccionado{
  border-color:#B3D9EB; transform:scale(1.1); background:#fff;
}
#espacio-seguro .emoji-opcion.seleccionado .palabra{
  display:block;
}
#espacio-seguro .emoji-opcion.seleccionado .emoji{
  font-size:24px;
}
#espacio-seguro .ficha-previa{width:52px; height:52px; border-radius:8px; display:grid; place-items:center; margin:2px auto; font-size:22px;}
#espacio-seguro .boton-sellar, #espacio-seguro .boton-cerrar-lectura{width:100%; padding:10px; border-radius:30px; border:none; background:#B3D9EB; color:#121212; font-weight:bold; font-size:15px; cursor:pointer; margin-top:4px;}
#espacio-seguro .pensamiento-mostrado{background:#fff; padding:20px; border-radius:8px; color:#000; line-height:1.6; margin:15px 0;}
#espacio-seguro .reacciones{display:flex; flex-direction:column; gap:8px; align-items:center;}
#espacio-seguro .boton-reaccion{background:#fff; border:none; color:#000; padding:8px 14px; border-radius:8px; cursor:pointer;}
#footer{font-size:30px;background-color: #84B6CB;}

#mercha { background:#B3D9EB; padding: 60px 20px; overflow: hidden; }
.mercha-titulo { text-align: center; margin-bottom: 30px; }
.mercha-titulo h2 { font-size: 55px; font-weight: 900; color: #fff; letter-spacing: 2px; margin: 0; line-height: 1; }
.mercha-titulo p { color: #000; margin-top: 8px; font-size: 14px; }
.mercha-container { display: flex;flex-direction: row;flex-wrap: wrap;justify-content:space-around;align-items:center; gap: 20px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 20px 10px 40px; -webkit-overflow-scrolling: touch;scrollbar-width: none;background-color: #B3D9EB;}
.mercha-container::-webkit-scrollbar { display: none; }
.mercha-card { position: relative; min-width: 280px; max-width: 280px; background: transparent; border-radius: 12px; overflow: hidden; scroll-snap-align: start; flex-shrink: 0; }
.mercha-card h3 { margin: 0; font-size: 20px; color: #ffffff; letter-spacing: 2px; padding: 0; }
.mercha-card p { margin: 0; }
.mercha-fotos { position: relative; width: 100%; height: 380px; overflow: hidden; }
.mercha-fotos img { width: 100%; height: 380px; object-fit: cover; position: absolute; top: 0; left: 0; transition: opacity 0.4s; border-radius: 0; }
.mercha-fotos .foto-detras { opacity: 0; }
.mercha-card:hover .foto-frente { opacity: 0; }
.mercha-card:hover .foto-detras { opacity: 1; }
.mercha-card .info { position: absolute; bottom: 0; left: 0; width: 100%; padding: 40px 15px 15px; text-align: left; background: linear-gradient(to top, rgba(0,0,0,0.65), transparent); z-index: 2; }
.mercha-boton { text-align: center; margin-top: 50px; }
.mercha-boton a { background: #619196; color: #fff; padding: 14px 28px; border-radius:8px; text-decoration: none; font-weight: bold; font-size: 14px; letter-spacing: 1px; display: inline-block; }

.contacto-grid{
background: #FFFFFF; padding: 60px 0; display: flex; flex-direction: row; flex-wrap: nowrap; align-content: space-between; justify-content: space-around; align-items: center;}
.lensproduction {
  width: 120px;
}
.fa-brands, .fa-solid, .fa-regular {
  font-family: "Font Awesome 6 Brands", "Font Awesome 6 Free" !important;
  font-weight: 900 !important;
}
.contacto-grid article {
  text-align: center;padding: 20px; display: flex; flex-direction: column;align-items: center;gap: 8px;
}
.contacto-grid article i { display: block; margin-bottom: 5px;}

.conoce-productora{
  max-width:900px;
  margin:25px auto;
  padding:0 20px;
}
.conoce-productora a{
  position:relative;
  display:block;
  border-radius:20px;
  overflow:hidden;
  background:#000;
}
.conoce-productora img{
  width:100%;
  height:auto;
  object-fit:contain;
  object-position:top center;
  display:block;
  border-radius:20px;
}
.conoce-productora .info-productora{
  position:absolute;
  bottom:0; left:0; width:100%;
  padding:50px 20px 20px;
  text-align:center;
  background:linear-gradient(to top, rgba(0,0,0,.7), transparent);
}
.conoce-productora .info-productora h3{
  color:#fff; font-size:28px; padding:0; margin:0; letter-spacing:2px;
}
.conoce-productora .info-productora p{
  color:#fff; font-size:16px; padding:5px 0 0; margin:0;
}

@keyframes aparecer{from{transform:scale(0);} to{transform:scale(1);}}

@media(max-width:768px){
  header{padding:12px 16px;}
  .logo img{height:38px;}
  nav{position:absolute; top:100%; left:0; width:100%; background:#fff; flex-direction:column; padding:20px; box-shadow:0 10px 20px rgba(0,0,0,.1); transform:translateY(-150%); transition:.3s; opacity:0; pointer-events:none;}
  nav.activo{transform:translateY(0); opacity:1; pointer-events:all;}
  .menu-toggle{display:block;}
  #inicio{padding-top:60px;}
  #inicio video{ height:auto; max-height:80vh; object-fit:contain; }
  .carrusel-ods{ padding:0 16px !important; }
  .carrusel-track{ padding:10px 0 !important; gap:12px !important; }
  .carta-ods{
    width:235px !important;
    min-width:235px !important;
    max-width:235px !important;
    min-height:290px !important;
    height:290px !important;
    padding:12px 10px !important;
  }
  .carta-ods.activa{
    width:235px !important;
    min-width:235px !important;
    max-width:235px !important;
    height:290px !important;
  }
  .carta-ods img{ height:100px !important; object-fit:cover; }
  .carta-ods h3{ font-size:14px !important; padding-bottom:5px !important; }
  .carta-ods p{ font-size:14px !important; line-height:1.3 !important; padding-top:5px !important; }
  .contacto-grid{
    display:flex !important;
    flex-direction:column !important;
    flex-wrap:nowrap !important;
    align-items:center !important;
    justify-content:center !important;
    gap:15px !important;
    padding:30px 15px !important;
  }
  .contacto-grid article{
    width:100% !important;
    max-width:320px !important;
    padding:12px 10px !important;
  }
  .contacto-grid article a{
    font-size:16px !important;
    word-break:break-all;
    text-align:center;
  }
  #espacio-seguro .muro{grid-template-columns:repeat(5,60px); grid-auto-rows:60px;}
  #espacio-seguro .ficha{width:60px; height:60px;}
  #espacio-seguro .modal-muro{padding:10px;}
  #espacio-seguro .modal-contenido-muro{max-width:94vw; width:94vw; padding:12px; gap:5px;}
  #espacio-seguro .fila-selectores{flex-direction:row; gap:10px;}
  #espacio-seguro #textoPensamiento{height:60px; font-size:14px;}
  #espacio-seguro .emoji-opcion{min-width:40px; min-height:40px;}
  #espacio-seguro .emoji-opcion .emoji{font-size:18px;}
  #espacio-seguro .color-opcion{width:28px; height:28px;}
  #espacio-seguro .boton-sellar{padding:10px; font-size:14px;}
  .conoce-productora img{height:auto;}
  .conoce-productora .info-productora h3{font-size:22px;}
}

@media(max-width:480px){
  #espacio-seguro .muro{grid-template-columns:repeat(4,55px); grid-auto-rows:55px;}
}

@media(min-width:769px){
  .conoce-productora a{
    overflow:visible !important;
  }
  .conoce-productora img{
    width:100% !important;
    height:auto !important;
    max-height:none !important;
    object-fit:contain !important;
    object-position:top center !important;
  }
}

@media (max-width: 768px){
  #mercha{
    padding: 40px 10px;
  }
  .mercha-titulo{
    margin-bottom: 15px;
    padding: 0 10px;
  }
  .mercha-titulo h2{
    font-size: 26px !important;
    letter-spacing: 1px;
    line-height: 1.1;
  }
  .mercha-titulo p{
    font-size: 13px !important;
  }
  .mercha-container{
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;
    padding: 10px 5px 20px;
    overflow-x: visible;
  }
  .mercha-card{
    min-width: 0;
    max-width: none;
    width: calc(50% - 10px);
    flex: 0 0 calc(50% - 10px);
  }
  .mercha-fotos{
    height: 220px;
  }
  .mercha-fotos img{
    height: 220px;
  }
  .mercha-card h3{
    font-size: 14px;
    letter-spacing: 1px;
  }
  .mercha-card .info{
    padding: 25px 8px 10px;
  }
  .mercha-card .info p{
    font-size: 14px;
  }
  .mercha-boton{
    margin-top: 20px;
  }
}

@media (max-width: 480px){
  .mercha-titulo h2{
    font-size: 22px !important;
  }
  .mercha-fotos{
    height: 190px;
  }
  .mercha-fotos img{
    height: 190px;
  }
  .mercha-card h3{
    font-size: 13px;
  }
}

/* ===== ANIMACION DE ENTRADA - MODO AVION ===== */
#intro-video {
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  width: 100vw; height: 100dvh;
  background: white;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  z-index: 9999;
  border: none;
}
#intro-video video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: white;
  border: none;
  outline: none;
  border-radius: 0;
  display: block;
}
#intro-video.oculto {
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.5s ease;
  pointer-events: none;
}
/* BOTON DESPEGAR - ovaladito como la foto */
#btnDespegar{
  position: absolute;
  bottom: 10%;
  left: 50%;
  transform: translateX(-50%);
  padding: 14px 48px;
  font-size: 18px;
  font-family: cooper-black-five;
  letter-spacing: 2px;
  color: #619196;
  background: white;
  border: 2px solid #619196;
  border-radius: 50px;
  cursor: pointer;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.6s;
  z-index: 10;
}
#btnDespegar.mostrar{
  opacity: 1;
  pointer-events: auto;
}
