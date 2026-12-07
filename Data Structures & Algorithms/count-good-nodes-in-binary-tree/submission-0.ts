/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    goodNodes(root: TreeNode | null): number {
        const dfs = (node: TreeNode | null, maxVal: number): number => {
            if (!node) {
                return 0;
            }

            let count = node.val >= maxVal ? 1 : 0;
            const nextMax = Math.max(maxVal, node.val);

            count += dfs(node.left, nextMax);
            count += dfs(node.right, nextMax);

            return count;
        };

        return dfs(root, -Infinity);
    }
}
