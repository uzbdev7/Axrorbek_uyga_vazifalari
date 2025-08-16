function task10(internet){
    if(internet > 0 && internet <= 100){
        if(internet == 100){
            return "Juda tez"
        }
          else if(internet >= 50){
            return "O'rtacha"
        }
         else{
        return "Sekin"
        }
    }else{
        return "juda Tez"
    }
      
}
var internet = Number(prompt("Internet tezligini kiriting:>>"))
console.log(task10(internet))
