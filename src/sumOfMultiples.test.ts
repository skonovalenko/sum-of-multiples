import { describe, it, expect } from 'vitest';
import { sumOfMultiples, sumOfMultiplesIterative } from './sumOfMultiples';

describe('sumOfMultiples', () => {
    describe('Basic functionality', () => {
        it('should return 0 for n = 0', () => {
            expect(sumOfMultiples(0)).toBe(0);
        });

        it('should return 0 for n = 1', () => {
            expect(sumOfMultiples(1)).toBe(0);
        });

        it('should return 0 for n = 3 (3 is not below 3)', () => {
            expect(sumOfMultiples(3)).toBe(0);
        });

        it('should return 3 for n = 4 (only 3 is below 4)', () => {
            expect(sumOfMultiples(4)).toBe(3);
        });

        it('should return 23 for n = 10 (3+5+6+9 = 23)', () => {
            expect(sumOfMultiples(10)).toBe(23);
        });

        it('should return 233168 for n = 1000', () => {
            expect(sumOfMultiples(1000)).toBe(233168);
        });
    });

    describe('Edge cases: negative and zero', () => {
        it('should return 0 for negative numbers', () => {
            expect(sumOfMultiples(-5)).toBe(0);
            expect(sumOfMultiples(-100)).toBe(0);
        });
    });

    describe('Edge cases: invalid inputs', () => {
        it('should throw error for non-finite numbers', () => {
            expect(() => sumOfMultiples(Infinity)).toThrow('Input must be a finite number');
            expect(() => sumOfMultiples(-Infinity)).toThrow('Input must be a finite number');
            expect(() => sumOfMultiples(NaN)).toThrow('Input must be a finite number');
        });

        it('should throw error for non-integer numbers', () => {
            expect(() => sumOfMultiples(10.5)).toThrow('Input must be an integer');
            expect(() => sumOfMultiples(3.14)).toThrow('Input must be an integer');
        });

        it('should throw error for numbers exceeding MAX_SAFE_INTEGER', () => {
            expect(() => sumOfMultiples(Number.MAX_SAFE_INTEGER + 1)).toThrow(
                'Input exceeds maximum safe integer'
            );
        });
    });

    describe('Large numbers (performance)', () => {
        it('should handle large n efficiently (n = 1,000,000)', () => {
            const result = sumOfMultiples(1000000);
            expect(result).toBe(233333166668);
        });

        it('should handle very large n efficiently (n = 100,000,000)', () => {
            const result = sumOfMultiples(100000000);
            expect(result).toBe(2333333316666668);
        });

        it('should handle maximum safe integer range', () => {
            const n = 10000000; // 10 million
            const result = sumOfMultiples(n);
            expect(result).toBeGreaterThan(0);
            expect(Number.isSafeInteger(result)).toBe(true);
        });
    });

    describe('Correctness validation', () => {
        it('should match iterative implementation for small n', () => {
            const testCases = [10, 50, 100, 500, 1000];

            testCases.forEach(n => {
                expect(sumOfMultiples(n)).toBe(sumOfMultiplesIterative(n));
            });
        });
    });

    describe('Mathematical properties', () => {
        it('should follow inclusion-exclusion principle', () => {
            // Manually verify for n=16: multiples are 3,5,6,9,10,12,15
            // Sum = 3+5+6+9+10+12+15 = 60
            expect(sumOfMultiples(16)).toBe(60);
        });

        it('should handle multiples of 15 correctly (no double counting)', () => {
            // For n=31: includes 15 and 30, should not double count
            const result = sumOfMultiples(31);
            expect(result).toBe(225); // Verified manually
        });
    });
});