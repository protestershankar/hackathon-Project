let radius;
let pi = 3.14;
let area = pi*radius**2

document.getElementById("submit").onclick = function(){
    radius = document.getElementById(radius).value;
    radius = Number(radius);
    document.getElementById("areaDisplay").textContent = `The Area of the circle is ${area}`;


    
}

