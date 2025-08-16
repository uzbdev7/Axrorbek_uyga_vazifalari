function task12(age,moshinaType){
    if (age>=18){
        return `Siz ${moshinaType} avtomobil boshqarishingiz mumkin`
    }else{
        return "Sizga ruhsat yo'q"
    }
}
let age = Number(prompt("Necha yoshsiz:"))
let moshinaType = prompt("Moshina turi:")
alert(task12(age,moshinaType))