/**
 * @param {number} n
 * @param {number} x
 * @return {number}
 */
var numberOfWays = function(n, x) {
    const MOD = 1_000_000_007;

    // dp[i] will store the number of ways to express the sum i.
    const dp = new Array(n + 1).fill(0);
    
    // Base case: There is one way to make a sum of 0 (by choosing no numbers).
    dp[0] = 1;

    // Iterate through each possible base number 'a'.
    for (let a = 1; ; a++) {
        const power = Math.pow(a, x);
        
        // If the power exceeds n, no further numbers can be used.
        if (power > n) {
            break;
        }
        
        // Update the DP table from right to left to ensure each number's power is used at most once.
        for (let j = n; j >= power; j--) {
            dp[j] = (dp[j] + dp[j - power]) % MOD;
        }
    }
    
    return dp[n];
};
