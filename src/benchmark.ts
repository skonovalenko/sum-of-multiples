import { sumOfMultiples, sumOfMultiplesIterative } from './sumOfMultiples';

/**
 * Micro-benchmark to compare arithmetic series vs iterative approach
 */

function runBenchmarks() {
    console.log('\n' + '='.repeat(60));
    console.log('PERFORMANCE BENCHMARK');
    console.log('='.repeat(60) + '\n');

    const testCases = [
        { n: 1000, iterations: 5000 },
        { n: 100000, iterations: 1000 },
        { n: 10000000, iterations: 100 }
    ];

    testCases.forEach(({ n, iterations }) => {
        console.log(`n = ${n.toLocaleString()}`);

        // Arithmetic approach
        const start1 = process.hrtime.bigint();
        let result1 = 0;
        for (let i = 0; i < iterations; i++) {
            result1 = sumOfMultiples(n);
        }
        const time1 = Number(process.hrtime.bigint() - start1) / iterations / 1000;
        console.log(`  Arithmetic (O(1)): ${time1.toFixed(3)} μs`);

        // Iterative approach (only for smaller n)
        if (n <= 100000) {
            const start2 = process.hrtime.bigint();
            let result2 = 0;
            for (let i = 0; i < iterations; i++) {
                result2 = sumOfMultiplesIterative(n);
            }
            const time2 = Number(process.hrtime.bigint() - start2) / iterations / 1000;
            console.log(`  Iterative (O(n)):  ${time2.toFixed(3)} μs (${(time2/time1).toFixed(0)}x slower)`);
        }
        console.log();
    });

    console.log('PERFORMANCE STRATEGY:');
    console.log('• Arithmetic series formula: O(1) time, handles any n efficiently');
    console.log('• Uses sum = k × m × (m+1) / 2 where m = floor((n-1)/k)');
    console.log('• Inclusion-exclusion: Sum(3) + Sum(5) - Sum(15)');
    console.log('='.repeat(60) + '\n');
}

if (require.main === module) {
    runBenchmarks();
}