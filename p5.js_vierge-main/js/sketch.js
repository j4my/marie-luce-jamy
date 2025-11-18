let imgListe = [];

let compteur = 0;
let gomme = 0;
let imgMasque = [];
let size = 100

let x=[];
let y=[];

let newFeuille;

let pinceau;

function preload() {
  for (let i = 1; i < 8; i++) {
    //importer les images pinceaux
    imgListe[i - 1] = loadImage("images/brosse ("+ i +").png");
  }

  for (let i = 1; i < 13; i++) {
    //importer les images masque
    imgMasque[i - 1] = loadImage("images/masque/masque ("+ i +").png");
  }
}

function setup() {
  rectMode(CENTER)
  angleMode(DEGREES)
  imageMode(CENTER);
  createCanvas(windowWidth, windowHeight);
  for (let i = 0; i < imgListe.length; i++) {
    //redimensionner
    imgListe[i].resize(size, 0); //choisir la taille ici
  }

  for (let i = 0; i < imgMasque.length; i++) {
    //redimensionner
    imgMasque[i].resize(0, height); //choisir la taille ici
  }

  ////création d'un masque :
  newFeuille = createGraphics(width, height);
  newFeuille.background(255);
  newFeuille.blendMode(REMOVE);
  newFeuille.imageMode(CENTER);
  newFeuille.image(imgMasque[8], width / 2, height / 2);

  x=width/2
  y=height/2
}

let step=10
let tailleCercle=20

function draw() {
  
  // step = mouseX/50
  // tailleCercle=mouseY/30
  // x += random(step,-step)
  // y += random(step,-step)
  // circle(x,y,tailleCercle)
  
  // background(255)
  x = noise(200+frameCount*0.01)*width
  y = noise(frameCount*0.01)*height
  x2 = noise(200+(frameCount-10)*0.01)*width
  y2 = noise((frameCount-10)*0.01)*height
  image(imgListe[compteur],x,y,size,size)
  push()
  translate(x2,y2)
  rotate(frameCount)
  image(imgListe[compteur+1],0,0)
  pop()
  
  //   tint(255, 0, 0);
  image(imgListe[compteur], mouseX, mouseY, 100); //dessiner
  noTint();
  image(newFeuille, width / 2, height / 2);
  // push()
  // translate(300, 300)
  // rotate(-mouseX)
  // square(0,0,30)
  // pop()
}

function mousePressed() {
//  changer d'image au clic
   compteur += 1;
   if (compteur > imgListe.length - 1) {
     compteur = 0;
   }
}

function keyPressed() {

  if(key=='ArrowUp'){
    size += 100
  }

  if(key=='ArrowDown'){
    size -= 100
  }
  // / mode gomme ou dessin
  console.log(key)
  if(key=='Backspace'){
    if (gomme == 1) {
    gomme = 0;
    blendMode(BLEND);
  } else {
    gomme = 1;
    blendMode(REMOVE);
  }}
}

// function mouseWheel(event) {
//   if (event.delta > 0) {
//     taille+=10;
//   } else {
//     taille-=10;
//   }
// }