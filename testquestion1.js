let ball;


function setup() {

    new Canvas(600, 400);
    world.gravity.y = 10;

 

    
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
