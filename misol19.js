function task19(qiymat){
    if (qiymat == Number(qiymat)){
        return "Kiritilgan qiymat son"
    }else{
        return "Kiritilgan qiymat matn"
    }
}
let qiymat = prompt("qiymatni kiriting:>>")
alert(task19(qiymat))