class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    findKthLargest(nums: number[], k: number): number {
        const targetIndex = nums.length - k;

        const quickSelect = (left: number, right: number): number => {
            const pivotIndex = left + Math.floor(Math.random() * (right - left + 1));
            const pivot = nums[pivotIndex];
            [nums[pivotIndex], nums[right]] = [nums[right], nums[pivotIndex]];

            let storeIndex = left;
            for (let i = left; i < right; i++) {
                if (nums[i] <= pivot) {
                    [nums[storeIndex], nums[i]] = [nums[i], nums[storeIndex]];
                    storeIndex++;
                }
            }
            [nums[storeIndex], nums[right]] = [nums[right], nums[storeIndex]];

            if (storeIndex === targetIndex) {
                return nums[storeIndex];
            } else if (storeIndex < targetIndex) {
                return quickSelect(storeIndex + 1, right);
            } else {
                return quickSelect(left, storeIndex - 1);
            }
        };

        return quickSelect(0, nums.length - 1);
    }
}
