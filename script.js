let player;
let cursors;

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  backgroundColor: "#b281b5",
  scene: {
    preload: preload,
    create: create,
    update: update
  }
};
const game = new Phaser.Game(config);

function preload() {
  this.load.image("background", "assets/bg.png");
  this.load.image("pet", "assets/hippo.gif");
};

function create() {
  const width = this.sys.game.config.width;
  const height = this.sys.game.config.height;
  this.add.image(width / 2, height / 2, "background");

  player = this.add.image(400, 300, "pet");
  player.setDisplaySize(64, 64);
  
  cursors = this.input.keyboard.createCursorKeys();
};

function update()  {
  const speed = 3;
  if (cursors.left.isDown) {
    player.x -= speed;
  } else if (cursors.right.isDown) {
   player.x += speed;
  }

  if (cursors.up.isDown) {
    player.y -= speed;
  } else if (cursors.down.isDown) {
    player.y += speed;
  };
}