class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones: number[]): number {
        const heap: number[] = [];

        const push = (val: number): void => {
            heap.push(val);
            let idx = heap.length - 1;
            while (idx > 0) {
                const parentIdx = Math.floor((idx - 1) / 2);
                if (heap[parentIdx] >= heap[idx]) break;
                [heap[parentIdx], heap[idx]] = [heap[idx], heap[parentIdx]];
                idx = parentIdx;
            }
        };

        const pop = (): number => {
            const top = heap[0];
            const bottom = heap.pop()!;
            if (heap.length > 0) {
                heap[0] = bottom;
                let idx = 0;
                while (true) {
                    const left = 2 * idx + 1;
                    const right = 2 * idx + 2;
                    let largest = idx;

                    if (left < heap.length && heap[left] > heap[largest]) {
                        largest = left;
                    }
                    if (right < heap.length && heap[right] > heap[largest]) {
                        largest = right;
                    }
                    if (largest === idx) break;
                    [heap[idx], heap[largest]] = [heap[largest], heap[idx]];
                    idx = largest;
                }
            }
            return top;
        };

        for (const stone of stones) {
            push(stone);
        }

        while (heap.length > 1) {
            const y = pop();
            const x = pop();
            if (y > x) {
                push(y - x);
            }
        }

        return heap.length === 1 ? heap[0] : 0;
    }
}
