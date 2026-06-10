import { knightMoves } from "./knightMoves.js"; // Adjust the filename if yours is different

function displayKnightPath(start, target) {
    const path = knightMoves(start, target);
    
    const movesCount = path.length - 1;

    console.log(`> knightMoves([${start}], [${target}])`);
    console.log(`=> You made it in ${movesCount} moves!  Here's your path:`);
    
    path.forEach(square => {
        console.log(`  [${square[0]},${square[1]}]`);
    });
}

// --- Test Cases ---

console.log("\n--- Test 1: Simple Jump ---");
displayKnightPath([0,0], [1,2]);

console.log("\n--- Test 2: Multiple Moves ---");
displayKnightPath([0,0], [3,3]);

console.log("\n--- Test 3: The Example Output ---");
displayKnightPath([3,3], [4,3]);

console.log("\n--- Test 4: The Long Haul ---");
displayKnightPath([0,0], [7,7]);