// Opgave 1
const sum = (sumArray) => {
    let totalValue = 0;

    for(let i in sumArray) {
        totalValue += sumArray[i];
    }

    return totalValue;
};

console.log(sum([1, 2, 3]));
console.log(sum([10, 20, 30, 40]));

function sum1(numbers) {
    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
        total = total + numbers[i];
    }

    return total;
}

console.log(sum1([1, 2, 3]));
console.log(sum1([10, 20, 30, 40]));

// Opgave 2
function max(array) {
    let største = array[0];

    for(let i = 0; i < array.length; i++) {
       if (array[i] > største){
        største = array[i];
       }
    }

    return største;
}
console.log(max([2, 3, 1]));


// Opgave 3
function countVowels(string) {
    let vowels = 'aeiouyæøå';
    let count = 0;

    string = string.toLowerCase();

    for(let tegn of string) {
        if (vowels.indexOf(tegn) !== -1 ) {
            count++;
        }
    }
    return count;

} 

console.log(countVowels('Åge bøjede syv fine rør ud.'));

// Opgave 4
function filterOdd(array) {
    let result = [];

    for(let number of array) {
        if(number % 2 !== 0) {
            result.push(number);
        }
    }
    return result;
}

console.log(filterOdd([1, 2, 3, 4, 5]));

// Opgave 5


// Opgave 6


// Opgave 7


// Opgave 8


// Opgave 9


// Opgave 10


// Opgave 11


// Opgave 12


// Opgave 13


// Opgave 14


// Opgave 15