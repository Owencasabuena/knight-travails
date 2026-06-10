import { getValidMoves } from "./getValidMoves.js";

export function knightMoves(startPos, targetPos) {
    let pathsQueue = [];
    pathsQueue.push([startPos]);

    let visited = new Set();
    visited.add(startPos.toString());

    let current = startPos;
    while(pathsQueue.length > 0) {
        let currentPath = pathsQueue.shift();
        let currentPos = currentPath[currentPath.length - 1];
        if(currentPos[0] === targetPos[0] && currentPos[1] === targetPos[1]) {
            return currentPath;
        } else {
            let validMoves = getValidMoves(currentPos);
            validMoves.forEach((validMove) => {
                if(!visited.has(validMove.toString())) {
                   visited.add(validMove.toString());
                   let newPath = [...currentPath, validMove];
                   pathsQueue.push(newPath);
                }
            })
        }
    }
}