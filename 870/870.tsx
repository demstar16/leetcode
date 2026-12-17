function advantageCount(nums1: number[], nums2: number[]): number[] {
  let advantage: number[] = [];
  //   console.log(`----- New Test -----\nnums1`);
  const sortedNums1 = nums1.sort((a, b) => a - b);
  //   console.log(sortedNums1);
  const sortedNums2 = nums2
    .map((value, originalIndex) => ({ value, originalIndex }))
    .sort((a, b) => a.value - b.value);
  //   console.log(`nums2:`);
  //   console.log(sortedNums2);

  let k = 0;
  let leftovers: number[] = [];
  for (let i = 0; i < sortedNums1.length; i++) {
    if (sortedNums1[i] > sortedNums2[k].value) {
      advantage[sortedNums2[k].originalIndex] = sortedNums1[i];
      k++;
    } else {
      leftovers.push(sortedNums1[i]);
    }
  }
  for (let j = 0; j < sortedNums2.length - k; j++) {
    advantage[sortedNums2[k + j].originalIndex] = leftovers[j];
  }

  //   console.log(`-------OUTPUT--------`);
  //   console.log(advantage);
  //   console.log(`------------------------\n`);
  return advantage;
}

// advantageCount([2, 7, 11, 15], [1, 10, 4, 11]);
// advantageCount([12, 24, 8, 32], [13, 25, 32, 11]);
