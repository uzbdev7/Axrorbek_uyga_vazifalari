function task9(havo){
    if(havo >= 60){
        return "Havo nam"
    }
    else if(havo >= 30){
        return "Havo qulay"
    }
    else{
        return "Havo juda quruq"
    }
    
    }
var baho = Number(prompt("Havoni namligini kiriting:>>"))
console.log(task9(baho))