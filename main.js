let cells = [];
let currcolor = "black";
let currtool = "pen";
let drawing = false;
let prevx = null, prevy = null; //coordinates

let lastDarkX = null;
let lastDarkY = null;

const container = document.getElementById("container");
let gridWidth, gridHeight; 

//mouseup
document.addEventListener("mouseup", () => {
    drawing = false;
    prevx = null;
    prevy = null;
});

//mousemove
document.addEventListener("mousemove", (e) => {
    if (!drawing) return;

        const rect = container.getBoundingClientRect();
        const x = Math.floor((e.clientX - rect.left) / (rect.width / gridWidth));
        const y = Math.floor((e.clientY - rect.top) / (rect.height / gridHeight));

        const points = bresenhams(prevx, prevy, x, y);

        for (let p of points) {
            if (
                p.x < 0 || p.x >= gridWidth ||
                p.y < 0 || p.y >= gridHeight
            ) continue;

            drawPixel(p.x, p.y);
        }
        prevx = x;
        prevy = y;
});

function drawPixel(x, y) {
    if (currtool == "pen") {
        const cell = cells[y][x];

        if (currcolor == "eraser") {
            cell.style.background = "white";
            cell.dataset.color = "empty";
            cell.style.opacity = 1;
            cell.dataset.dark = 0;
            delete cell.dataset.painted;
        }
        else if (currcolor == "rainbow") {
            if (cell.dataset.color !== "rainbow") {
                cell.style.background = getRandomColor();
            }
            cell.dataset.color = "rainbow";
            cell.dataset.painted = "true";

            cell.dataset.dark = 1;
            cell.style.opacity = 1;
        }
        else {
            cell.style.background = currcolor;
            cell.dataset.color = currcolor;
            cell.dataset.painted = "true";

            cell.dataset.dark = 1;
            cell.style.opacity = 1;
        }
    } else if (currtool == "dark") {
       if (x === lastDarkX && y === lastDarkY) return;

        lastDarkX = x;
        lastDarkY = y;

        const cell = cells[y][x];
        
        if (currcolor === "eraser") {
            if (cell.style.opacity > 0) {
                cell.style.opacity -= 0.1;
            }

            let level = Number(cell.dataset.dark ?? 1);
            level -= 0.1;
            level = Math.min(level, 1);

            cell.dataset.dark = level;
            cell.style.opacity = level;
            
            if (level <= 0) {
                cell.style.background = "white";
                cell.dataset.color = "empty";
                cell.dataset.dark = 0;
                cell.style.opacity = 1;
                delete cell.dataset.painted;
            }
        }
        else if (currcolor === "rainbow") {
            if (cell.dataset.color != "rainbow") {
                cell.style.background = getRandomColor();    
            }

            let level = Number(cell.dataset.dark ?? 0);
            level += 0.1;
            level = Math.min(level, 1);

            cell.dataset.dark = level;
            cell.style.opacity = level;
            
            cell.dataset.color = "rainbow";
            cell.dataset.painted = "true";
        }
        else {
            cell.style.background = currcolor;

            let level = Number(cell.dataset.dark ?? 0);
            level += 0.1;
            level = Math.min(level, 1);

            cell.dataset.dark = level;
            cell.style.opacity = level;

            cell.dataset.color = currcolor;
            cell.dataset.painted = "true"; //painted
        }
    }
}

