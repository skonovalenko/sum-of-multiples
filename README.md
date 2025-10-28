# Sum of Multiples

Calculate the sum of all natural numbers below `n` that are multiples of 3 or 5.

## Features

- ✅ **O(1) Algorithm**: Uses arithmetic series formula for constant-time complexity
- ✅ **Comprehensive Tests**: Unit tests with Vitest
- ✅ **Performance Benchmarks**: Compare optimized vs iterative approaches
- ✅ **Dual Interface**: CLI and HTTP API

## Installation

```bash
npm install
```

## Usage

### As a Function

```typescript
import { sumOfMultiples } from './src/sumOfMultiples';

const result = sumOfMultiples(1000); // Returns: 233168
```

### CLI

```bash
npm run cli 1000
# or
npx ts-node src/cli.ts 1000
```

Output:
```
============================================================
  Sum of Multiples Calculator
============================================================

  Input (n):              1,000
  Sum of multiples:       233,168
  Execution time:         0.521 μs

  Formula: Sum of natural numbers below n that are
           multiples of 3 or 5

============================================================
```

### HTTP API

```bash
# Start server
npm run server

# Make request
curl "http://localhost:3000/sum?n=1000"
```

Response:
```json
{
  "input": 1000,
  "result": 233168,
  "executionTime": {
    "value": 0.521,
    "unit": "microseconds"
  },
  "formula": "Sum of natural numbers below n that are multiples of 3 or 5",
  "algorithm": "Arithmetic series O(1)"
}
```

## Development

### Run Tests

```bash
npm test
```

### Run Benchmark

```bash
npx ts-node src/benchmark.ts
```

### Build

```bash
npm run build
```

## Algorithm

Uses the **arithmetic series formula** with the **inclusion-exclusion principle**:

```
Sum(3 or 5) = Sum(3) + Sum(5) - Sum(15)
```

Where for each divisor k:
```
Sum(k) = k × m × (m + 1) / 2
m = floor((n - 1) / k)
```

**Time Complexity**: O(1)  
**Space Complexity**: O(1)

## Examples

| n | Result |
|---|--------|
| 10 | 23 |
| 100 | 2,318 |
| 1,000 | 233,168 |
| 10,000 | 23,331,668 |
| 1,000,000 | 233,333,166,668 |
