"use strict";
function advantageCount(nums1, nums2) {
    let advantage = [];
    console.log(`----- New Test -----\nnums1`);
    const sortedNums1 = nums1
        .map((value, originalIndex) => ({
        value,
        originalIndex,
    }))
        .sort((a, b) => a.value - b.value);
    console.log(sortedNums1);
    const sortedNums2 = nums2
        .map((value, originalIndex) => ({ value, originalIndex }))
        .sort((a, b) => a.value - b.value);
    console.log(`nums2:`);
    console.log(sortedNums2);
    for (let i = 0; i < sortedNums2.length; i++) {
        for (let j = 0; j < sortedNums1.length; j++) {
            if (sortedNums1[j].value > sortedNums2[i].value) {
                advantage[sortedNums2[i].originalIndex] = sortedNums1[j].value;
                sortedNums1.splice(j, 1);
                break;
            }
        }
        if (advantage[sortedNums2[i].originalIndex] == undefined) {
            advantage[sortedNums2[i].originalIndex] = sortedNums1[0].value;
            sortedNums1.splice(0, 1);
        }
    }
    console.log(`-------OUTPUT--------`);
    console.log(advantage);
    console.log(`------------------------\n`);
    return advantage;
}
advantageCount([2, 7, 11, 15], [1, 10, 4, 11]);
advantageCount([12, 24, 8, 32], [13, 25, 32, 11]);