//draw grid
function grid(height, width) {
    gridWidth = height;
    gridHeight = width;

    for (let i = 0; i < width; i++) {
        
        let row = document.createElement("div");
        cells[i] = [];

        row.style.display = "flex";
        row.style.flex = "1";

        document.getElementById("container").appendChild(row);

        for (let j = 0; j < height; j++) {
            
            let column = document.createElement("div");
            cells[i][j] = column;

            column.style.flex = "1";
            column.style.background = "white";
            column.dataset.color = "empty";

            row.appendChild(column);

                //mousedown
                column.addEventListener("mousedown", (e) => {
                    lastDarkX = null;
                    lastDarkY = null;
                if (currtool == "pen") {    
                    e.preventDefault();
                    drawing = true;
                    
                    if (currcolor == "eraser") {
                        column.style.background = "white";
                        column.dataset.color = "empty";
                        column.dataset.dark = 0;
                        column.style.opacity = 1;
                        delete column.dataset.painted;

                    } else if (currcolor == "rainbow") {
                        if (column.dataset.color != "rainbow") {
                            column.style.background = getRandomColor();
                        } 
                        column.dataset.color = "rainbow";
                        column.dataset.painted = "true";

                        column.dataset.dark = 1;
                        column.style.opacity = 1;

                    } else {
                        column.style.background = currcolor;
                        column.dataset.color = currcolor;
                        column.dataset.painted = "true"; //painted

                        column.dataset.dark = 1;
                        column.style.opacity = 1;
                    }
                        prevx = j, prevy = i;
                    } else if (currtool == "bucket") {
                        floodFill(cells, i, j, currcolor, currcolor == "eraser", currcolor == "rainbow");
                    } else if (currtool == "dark") {
                        e.preventDefault();
                        drawing = true;

                        lastDarkX = j;
                        lastDarkY = i;

                        if (currcolor == "eraser") {
                            if (column.style.opacity > 0) {
                                column.style.opacity -= 0.1;
                            }

                            let level = Number(column.dataset.dark ?? 1);
                            level -= 0.1;
                            level = Math.min(level, 1);

                            column.dataset.dark = level;
                            column.style.opacity = level;
                            
                            if (level <= 0) {
                                column.style.background = "white";
                                column.dataset.color = "empty";
                                column.style.opacity = 1;
                                column.dataset.dark = 0;
                                delete column.dataset.painted;
                            }
                            
                        } else if (currcolor == "rainbow") {
                            if (column.dataset.color != "rainbow") {
                                column.style.background = getRandomColor();    
                            }

                            let level = Number(column.dataset.dark ?? 0);
                            level += 0.1;
                            level = Math.min(level, 1);

                            column.dataset.dark = level;
                            column.style.opacity = level;
                            
                            column.dataset.color = "rainbow";
                            column.dataset.painted = "true";
                        } else {
                            column.style.background = currcolor;

                            let level = Number(column.dataset.dark ?? 0);
                            level += 0.1;
                            level = Math.min(level, 1);

                            column.dataset.dark = level;
                            column.style.opacity = level;

                            column.dataset.color = currcolor;
                            column.dataset.painted = "true"; //painted
                        }
                            prevx = j, prevy = i;
                    }
                }); 
            /*   
                //mouseenter draw
                column.addEventListener("mouseenter", (e) => { 
                    if (drawing && currtool == "dark") {
                        //column.style.background = currcolor;

                        let currx = j, curry = i;
                        
                        if (prevx == null || prevy == null) {
                            prevx = currx;
                            prevy = curry;
                            return;
                        }

                        let points = bresenhams(prevx, prevy, currx, curry);
                        prevx = currx, prevy = curry;

                        for (let p of points) {
                            if (currcolor == "eraser") {
                                if (cells[p.y][p.x].style.opacity > 0) {
                                cells[p.y][p.x].style.opacity -= 0.1;
                            }

                                let level = Number(cells[p.y][p.x].dataset.dark ?? 1);
                                level -= 0.1;
                                level = Math.min(level, 1);

                                cells[p.y][p.x].dataset.dark = level;
                                cells[p.y][p.x].style.opacity = level;
                                
                                if (level <= 0) {
                                    cells[p.y][p.x].dataset.color = "empty";
                                    delete cells[p.y][p.x].dataset.painted;
                                }
                            } else if (currcolor == "rainbow") { 
                                if (cells[p.y][p.x].dataset.color != "rainbow") {
                                    cells[p.y][p.x].style.background = getRandomColor();    
                                }

                                let level = Number(cells[p.y][p.x].dataset.dark ?? 0);
                                level += 0.1;
                                level = Math.min(level, 1);

                                cells[p.y][p.x].dataset.dark = level;
                                cells[p.y][p.x].style.opacity = level;
                                
                                cells[p.y][p.x].dataset.color = "rainbow";
                                cells[p.y][p.x].dataset.painted = "true";
                            } else {
                                cells[p.y][p.x].style.background = currcolor;

                                let level = Number(cells[p.y][p.x].dataset.dark ?? 0);
                                level += 0.1;
                                level = Math.min(level, 1);

                                cells[p.y][p.x].dataset.dark = level;
                                cells[p.y][p.x].style.opacity = level;

                                cells[p.y][p.x].dataset.color = currcolor;
                                cells[p.y][p.x].dataset.painted = "true";
                            }
                        } 
                    } else if (drawing && currtool == "pen") {
                        let currx = j, curry = i;
                        
                        if (prevx == null || prevy == null) {
                            prevx = currx;
                            prevy = curry;
                            return;
                        }

                        let points = bresenhams(prevx, prevy, currx, curry);
                        prevx = currx, prevy = curry;

                        for (let p of points) {
                            if (currcolor == "eraser") {
                                cells[p.y][p.x].style.background = "white";
                                cells[p.y][p.x].dataset.color = "empty";
                                delete cells[p.y][p.x].dataset.painted;

                                cells[p.y][p.x].dataset.dark = 0;
                                cells[p.y][p.x].style.opacity = 0;
                            } else if (currcolor == "rainbow") { 
                                if (cells[p.y][p.x].dataset.color != "rainbow") {
                                    cells[p.y][p.x].style.background = getRandomColor();
                                }

                                cells[p.y][p.x].dataset.color = "rainbow";
                                cells[p.y][p.x].dataset.painted = "true";

                                cells[p.y][p.x].dataset.dark = 1;
                                cells[p.y][p.x].style.opacity = 1;
                            } else {
                                cells[p.y][p.x].style.background = currcolor;
                                cells[p.y][p.x].dataset.color = currcolor;
                                cells[p.y][p.x].dataset.painted = "true";

                                cells[p.y][p.x].dataset.dark = 1;
                                cells[p.y][p.x].style.opacity = 1;
                            }
                        } 
                    } else if (!column.dataset.painted) { //mouseenter hover
                        column.style.background = "gray";
                    } 
                }); */

                column.addEventListener("mouseenter", () => { 
                    //mouseenter hover
                    if (!drawing && !column.dataset.painted) {
                        column.style.background = "gray";
                    }
                });

                //mouseleave
                column.addEventListener("mouseleave", () => {
                    if (!column.dataset.painted) {
                        column.style.background = "white";
                    }
                }); 
            }
        }
    }

