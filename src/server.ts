import express, { Request, Response, NextFunction } from 'express';
import { sumOfMultiples } from './sumOfMultiples';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Health check endpoint
app.get('/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Main endpoint: GET /sum?n=1000
app.get('/sum', (req: Request, res: Response) => {
    try {
        const { n } = req.query;

        // Validate query parameter exists
        if (!n) {
            return res.status(400).json({
                error: 'Missing required parameter',
                message: 'Query parameter "n" is required',
                example: '/sum?n=1000'
            });
        }

        // Parse and validate input
        const nValue = parseInt(n as string, 10);

        if (isNaN(nValue)) {
            return res.status(400).json({
                error: 'Invalid input',
                message: 'Parameter "n" must be a valid integer',
                received: n
            });
        }

        // Calculate result with timing
        const startTime = process.hrtime.bigint();
        const result = sumOfMultiples(nValue);
        const endTime = process.hrtime.bigint();
        const executionTimeUs = Number(endTime - startTime) / 1000;

        // Return successful response
        res.json({
            input: nValue,
            result: result,
            executionTime: {
                value: parseFloat(executionTimeUs.toFixed(3)),
                unit: 'microseconds'
            },
            formula: 'Sum of natural numbers below n that are multiples of 3 or 5',
            algorithm: 'Arithmetic series O(1)'
        });

    } catch (error) {
        // Handle validation errors from sumOfMultiples
        if (error instanceof Error) {
            return res.status(400).json({
                error: 'Validation error',
                message: error.message
            });
        }

        // Handle unexpected errors
        return res.status(500).json({
            error: 'Internal server error',
            message: 'An unexpected error occurred'
        });
    }
});

// API documentation endpoint
app.get('/', (_req: Request, res: Response) => {
    res.json({
        service: 'Sum of Multiples API',
        version: '1.0.0',
        endpoints: [
            {
                method: 'GET',
                path: '/sum',
                description: 'Calculate sum of multiples of 3 or 5 below n',
                parameters: {
                    n: {
                        type: 'integer',
                        required: true,
                        description: 'Upper limit (exclusive)'
                    }
                },
                example: '/sum?n=1000'
            },
            {
                method: 'GET',
                path: '/health',
                description: 'Health check endpoint'
            }
        ],
        examples: [
            { url: '/sum?n=10', result: 23 },
            { url: '/sum?n=1000', result: 233168 },
            { url: '/sum?n=1000000', result: 233333166668 }
        ]
    });
});

// 404 handler
app.use((_req: Request, res: Response) => {
    res.status(404).json({
        error: 'Not found',
        message: 'Endpoint does not exist',
        availableEndpoints: ['/', '/sum', '/health']
    });
});

// Global error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
        error: 'Internal server error',
        message: 'An unexpected error occurred'
    });
});

// Start server
if (require.main === module) {
    app.listen(PORT, () => {
        console.log('');
        console.log('='.repeat(60));
        console.log('  Sum of Multiples API Server');
        console.log('='.repeat(60));
        console.log('');
        console.log(`  Server running on: http://localhost:${PORT}`);
        console.log('');
        console.log('  Endpoints:');
        console.log(`    GET http://localhost:${PORT}/          - API documentation`);
        console.log(`    GET http://localhost:${PORT}/sum?n=X   - Calculate sum`);
        console.log(`    GET http://localhost:${PORT}/health    - Health check`);
        console.log('');
        console.log('  Examples:');
        console.log(`    curl "http://localhost:${PORT}/sum?n=10"`);
        console.log(`    curl "http://localhost:${PORT}/sum?n=1000"`);
        console.log('');
        console.log('='.repeat(60));
        console.log('');
    });
}

export default app;