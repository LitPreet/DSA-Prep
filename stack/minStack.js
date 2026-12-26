/**
 * LeetCode 155 - Min Stack
 * Every entry stores [value, minSoFar] so getMin is O(1).
 */
var MinStack = function() {
    this.stack = []
};

/**
 * @param {number} val
 * @return {void}
 */
MinStack.prototype.push = function(val) {
    let min = this.stack.length === 0 ? val : Math.min(val, this.getMin())
    this.stack.push([val, min])
};

/**
 * @return {void}
 */
MinStack.prototype.pop = function() {
    this.stack.pop()
};

/**
 * @return {number}
 */
MinStack.prototype.top = function() {
    return this.stack[this.stack.length - 1][0]
};

/**
 * @return {number}
 */
MinStack.prototype.getMin = function() {
    return this.stack[this.stack.length - 1][1]
};

let ms = new MinStack()
ms.push(-2)
ms.push(0)
ms.push(-3)
console.log(ms.getMin()) // -3
ms.pop()
console.log(ms.top())    // 0
console.log(ms.getMin()) // -2
