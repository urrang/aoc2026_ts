import { readFileSync } from 'node:fs';

const lines = readFileSync(new URL('./input.txt', import.meta.url), 'utf8')
    .trim()
    .split('\n');

const originalSeed = lines[0].split(': ')[1].split('');
const start = Number(lines[1].split(': ')[1]);
const length = Number(lines[2].split(': ')[1]);

function part1() {
    let seed = [...originalSeed];
    let n = 1;
    while (seed.length < start + length) {
        const slice = seed.slice(n - 1, n - 1 + n);
        while (slice.length) {
            seed.push(slice.pop()!);
        }

        n++;
    }

    return seed.join('').substring(start - 1, start - 1 + length);
}

console.log('Part 1:', part1());
