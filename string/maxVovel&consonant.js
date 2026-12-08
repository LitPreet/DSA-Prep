/**
 * @param {string} s
 * @return {number}
 */
var maxFreqSum = function(s) {
    const hash = {}
    const vowels = ['a','e','i','o','u']
    for(let i = 0; i<s.length; i++){
        hash[s[i]] = !hash[s[i]] ? 1 : ++hash[s[i]]
    }
    const hashKeys = Object.keys(hash)
    let maxVol = 0
    let maxCons = 0

    for(let i = 0; i<hashKeys.length; i++){
        if(vowels.includes(hashKeys[i])){
            maxVol = Math.max(maxVol, hash[hashKeys[i]])
        }else{
             maxCons = Math.max(maxCons, hash[hashKeys[i]])
        }
    }
return maxVol + maxCons
};