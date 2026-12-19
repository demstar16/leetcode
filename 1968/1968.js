"use strict";
// The key for this problem that I struggled to figure out was that
// you don't need to deal with averages... you eliminate the issue.
// Sorting into a zigzag of small, large, small, large,... will solve
// the problem.
function rearrangeArray(nums) {
    const sorted = nums.sort((a, b) => a - b);
    const isEven = nums.length % 2 === 0;
    for (let i = 0; i < sorted.length; i += 2) {
        if (!isEven && i == sorted.length - 1)
            break;
        const tmp = sorted[i];
        sorted[i] = sorted[i + 1];
        sorted[i + 1] = tmp;
    }
    console.log(sorted);
    return sorted;
}
rearrangeArray([1, 2, 3, 4, 5]);
rearrangeArray([6, 2, 0, 9, 7]);
