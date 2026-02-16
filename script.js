let gridWidth = getComputedStyle(document.documentElement).getPropertyValue('--grid-width'),
    accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-color'),
    inactiveColor = getComputedStyle(document.documentElement).getPropertyValue('--inactive-color'),
    sketchArea = document.getElementById('sketch-area'),
    size = 16,
    silder = document.getElementById('silder'),
    gridToggle = document.getElementById('grid-toggle'),
    gridLines = false,
    draw = false,
    clearSketch = document.getElementById('clear'),
    shadingToggle = document.getElementById('gradient'),
    shading = false,
    eraserToggle = document.getElementById('eraser'),
    erasing = false,
    penColorPicker = document.getElementById('pen-color'),
    penColor = '#000',
    colorPickerColor = penColorPicker.value,
    randomizingColors = false,
    radonColorToggle = document.getElementById('rainbow');


function CreateGrid() {
    let numberOfSquares = size * size;
    for (let i = 0; i < numberOfSquares; i++) {
        let square = document.createElement('div');
        if (gridLines) {
            square.style.width = square.style.height = ((parseInt(gridWidth) / size) - 2) + 'px';
            square.style.border = '1px solid whitesmoke';
        } else {
            square.style.width = square.style.height = ((parseInt(gridWidth) / size)) + 'px';
            square.style.border = 'none';
        }
        square.addEventListener("mousedown", (e) => setbgColor(e));
        square.addEventListener("mouseover", (e) => setbgColor(e));
        square.addEventListener("mouseup", (e) => setbgColor(e));
        square.addEventListener("dragstart", (e) => {
            e.preventDefault();
        });


        sketchArea.appendChild(square);
    }
}
function ClearGrid() {
    while (sketchArea.firstChild) {
        sketchArea.removeChild(sketchArea.firstChild);
    }
}
silder.addEventListener('input', () => {
    size = silder.value;
    silder.nextElementSibling.innerText = `${silder.value} x ${silder.value} (Rows x Columns)`;
    ClearGrid();
    CreateGrid();
});
function ToggleGrid() {
    gridLines = !gridLines;
    gridToggle.style.color = gridLines ? accentColor : inactiveColor;
    if (gridLines) {
        widthOrHeight = ((parseInt(gridWidth) / size) - 2) + 'px';
        sketchArea.childNodes.forEach((square) => {
            square.style.width = square.style.height = widthOrHeight;
            square.style.border = '1px solid whitesmoke';
        })
    } else {
        widthOrHeight = ((parseInt(gridWidth) / size)) + 'px';
        sketchArea.childNodes.forEach((square) => {
            square.style.width = square.style.height = widthOrHeight;
            square.style.border = 'none';
        })
    }
}
function setbgColor(e) {
    let currentShade = "0";
    let color = "";
    if (e.type === 'mousedown') {
        if (randomizingColors) penColor = createRandomColor();
        if (shading) {
            if (e.target.style.backgroundColor != "") {
                // e.target.style.backgroundColor returns an rgba string
                // it needs to be converted and broken into penColor and shadingPercentage(opacity)
                // eg. "rgba(0, 0, 0, 0.7)"
                penColor = convertRGBAToHexA(e.target.style.backgroundColor);
                color = e.target.style.backgroundColor;
                currentShade = color.substring((color.length - 4), (color.length - 1));
                penColor = penColor.substring(0, 7) + createShading(currentShade);
            }
            else penColor = penColor.substring(0, 7) + "1A";

        }
        e.target.style.backgroundColor = penColor;
        draw = true;
    } else if (e.type === 'mouseover' && draw) {
        if (randomizingColors) penColor = createRandomColor();
        if (shading) {
            if (e.target.style.backgroundColor != "") {
                penColor = convertRGBAToHexA(e.target.style.backgroundColor);
                color = e.target.style.backgroundColor;
                currentShade = color.substring((color.length - 4), (color.length - 1));
                penColor = penColor.substring(0, 7) + createShading(currentShade);
            }
            else penColor = penColor.substring(0, 7) + "1A";
        }
        e.target.style.backgroundColor = penColor;
    } else {
        draw = false;
    }
}
function ComfiremClear() {
    if (confirm('Are you sure you want to clear the grid?')) {
        clearSketchFunction();
    }
}
function clearSketchFunction() {
    ClearGrid();
    CreateGrid();
}
penColorPicker.addEventListener("input", (e) => {
    penColor = colorPickerColor = e.target.value;
    if (shading) toggleShading();
    if (randomizingColors) toggleUseOfRandomColors();
    if (erasing) toggleEraser();
})
function toggleEraser() {
    erasing = erasing ? false : true;
    if (erasing) {
        if (randomizingColors) toggleUseOfRandomColors();
        if (shading) toggleShading();
    }
    eraserToggle.style.color = erasing ? accentColor : inactiveColor;
    penColor = erasing ? "" : colorPickerColor;
}
function toggleUseOfRandomColors() {
    randomizingColors = randomizingColors ? false : true;
    if (randomizingColors && erasing) toggleEraser();
    radonColorToggle.style.color = randomizingColors ? accentColor : inactiveColor;
    penColor = !randomizingColors ? colorPickerColor : penColor;
}
function toggleShading() {
    shading = !shading;
    if (shading && erasing) toggleEraser();
    shadingToggle.style.color = shading ? accentColor : inactiveColor;
    penColor = !shading ? colorPickerColor : penColor;
}
function createRandomColor() {
    let newColor = "#";
    let possibleChars = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F"];
    for (let i = 0; i < 6; i++) {
        randomIndex = Math.floor(Math.random() * (possibleChars.length));
        newColor += possibleChars[randomIndex];
    }
    return newColor;
}
function convertRGBAToHexA(rgba, forceRemoveAlpha = false) {
    return "#" + rgba.replace(/^rgba?\(|\s+|\)$/g, '') // Get's rgba / rgb string values
        .split(',') // splits them at ","
        .filter((string, index) => !forceRemoveAlpha || index !== 3)
        .map(string => parseFloat(string)) // Converts to numbers
        .map((number, index) => index === 3 ? Math.round(number * 255) : number) // Converts alpha to 255 number
        .map(number => number.toString(16)) // Converts numbers to hex
        .map(string => string.length === 1 ? "0" + string : string) // Adds 0 when length of one number is 1
        .join("")
}
function createShading(currentShade) {
    let shadePercentage = currentShade * 100;
    if (shadePercentage < 100) shadePercentage += 10;

    shadeAmountHex = (Math.round((shadePercentage / 100) * 255)).toString(16);
    return (shadeAmountHex);
}
gridToggle.addEventListener('click', ToggleGrid);
clearSketch.addEventListener('click', ComfiremClear);
shadingToggle.addEventListener('click', toggleShading);
radonColorToggle.addEventListener('click', toggleUseOfRandomColors);
eraserToggle.addEventListener('click', toggleEraser);
CreateGrid();
