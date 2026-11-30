import { exec } from 'child_process';
import moment from 'moment';

export function runTask(input: string) {
  console.log("debug input:", input);
  return { exec, now: moment().format() };
}
