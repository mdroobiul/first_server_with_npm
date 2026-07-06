console.log("Hellow world");

export function add(a,b){
    return a+b
}

export function subtract(a,b){
    return a-b
}

import * as c from './script.js'

console.log(c.multi(12,2));
console.log(c.devai(28,8))

