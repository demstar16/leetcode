function minOperations(grid: number[][], x: number): number {
  //   console.log(`NEW GRID!!! ${grid} | x=${x}`);
  const mLength = grid.length;
  const nLength = grid[0].length;
  const gridValues: number[] = [];
  let output = 0;
  for (let i = 0; i < mLength; i++) {
    for (let j = 0; j < nLength; j++) {
      gridValues.push(grid[i][j]);
    }
  }
  const sortedGridValues = gridValues.sort((a, b) => a - b);
  //   console.log(`GRID VALUES: ${sortedGridValues}`);

  if (grid.length == 1 && grid[0].length == 1) return 0;

  if (!doesXDivideIntoAllValues(sortedGridValues, x)) {
    // console.log("NOT POSSIBLE\n\n");
    return -1;
  }

  const operationList: number[] = [];
  const goalValue = sortedGridValues[Math.floor(sortedGridValues.length / 2)];
  //   console.log(`--------- GOAL VALUE: ${goalValue} ------------`);
  let counter = 0;
  for (const value of sortedGridValues) {
    let valueCheck = value;
    // console.log(`working with: ${value} ------------`);
    while (valueCheck != goalValue) {
      if (valueCheck < goalValue) {
        valueCheck += x;
        counter++;
        // console.log(`valueCheck: ${valueCheck} & counter: ${counter}`);
      }
      if (valueCheck > goalValue) {
        valueCheck -= x;
        counter++;
        // console.log(`valueCheck: ${valueCheck} & counter: ${counter}`);
      }
    }
  }
  operationList.push(counter);
  //   console.log(`operation list: ${operationList}`);
  output = Math.min(...operationList);
  //   console.log(`OUTPUT: ${output}\n\n`);
  return output;
}

function doesXDivideIntoAllValues(values: number[], x: number) {
  let desired = values[0] % x;
  for (const val of values) {
    if (val % x != desired) {
      return false;
    }
  }
  return true;
}

// minOperations(
//   [
//     [1, 2],
//     [3, 4],
//   ],
//   2,
// );
// minOperations(
//   [
//     [2, 4],
//     [6, 8],
//   ],
//   2,
// );
// minOperations(
//   [
//     [1, 5],
//     [2, 3],
//   ],
//   1,
// );
