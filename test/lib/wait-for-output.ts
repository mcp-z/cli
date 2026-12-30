import type { ChildProcess } from 'child_process';
import waitFor from './wait-for.ts';

// Fails at once when the child has exited without printing a match.
export async function waitForOutput(child: ChildProcess, getOutput: () => string, pattern: RegExp): Promise<void> {
  await waitFor(`output matching ${pattern}`, () => {
    if (pattern.test(getOutput())) return true;
    if (child.exitCode !== null || child.signalCode !== null) throw new Error(`the CLI exited (code=${child.exitCode}, signal=${child.signalCode}) before printing ${pattern}; output:\n${getOutput()}`);
    return undefined;
  });
}
