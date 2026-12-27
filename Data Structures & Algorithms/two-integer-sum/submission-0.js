class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        // O(n^2) as a time complexity
        // for(let i = 0; i <= nums.length; i++){
        //     for(let j = i + 1; j <= nums.length; j++){
        //         if (nums[i] + nums[j] === target){
        //             return [i, j]
        //         }
        //     }
        // }

        // O(N) using the hash map
        const seen = new Map()
        for (let i = 0; i < nums.length; i++) {
            const needed = target - nums[i];

            if(seen.has(needed)) {
                return [seen.get(needed), i]
            }

            seen.set(nums[i], i)
        }
    }
}
