let imgListe = [];

let compteur = 0;
let gomme = 0;
let imgMasque = [];
let taille = 200

let x=[];
let y=[];

let newFeuille;

let pinceau;

function preload() {
  for (let i = 1; i < 5; i++) {
    //importer les images pinceaux
    imgListe[i - 1] = loadImage("images/millepatte/mp ("+ i +").png");
  }

}

function setup() {
    angleMode(DEGREES)
  imageMode(CENTER);
  createCanvas(windowWidth, windowHeight);
  for (let i = 0; i < imgListe.length; i++) {
    //redimensionner
    imgListe[i].resize(200, 0); //choisir la taille ici
  }

  x=width/2
  y=height/2
}

let step=10
let tailleCercle=20

function draw() {
  //   tint(255, 0, 0);
  // image(imgListe[compteur], mouseX, mouseY, taille); //dessiner
  // noTint();
  // image(newFeuille, width / 2, height / 2);

  // step = mouseX/50
  // tailleCercle=mouseY/30
  // x += random(step,-step)
  // y += random(step,-step)
  // circle(x,y,tailleCercle)
  background(255)
  x = noise(200+frameCount*0.01)*width
  y = noise(frameCount*0.01)*height
  x2 = noise(200+(frameCount-5)*0.01)*width
  y2 = noise((frameCount-5)*0.01)*height
  x3 = noise(200+(frameCount-10)*0.01)*width
  y3 = noise((frameCount-10)*0.01)*height
  x4 = noise(200+(frameCount-15)*0.01)*width
  y4 = noise((frameCount-15)*0.01)*height
  x5 = noise(200+(frameCount-20)*0.01)*width
  y5 = noise((frameCount-20)*0.01)*height
  x6 = noise(200+(frameCount-25)*0.01)*width
  y6 = noise((frameCount-25)*0.01)*height
  
//   let r1= 0
//   let r2= 0
//   let r3= 0
//   let r4= 0
//   let r5= 0
//   let r6= 0
//   r1 = random(frameCount/10,-frameCount/10)
//   r2 = random((frameCount-5)/10,-frameCount/10)
//   r3 = random((frameCount-10)/10,-frameCount/10)
//   r4 = random((frameCount-15)/10,-frameCount/10)
//   r5 = random((frameCount-20)/10,-frameCount/10)
//   r6 = random((frameCount-25)/10,-frameCount/10)
  push()
  translate(x,y)
  rotate(random(frameCount/10,-frameCount/10))
  image(imgListe[compteur+1],0,0)
  pop()
  push()
  translate(x2,y2)
  rotate(random((frameCount-5)/10,-frameCount/10))
//   translate(x2,y2)
//   rotate(frameCount-5)
  image(imgListe[compteur],0,0)
  pop()
  push()
  translate(x3,y3)
  rotate(random((frameCount-10)/10,-frameCount/10))
//   translate(x2,y2)
//   rotate(frameCount-5)
  image(imgListe[compteur],0,0)
  pop()
  push()
  translate(x4,y4)
  rotate(random((frameCount-15)/10,-frameCount/10))
//   translate(x2,y2)
//   rotate(frameCount-5)
  image(imgListe[compteur],0,0)
  pop()
  push()
  translate(x5,y5)
  rotate(random((frameCount-20)/10,-frameCount/10))
//   translate(x2,y2)
//   rotate(frameCount-5)
  image(imgListe[compteur],0,0)
  pop()
    push()
    translate(x6,y6)
    rotate(random((frameCount-25)/10,-frameCount/10))
    imgListe[compteur+3].resize(500, 0); 
  image(imgListe[compteur+3],0,0)
  pop()

//   circle(x2,y2,30)
//   circle(x3,y3,30)
//   circle(x4,y4,30)
//   circle(x5,y5,30)
//   circle(x6,y6,30)
}
