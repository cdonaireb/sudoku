/**
 * Infinite Sudoku Generator & Solver Engine
 * Generates randomized 9x9 puzzles with guaranteed unique solutions
 * across Easy, Normal, and Hard difficulty levels.
 */
(function (global) {
  'use strict';

  const DIFFICULTIES = {
    easy: {
      id: 'easy',
      label: 'Easy',
      subtitle: 'Gentle warm-up with plenty of clues',
      cluesRange: [40, 44],
      badge: '40–44 clues'
    },
    normal: {
      id: 'normal',
      label: 'Normal',
      subtitle: 'Balanced logic and steady deduction',
      cluesRange: [32, 36],
      badge: '32–36 clues'
    },
    hard: {
      id: 'hard',
      label: 'Hard',
      subtitle: 'Deep scanning and tricky intersections',
      cluesRange: [25, 28],
      badge: '25–28 clues'
    }
  };

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function boxIndex(r, c) {
    return Math.floor(r / 3) * 3 + Math.floor(c / 3);
  }

  function countBits(mask) {
    let n = mask;
    let count = 0;
    while (n) {
      n &= n - 1;
      count++;
    }
    return count;
  }

  /**
   * Builds row, col, and box bitmasks from an 81-length board array.
   * Returns null if any conflict exists.
   */
  function buildMasks(board) {
    const rows = new Int32Array(9);
    const cols = new Int32Array(9);
    const boxes = new Int32Array(9);

    for (let i = 0; i < 81; i++) {
      const val = board[i];
      if (val === 0) continue;
      const r = Math.floor(i / 9);
      const c = i % 9;
      const b = boxIndex(r, c);
      const bit = 1 << val;
      if ((rows[r] & bit) || (cols[c] & bit) || (boxes[b] & bit)) {
        return null;
      }
      rows[r] |= bit;
      cols[c] |= bit;
      boxes[b] |= bit;
    }
    return { rows, cols, boxes };
  }

  /**
   * Generates a complete, valid, randomized 9x9 Sudoku solution (81-element array).
   */
  function generateSolvedBoard() {
    const board = new Array(81).fill(0);
    const rows = new Int32Array(9);
    const cols = new Int32Array(9);
    const boxes = new Int32Array(9);

    // Pre-fill the 3 independent diagonal 3x3 boxes randomly for instant speed
    const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    for (let boxStart = 0; boxStart < 9; boxStart += 3) {
      shuffle(digits);
      let idx = 0;
      for (let dr = 0; dr < 3; dr++) {
        for (let dc = 0; dc < 3; dc++) {
          const r = boxStart + dr;
          const c = boxStart + dc;
          const val = digits[idx++];
          const bit = 1 << val;
          board[r * 9 + c] = val;
          rows[r] |= bit;
          cols[c] |= bit;
          boxes[boxIndex(r, c)] |= bit;
        }
      }
    }

    const ALL_DIGITS_MASK = 0b1111111110; // bits 1..9

    function fill() {
      // Find empty cell with Minimum Remaining Values (MRV)
      let bestCell = -1;
      let bestMask = 0;
      let bestCount = 10;

      for (let i = 0; i < 81; i++) {
        if (board[i] !== 0) continue;
        const r = Math.floor(i / 9);
        const c = i % 9;
        const b = boxIndex(r, c);
        const used = rows[r] | cols[c] | boxes[b];
        const avail = ALL_DIGITS_MASK & ~used;
        const cnt = countBits(avail);
        if (cnt === 0) return false;
        if (cnt < bestCount) {
          bestCount = cnt;
          bestCell = i;
          bestMask = avail;
          if (cnt === 1) break;
        }
      }

      if (bestCell === -1) return true; // Board complete

      const candidates = [];
      for (let d = 1; d <= 9; d++) {
        if (bestMask & (1 << d)) candidates.push(d);
      }
      shuffle(candidates);

      const r = Math.floor(bestCell / 9);
      const c = bestCell % 9;
      const b = boxIndex(r, c);

      for (let k = 0; k < candidates.length; k++) {
        const val = candidates[k];
        const bit = 1 << val;
        board[bestCell] = val;
        rows[r] |= bit;
        cols[c] |= bit;
        boxes[b] |= bit;

        if (fill()) return true;

        board[bestCell] = 0;
        rows[r] &= ~bit;
        cols[c] &= ~bit;
        boxes[b] &= ~bit;
      }

      return false;
    }

    fill();
    return board;
  }

  /**
   * Counts valid solutions up to `limit` (default 2) using MRV backtracking.
   * Fast uniqueness verifier.
   */
  function countSolutions(puzzle, limit) {
    const maxCount = limit || 2;
    const masks = buildMasks(puzzle);
    if (!masks) return 0;

    const board = puzzle.slice();
    const { rows, cols, boxes } = masks;
    const ALL_DIGITS_MASK = 0b1111111110;
    let solutions = 0;

    function search() {
      if (solutions >= maxCount) return;

      let bestCell = -1;
      let bestMask = 0;
      let bestCount = 10;

      for (let i = 0; i < 81; i++) {
        if (board[i] !== 0) continue;
        const r = Math.floor(i / 9);
        const c = i % 9;
        const b = boxIndex(r, c);
        const avail = ALL_DIGITS_MASK & ~(rows[r] | cols[c] | boxes[b]);
        const cnt = countBits(avail);
        if (cnt === 0) return;
        if (cnt < bestCount) {
          bestCount = cnt;
          bestCell = i;
          bestMask = avail;
          if (cnt === 1) break;
        }
      }

      if (bestCell === -1) {
        solutions++;
        return;
      }

      const r = Math.floor(bestCell / 9);
      const c = bestCell % 9;
      const b = boxIndex(r, c);

      for (let d = 1; d <= 9; d++) {
        const bit = 1 << d;
        if (!(bestMask & bit)) continue;
        board[bestCell] = d;
        rows[r] |= bit;
        cols[c] |= bit;
        boxes[b] |= bit;

        search();

        board[bestCell] = 0;
        rows[r] &= ~bit;
        cols[c] &= ~bit;
        boxes[b] &= ~bit;

        if (solutions >= maxCount) return;
      }
    }

    search();
    return solutions;
  }

  /**
   * Generates a unique-solution Sudoku puzzle for the requested difficulty.
   * Passing 'random' picks one of easy, normal, or hard at random.
   */
  function generatePuzzle(difficultyKey) {
    const keys = Object.keys(DIFFICULTIES);
    const chosenKey =
      difficultyKey && DIFFICULTIES[difficultyKey]
        ? difficultyKey
        : keys[Math.floor(Math.random() * keys.length)];

    const config = DIFFICULTIES[chosenKey];
    const targetClues = randomInt(config.cluesRange[0], config.cluesRange[1]);

    const solution = generateSolvedBoard();
    const puzzle = solution.slice();

    // Order cells randomly for carving while checking uniqueness
    const indices = Array.from({ length: 81 }, (_, i) => i);
    shuffle(indices);

    let clues = 81;
    for (let i = 0; i < indices.length && clues > targetClues; i++) {
      const idx = indices[i];
      const backup = puzzle[idx];
      puzzle[idx] = 0;

      if (countSolutions(puzzle, 2) !== 1) {
        puzzle[idx] = backup;
      } else {
        clues--;
      }
    }

    return {
      id: Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7),
      difficulty: chosenKey,
      cluesCount: clues,
      puzzle: puzzle,
      solution: solution
    };
  }

  /**
   * Returns an array of conflicting cell indices for a given 81-cell board.
   */
  function findConflicts(board) {
    const conflicts = new Set();

    // Check rows
    for (let r = 0; r < 9; r++) {
      const seen = new Map();
      for (let c = 0; c < 9; c++) {
        const idx = r * 9 + c;
        const v = board[idx];
        if (!v) continue;
        if (seen.has(v)) {
          conflicts.add(idx);
          conflicts.add(seen.get(v));
        } else {
          seen.set(v, idx);
        }
      }
    }

    // Check columns
    for (let c = 0; c < 9; c++) {
      const seen = new Map();
      for (let r = 0; r < 9; r++) {
        const idx = r * 9 + c;
        const v = board[idx];
        if (!v) continue;
        if (seen.has(v)) {
          conflicts.add(idx);
          conflicts.add(seen.get(v));
        } else {
          seen.set(v, idx);
        }
      }
    }

    // Check 3x3 boxes
    for (let br = 0; br < 3; br++) {
      for (let bc = 0; bc < 3; bc++) {
        const seen = new Map();
        for (let dr = 0; dr < 3; dr++) {
          for (let dc = 0; dc < 3; dc++) {
            const idx = (br * 3 + dr) * 9 + (bc * 3 + dc);
            const v = board[idx];
            if (!v) continue;
            if (seen.has(v)) {
              conflicts.add(idx);
              conflicts.add(seen.get(v));
            } else {
              seen.set(v, idx);
            }
          }
        }
      }
    }

    return conflicts;
  }

  global.SudokuEngine = {
    DIFFICULTIES: DIFFICULTIES,
    generateSolvedBoard: generateSolvedBoard,
    countSolutions: countSolutions,
    generatePuzzle: generatePuzzle,
    findConflicts: findConflicts
  };
})(window);
