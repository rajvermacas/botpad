# Tool Creation Guide

## Overview
Tools are native functions that the LLM can invoke to perform specific operations with guaranteed accuracy and consistency.

## Implementation Steps

### 1. Define the Interface (`src/app/actions.ts`)
```typescript
interface ToolParameters {
  param1: string;
  param2: number;
}
```

### 2. Implement the Function (`src/app/actions.ts`)
```typescript
export async function toolName(
  context: TurnContext,
  state: ApplicationTurnState,
  parameters: ToolParameters
): Promise<string> {
  // Perform operation
  const result = processData(parameters);
  // Return string result for LLM
  return `${result}`;
}
```

### 3. Define AI Action Schema (`src/prompts/planner/actions.json`)
```json
{
  "name": "toolName",
  "description": "Clear description of what the tool does",
  "parameters": {
    "type": "object",
    "properties": {
      "param1": {
        "type": "string",
        "description": "What this parameter represents"
      }
    },
    "required": ["param1"]
  }
}
```

### 4. Register with Application (`src/app/app.ts`)
```typescript
import { toolName } from "./actions";
app.ai.action("toolName", toolName);
```

### 5. Update AI Instructions (`src/prompts/planner/skprompt.txt`)
- Add capability to the list
- Include usage instructions
- Specify when to use the tool

## Best Practices

### Design
- **Single Responsibility**: Each tool performs one specific task
- **Pure Functions**: Avoid side effects when possible
- **Clear Naming**: Use descriptive, action-oriented names

### Implementation
- **Type Safety**: Define TypeScript interfaces for parameters
- **Error Handling**: Return meaningful error messages
- **Logging**: Add console.log for debugging and auditing
- **String Returns**: Always return results as strings for LLM consumption

### Documentation
- **Description**: Write clear, concise descriptions in actions.json
- **Parameters**: Document what each parameter expects
- **Testing**: Create test scripts to verify functionality

## Quick Checklist
- [ ] Interface defined for parameters
- [ ] Function implemented with proper signature
- [ ] Action schema added to actions.json
- [ ] Tool registered in app.ts
- [ ] AI prompt updated with instructions
- [ ] Test script created
- [ ] Build and test completed