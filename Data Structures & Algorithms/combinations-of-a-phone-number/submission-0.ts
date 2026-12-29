class Solution {
    /**
     * @param {string} digits
     * @return {string[]}
     */
    letterCombinations(digits: string): string[] {
        if (digits.length === 0) {
            return [];
        }

        const digitToChar: Record<string, string> = {
            '2': 'abc',
            '3': 'def',
            '4': 'ghi',
            '5': 'jkl',
            '6': 'mno',
            '7': 'pqrs',
            '8': 'tuv',
            '9': 'wxyz'
        };

        const result: string[] = [];

        const backtrack = (index: number, current: string) => {
            if (current.length === digits.length) {
                result.push(current);
                return;
            }

            const letters = digitToChar[digits[index]];
            for (const char of letters) {
                backtrack(index + 1, current + char);
            }
        };

        backtrack(0, '');
        return result;
    }
}