//bresenhams //UNDERSTAND
function bresenhams(x1, y1, x2, y2) {
    const deltaCol = Math.abs(x2 - x1);
    const deltaRow = Math.abs(y2 - y1);

    let pointX = x1, pointY = y1;

    const horizontalStep = (x1 < x2) ? 1 : -1;
    const verticalStep = (y1 < y2) ? 1 : -1;

    const points = [];
    //points.push({ x: pointX, y: pointY});

    let difference = deltaCol - deltaRow;

    while (true) {
        points.push({ x: pointX, y: pointY});
        if (pointX == x2 && pointY == y2) break;
        
        const doubleDiff = 2 * difference

        if (doubleDiff > -deltaRow) {
            difference -= deltaRow;
            pointX +=horizontalStep;
        }

        if (doubleDiff < deltaCol) {
            difference += deltaCol; 
            pointY += verticalStep;
        }       
    }
    return points;
}

//bucket function
function floodFill(grid, startX, startY, newColor, erasing = false, random = false) {
    const startCell = grid[startX][startY];
    const startColor = startCell.dataset.color;

    // nothing to do
    if (erasing && startColor === "empty") return;
    if (!erasing && startColor === newColor) return;

    const stack = [[startX, startY]];

    while (stack.length > 0) {
        const [x, y] = stack.pop();

        if (
            x < 0 || x >= grid.length ||
            y < 0 || y >= grid[x].length
        ) continue;

        const cell = grid[x][y];
        if (cell.dataset.color !== startColor) continue;

        // paint / erase
        if (erasing) {
            cell.style.background = "white";
            cell.dataset.color = "empty";
            cell.dataset.dark = 0;
            cell.style.opacity = 0;
            delete cell.dataset.painted;
        } else if (random) {
            cell.style.background = getRandomColor();
            cell.dataset.color = "rainbow";
            cell.dataset.painted = "true";
            cell.dataset.dark = 1;
            cell.style.opacity = 1;
        } else {
            cell.style.background = newColor;
            cell.dataset.color = newColor;
            cell.dataset.painted = "true";
            cell.dataset.dark = 1;
            cell.style.opacity = 1;
        }

        stack.push(
            [x + 1, y],
            [x - 1, y],
            [x, y + 1],
            [x, y - 1]
        );
    }
}

//DOMS
//new button
let newbtn = document.createElement("button");
newbtn.innerHTML = "New Sheet";
newbtn.style.margin = "0";
newbtn.style.padding = "10px";
newbtn.style.position = "relative";
newbtn.style.right = "565px";
newbtn.style.bottom = "80px";
document.body.appendChild(newbtn);

//overlay
let overlay = document.createElement("div");
overlay.style.position = "fixed";
overlay.style.alignItems = "center";
overlay.style.top = "0";
overlay.style.left = "0";
overlay.style.right = "0";
overlay.style.bottom = "0";
overlay.style.display = "none";
overlay.style.backgroundColor = "rgba(0,0,0,0.5)";
overlay.style.zIndex = "2";
overlay.style.cursor = "pointer";
document.body.appendChild(overlay);

//newsheet block
let sheet = document.createElement("div");
sheet.style.margin = "auto";
sheet.style.display = "flex";
sheet.style.position = "relative";
sheet.style.alignItems = "center";
sheet.style.justifyContent = "center";
sheet.style.alignContent = "center";
sheet.style.flexDirection = "column";
sheet.style.width = "30%";
sheet.style.height = "30%";
//sheet.style.borderRadius = "10px 30px 20px 40px";
sheet.style.backgroundColor = "white";
overlay.appendChild(sheet);

//label height
let labelHeight = document.createElement("label");
labelHeight.innerHTML = "Height:";
sheet.appendChild(labelHeight);

