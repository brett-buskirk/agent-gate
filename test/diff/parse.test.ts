import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { join } from 'path';
import { parsePatch } from '../../src/diff/parse';

const FIXTURES = join(__dirname, '../fixtures');
function fixture(name: string) {
  return parsePatch(readFileSync(join(FIXTURES, name), 'utf8'));
}

describe('parsePatch', () => {
  it('marks a fully removed file as deleted (+++ /dev/null)', () => {
    const diff = fixture('deleted-file.diff');
    expect(diff.files).toHaveLength(1);
    const [f] = diff.files;
    expect(f.isDeleted).toBe(true);
    expect(f.isNew).toBe(false);
    expect(f.oldPath).toBe('src/old.ts');
    expect(f.added).toBe(0);
    expect(f.deleted).toBe(3);
  });

  it('marks an added file as new (--- /dev/null) and counts additions', () => {
    // demo.diff includes a new workflow file
    const diff = fixture('demo.diff');
    const newFile = diff.files.find((f) => f.isNew);
    expect(newFile).toBeTruthy();
    expect(newFile!.added).toBeGreaterThan(0);
  });
});
