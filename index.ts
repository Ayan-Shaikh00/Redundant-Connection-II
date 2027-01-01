
function findRedundantDirectedConnection(edges: number[][]): number[] {
    const n = edges.length;
    const parent = new Array(n + 1).fill(0);

    let firstEdge: number[] = [];
    let secondEdge: number[] = [];

    // Step 1: Detect a node with two parents
    for (const edge of edges) {
        const [u, v] = edge;

        if (parent[v] === 0) {
            parent[v] = u;
        } else {
            firstEdge = [parent[v], v];
            secondEdge = [u, v];

            // Temporarily skip the second edge
            edge[0] = -1;
        }
    }

    // Step 2: Initialize Union-Find
    const uf = Array.from(
        { length: n + 1 },
        (_, i) => i
    );

    function find(x: number): number {
        if (uf[x] !== x) {
            uf[x] = find(uf[x]);
        }
        return uf[x];
    }

    // Step 3: Detect cycle
    for (const [u, v] of edges) {
        if (u === -1) continue;

        const rootU = find(u);
        const rootV = find(v);

        if (rootU === rootV) {
            // Cycle detected
            return firstEdge.length > 0
                ? firstEdge
                : [u, v];
        }

        uf[rootV] = rootU;
    }

    // No cycle after skipping second edge
    return secondEdge;
}
