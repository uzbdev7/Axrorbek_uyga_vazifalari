function task20() {
    let array = [];
    for (let i = 0; i < 3; i++) {
        array[i] = Number(prompt(`${i+1}-son: `));
    }

    let max = array[0];
    for (let i = 1; i < array.length; i++) {
        if (array[i] > max) {
            max = array[i];
        }
    }
    return max;
}
alert(task20());