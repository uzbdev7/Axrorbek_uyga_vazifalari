function task5(baho){
    if(baho > 0 && baho < 100){
        if(baho >= 90){
            return "A"
        }
        else if(baho >= 80){
            return "B"
        }
        else if(baho >= 70){
            return "C"
        }
        else if(baho >= 60){
            return "D"
        }
        else{
            return "F"
        }
    }
    return "Siz noto'g'ri son kiritdingiz."
}
var baho = Number(prompt("Son kiriting:>>"))

console.log(task5(baho))
