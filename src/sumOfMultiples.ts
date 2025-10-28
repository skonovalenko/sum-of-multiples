/**
 * Calculates the sum of all natural numbers below `n` that are multiples of 3 or 5.
 * Uses arithmetic series formula for O(1) time complexity.
 *
 * @param n - Upper limit (exclusive)
 * @returns Sum of multiples of 3 or 5 below n
 * @throws Error if n is not a valid number
 */
export function sumOfMultiples(n: number): number {
    validateInput(n);

    if (n <= 0) return 0;

    // Inclusion-exclusion principle
    return (
        sumDivisibleBy(n, 3) +
        sumDivisibleBy(n, 5) -
        sumDivisibleBy(n, 15)
    );
}

/**
 * Computes the sum of all multiples of `divisor` below `limit`
 * using arithmetic progression formula: divisor * m * (m + 1) / 2
 */
export function sumDivisibleBy(limit: number, divisor: number): number {
    const m = Math.floor((limit - 1) / divisor);
    return (divisor * m * (m + 1)) / 2;
}

/**
 * Naive iterative implementation for comparison.
 * Time complexity: O(n)
 * Space complexity: O(1)
 */
export function sumOfMultiplesIterative(n: number): number {
    validateInput(n);

    if (n <= 0) return 0;

    let sum = 0;
    for (let i = 0; i < n; i++) {
        if (i % 3 === 0 || i % 5 === 0) sum += i;
    }
    return sum;
}

/**
 * Validates input to ensure it's a safe finite integer.
 * Uses TypeScript assertion for compile-time narrowing.
 */
function validateInput(n: number): asserts n is number {
    if (!Number.isFinite(n)) {
        throw new Error('Input must be a finite number');
    }
    if (!Number.isInteger(n)) {
        throw new Error('Input must be an integer');
    }
    if (n > Number.MAX_SAFE_INTEGER) {
        throw new Error('Input exceeds maximum safe integer');
    }
}
