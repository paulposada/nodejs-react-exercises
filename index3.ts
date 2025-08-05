'use strict';

import { WriteStream, createWriteStream } from "fs";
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



/*
 * Complete the 'twins' function below.
 *
 * The function is expected to return a STRING_ARRAY.
 * The function accepts following parameters:
 *  1. STRING_ARRAY a
 *  2. STRING_ARRAY b
 */

function twins(a: string[], b: string[]): string[] {
    const result: string[] =[]
    
    a.forEach((r, index, ) => {

    })
    return result
}

function main() {
    const ws: WriteStream = createWriteStream(process.env['OUTPUT_PATH']);

    const aCount: number = parseInt(readLine().trim(), 10);

    let a: string[] = [];

    for (let i: number = 0; i < aCount; i++) {
        const aItem: string = readLine();
        a.push(aItem);
    }

    const bCount: number = parseInt(readLine().trim(), 10);

    let b: string[] = [];

    for (let i: number = 0; i < bCount; i++) {
        const bItem: string = readLine();
        b.push(bItem);
    }

    const result: string[] = twins(a, b);

    ws.write(result.join('\n') + '\n');

    ws.end();
}
