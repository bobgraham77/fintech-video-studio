// Source de vérité : YOUTUBE_OPPORTUNITIES.md (à la racine du repo).
// La page /opportunities parse directement les tableaux du fichier —
// toute modification du .md est reflétée au prochain chargement.
// En-têtes attendus :
//   Classement : | # | Terme / angle | Score | Statut | Format gagnant | Action | Notes |
//   Vidéos     : | Vues | Subs | Chaîne | Vidéo qui gagne | Lien | Date | Format | Terme |

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export type OppStatus = 'attack' | 'refine' | 'scan' | 'drop';

export type Opportunity = {
  term: string;
  volume: string;
  score: number | null;
  status: OppStatus;
  format: string;
  action: string;
  notes: string;
};

export type WinningVideo = {
  views: number;
  subs: number;
  channel: string;
  title: string;
  url: string;
  date: string;
  format: string;
  term: string;
};

const MD_PATH = join(process.cwd(), 'YOUTUBE_OPPORTUNITIES.md');

function parseTables(md: string): string[][][] {
  const tables: string[][][] = [];
  let current: string[][] | null = null;
  for (const line of md.split('\n')) {
    const t = line.trim();
    if (t.startsWith('|') && t.endsWith('|')) {
      const cells = t
        .slice(1, -1)
        .replace(/\\\|/g, '\u0001')
        .split('|')
        .map((c) => c.trim().replace(/\u0001/g, '|').replace(/\*\*/g, ''));
      if (cells.every((c) => /^:?-{2,}:?$/.test(c))) continue;
      (current ??= []).push(cells);
    } else if (current) {
      tables.push(current);
      current = null;
    }
  }
  if (current) tables.push(current);
  return tables;
}

function findTable(tables: string[][][], headerMatch: RegExp) {
  const table = tables.find(
    (rows) => rows.length > 0 && headerMatch.test(rows[0].join('|'))
  );
  if (!table) return { header: [] as string[], rows: [] as string[][] };
  return { header: table[0], rows: table.slice(1) };
}

function colIndex(header: string[], match: RegExp) {
  return header.findIndex((h) => match.test(h));
}

function statusFrom(cell: string): OppStatus {
  if (cell.includes('🟢') || /attaquer/i.test(cell)) return 'attack';
  if (cell.includes('🟡') || /affiner/i.test(cell)) return 'refine';
  if (cell.includes('🔴') || /écarter|ecarter/i.test(cell)) return 'drop';
  return 'scan';
}

function scoreFrom(cell: string): number | null {
  const m = cell.match(/(\d+)/);
  return m ? Math.min(10, Number(m[1])) : null;
}

function numFrom(cell: string): number {
  return Number(cell.replace(/[^\d]/g, '')) || 0;
}

export function loadOpportunities(): {
  opportunities: Opportunity[];
  winningVideos: WinningVideo[];
  scanDate: string | null;
} {
  try {
    const md = readFileSync(MD_PATH, 'utf8');
    const tables = parseTables(md);

    const scanDate = md.match(/scan.*du\s+(\S+)/i)?.[1] ?? null;

    const rank = findTable(tables, /terme/i);
    const termCol = colIndex(rank.header, /terme|angle/i);
    const volCol = colIndex(rank.header, /volume/i);
    const scoreCol = colIndex(rank.header, /score|opportunit/i);
    const statusCol = colIndex(rank.header, /statut/i);
    const formatCol = colIndex(rank.header, /format/i);
    const actionCol = colIndex(rank.header, /action/i);
    const notesCol = colIndex(rank.header, /notes/i);

    const opportunities: Opportunity[] = rank.rows
      .filter((r) => r[termCol] && !/nouveau terme/i.test(r[termCol]))
      .map((r) => ({
        term: r[termCol] ?? '',
        volume:
          volCol >= 0 && r[volCol] && r[volCol] !== '—'
            ? r[volCol]
            : '',
        score: scoreCol >= 0 ? scoreFrom(r[scoreCol] ?? '') : null,
        status: statusCol >= 0 ? statusFrom(r[statusCol] ?? '') : 'scan',
        format: formatCol >= 0 ? (r[formatCol] ?? '') : '',
        action: actionCol >= 0 ? (r[actionCol] ?? '') : '',
        notes: notesCol >= 0 ? (r[notesCol] ?? '') : '',
      }));

    const vids = findTable(tables, /vues/i);
    const viewsCol = colIndex(vids.header, /vues/i);
    const subsCol = colIndex(vids.header, /subs/i);
    const channelCol = colIndex(vids.header, /chaîne|chaine|channel/i);
    const titleCol = colIndex(vids.header, /vidéo|video|titre|title|signal/i);
    const urlCol = colIndex(vids.header, /lien|url|link/i);
    const dateCol = colIndex(vids.header, /date|publi/i);
    const fmtCol = colIndex(vids.header, /format/i);
    const vidTermCol = colIndex(vids.header, /terme/i);

    const winningVideos: WinningVideo[] = vids.rows
      .filter((r) => numFrom(r[viewsCol] ?? '0') > 0)
      .map((r) => ({
        views: numFrom(r[viewsCol] ?? '0'),
        subs: numFrom(r[subsCol] ?? '0'),
        channel: channelCol >= 0 ? (r[channelCol] ?? '') : '',
        title: r[titleCol] ?? '',
        url: urlCol >= 0 ? (r[urlCol] ?? '') : '',
        date: dateCol >= 0 ? (r[dateCol] ?? '') : '',
        format: fmtCol >= 0 ? (r[fmtCol] ?? '') : '',
        term: vidTermCol >= 0 ? (r[vidTermCol] ?? '') : '',
      }));

    return { opportunities, winningVideos, scanDate };
  } catch {
    return { opportunities: [], winningVideos: [], scanDate: null };
  }
}
