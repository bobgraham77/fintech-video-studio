import fs from 'node:fs';
import path from 'node:path';

export type Hook = {
  t: string;
  inspo?: string;
  type?: string;
};

export type HookCategory = {
  name: string;
  hooks: Hook[];
};

type HooksFile = {
  total: number;
  categories: HookCategory[];
};

const hooksPath = path.join(process.cwd(), 'content', 'hooks.json');

export function getHookPack(): HooksFile {
  if (!fs.existsSync(hooksPath)) return { total: 0, categories: [] };
  return JSON.parse(fs.readFileSync(hooksPath, 'utf8')) as HooksFile;
}

export function getHookPreview(perCategory = 3): HookCategory[] {
  return getHookPack().categories.map((c) => ({
    name: c.name,
    hooks: c.hooks.slice(0, perCategory),
  }));
}
