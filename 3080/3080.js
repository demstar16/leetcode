"use strict";
function unmarkedSumArray(nums, queries) {
    console.log(`\n----- nums: ${nums} - queries: ${queries} -----`);
    const sorted = nums
        .map((value, index) => [index, value])
        .sort((a, b) => a[1] - b[1] || a[0] - b[0]);
    const marked = new Array(nums.length).fill(false);
    let sum = nums.reduce((total, value) => total + value, 0);
    let p = 0;
    const answer = [];
    console.table(sorted);
    let answerSum = [];
    for (const [index, k] of queries) {
        if (!marked[index]) {
            marked[index] = true;
            sum -= nums[index];
        }
        let remaining = k;
        while (remaining > 0 && p < sorted.length) {
            const [sortedIndex, value] = sorted[p];
            p++;
            if (marked[sortedIndex])
                continue;
            marked[sortedIndex] = true;
            sum -= value;
            remaining--;
        }
        answerSum.push(sum);
    }
    console.log(`=========== Output: ${answerSum} ===============`);
    return answerSum;
}
unmarkedSumArray([1, 2, 2, 1, 2, 3, 1], [
    [1, 2],
    [3, 3],
    [4, 2],
]);
unmarkedSumArray([1, 4, 2, 3], [[0, 1]]);
