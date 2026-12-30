class Solution {
    /**
     * @param {number} n
     * @return {string[][]}
     */
    solveNQueens(n: number): string[][] {
        const res: string[][] = [];
        const board: string[][] = Array.from({ length: n }, () => Array(n).fill('.'));
        const cols = new Set<number>();
        const posDiag = new Set<number>();
        const negDiag = new Set<number>();

        const backtrack = (r: number) => {
            if (r === n) {
                res.push(board.map(row => row.join('')));
                return;
            }

            for (let c = 0; c < n; c++) {
                if (cols.has(c) || posDiag.has(r + c) || negDiag.has(r - c)) {
                    continue;
                }

                cols.add(c);
                posDiag.add(r + c);
                negDiag.add(r - c);
                board[r][c] = 'Q';

                backtrack(r + 1);

                cols.delete(c);
                posDiag.delete(r + c);
                negDiag.delete(r - c);
                board[r][c] = '.';
            }
        };

        backtrack(0);
        return res;
    }
}
