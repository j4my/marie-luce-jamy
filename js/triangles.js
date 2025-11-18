let triangles = []

function setup() {
  createCanvas(windowWidth, windowHeight)
  noStroke()
  background(255)
}

function draw() {
  // background(30, 30, 30, 40)

  for (let t of triangles) {
    push()
    translate(t.x, t.y)
    rotate(t.a)
    fill(255)
    triangle(-5, 8, 5, 8, 0, -8)
    pop()
  }
}

function mousePressed() {
  triangles = []

  let mx = mouseX
  let my = mouseY

  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      let angle = random(TWO_PI)
      let dist = random(50, 200)

      // position du triangle autour de la souris
      let x = mx + cos(angle) * dist
      let y = my + sin(angle) * dist

      // orientation vers la souris
      let a = atan2(my - y, mx - x) + HALF_PI

      // on stocke juste la position + l’angle
      triangles.push({ x, y, a })
    }, i * 5)
  }
}
