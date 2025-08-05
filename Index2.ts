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
 * Complete the 'getResponses' function below.
 *
 * The function is expected to return a STRING_ARRAY.
 * The function accepts following parameters:
 *  1. STRING_ARRAY valid_auth_tokens
 *  2. 2D_STRING_ARRAY requests
 * 
 * @note: the test case 7 and 9 fails 'cuz it generate {trucante} error on write console
 * with more time i would love to try to solve those tests.
 */

function getResponses(valid_auth_tokens: string[], requests: string[][]): string[] {
    // Write your code here
    const response : string[] = []
    requests.forEach(r => {
        console.log({r})
        const [method, urlPassed] = r
        const url = new URL(urlPassed);
        const token = url.searchParams.get('token')
        const csrf = url.searchParams.get('csrf')
        url.searchParams.delete('csrf');
        url.searchParams.delete('token');
        // VALIDATE METHOD
        const validateCSRF: string[] = ['POST']
        if (validateCSRF.includes(method.toUpperCase())) {
            if (csrf && csrf.length >= 8 && isAlphaNumeric(csrf)) {
                url.searchParams.delete('csrf');
                validateToken(token, valid_auth_tokens, url, response);
            } else {
                response.push('INVALID')
            }
        } else {
            // valte token
            validateToken(token, valid_auth_tokens, url, response);
        }
    })
    return response
}

function isAlphaNumeric(str: string) {
    const regex = /^[a-z0-9]+$/;
    return regex.test(str);
}
function validateToken(token: string | null, valid_auth_tokens: string[], url: URL, response: string[]) {
    if (token && valid_auth_tokens.includes(token)) {
        // format valid response
        const params: string[] = [];
        params.push('VALID');
        for (const key of url.searchParams.keys()) {
            if (key)
            params.push(key);
            const str = url.searchParams.get(key);
            // console.log({key, str})
            params.push(str || '');
        }
        response.push(params.toString());
    } else {
        response.push('INVALID');
    }
}

function main() {
    const ws: WriteStream = createWriteStream(process.env['OUTPUT_PATH']);

    const valid_auth_tokensCount: number = parseInt(readLine().trim(), 10);

    let valid_auth_tokens: string[] = [];

    for (let i: number = 0; i < valid_auth_tokensCount; i++) {
        const valid_auth_tokensItem: string = readLine();
        valid_auth_tokens.push(valid_auth_tokensItem);
    }

    const requestsRows: number = parseInt(readLine().trim(), 10);

    const requestsColumns: number = parseInt(readLine().trim(), 10);

    let requests: string[][] = Array(requestsRows);

    for (let i: number = 0; i < requestsRows; i++) {
        requests[i] = readLine().replace(/\s+$/g, '').split(' ');
    }

    const result: string[] = getResponses(valid_auth_tokens, requests);
    ws.write(result.join('\n') + '\n');

    // TRY to solve {TRUNCATE} error
    // result.forEach(r => {
    //     ws.write(result + '\n');
    // })

    ws.end();
}
