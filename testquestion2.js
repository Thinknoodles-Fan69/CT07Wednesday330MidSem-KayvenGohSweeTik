let ball, floor;


function setup() {

    new Canvas(600, 400);
    world.gravity.y = 10;

    floor = new Sprite();
    floor.x = 300;
    floor.y = 395;
    floor.width = 600;
    floor.height = 30;
    floor.color = "green";
    floor.collider = "static";
 

    
}


function draw() {

    background(250);    

    if (mouse.presses()) {
        ball = new Sprite();
        ball.x = mouseX;
        ball.y = mouseY;
        ball.diameter = 40;
        ball.color = "blue";   
        ball.mass = 2;
        ball.drag = 0.02;
        ball.bounciness = 0.5
        ball.collider = "dynamic";
    
    }
    

}
