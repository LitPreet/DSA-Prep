  const strs = ["eat","tea","tan","ate","nat","bat"]
 
 function groupAnagrams (strs) {
  let map = {}
  for(let i = 0; i<strs.length; i++){
    let sorted = strs[i].split("").sort().join("")
    if(!map[sorted]){
       map[sorted] = [strs[i]]
    }else {
          map[sorted].push(strs[i])
    }
  }  

  return Object.values(map)

}
// O(n X mlogn)
// O(n.m)
console.log(groupAnagrams(strs))


 
 function groupAnagramswithoutSorting (strs) {
  const map = new Map()
  for(const word of strs){
    let count = Array(26).fill(0)
    for(const ch of word) count[ch.charCodeAt(0) - 97]++
    let key = count.join("#")
    if(!map.has(key)){
      map.set(key,[])
    }
    map.get(key).push(word)
  }
  return [...map.values()]

}
// O(n X mlogn)
// O(n.m)
console.log(groupAnagramswithoutSorting(strs))

