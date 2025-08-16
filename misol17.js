function task17(){
    let index = 0
    let sum = 0
    for (index = 0; index < 3; index++){
        sum += Number(prompt(`${index+1}-son:>> `))
    } 
    return `O'rtacha: ${sum/index}`;
}
alert(task17())