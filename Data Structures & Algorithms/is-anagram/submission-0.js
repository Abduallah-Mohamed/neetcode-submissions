class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length){
            return false;
        }

        // one line but time complex is O(nlogn)
        // return s.split("").sort().join("") === t.split("").sort().join("");
    
        // let's make the time complexity O(n)
        const count = new Array(26).fill(0);
        for(let i = 0; i <= s.length; i++) {
            count[s.charCodeAt(i) - 97]++
            count[t.charCodeAt(i) - 97]--
        }
        return count.every(c => c === 0);
    }
}
