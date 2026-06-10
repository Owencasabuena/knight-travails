export function getValidMoves(currentPos) {
    const validJumps = [[1, 2], 
                        [2, 1], 
                        [2, -1], 
                        [1, -2], 
                        [-1, -2], 
                        [-2, -1], 
                        [-2, 1], 
                        [-1, 2]];

    let successfulJumps = [];
    for(let i = 0; i < validJumps.length; i++) {
        let nextX = currentPos[0] + validJumps[i][0];
        let nextY = currentPos[1] + validJumps[i][1];

        if (nextX >= 0 && nextX <= 7 &&
            nextY >= 0 && nextY <= 7
        ) {
            successfulJumps.push([nextX, nextY]);
        }
    }

    return successfulJumps;
}