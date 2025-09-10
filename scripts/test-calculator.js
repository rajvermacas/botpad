/**
 * Test script to verify calculator actions work correctly
 * This simulates how the LLM would call these functions
 */

const { add, subtract } = require('../lib/src/app/actions');

async function testCalculator() {
    console.log('Testing Calculator Functions\n');
    console.log('================================');
    
    // Mock context and state (these would normally come from Teams)
    const mockContext = { 
        sendActivity: (msg) => console.log('Bot would send:', msg) 
    };
    const mockState = { 
        conversation: { tasks: {} } 
    };
    
    // Test addition
    console.log('\nTest 1: Addition (25 + 17)');
    const addResult = await add(mockContext, mockState, { a: 25, b: 17 });
    console.log(`Result: ${addResult}`);
    console.log(`Expected: 42`);
    console.log(`Test ${addResult === '42' ? 'PASSED' : 'FAILED'}`);
    
    // Test subtraction
    console.log('\nTest 2: Subtraction (100 - 45)');
    const subResult = await subtract(mockContext, mockState, { a: 100, b: 45 });
    console.log(`Result: ${subResult}`);
    console.log(`Expected: 55`);
    console.log(`Test ${subResult === '55' ? 'PASSED' : 'FAILED'}`);
    
    // Test with decimals
    console.log('\nTest 3: Decimal Addition (3.14 + 2.86)');
    const decimalResult = await add(mockContext, mockState, { a: 3.14, b: 2.86 });
    console.log(`Result: ${decimalResult}`);
    console.log(`Expected: 6`);
    console.log(`Test ${decimalResult === '6' ? 'PASSED' : 'FAILED'}`);
    
    // Test negative numbers
    console.log('\nTest 4: Negative Subtraction (10 - 20)');
    const negResult = await subtract(mockContext, mockState, { a: 10, b: 20 });
    console.log(`Result: ${negResult}`);
    console.log(`Expected: -10`);
    console.log(`Test ${negResult === '-10' ? 'PASSED' : 'FAILED'}`);
    
    console.log('\n================================');
    console.log('Calculator Testing Complete!');
}

testCalculator().catch(console.error);