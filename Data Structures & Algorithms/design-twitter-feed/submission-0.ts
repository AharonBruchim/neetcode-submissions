class Twitter {
    private time: number;
    private tweets: Map<number, [number, number][]>;
    private following: Map<number, Set<number>>;

    constructor() {
        this.time = 0;
        this.tweets = new Map();
        this.following = new Map();
    }

    /**
     * @param {number} userId
     * @param {number} tweetId
     * @return {void}
     */
    postTweet(userId: number, tweetId: number): void {
        if (!this.tweets.has(userId)) {
            this.tweets.set(userId, []);
        }
        this.tweets.get(userId)!.push([this.time++, tweetId]);
    }

    /**
     * @param {number} userId
     * @return {number[]}
     */
    getNewsFeed(userId: number): number[] {
        const res: number[] = [];
        const users = new Set<number>(this.following.get(userId) || []);
        users.add(userId);

        const maxHeap: [number, number, number, number][] = [];

        for (const u of users) {
            const userTweets = this.tweets.get(u);
            if (userTweets && userTweets.length > 0) {
                const idx = userTweets.length - 1;
                const [time, tweetId] = userTweets[idx];
                maxHeap.push([time, tweetId, u, idx - 1]);
            }
        }

        const heapifyUp = (i: number) => {
            while (i > 0) {
                const p = (i - 1) >> 1;
                if (maxHeap[p][0] >= maxHeap[i][0]) break;
                [maxHeap[p], maxHeap[i]] = [maxHeap[i], maxHeap[p]];
                i = p;
            }
        };

        const heapifyDown = (i: number) => {
            const n = maxHeap.length;
            while (true) {
                let largest = i;
                const l = (i << 1) + 1;
                const r = (i << 1) + 2;
                if (l < n && maxHeap[l][0] > maxHeap[largest][0]) largest = l;
                if (r < n && maxHeap[r][0] > maxHeap[largest][0]) largest = r;
                if (largest === i) break;
                [maxHeap[i], maxHeap[largest]] = [maxHeap[largest], maxHeap[i]];
                i = largest;
            }
        };

        for (let i = (maxHeap.length >> 1) - 1; i >= 0; i--) {
            heapifyDown(i);
        }

        while (maxHeap.length > 0 && res.length < 10) {
            const top = maxHeap[0];
            const last = maxHeap.pop()!;
            if (maxHeap.length > 0) {
                maxHeap[0] = last;
                heapifyDown(0);
            }

            const [, tweetId, u, nextIdx] = top;
            res.push(tweetId);

            if (nextIdx >= 0) {
                const [nextTime, nextTweetId] = this.tweets.get(u)![nextIdx];
                maxHeap.push([nextTime, nextTweetId, u, nextIdx - 1]);
                heapifyUp(maxHeap.length - 1);
            }
        }

        return res;
    }

    /**
     * @param {number} followerId
     * @param {number} followeeId
     * @return {void}
     */
    follow(followerId: number, followeeId: number): void {
        if (followerId === followeeId) return;
        if (!this.following.has(followerId)) {
            this.following.set(followerId, new Set());
        }
        this.following.get(followerId)!.add(followeeId);
    }

    /**
     * @param {number} followerId
     * @param {number} followeeId
     * @return {void}
     */
    unfollow(followerId: number, followeeId: number): void {
        this.following.get(followerId)?.delete(followeeId);
    }
}
