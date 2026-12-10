const strs = ["flower","flow","flight"];

function longSubsStr(strs){
let prefix = strs[0]
// vertical scanning krenge yha
for(let i = 0; i<prefix.length; i++){
    let char = prefix[i]
    for(let j = 1; j<strs.length; j++){
        if(i == strs[j].length || strs[j][i] !== char){
            return prefix.slice(0,i)
        }
    }
}
return prefix
}

console.log(longSubsStr(strs))
// O{n}
// O{1}