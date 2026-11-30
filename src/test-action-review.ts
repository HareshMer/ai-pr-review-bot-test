import { exec } from 'child_process'; // Case 1: Banned/dangerous import (WARNING)

export interface UserRecord {
  id: string;
  email: string;
}

export function buildUserQuery(userId: string): string {
  // Case 2: SQL injection via string interpolation (AI: CRITICAL/WARNING)
  return `SELECT * FROM users WHERE id = '${userId}'`;
}

export function runDynamicExpression(code: string): unknown {
  console.log('Executing expression:', code); // Case 3: Debug statement (debug-console-log)
  debugger; // Case 4: Debugger statement (debug-js-debugger)
  // Case 5: Unsafe eval + unused exec import (AI: CRITICAL/WARNING)
  void exec;
  return eval(code);
}

