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
     * @param {number[]} preorder
     * @param {number[]} inorder
     * @return {TreeNode}
     */
    buildTree(preorder: number[], inorder: number[]): TreeNode | null {
        const inorderMap = new Map<number, number>();
        for (let i = 0; i < inorder.length; i++) {
            inorderMap.set(inorder[i], i);
        }

        let preorderIndex = 0;

        const construct = (left: number, right: number): TreeNode | null => {
            if (left > right) {
                return null;
            }

            const rootVal = preorder[preorderIndex++];
            const root = new TreeNode(rootVal);
            const inorderIndex = inorderMap.get(rootVal)!;

            root.left = construct(left, inorderIndex - 1);
            root.right = construct(inorderIndex + 1, right);

            return root;
        };

        return construct(0, inorder.length - 1);
    }
}
