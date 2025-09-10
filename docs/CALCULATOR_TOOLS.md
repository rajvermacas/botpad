# Calculator Tools Implementation

## Overview
Native calculator tools have been implemented to demonstrate how the LLM can use external functions for precise calculations rather than relying on its own mathematical abilities.

## Execution Flow

### 1. User Input
User sends a message requiring calculation:
- "What is 25 + 17?"
- "Calculate 100 minus 45"
- "Add 3.14 and 2.86"

### 2. LLM Processing
The AI model receives:
- User's prompt
- Available actions from `actions.json` (including `add` and `subtract`)
- System prompt instructing it to use calculator tools

### 3. Tool Selection
The LLM:
- Identifies the mathematical operation needed
- Extracts numbers from the user's query
- Calls the appropriate action with parameters

### 4. Function Execution
The TypeScript function:
- Receives parameters `{a: number, b: number}`
- Performs the calculation
- Logs the operation (for debugging)
- Returns the result as a string

### 5. Response Generation
The LLM:
- Receives the calculation result
- Incorporates it into a natural language response
- Sends the response to the user

## Implementation Details

### Actions Definition (`src/prompts/planner/actions.json`)
```json
{
    "name": "add",
    "description": "Add two numbers together and return the sum",
    "parameters": {
        "type": "object",
        "properties": {
            "a": { "type": "number", "description": "The first number to add" },
            "b": { "type": "number", "description": "The second number to add" }
        },
        "required": ["a", "b"]
    }
}
```

### Function Implementation (`src/app/actions.ts`)
```typescript
export async function add(
  context: TurnContext,
  state: ApplicationTurnState,
  parameters: CalculatorParameters
): Promise<string> {
  const result = parameters.a + parameters.b;
  return `${result}`;
}
```

### Registration (`src/app/app.ts`)
```typescript
app.ai.action("add", add);
app.ai.action("subtract", subtract);
```

## Benefits

1. **Accuracy**: Calculations are performed by native code, ensuring 100% accuracy
2. **Extensibility**: Easy to add more operations (multiply, divide, sqrt, etc.)
3. **Logging**: All calculations are logged for debugging and auditing
4. **Type Safety**: TypeScript ensures parameter types are correct
5. **Separation of Concerns**: LLM focuses on understanding intent, not computation

## Testing

Run the test script to verify functionality:
```bash
npm run build
node scripts/test-calculator.js
```

## Future Enhancements

Consider adding:
- Multiplication and division
- Advanced operations (power, square root, logarithm)
- Multi-step calculations
- Error handling for division by zero
- Support for complex expressions
- Memory functions (store/recall results)