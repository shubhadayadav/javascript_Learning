// let ncounter = document.getElementById("ncounter");

let counter = 0;

let increaseCounter = () => {
  counter++;
  // console.log(counter);
  ncounter.innerHTML = counter;
};

// console.log(increaseCounter());

// increaseCounter();
// increaseCounter();

let decreaseCounter = () => {
  if (counter > 0) {
    counter--;
  }
  ncounter.innerHTML = counter;
};

// remove duplicate numbers from array
let numarr = [1, 45, 25, 65, 525, 87, 445, 105, 24, 12, 500];

// Method 1.
// console.log(...new Set(numarr));

// Method 2.
let newNum = ["shubh", "amit", "urmila", "himanshu", "amit", "harry"];

let duplicateNumbers = (arr) => {
  // console.log(arr);

  let unique = [];

  for (let index = 0; index < arr.length; index++) {
    if (!unique.includes(arr[index])) {
      unique.push(arr[index]);
    }
  }
  return unique;
};

console.log(duplicateNumbers(numarr));
console.log(duplicateNumbers(newNum));

console.log(!newNum.includes("himanshu"));

// Find the largest num in array
let largestNumArr = [4566, 4, 8, 7, 320, 541, 89, 44, 2, 875];

let findLargestNum = (num) => {
  console.log(num);

  let largestNum = num[0];
  for (let i = 0; i < num.length; i++) {
    for (let j = 1; j < num.length; j++) {
      if (num[j] > largestNum) {
        largestNum = num[j];
      }
    }
  }
  return `largest number is ${largestNum}`;
};
console.log(findLargestNum(largestNumArr));

function largenum(num) {
  let largest = num[0];

  for (let i = 0; i < num.length; i++) {
    if (num[i] > largest) {
      largest = num[i];
    }
  }
  return `largest number is ${largest}`;
}

// console.log(largenum(numarr));

// let word = [
//   "shubh",
//   "apple",
//   "amit",
//   "apple",
//   "Himanshu",
//   "amit",
//   "apple",
//   "urmila",
// ];
let newWord = "madam";
let count = {};
// for (let i = 0; i < word.length; i++) {
//   let word2 = word[i];
//   console.log(word2);
//   if (!count[word2]) {
//     count[word2] = 1;
//     // console.log(count[word2]);
//   } else {
//     count[word2] = count[word2] + 1;
//     // console.log(count[word2]);
//   }
// }

// console.log(count);

// for (let i = 0; i < newWord.length; i++) {
//   let word2 = newWord[i];
//   if (!count[word2]) {
//     count[word2] = "adding new";
//   } else {
//     count[word2] = "already exist";
//   }
// }
// console.log(count);

//  to check how many times that letter or word appears in array or string

let samanList = ["sugar", "flour", "maida", "sugar", "rice"];
let myName = "shubhada";
let countchar = (word) => {
  for (let i = 0; i < word.length; i++) {
    let word2 = word[i];
    if (!count[word2]) {
      count[word2] = 1;
    } else {
      count[word2] = count[word2] + 1;
    }
  }
  return count;
};
console.log(countchar(myName));
