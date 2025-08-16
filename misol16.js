function task16(purchase){

    num = parseInt(purchase)
   if (num>=500000) {
        return (num * 9)/10
    }
    else{
        return num
    } 
}
let purchase = prompt("Xarid qanchlik boldi: ")
alert(task16(purchase))