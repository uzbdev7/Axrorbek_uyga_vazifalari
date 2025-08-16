function task14(a,b){
    if (a > b) {
        alert(`${a} katta ${b} dan.`);
    } else if (b > a) {
        alert(`${b} katta ${a} dan.`);
    } else {
        alert("Ikkalasi son teng.");
    }
}
let a = Number(prompt("Birinchi sonni kiriting:"));
let b = Number(prompt("Ikkinchi sonni kiriting:"));
alert.apply(task14(a,b));