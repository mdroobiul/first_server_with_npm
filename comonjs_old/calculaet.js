
function add(a,b) {
    return a + b
}

function subtract (a,b){
    return(a-b)
}


module.exports = {
    add,
    subtract
}


const s = require('./script')

console.log(s.multe(12,2));
console.log(s.devai(12,2));

