var inputCanvas = document.getElementById('inputPlane');
var canvasLeft = inputCanvas.offsetLeft;
var canvasTop = inputCanvas.offsetTop;
var canvasMidWidth = (inputCanvas.clientWidth)/2;
var canvasMidHeight = (inputCanvas.clientHeight)/2;
var ctx = inputCanvas.getContext('2d');
ctx.translate(canvasMidWidth, canvasMidHeight);
var prevX, prevY;
var prevXO, prevYO;
var clicked;

ctx.beginPath();
ctx.arc(0,0,1,0,2*Math.PI);
ctx.fill();
ctx.moveTo(0, canvasMidHeight);
ctx.lineTo(0, -canvasMidHeight);
ctx.moveTo(-canvasMidWidth, 0);
ctx.lineTo(canvasMidWidth, 0);
ctx.stroke();

var outputCanvas = document.getElementById('outputPlane');
var outputCanvasLeft = outputCanvas.offsetLeft;
var outputCanvasTop = outputCanvas.offsetTop;
var outputCanvasMidWidth = outputCanvas.clientWidth/2;
var outputCanvasMidHeight = outputCanvas.clientHeight/2;
var octx = outputCanvas.getContext('2d');
octx.translate(outputCanvasMidWidth, outputCanvasMidHeight);

octx.beginPath();
octx.arc(0,0,1,0,2*Math.PI);
octx.fill();
octx.moveTo(0, outputCanvasMidHeight);
octx.lineTo(0, -outputCanvasMidHeight);
octx.moveTo(-outputCanvasMidWidth, 0);
octx.lineTo(outputCanvasMidWidth, 0);
octx.stroke();

function f(x, y) {
    var X = Math.sin(x/10)*y;
    var Y = Math.sin(y/10)*x;
    return [X, Y];
}

function start() {
    clicked = true;
    var click = window.event;
    var x = click.clientX - canvasLeft - canvasMidWidth;
    var y = click.clientY - canvasTop - canvasMidHeight;
    var output = f(x, y);
    prevXO = output[0];
    prevYO = output[1];
    prevX = x;
    prevY = y;
}

function draw() {
    if (clicked) {
        var click = window.event;
        var x = click.clientX - canvasLeft - canvasMidWidth;
        var y = click.clientY - canvasTop - canvasMidHeight;
        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(x, y);
        ctx.stroke();
        var output = f(x, y);
        octx.beginPath();
        octx.moveTo(prevXO, prevYO);
        octx.lineTo(output[0], output[1]);
        octx.stroke();
        prevX = x;
        prevY = y;
        prevXO = output[0];
        prevYO = output[1];
    }
}

function stop() {
    clicked = false;
}