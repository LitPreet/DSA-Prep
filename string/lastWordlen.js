/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function(s) {
    //trim the space and count the char of word
    let n = s.length - 1;
    let count = 0
    while(n>=0){
        if(s[n] != " "){
            ++count
        }else if(count > 0) {
                break;
        }
        --n;
    }
    return count
};