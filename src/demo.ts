import flatmap from 'flatmap-stream';
import { exec } from 'child_process';
import vm from 'vm';

export function runTask(input: string) {
  console.log("debug input:", input);
  debugger;
  return { flatmap, exec, vm };
}
