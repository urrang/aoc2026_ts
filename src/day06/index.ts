import { readFileSync } from 'node:fs';

const lines = readFileSync(new URL('./input.txt', import.meta.url), 'utf8')
    .trim()
    .split('\n');

const instructions = lines.map((line) => {
    const [id, connections] = line.split('-');
    return { id, connections: connections.split(',') };
});

const graph = new Map<string, Set<string>>();
for (const { id, connections } of instructions) {
    if (!graph.has(id)) {
        graph.set(id, new Set());
    }

    for (const connection of connections) {
        if (!graph.has(connection)) {
            graph.set(connection, new Set());
        }

        graph.get(id)?.add(connection);
        graph.get(connection)?.add(id);
    }
}

function part1() {
    const outerNodes = graph
        .entries()
        .filter(([_, connections]) => connections.size <= 3)
        .map(([id, _]) => id);

    const queue = [...outerNodes];
    const visited = new Set<string>(queue);

    let head = 0;
    while (head < queue.length) {
        const id = queue[head++];

        for (const connection of graph.get(id) ?? []) {
            if (!visited.has(connection)) {
                visited.add(id);
                queue.push(connection);
            }
        }
    }

    return queue[queue.length - 1];
}

console.log('Part 1:', part1());
