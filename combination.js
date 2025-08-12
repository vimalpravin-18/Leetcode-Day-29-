/**
 * @param {number} n
 * @param {number} k
 * @return {number[][]}
 */
var combine = function(n, k) {
    const result = [];
    
    function backtrack(startNum, currentCombination) {
        // Base case: a valid combination of size k is found.
        if (currentCombination.length === k) {
            // Add a copy of the combination to the result.
            result.push([...currentCombination]);
            return;
        }
        
        // Explore numbers from startNum to n.
        for (let i = startNum; i <= n; i++) {
            // Choose: Add the number to the current path.
            currentCombination.push(i);
            
            // Explore: Recurse with the next number.
            backtrack(i + 1, currentCombination);
            
            // Unchoose (Backtrack): Remove the number to try the next one.
            currentCombination.pop();
        }
    }
    
    backtrack(1, []);
    return result;
};
