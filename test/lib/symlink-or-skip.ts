import fs from 'fs';

// Symlinks need a privilege some Windows accounts lack: a genuine capability absence
export function symlinkOrSkip(ctx: Mocha.Context, target: string, link: string, type?: 'dir' | 'file' | 'junction'): void {
  try {
    fs.symlinkSync(target, link, type);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'EPERM') ctx.skip();
    throw error;
  }
}
