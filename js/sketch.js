let imgListe = [];
// let sourisList = [];
let compteur = 0;
let gomme = 0;
let imgMasque = [];
let size = 100
// let millepatteList = [];
let cristauxList = [];

let x=[];
let y=[];

let newFeuille;

let pinceau;

function preload() {
  for (let i = 1; i < 18; i++) {
    //importer les images pinceaux
    imgListe[i - 1] = loadImage("images/brosse ("+ i +").png");
  }

  for (let i = 1; i < 13; i++) {
    //importer les images masque
    imgMasque[i - 1] = loadImage("images/masque/masque ("+ i +").png");
  }

  for (let i = 1; i < 7; i++) {
    //importer les images masque
    cristauxList[i - 1] = loadImage("images/cristaux/triangle ("+ i +").png");
  }

  // for (let i = 1; i < 6; i++) {
  //   sourisList[i - 1] = loadImage("images/souris/souris ("+ i +").png");
  // }

  // for (let i = 1; i < 4; i++) {
  //   sourisList[i - 1] = loadImage("images/millepatte/mp ("+ i +").png");
  // }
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

  for (let i = 0; i < cristauxList.length; i++) {
    //redimensionner
    cristauxList[i].resize(0, 200); //choisir la taille ici
  }

  // for (let i = 0; i < sourisList.length; i++) {
  //   //redimensionner
  //   sourisList[i].resize(0, height); //choisir la taille ici
  // }

  // for (let i = 0; i < millepatteList.length; i++) {
  //   //redimensionner
  //   millepatteList[i].resize(0, 20); //choisir la taille ici
  // }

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
let effacer=1
let vitesse = 60

function draw() {
  // step = mouseX/50
  // tailleCercle=mouseY/30
  // x += random(step,-step)
  // y += random(step,-step)
  // circle(x,y,tailleCercle)
  
  // background(255)
  // x2 = noise(200+(frameCount-10)*0.01)*width
  // y2 = noise((frameCount-10)*0.01)*height
  // image(imgListe[compteur],x,y,size,size)
  // push()
  // translate(x2,y2)
  // rotate(frameCount)
  // blendMode(REMOVE)
  // image(imgListe[compteur+1],0,0)
  // pop()
  
  effacer = int(random(1,10))
  // console.log(effacer)
  if (effacer==1){
    blendMode(BLEND)
  } else if (effacer==2){
    blendMode(DARKEST)
  } else if (effacer==3){
    blendMode(LIGHTEST)
  } else if (effacer==4){
    blendMode(EXCLUSION)
  } else if (effacer==5){
    blendMode(OVERLAY)
  } else if (effacer==6){
    blendMode(SOFT_LIGHT)
  } else if (effacer==7){
    blendMode(SCREEN)
  } else if (effacer==8){
    blendMode(DODGE)
  } else if (effacer==9){
    blendMode(ADD)
  }
  // } else {
    // blendMode(REMOVE)
    console.log(mouseX)
    x = noise(200+frameCount*0.5)*width
    y = noise(frameCount*0.5)*height
    // frameRate(vitesse)
    frameRate(1+mouseX/35)
    // size=100
    tint(y/5, y/10, x/10);
    for (let i = 0; i<10;i++) {
      // let img = random(imgListe).get()
      // img.resize(size-i*5,0)
      image(random(imgListe), x, y,size-i*x/50,size-i*x/50); //dessiner
    }
    
  // push()
  // translate(300, 300)
  // rotate(-mouseX)
  // square(0,0,30)
  // pop()
  
  //   tint(255, 0, 0);
  // image(imgListe[compteur], mouseX, mouseY, taille); //dessiner
  // noTint();
  // image(newFeuille, width / 2, height / 2);
  
  // step = mouseX/50
  // tailleCercle=mouseY/30
  // x += random(step,-step)
  // y += random(step,-step)
  // circle(x,y,tailleCercle)
  x7 = noise(200+frameCount*0.01)*width
  y7 = noise(frameCount*0.01)*height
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
  
  blendMode(BLEND)
  noStroke()
  fill(255,255,255,30)
  push()
  translate(x7,y7)
  rotate(random(frameCount/10,-frameCount/10))
  square(20,5,10)
  pop()
  push()
  translate(x2,y2)
  rotate(random((frameCount-5)/10,-frameCount/10))
  //   translate(x2,y2)
  //   rotate(frameCount-5)
  square(20,5,10)
  pop()
  push()
  translate(x3,y3)
  rotate(random((frameCount-10)/10,-frameCount/10))
  //   translate(x2,y2)
  //   rotate(frameCount-5)
  square(20,5,10)
  pop()
  push()
  translate(x4,y4)
  rotate(random((frameCount-15)/10,-frameCount/10))
  //   translate(x2,y2)
  //   rotate(frameCount-5)
  square(20,5,10)
  pop()
  push()
  translate(x5,y5)
  rotate(random((frameCount-20)/10,-frameCount/10))
  //   translate(x2,y2)
  //   rotate(frameCount-5)
  square(20,5,10)
  pop()
  push()
  translate(x6,y6)
  rotate(random((frameCount-25)/10,-frameCount/10))
  square(20,5,10)
  pop()
  
  blendMode(BLEND)
  noTint();
  image(newFeuille, width / 2, height / 2);
}



function mousePressed() {
  //  changer d'image au clic
  //  compteur += 1;
  //  if (compteur > imgListe.length - 1) {
    //    compteur = 0;
    //  }

  // image(sourisList[2], mouseX,mouseY,50)
  for (let i = 0; i<random(30,50);i++){
  console.log(i)
  tint(214-i*10, 243-i*10, 255-i*10)
  image(cristauxList[2],mouseX+i*10,mouseY+i*10,100+i*10,100+i*10)
  translate(mouseX,mouseY)
  rotate(i*5)

  }
} 

function keyPressed() {

  if(key=='ArrowUp'){
    size += 10
  }

  if(key=='ArrowDown'){
    size -= 10
  }
}
//   // / mode gomme ou dessin
//   console.log(key)
//   if(key=='Backspace'){
//     if (gomme == 1) {
//     gomme = 0;
//     blendMode(BLEND);
//   } else {
//     gomme = 1;
//     blendMode(REMOVE);
//   }}
// }


// function mouseWheel(event) {
// //   if (event.delta > 0) {
// //     taille+=10;
// //   } else {
// //     taille-=10;
// //   }
// if (vitesse<61){
//   if (vitesse>0){
//     if (event.delta > 0) {
//       vitesse+=1;
//     } else {
//       vitesse-=1;
//   }}}
// console.log(vitesse)
// }