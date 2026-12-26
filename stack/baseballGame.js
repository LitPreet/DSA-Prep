/**
 * LeetCode 682 - Baseball Game
 * @param {string[]} operations
 * @return {number}
 */
var calPoints = function(operations) {
    let stack = []
    for(let op of operations){
        if(op === '+'){
            stack.push(stack[stack.length - 1] + stack[stack.length - 2])
        } else if(op === 'D'){
            stack.push(stack[stack.length - 1] * 2)
        } else if(op === 'C'){
            stack.pop()
        } else {
            stack.push(Number(op))
        }
    }
    let sum = 0
    for(let n of stack){
        sum += n
    }
    return sum
};

console.log(calPoints(["5","2","C","D","+"]))             // 30
console.log(calPoints(["5","-2","4","C","D","9","+","+"])) // 27
