function task18(yigindi,foiz,yil){
    return `${(yigindi*foiz*yil)/100} so'm`
}
let yigindi = Number(prompt("Qancha pul kiritasiz: "))
let foiz = Number(prompt("Necha foizli: "))
let yil = Number(prompt("Necha yilga: "))
alert(task18(yigindi,foiz,yil))