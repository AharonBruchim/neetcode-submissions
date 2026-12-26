class Solution {
    /**
     * @param {number} n
     * @return {string[]}
     */
    generateParenthesis(n: number): string[] {
        const result: string[] = [];

        const backtrack = (current: string, openCount: number, closeCount: number) => {
            if (current.length === n * 2) {
                result.push(current);
                return;
            }

            if (openCount < n) {
                backtrack(current + "(", openCount + 1, closeCount);
            }

            if (closeCount < openCount) {
                backtrack(current + ")", openCount, closeCount + 1);
            }
        };

        backtrack("", 0, 0);
        return result;
    }
}
