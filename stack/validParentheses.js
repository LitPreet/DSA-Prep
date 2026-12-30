/**
 * LeetCode 20 - Valid Parentheses
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
    let stack = []
    let pairs = {
         ')': '(',
         '}': '{',
         ']': '['
        }
    for(let ch of s){
        if(ch === '(' || ch === '{' || ch === '['){
            stack.push(ch)
        } else {
            console.log(stack[stack.length - 1], pairs[ch]) 
            if(stack.pop() !== pairs[ch]) return false
        }
    }
    return stack.length === 0
};

console.log(isValid("()[]{}")) // true
// console.log(isValid("(]"))     // false
// console.log(isValid("([])"))   // true