//input height
let inputHeight = document.createElement("input");
inputHeight.placeholder = "Max: 256";
inputHeight.max = "256";
inputHeight.min = "1";
sheet.appendChild(inputHeight);

//break 
let br = document.createElement("br");
sheet.appendChild(br);

//label width
let labelWidth = document.createElement("label");
labelWidth.innerHTML = "Width:";
sheet.appendChild(labelWidth);

//input width
let inputWidth = document.createElement("input");
inputWidth.placeholder = "Max: 256";
inputWidth.max = "256";
inputWidth.min = "1";
sheet.appendChild(inputWidth);

//break 
let br2 = document.createElement("br");
sheet.appendChild(br2);

//create btn
let createbtn = document.createElement("button");
createbtn.innerHTML = "Create";
createbtn.style.margin = "0";
sheet.appendChild(createbtn);

//escape btn
let xbtn = document.createElement("button");
xbtn.innerHTML = "X";
xbtn.style.margin = "0";
xbtn.style.position = "relative";
xbtn.style.left = "165px";
xbtn.style.bottom = "140px";
xbtn.style.backgroundColor = "red";
xbtn.style.color = "white";
sheet.appendChild(xbtn);

//COLORS
/*
//red
let red = document.createElement("button");
red.style.backgroundColor = "red";
red.className = "color";
red.style.right = "610px";
red.style.bottom = "40px";
document.body.appendChild(red);

//blue
let blue = document.createElement("button");
blue.style.backgroundColor = "blue";
blue.className = "color";
blue.style.right = "600px";
blue.style.bottom = "40px";
document.body.appendChild(blue);
*/

const colors = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "gray", "white", "black", "eraser", "rainbow"];
const picker = document.createElement("div");
const tools = ["pen", "bucket", "dark"];
const funs = ["delete"];

picker.style.position = "absolute";
picker.style.right = "880px";
picker.style.bottom = "220px";
picker.style.display = "grid";
picker.style.gridTemplateColumns = "repeat(3, 1fr)";
picker.style.gap = "10px";

document.body.appendChild(picker);

colors.forEach(color => {
    let btn = document.createElement("button");
    btn.dataset.color = color;
    btn.style.backgroundColor = color;
    btn.className = "color";
    if (color == "eraser") {
        btn.textContent = "✐";
    } else if (color == "rainbow") { 
        btn.textContent = "🌈";
    }

    if (color == "black") {
        btn.classList.add("active");
    }

    btn.addEventListener("click", () => {
        currcolor = color;

        document.querySelectorAll(".color").forEach(b => {
            b.classList.remove("active");
        })

        btn.classList.add("active");
    })
    picker.appendChild(btn);
})

//TOOLS
tools.forEach(tool => {
    let btn = document.createElement("button");
    btn.className = "tool";
    if (tool == "pen") {
        btn.textContent = "🖍";
    } else if (tool == "bucket") {
        btn.textContent = "🪣";
    } else if (tool == "dark") {
        btn.textContent = "✏️"
    }

    if (tool == "pen") {
        btn.classList.add("active");
    }

    btn.addEventListener("click", () => {
        currtool = tool;

        document.querySelectorAll(".tool").forEach(b => {
            b.classList.remove("active");
        })

        btn.classList.add("active");
    })
    picker.appendChild(btn);
})

//fun
funs.forEach(fun => {
    let btn = document.createElement("button");
    btn.className = "fun";

    if (fun == "delete") {
        btn.textContent = "🗑️";
    }

    btn.addEventListener("click", () => {
        if (fun == "delete") {
            document.getElementById("container").innerHTML = "";
            grid(h, w);
        }
    })
    picker.appendChild(btn);
})

//color wheel
let wheel = document.createElement("input");
wheel.setAttribute("type", "color");
    wheel.addEventListener("input", () => {
    currcolor = wheel.value;
});

picker.appendChild(wheel);

//DOMS functions
//new btn 
newbtn.addEventListener("click", () => {
    overlay.style.display = "flex";
})

//x btn
xbtn.addEventListener("click", () => {
    overlay.style.display = "none";
})

//create btn
createbtn.addEventListener("click", () => {
    let h = parseInt(inputHeight.value);
    let w = parseInt(inputWidth.value);
    if (h > 0 && h < 257 && w > 0 && w < 257) {
        overlay.style.display = "none";
        reset(h, w);
    } else {
        alert("invalid");
        return false;
    }
})

//random ass color
function getRandomColor() {
  var letters = '0123456789ABCDEF';
  var color = '#';
  for (var i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

//reset canvas
let h = 254;
let w = 254;

function reset(height, width) {
    document.getElementById("container").innerHTML = "";
    grid(height, width);
    h = height;
    w = width; 
}

grid(254, 254);

//NOTE:
//CHANGE THE SIZE OF THE PEN (OPTIONAL)
//ADD CONTROL Z (OPTIONAL)
