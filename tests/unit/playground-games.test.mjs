import test, { describe } from "node:test";
import assert from "node:assert/strict";

import { PLAYGROUND_GAMES } from "../../frontend/src/data/playgroundData.js";
import {
  DIFFICULTIES,
  createGuessGameState,
  submitGuessTurn,
  validateGuessInput,
} from "../../frontend/src/services/games/guessNumberLogic.js";
import {
  RPS_CHOICES,
  evaluateRpsRound,
  pickComputerChoice,
} from "../../frontend/src/services/games/rockPaperScissorsLogic.js";
import {
  applyMove,
  chooseComputerMove,
  createEmptyBoard,
  evaluateBoard,
  isValidMove,
} from "../../frontend/src/services/games/ticTacToeLogic.js";

describe("Playground catalog integrity", () => {
  test("defines the three expected separate game routes", () => {
    assert.deepEqual(
      PLAYGROUND_GAMES.map((g) => g.route),
      [
        "/playground/guess-the-number",
        "/playground/rock-paper-scissors",
        "/playground/tic-tac-toe",
      ]
    );
  });
});

describe("Guess the Number logic", () => {
  test("supports Easy (1-50), Medium (1-100), and Hard (1-500) ranges", () => {
    assert.deepEqual([DIFFICULTIES.easy.min, DIFFICULTIES.easy.max], [1, 50]);
    assert.deepEqual([DIFFICULTIES.medium.min, DIFFICULTIES.medium.max], [1, 100]);
    assert.deepEqual([DIFFICULTIES.hard.min, DIFFICULTIES.hard.max], [1, 500]);

    const easyMin = createGuessGameState("easy", () => 0);
    const easyMax = createGuessGameState("easy", () => 0.9999);
    assert.equal(easyMin.target, 1);
    assert.equal(easyMax.target, 50);

    const hardMax = createGuessGameState("hard", () => 0.9999);
    assert.equal(hardMax.target, 500);
  });

  test("rejects invalid inputs without incrementing attempts", () => {
    const state = createGuessGameState("medium", () => 0.49); // target = 50
    for (const invalid of ["", "   ", "abc", "12.5", "0", "-5", "101"]) {
      assert.equal(validateGuessInput(invalid, "medium").valid, false);
      const res = submitGuessTurn(state, invalid);
      assert.ok(res.error);
      assert.equal(res.state.attempts, 0);
    }
  });

  test("reports too low, too high, win, and prevents additional guesses after winning", () => {
    let state = createGuessGameState("medium", () => 0.49); // target = 50
    assert.equal(state.target, 50);

    let res = submitGuessTurn(state, "25");
    assert.equal(res.error, null);
    assert.equal(res.state.status, "too-low");
    assert.equal(res.state.attempts, 1);
    state = res.state;

    res = submitGuessTurn(state, "75");
    assert.equal(res.error, null);
    assert.equal(res.state.status, "too-high");
    assert.equal(res.state.attempts, 2);
    state = res.state;

    res = submitGuessTurn(state, "50");
    assert.equal(res.error, null);
    assert.equal(res.state.status, "won");
    assert.equal(res.state.attempts, 3);
    state = res.state;

    // Extra guess after winning is blocked
    const afterWin = submitGuessTurn(state, "50");
    assert.ok(afterWin.error);
    assert.equal(afterWin.state.attempts, 3);
  });
});

describe("Rock Paper Scissors logic", () => {
  test("evaluates win, lose, and draw rules accurately", () => {
    assert.equal(evaluateRpsRound("rock", "scissors").outcome, "win");
    assert.equal(evaluateRpsRound("scissors", "paper").outcome, "win");
    assert.equal(evaluateRpsRound("paper", "rock").outcome, "win");

    assert.equal(evaluateRpsRound("scissors", "rock").outcome, "lose");
    assert.equal(evaluateRpsRound("paper", "scissors").outcome, "lose");
    assert.equal(evaluateRpsRound("rock", "paper").outcome, "lose");

    for (const choice of RPS_CHOICES) {
      assert.equal(evaluateRpsRound(choice.id, choice.id).outcome, "draw");
    }
  });

  test("computer choice always picks a valid move", () => {
    assert.equal(pickComputerChoice(() => 0.0), "rock");
    assert.equal(pickComputerChoice(() => 0.5), "paper");
    assert.equal(pickComputerChoice(() => 0.99), "scissors");
  });
});

describe("Tic Tac Toe logic", () => {
  test("detects horizontal, vertical, diagonal wins and draws", () => {
    // Horizontal win
    const horiz = evaluateBoard(["X", "X", "X", "O", "O", null, null, null, null]);
    assert.equal(horiz.winner, "X");
    assert.deepEqual(horiz.winningLine, [0, 1, 2]);

    // Vertical win
    const vert = evaluateBoard(["O", "X", null, "O", "X", null, "O", null, "X"]);
    assert.equal(vert.winner, "O");
    assert.deepEqual(vert.winningLine, [0, 3, 6]);

    // Diagonal win
    const diag = evaluateBoard(["X", "O", null, "O", "X", null, null, null, "X"]);
    assert.equal(diag.winner, "X");
    assert.deepEqual(diag.winningLine, [0, 4, 8]);

    // Draw
    const draw = evaluateBoard(["X", "O", "X", "X", "O", "O", "O", "X", "X"]);
    assert.equal(draw.winner, null);
    assert.equal(draw.isDraw, true);
    assert.equal(draw.isGameOver, true);
  });

  test("prevents occupied-cell moves and post-game moves", () => {
    let board = createEmptyBoard();
    board = applyMove(board, 4, "X");
    assert.equal(isValidMove(board, 4), false);
    assert.equal(applyMove(board, 4, "O"), board);

    const wonBoard = ["X", "X", "X", "O", "O", null, null, null, null];
    assert.equal(isValidMove(wonBoard, 5), false);
    assert.equal(applyMove(wonBoard, 5, "O"), wonBoard);
  });

  test("computer AI wins when possible, blocks opponent wins, and always picks an unoccupied cell", () => {
    const cpuWinBoard = ["X", "X", null, "O", "O", null, "X", null, null];
    assert.equal(chooseComputerMove(cpuWinBoard, "O"), 5);

    const blockBoard = ["X", "X", null, "O", null, null, null, null, null];
    assert.equal(chooseComputerMove(blockBoard, "O"), 2);

    const midBoard = ["X", "O", "X", null, "O", null, null, "X", null];
    const move = chooseComputerMove(midBoard, "O");
    assert.equal(midBoard[move], null);
  });
});
