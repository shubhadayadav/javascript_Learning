let ncounter = document.getElementById("ncounter");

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
