// PathfindingAlgorithms.js
// BFS and DFS search + animation logic

export class PathfindingAlgorithms {
  /**
   * BFS search for shortest path
   * @param {number[][]} grid
   * @param {object} start {x, y}
   * @param {object} end {x, y}
   * @returns {Array} path as [{x, y}]
   */
  static bfs(grid, start, end) {
    const rows = grid.length;
    const cols = grid[0].length;
    const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
    const queue = [[start]];
    visited[start.y][start.x] = true;
    while (queue.length) {
      const path = queue.shift();
      const { x, y } = path[path.length - 1];
      if (x === end.x && y === end.y) return path;
      for (const [dx, dy] of [[0,1],[1,0],[0,-1],[-1,0]]) {
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && nx < cols && ny >= 0 && ny < rows && !visited[ny][nx] && grid[ny][nx] === 0) {
          visited[ny][nx] = true;
          queue.push([...path, {x: nx, y: ny}]);
        }
      }
    }
    return [];
  }

  /**
   * DFS search for any path
   */
  static dfs(grid, start, end) {
    const rows = grid.length;
    const cols = grid[0].length;
    const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
    const stack = [[start]];
    visited[start.y][start.x] = true;
    while (stack.length) {
      const path = stack.pop();
      const { x, y } = path[path.length - 1];
      if (x === end.x && y === end.y) return path;
      for (const [dx, dy] of [[0,1],[1,0],[0,-1],[-1,0]]) {
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && nx < cols && ny >= 0 && ny < rows && !visited[ny][nx] && grid[ny][nx] === 0) {
          visited[ny][nx] = true;
          stack.push([...path, {x: nx, y: ny}]);
        }
      }
    }
    return [];
  }
}
