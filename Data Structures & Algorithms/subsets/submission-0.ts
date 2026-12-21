class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums: number[]): number[][] {
        const result: number[][] = [];
        const subset: number[] = [];

        const backtrack = (index: number) => {
            if (index === nums.length) {
                result.push([...subset]);
                return;
            }

            subset.push(nums[index]);
            backtrack(index + 1);

            subset.pop();
            backtrack(index + 1);
        };

        backtrack(0);
        return result;
    }
}
