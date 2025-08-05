'use strict';

process.stdin.resume();
process.stdin.setEncoding('utf-8');

let inputString: string = '';
let inputLines: string[] = [];
let currentLine: number = 0;

process.stdin.on('data', function (inputStdin: string): void {
    inputString += inputStdin;
});

process.stdin.on('end', function (): void {
    inputLines = inputString.split('\n');
    inputString = '';

    main();
});

function readLine(): string {
    return inputLines[currentLine++];
}

function isMultiple(n: number, multiply: number) {
    if ((n % multiply) == 0) {
        return true
    }
    return false
}
function writeLine(str: string) {
    // Printing process.stdout property value 
    // process.stdout.write(`${str}`);
    console.log(str)
}


/*
 * Complete the 'fizzBuzz' function below.
 *
 * The function accepts INTEGER n as parameter.
 */

function fizzBuzz(n: number): void {
    // constrains
    // if (n < (2 * (10 ^ 5)) || n <= 0) { 
    if (n <= 0) {
        console.log(`Constrains 0 < n < 2 * 10^5 `)
        return;
    }
    // sample use  inital one and minor or equal to n
    for (let index = 1; index <= n; index++) {

        const isFive = isMultiple(index, 5)
        const isThree = isMultiple(index, 3)

        const strategy: { [x: string]: Function } = {
            'true:true': case1,
            'false:true': case2,
            'true:false': case3,
            'false:false': case4
        }
        const id: string = `${isFive}:${isThree}`
        strategy[id](index)

    }
}

function case4(index: number) {
    writeLine(index.toString())
}

function case3() {
    writeLine('Buzz')
}

function case2() {
    writeLine('Fizz')
}

function case1() {
    writeLine('FizzBuzz')
}

function main() {
    const n: number = parseInt(readLine().trim(), 10);

    fizzBuzz(n);
}
