import { sumOfMultiples } from './sumOfMultiples';

/**
 * CLI for sum of multiples calculator
 * Usage: ts-node src/cli.ts [number]
 * Example: ts-node src/cli.ts 1000
 */

function main() {
    const args = process.argv.slice(2);

    // Display help if no arguments or help flag
    if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
        displayHelp();
        process.exit(0);
    }

    const input = args[0];
    const n = parseInt(input, 10);

    // Validate input
    if (isNaN(n)) {
        console.error(`❌ Error: '${input}' is not a valid number`);
        console.error('Use --help for usage information');
        process.exit(1);
    }

    try {
        const startTime = process.hrtime.bigint();
        const result = sumOfMultiples(n);
        const endTime = process.hrtime.bigint();
        const executionTime = Number(endTime - startTime) / 1000; // Convert to microseconds

        console.log('');
        console.log('='.repeat(60));
        console.log('  Sum of Multiples Calculator');
        console.log('='.repeat(60));
        console.log('');
        console.log(`  Input (n):              ${n.toLocaleString()}`);
        console.log(`  Sum of multiples:       ${result.toLocaleString()}`);
        console.log(`  Execution time:         ${executionTime.toFixed(3)} μs`);
        console.log('');
        console.log('  Formula: Sum of natural numbers below n that are');
        console.log('           multiples of 3 or 5');
        console.log('');
        console.log('='.repeat(60));
        console.log('');

        // Provide example breakdown for small numbers
        if (n <= 20) {
            const multiples: number[] = [];
            for (let i = 0; i < n; i++) {
                if (i % 3 === 0 || i % 5 === 0) {
                    multiples.push(i);
                }
            }
            console.log(`  Multiples: ${multiples.join(', ')}`);
            console.log(`  Sum: ${multiples.join(' + ')} = ${result}`);
            console.log('');
        }

    } catch (error) {
        console.error(`❌ Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        process.exit(1);
    }
}

function displayHelp() {
    console.log(`
Sum of Multiples Calculator - CLI

USAGE:
  ts-node src/cli.ts <number>
  npm run cli <number>

DESCRIPTION:
  Calculates the sum of all natural numbers below n that are
  multiples of 3 or 5 using an optimized O(1) algorithm.

EXAMPLES:
  ts-node src/cli.ts 10
    → Returns: 23 (sum of 3, 5, 6, 9)

  ts-node src/cli.ts 1000
    → Returns: 233168

  ts-node src/cli.ts 1000000
    → Returns: 233333166668

OPTIONS:
  --help, -h    Display this help message

NOTES:
  - Input must be a positive integer
  - Uses arithmetic series formula for O(1) complexity
  - Can handle very large numbers efficiently
  `);
}

// Run CLI if executed directly
if (require.main === module) {
    main();
}

export { main };