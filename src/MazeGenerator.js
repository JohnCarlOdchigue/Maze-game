// MazeGenerator.js
// Generates a maze using Prim's or Kruskal's algorithm

export class MazeGenerator {
  constructor(rows = 25, cols = 25, algorithm = 'prims') {
    this.rows = rows;
    this.cols = cols;
    this.algorithm = algorithm;
    this.grid = [];
  }

  /**
   * Generates a maze grid
   * @returns {number[][]} 2D array (0 = path, 1 = wall)
   */
  generate() {
    if (this.algorithm === 'prims') {
      return this.generatePrims();
    } else {
      return this.generateKruskals();
    }
  }

  // Randomized Prim's algorithm for maze generation
  generatePrims() {
    // Initialize grid: 1 = wall, 0 = path
    this.grid = Array.from({ length: this.rows }, () => Array(this.cols).fill(1));
    // Start at random odd cell
    let startY = Math.floor(Math.random() * (this.rows / 2)) * 2 + 1;
    let startX = Math.floor(Math.random() * (this.cols / 2)) * 2 + 1;
    this.grid[startY][startX] = 0;
    let walls = [];
    for (const [dy, dx] of [[0,2],[0,-2],[2,0],[-2,0]]) {
      let ny = startY + dy, nx = startX + dx;
      if (ny > 0 && ny < this.rows && nx > 0 && nx < this.cols) {
        walls.push([startY + dy, startX + dx, startY, startX]);
      }
    }
    while (walls.length) {
      const idx = Math.floor(Math.random() * walls.length);
      const [wy, wx, py, px] = walls.splice(idx, 1)[0];
      if (wy > 0 && wy < this.rows && wx > 0 && wx < this.cols && this.grid[wy][wx] === 1) {
        // Check if only one adjacent cell is a path
        let count = 0;
        for (const [dy, dx] of [[0,2],[0,-2],[2,0],[-2,0]]) {
          let ny = wy + dy, nx = wx + dx;
          if (ny >= 0 && ny < this.rows && nx >= 0 && nx < this.cols && this.grid[ny][nx] === 0) count++;
        }
        if (count === 1) {
          this.grid[wy][wx] = 0;
          this.grid[(wy+py)/2][(wx+px)/2] = 0;
          for (const [dy, dx] of [[0,2],[0,-2],[2,0],[-2,0]]) {
            let ny = wy + dy, nx = wx + dx;
            if (ny > 0 && ny < this.rows && nx > 0 && nx < this.cols && this.grid[ny][nx] === 1) {
              walls.push([ny, nx, wy, wx]);
            }
          }
        }
      }
    }
    // Ensure entrance and exit
    this.grid[1][0] = 0;
    this.grid[this.rows-2][this.cols-1] = 0;
    return this.grid;
  }

  // Simple Kruskal's algorithm (placeholder)
  generateKruskals() {
    // Fill with walls
    this.grid = Array.from({ length: this.rows }, () => Array(this.cols).fill(1));
    // Carve a different path for demo
    for (let j = 0; j < this.cols; j++) {
      this.grid[1][j] = 0;
    }
    for (let i = 1; i < this.rows; i++) {
      this.grid[i][this.cols - 2] = 0;
    }
    return this.grid;
  }
}
