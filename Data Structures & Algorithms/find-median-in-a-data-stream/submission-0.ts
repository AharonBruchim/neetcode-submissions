class Heap {
    private data: number[] = [];
    private compare: (a: number, b: number) => boolean;

    constructor(compare: (a: number, b: number) => boolean) {
        this.compare = compare;
    }

    size(): number {
        return this.data.length;
    }

    peek(): number {
        return this.data[0];
    }

    push(val: number): void {
        this.data.push(val);
        this.bubbleUp(this.data.length - 1);
    }

    pop(): number {
        const top = this.data[0];
        const bottom = this.data.pop()!;
        if (this.data.length > 0) {
            this.data[0] = bottom;
            this.bubbleDown(0);
        }
        return top;
    }

    private bubbleUp(index: number): void {
        while (index > 0) {
            const parent = Math.floor((index - 1) / 2);
            if (this.compare(this.data[index], this.data[parent])) {
                [this.data[index], this.data[parent]] = [this.data[parent], this.data[index]];
                index = parent;
            } else {
                break;
            }
        }
    }

    private bubbleDown(index: number): void {
        const length = this.data.length;
        while (true) {
            let best = index;
            const left = 2 * index + 1;
            const right = 2 * index + 2;

            if (left < length && this.compare(this.data[left], this.data[best])) {
                best = left;
            }
            if (right < length && this.compare(this.data[right], this.data[best])) {
                best = right;
            }
            if (best !== index) {
                [this.data[index], this.data[best]] = [this.data[best], this.data[index]];
                index = best;
            } else {
                break;
            }
        }
    }
}

class MedianFinder {
    private small: Heap;
    private large: Heap;

    constructor() {
        this.small = new Heap((a, b) => a > b);
        this.large = new Heap((a, b) => a < b);
    }

    /**
     *
     * @param {number} num
     * @return {void}
     */
    addNum(num: number): void {
        this.small.push(num);

        if (this.small.size() > 0 && this.large.size() > 0 && this.small.peek() > this.large.peek()) {
            this.large.push(this.small.pop());
        }

        if (this.small.size() > this.large.size() + 1) {
            this.large.push(this.small.pop());
        }
        if (this.large.size() > this.small.size() + 1) {
            this.small.push(this.large.pop());
        }
    }

    /**
     * @return {number}
     */
    findMedian(): number {
        if (this.small.size() > this.large.size()) {
            return this.small.peek();
        }
        if (this.large.size() > this.small.size()) {
            return this.large.peek();
        }
        return (this.small.peek() + this.large.peek()) / 2;
    }
}
