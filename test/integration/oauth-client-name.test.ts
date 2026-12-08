import assert from 'assert';
import { execFile } from 'child_process';
import * as fs from 'fs';
import { safeRmSync } from 'fs-remove-compat';
import * as path from 'path';
import startOAuthMetadataServer, { type OAuthMetadataServer } from '../lib/oauth-metadata-server.ts';

const ROOT = process.cwd();
const CLI = path.join(ROOT, 'dist', 'cjs', 'cli.js');

// The server refuses every registration, so a command ends there and no browser opens.
describe('integration/oauth-client-name', () => {
  let server: OAuthMetadataServer;
  let scratch: string;
  let configPath: string;
  let registrations: Record<string, unknown>[];

  beforeEach(async () => {
    registrations = [];
    server = await startOAuthMetadataServer({ tokenEndpoint: true, onRegister: (body) => registrations.push(body) });
    scratch = path.join(ROOT, '.tmp', `oauth-client-name-${process.pid}-${Date.now()}`);
    fs.mkdirSync(scratch, { recursive: true });
    configPath = path.join(scratch, '.mcp.json');
    fs.writeFileSync(configPath, JSON.stringify({ mcpServers: { secured: { type: 'http', url: `${server.baseUrl}/mcp` } } }));
  });

  afterEach(async () => {
    try {
      await server.close();
    } finally {
      safeRmSync(scratch, { recursive: true, force: true });
    }
  });

  const commands: Record<string, string[]> = {
    'call-tool': ['call-tool', 'secured', 'echo', '{}'],
    'read-resource': ['read-resource', 'secured', 'rec://item'],
    'get-prompt': ['get-prompt', 'secured', 'greet'],
    inspect: ['inspect', '--tools'],
    search: ['search', 'echo'],
  };

  for (const [name, args] of Object.entries(commands)) {
    it(`${name} registers under the name mcp-z`, async () => {
      // The exit code differs by command; the scratch cwd holds the cli's token file.
      const output = await new Promise<string>((resolve) => {
        execFile(process.execPath, [CLI, ...args, '--config', configPath], { cwd: scratch }, (_error, stdout, stderr) => resolve(stdout + stderr));
      });
      assert.ok(registrations.length > 0, `server received no registration:\n${output}`);
      // Every registration: search makes a second one when searchCapabilities retries the failed server.
      assert.deepStrictEqual([...new Set(registrations.map((body) => body.client_name))], ['mcp-z']);
    });
  }
});
