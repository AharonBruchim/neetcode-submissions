class Solution {
    /**
     * @param {character[]} tasks
     * @param {number} n
     * @return {number}
     */
    leastInterval(tasks: string[], n: number): number {
        const counts = new Array(26).fill(0);
        let maxCount = 0;

        for (const task of tasks) {
            const idx = task.charCodeAt(0) - 65;
            counts[idx]++;
            if (counts[idx] > maxCount) {
                maxCount = counts[idx];
            }
        }

        let maxCountTasks = 0;
        for (const count of counts) {
            if (count === maxCount) {
                maxCountTasks++;
            }
        }

        const intervals = (maxCount - 1) * (n + 1) + maxCountTasks;
        return Math.max(tasks.length, intervals);
    }
}
