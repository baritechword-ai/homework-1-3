 //home work 1

console.log("Numbers 1–50 (for loop)");

for (let i = 1; i <= 50; i++) {

    console.log(i);

}

console.log("Numbers 1–50 (while loop)");

let i = 1;

while (i <= 50) {

    console.log(i);

    i++;

}

// home work 2

console.log("Even Numbers (for loop)");

for (let j = 1; j <= 50; j++) {

    if (j % 2 === 0) {

        console.log(j);

    }

}

console.log("Even Numbers (while loop)");

let even = 1;

while (even <= 50) {

    if (even % 2 === 0) {

        console.log(even);

    }

    even++;

}

// home work3

console.log("Odd Numbers (for loop)");

for (let k = 1; k <= 50; k++) {

    if (k % 2 !== 0) {

        console.log(k);

    }

}

console.log("Odd Numbers (while loop)");

let odd = 1;

while (odd <= 50) {

    if (odd % 2 !== 0) {

        console.log(odd);

    }

    odd++;

}