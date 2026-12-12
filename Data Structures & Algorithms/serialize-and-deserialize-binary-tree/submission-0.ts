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

class Codec {
     /**
     * Encodes a tree to a single string.
     *
     * @param {TreeNode} root
     * @return {string}
     */
    serialize(root: TreeNode | null): string {
        /**
     * Decodes your encoded data to tree.
     *
     * @param {string} data
     * @return {TreeNode}
     */
        const result: string[] = [];

        const dfs = (node: TreeNode | null): void => {
            if (!node) {
                result.push("N");
                return;
            }
            result.push(node.val.toString());
            dfs(node.left);
            dfs(node.right);
        };

        dfs(root);
        return result.join(",");
    }

    deserialize(data: string): TreeNode | null {
        const values = data.split(",");
        let index = 0;

        const dfs = (): TreeNode | null => {
            const val = values[index++];
            if (val === "N") {
                return null;
            }
            const node = new TreeNode(Number(val));
            node.left = dfs();
            node.right = dfs();
            return node;
        };

        return dfs();
    }
}
