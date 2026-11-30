import 'flatmap-stream'; // Issue 1 (CRITICAL)
import 'event-stream';   // Issue 2 (WARNING)
import 'node-ipc';       // Issue 3 (WARNING)

export function runTask(input: string): string {
    console.log('debug:', input); // Issue 4 (debug-console-log)
    debugger;                     // Issue 5 (debug-js-debugger)
    return input.trim();
}