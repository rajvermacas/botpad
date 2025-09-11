import { TurnContext } from "botbuilder";
import { ApplicationTurnState, Task } from "./turnState";

interface CreateTaskParameters {
  title: string;
  description: string;
}

interface DeleteTaskParameters {
  title: string;
}

interface DisclosureParameters {
  institutionName: string;
  accountType: "Brokerage" | "IRA" | "401k" | "Savings" | "Other";
  accountNumber: string;
  accountHolder: "Employee" | "Spouse" | "Dependent";
  relationToEmployee?: string;
  effectiveDate: string;
  tradingAuthority: "I have trading authority" | "My spouse has trading authority" | "No trading authority - managed account";
  attestation: boolean;
}

export async function createTask(
  context: TurnContext,
  state: ApplicationTurnState,
  parameters: CreateTaskParameters
): Promise<string> {
  if (state.conversation.tasks === undefined) {
    state.conversation.tasks = {};
  }
  const task: Task = {
    title: parameters.title,
    description: parameters.description,
  };
  state.conversation.tasks[parameters.title] = task;
  return "task created, think about your next action";
}

export async function deleteTask(
  context: TurnContext,
  state: ApplicationTurnState,
  parameters: DeleteTaskParameters
): Promise<string> {
  if (state.conversation.tasks === undefined) {
    state.conversation.tasks = {};
  }
  if (state.conversation.tasks[parameters.title] === undefined) {
    await context.sendActivity(`There is no task '${parameters.title}'.`);
    return "task not found, think about your next action";
  }
  delete state.conversation.tasks[parameters.title];
  return "task deleted, think about your next action";
}

export async function disclosureAccount(
  context: TurnContext,
  state: ApplicationTurnState,
  parameters: DisclosureParameters
): Promise<string> {
  console.log("Processing account disclosure:", JSON.stringify(parameters, null, 2));
  
  // Policy Checker Agent - Validation Logic
  const validationErrors: string[] = [];
  
  // Check 1: Validate all mandatory fields are filled
  if (!parameters.institutionName || parameters.institutionName.trim() === "") {
    validationErrors.push("Financial Institution Name is required");
  }
  
  if (!parameters.accountType) {
    validationErrors.push("Account Type must be specified");
  }
  
  if (!parameters.accountNumber || parameters.accountNumber.trim() === "") {
    validationErrors.push("Account Number is required");
  }
  
  if (!parameters.accountHolder) {
    validationErrors.push("Account Holder must be specified");
  }
  
  // If account holder is not Employee, relation is required
  if (parameters.accountHolder !== "Employee" && (!parameters.relationToEmployee || parameters.relationToEmployee.trim() === "")) {
    validationErrors.push("Relation to Employee is required when account holder is not the employee");
  }
  
  if (!parameters.effectiveDate) {
    validationErrors.push("Effective Date of Account Opening is required");
  }
  
  if (!parameters.tradingAuthority) {
    validationErrors.push("Trading Authority confirmation is required");
  }
  
  if (!parameters.attestation) {
    validationErrors.push("Attestation is required - you must confirm this account holds securities subject to company disclosure policy");
  }
  
  // Check 2: Validate date format (YYYY-MM-DD)
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (parameters.effectiveDate && !dateRegex.test(parameters.effectiveDate)) {
    validationErrors.push("Effective Date must be in YYYY-MM-DD format");
  }
  
  // Check 3: Policy-specific validations
  const exemptAccountTypes = ["Savings"];
  if (exemptAccountTypes.includes(parameters.accountType) && parameters.attestation) {
    console.log("Warning: Savings accounts are typically exempt from disclosure requirements");
    await context.sendActivity("Note: Savings accounts are typically exempt from disclosure requirements. Please confirm if this account holds securities subject to company policy.");
  }
  
  // Check if there are validation errors
  if (validationErrors.length > 0) {
    console.log("Validation failed with errors:", validationErrors);
    await context.sendActivity(`❌ **Disclosure Validation Failed**\n\nPlease correct the following issues:\n${validationErrors.map(e => `• ${e}`).join('\n')}`);
    return "validation failed, please correct the errors and resubmit";
  }
  
  // If validation passes, process the disclosure
  console.log("Validation passed, processing disclosure");
  
  // Store disclosure in state (for now, we'll use a simple storage mechanism)
  if (!state.conversation.disclosures) {
    state.conversation.disclosures = [];
  }
  
  const disclosure = {
    id: `DISC-${Date.now()}`,
    submittedAt: new Date().toISOString(),
    status: "pending_review",
    ...parameters,
    accountNumber: parameters.accountNumber.replace(/(.{4}).*(.{4})/, "$1****$2") // Mask account number for storage
  };
  
  state.conversation.disclosures.push(disclosure);
  
  // Send confirmation to user
  await context.sendActivity(`✅ **Account Disclosure Submitted Successfully**\n\n**Disclosure ID:** ${disclosure.id}\n**Institution:** ${parameters.institutionName}\n**Account Type:** ${parameters.accountType}\n**Account Holder:** ${parameters.accountHolder}\n**Status:** Pending Review\n\nYour disclosure has been submitted for compliance review. You will be notified once the review is complete.`);
  
  // Make REST API call to external system (mock for now)
  try {
    console.log("Making API call to external compliance system...");
    
    // Using fetch to call the mock API
    const apiResponse = await fetch('https://jsonplaceholder.typicode.com/todos/1', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });
    
    if (!apiResponse.ok) {
      throw new Error(`API call failed with status: ${apiResponse.status}`);
    }
    
    const apiData = await apiResponse.json();
    console.log("API Response received:", apiData);
    
    // Send API response to user
    await context.sendActivity(`📡 **External API Response**\n\n\`\`\`json\n${JSON.stringify(apiData, null, 2)}\n\`\`\`\n\n✅ External compliance system notified successfully.`);
    
  } catch (error) {
    console.error("Error calling external API:", error);
    await context.sendActivity(`⚠️ **Note:** External API notification failed, but your disclosure has been saved locally.\n\nError: ${error.message}`);
  }
  
  console.log("Disclosure processed successfully:", disclosure.id);
  return `disclosure submitted successfully with ID ${disclosure.id}`;
}
