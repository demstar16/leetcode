function findReplaceString(
  s: string,
  indices: number[],
  sources: string[],
  targets: string[],
): string {
  let outputString = "";
  let pointer = 0;
  console.log(
    `------Starting Point---------\nString: ${s}\nIndices: ${indices}\nSources: ${sources}\nTargets: ${targets}\n------------------\n-------------------`,
  );
  const [sortedIndices, sortedSources, sortedTargets] = arraySort(
    indices,
    sources,
    targets,
  );
  for (let i = 0; i < sortedIndices.length; i++) {
    console.log(`--------Iteration ${i}-----------`);
    const sourceLength = sortedSources[i].length;
    const sourceSliceFromString = s.slice(
      sortedIndices[i],
      sortedIndices[i] + sourceLength,
    );
    console.log(
      `-indice: ${sortedIndices[i]}\n- sourceSliceFromString: ${sourceSliceFromString}\n- sortedSources[${i}]: ${sortedSources[i]}\n- target: ${sortedTargets[i]}`,
    );
    console.log(`POINTER: ${pointer}`);
    if (sourceSliceFromString == sortedSources[i]) {
      outputString += s.slice(pointer, sortedIndices[i]);
      outputString += sortedTargets[i];
      pointer = sortedIndices[i] + sortedSources[i].length;
    }

    console.log(`Current outputString: ${outputString}`);
  }
  outputString += s.slice(pointer, s.length + 1);
  console.log(
    `##############\nOutput: ${outputString}\n##################\n\n`,
  );
  return outputString;
}

function arraySort(
  indices: number[],
  sources: string[],
  targets: string[],
): [number[], string[], string[]] {
  const sortedIndices: number[] = indices;
  const sortedSources: string[] = sources;
  const sortedTargets: string[] = targets;

  for (let i = 1; i < indices.length; i++) {
    const currentIndice = sortedIndices[i];
    const currentSource = sortedSources[i];
    const currentTarget = sortedTargets[i];
    let j = i - 1;

    while (j >= 0 && sortedIndices[j] > currentIndice) {
      sortedIndices[j + 1] = sortedIndices[j];
      sortedSources[j + 1] = sortedSources[j];
      sortedTargets[j + 1] = sortedTargets[j];
      j--;
    }
    sortedIndices[j + 1] = currentIndice;
    sortedSources[j + 1] = currentSource;
    sortedTargets[j + 1] = currentTarget;
  }
  return [sortedIndices, sortedSources, sortedTargets];
}

findReplaceString(
  "jjievdtjfb",
  [4, 6, 1],
  ["md", "tjgb", "jf"],
  ["foe", "oov", "e"],
);
// findReplaceString("abcd", [0, 2], ["a", "cd"], ["eee", "ffff"]);
// findReplaceString("abcd", [0, 2], ["ab", "ec"], ["eee", "ffff"]);
// findReplaceString(
//   "vmokgggqzp",
//   [3, 5, 1],
//   ["kg", "ggq", "mo"],
//   ["s", "so", "bfr"],
// );
// findReplaceString("abcde", [2, 2], ["bc", "cde"], ["fe", "f"]);
// findReplaceString(
//   "ehvfwtrvcodllgjctguxeicjoudmxbevzrvravkidnricwsbnxmxvdckzahmqzbrlqugtmjvoqbxarmlgjeqcorhnodvnoqfomdp",
//   [
//     1, 31, 44, 70, 23, 73, 76, 92, 90, 86, 42, 4, 50, 17, 53, 20, 55, 15, 38,
//     64, 25, 9, 7, 68, 60, 88, 96, 47, 57, 34, 81, 78, 28,
//   ],
//   [
//     "hvf",
//     "vzr",
//     "cw",
//     "jvo",
//     "jo",
//     "qb",
//     "ar",
//     "noqf",
//     "dv",
//     "rh",
//     "ri",
//     "wt",
//     "mx",
//     "gux",
//     "dc",
//     "eic",
//     "kz",
//     "ct",
//     "kidn",
//     "lq",
//     "ud",
//     "odll",
//     "vc",
//     "tm",
//     "qz",
//     "no",
//     "om",
//     "bn",
//     "ahm",
//     "vra",
//     "jeqco",
//     "ml",
//     "xb",
//   ],
//   [
//     "ajq",
//     "zb",
//     "r",
//     "fai",
//     "e",
//     "zs",
//     "io",
//     "snxd",
//     "nw",
//     "oi",
//     "ofb",
//     "quq",
//     "gj",
//     "nsys",
//     "dk",
//     "sf",
//     "muj",
//     "ll",
//     "hqx",
//     "k",
//     "n",
//     "ptrya",
//     "f",
//     "qek",
//     "u",
//     "dhj",
//     "e",
//     "kr",
//     "waj",
//     "rvkr",
//     "roaoeq",
//     "mci",
//     "djw",
//   ],
// );
