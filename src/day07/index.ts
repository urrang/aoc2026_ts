import { readFileSync } from 'node:fs';

type Location =
    | { type: 'at'; x: number; y: number }
    | { type: 'offset'; dx: number; dy: number; from: string }
    | { type: 'between'; a: string; b: string };

function parseLocation(str: string): Location {
    if (str.startsWith('at ')) {
        const [x, y] = str.slice(3).split(',').map(Number);
        return { type: 'at', x, y };
    }

    if (str.startsWith('between ')) {
        const [a, b] = str.slice(8).split(' and ');
        return { type: 'between', a, b };
    }

    const [coords, from] = str.split(' from ');
    const [dx, dy] = coords.split(',').map(Number);
    return { type: 'offset', dx, dy, from };
}

const locationMap = readFileSync(
    new URL('./input.txt', import.meta.url),
    'utf8',
)
    .trim()
    .split('\n')
    .reduce(
        (acc, line) => {
            const [id, rest] = line.split(' is ');

            return { ...acc, [id]: parseLocation(rest) };
        },
        {} as Record<string, Location>,
    );

function findLocation(id: string): { x: number; y: number } {
    const loc = locationMap[id];
    if (loc.type === 'at') {
        return { x: loc.x, y: loc.y };
    }

    if (loc.type === 'offset') {
        const { x: fromX, y: fromY } = findLocation(loc.from);
        return { x: fromX + loc.dx, y: fromY + loc.dy };
    }

    if (loc.type === 'between') {
        const { x: ax, y: ay } = findLocation(loc.a);
        const { x: bx, y: by } = findLocation(loc.b);
        return { x: (ax + bx) / 2, y: (ay + by) / 2 };
    }

    throw new Error(`Unknown location type for ${id}`);
}

console.log('Part 1:', findLocation('SHOVEL'));
// console.log('Part 2:', findLocation('X'));
