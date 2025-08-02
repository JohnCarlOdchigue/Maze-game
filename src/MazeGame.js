// MazeGame.js
// Canvas rendering, user input, event wiring

import { MazeGenerator } from './MazeGenerator.js';
import { PathfindingAlgorithms } from './PathfindingAlgorithms.js';

export class MazeGame {
  constructor(canvas, controls) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.controls = controls;
    this.rows = 25;
    this.cols = 25;
    this.algorithm = 'prims';
    this.grid = [];
    this.player = { x: 1, y: 0 };
    this.goal = { x: this.cols - 2, y: this.rows - 1 };
    this.path = [];
    this.init();
  }

  init() {
    this.generateMaze();
    this.bindControls();
    this.draw();
  }

  generateMaze() {
    const generator = new MazeGenerator(this.rows, this.cols, this.algorithm);
    this.grid = generator.generate();
    this.player = { x: 1, y: 0 };
    this.goal = { x: this.cols - 2, y: this.rows - 1 };
    this.path = [];
  }

  bindControls() {
    document.addEventListener('keydown', e => {
      if (['w','a','s','d','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key.toLowerCase())) {
        let dx = 0, dy = 0;
        if (e.key === 'w' || e.key === 'ArrowUp') dy = -1;
        if (e.key === 's' || e.key === 'ArrowDown') dy = 1;
        if (e.key === 'a' || e.key === 'ArrowLeft') dx = -1;
        if (e.key === 'd' || e.key === 'ArrowRight') dx = 1;
        this.movePlayer(dx, dy);
      }
    });
    this.controls.generate.onclick = () => {
      this.generateMaze();
      // Force a new random seed for maze generation
      this.generateMaze();
      this.draw();
    };
    this.controls.solve.onclick = () => {
      this.solveMaze();
    };
    this.controls.reset.onclick = () => {
      this.player = { x: 1, y: 0 };
      this.path = [];
      this.draw();
    };
    this.controls.size.onchange = e => {
      this.rows = this.cols = parseInt(e.target.value);
      this.generateMaze();
      this.draw();
    };
    this.controls.algorithm.onchange = e => {
      this.algorithm = e.target.value;
      this.generateMaze();
      this.draw();
    };
  }

  movePlayer(dx, dy) {
    const nx = this.player.x + dx;
    const ny = this.player.y + dy;
    if (nx >= 0 && nx < this.cols && ny >= 0 && ny < this.rows && this.grid[ny][nx] === 0) {
      this.player.x = nx;
      this.player.y = ny;
      if (nx === this.goal.x && ny === this.goal.y) {
        alert('You win!');
      }
      this.draw();
    }
  }

  solveMaze() {
    const algo = this.controls.algorithm.value === 'bfs' ? 'bfs' : 'dfs';
    this.path = PathfindingAlgorithms[algo](this.grid, this.player, this.goal);
    this.animatePath();
  }

  animatePath() {
    if (!this.path.length) return;
    let i = 0;
    const drawStep = () => {
      if (i < this.path.length) {
        this.draw(this.path.slice(0, i + 1));
        i++;
        setTimeout(drawStep, Math.max(1, 500 / (this.rows * this.cols)));
      }
    };
    drawStep();
  }

  draw(path = []) {
    const cellSize = Math.floor(Math.min(this.canvas.width, this.canvas.height) / Math.max(this.rows, this.cols));
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    for (let y = 0; y < this.rows; y++) {
      for (let x = 0; x < this.cols; x++) {
        if (this.grid[y][x] === 1) {
          this.ctx.fillStyle = '#333';
        } else {
          this.ctx.fillStyle = '#eee';
        }
        this.ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
      }
    }
    // Draw path
    if (path.length) {
      this.ctx.strokeStyle = 'green';
      this.ctx.lineWidth = 3;
      this.ctx.beginPath();
      for (let i = 0; i < path.length; i++) {
        const {x, y} = path[i];
        if (i === 0) {
          this.ctx.moveTo(x * cellSize + cellSize/2, y * cellSize + cellSize/2);
        } else {
          this.ctx.lineTo(x * cellSize + cellSize/2, y * cellSize + cellSize/2);
        }
      }
      this.ctx.stroke();
    }
    // Draw player
    this.ctx.fillStyle = 'green';
    this.ctx.beginPath();
    this.ctx.arc(this.player.x * cellSize + cellSize/2, this.player.y * cellSize + cellSize/2, cellSize/3, 0, 2 * Math.PI);
    this.ctx.fill();
    // Draw goal
    this.ctx.fillStyle = 'red';
    this.ctx.fillRect(this.goal.x * cellSize + cellSize/4, this.goal.y * cellSize + cellSize/4, cellSize/2, cellSize/2);
  }
}
