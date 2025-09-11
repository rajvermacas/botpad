import { DefaultConversationState, TurnState } from "@microsoft/teams-ai";

export interface Task {
  title: string;
  description: string;
}

export interface Disclosure {
  id: string;
  submittedAt: string;
  status: string;
  institutionName: string;
  accountType: string;
  accountNumber: string;
  accountHolder: string;
  relationToEmployee?: string;
  effectiveDate: string;
  tradingAuthority: string;
  attestation: boolean;
}

export interface ConversationState extends DefaultConversationState {
  tasks: Record<string, Task>;
  disclosures?: Disclosure[];
}

export type ApplicationTurnState = TurnState<ConversationState>;
