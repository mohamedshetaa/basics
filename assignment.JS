// 1) getMin - returns the minimum value of the array
function getMin(arr) {
  return Math.min(...arr);
}

// 2) getSecondSmallest - returns the second smallest element
function getSecondSmallest(arr) {
  const unique = [...new Set(arr)];
  unique.sort((a, b) => a - b);
  return unique[1];
}

// 3) containsValue - prints "Yes" if found, "No" if not
function containsValue(arr, target) {
  console.log(arr.includes(target) ? "Yes" : "No");
}

// 4) calculateEven - sum of the even numbers in the array
function calculateEven(arr) {
  let sum = 0;
  for (const n of arr) {
    if (n % 2 === 0) sum += n;
  }
  return sum;
}

// 5) assignGrades - prints each student's score and grade
function assignGrades(scores) {
  const best = Math.max(...scores);
  scores.forEach((score, i) => {
    let grade;
    if (score >= best - 10) grade = "A";
    else if (score >= best - 20) grade = "B";
    else if (score >= best - 30) grade = "C";
    else if (score >= best - 40) grade = "D";
    else grade = "F";
    console.log(`Student ${i + 1} score is ${score} and grade is ${grade}`);
  });
}

// 6) analyzeScores - average, then counts above / below / equal to it
function analyzeScores(scores) {
  const avg = scores.reduce((sum, s) => sum + s, 0) / scores.length;
  let above = 0, below = 0, equal = 0;
  for (const s of scores) {
    if (s > avg) above++;
    else if (s < avg) below++;
    else equal++;
  }
  console.log("Above average: " + above);
  console.log("Below average: " + below);
  console.log("Equal average: " + equal);
}

// 7) reverseArray - displays the elements in reverse order
function reverseArray(arr) {
  console.log([...arr].reverse().join(" "));
}

// 8) getDistinctNumbers - count and list of distinct numbers
function getDistinctNumbers(arr) {
  const distinct = [...new Set(arr)];
  console.log("The number of distinct numbers is " + distinct.length);
  console.log("The distinct numbers are: " + distinct.join(" "));
}

// 9) countGeneral - how many times each number appears
function countGeneral(arr) {
  const counts = new Map();
  for (const n of arr) {
    counts.set(n, (counts.get(n) || 0) + 1);
  }
  for (const [n, c] of counts) {
    console.log(n + "->" + c);
  }
}

// 10) selectionSort - sorts the array using selection sort
function selectionSort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minIndex]) minIndex = j;
    }
    if (minIndex !== i) {
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
    }
  }
  return arr;
}

// ---------- test runs ----------
console.log(getMin([8, 0, 1, 5]));                    // 0
console.log(getSecondSmallest([1, 9, 0, 5, 4, 2]));   // 1
containsValue([8, 0, 1, 5], 1);                       // Yes
console.log(calculateEven([1, 4, 2, 5, -1, 8]));      // 14
assignGrades([40, 55, 70, 58]);
analyzeScores([8, 5, 1, 3]);
reverseArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
getDistinctNumbers([1, 2, 3, 2, 1, 6, 3, 4, 5, 2]);
countGeneral([1, 2, 3, 1, 3, 6]);
console.log(selectionSort([1, 0, 3, 6, 2, 5]));
