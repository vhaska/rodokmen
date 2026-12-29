import { byId, groups, layout } from './graph.ts';

/** Presentation state only. The genealogy and all its evidence stay unchanged. */
export const ALL_GENERATIONS = -1;
export const generationLimits = [2, 3, 4, 6, ALL_GENERATIONS] as const;
export type TreeViewState = {
  group: string;
  focusId: string | null;
  depth: number;
};

export function groupView(group = 'all'): TreeViewState {
  const valid = groups.some(g => g.id === group) ? group : 'all';
  return { group: valid, focusId: null, depth: valid === 'all' ? 3 : ALL_GENERATIONS };
}

export function personView(current: TreeViewState, id: string): TreeViewState {
  if (!byId.has(id) || current.focusId === id) return current;
  return { ...current, focusId: id, depth: ALL_GENERATIONS };
}

export function rootIds(view: TreeViewState): string[] {
  return view.focusId ? [view.focusId] : groups.find(g => g.id === view.group)!.roots;
}

/** An individual view is a strict pedigree: not the spouse's or siblings' branches. */
export function visibleGraph(view: TreeViewState) {
  return layout(rootIds(view), view.depth === ALL_GENERATIONS ? Infinity : view.depth,
    true, { includeCollateral: !view.focusId && !groups.find(g => g.id === view.group)?.directOnly });
}

export function viewHash(view: TreeViewState): string {
  if (view.focusId) return '#osoba/' + encodeURIComponent(view.focusId);
  return view.group === 'all' ? '' : '#vetev/' + encodeURIComponent(view.group);
}

/** Old person links remain valid; malformed or unknown URLs fall back safely. */
export function viewFromHash(hash: string): TreeViewState {
  try {
    const [kind, ...pieces] = hash.replace(/^#/, '').split('/');
    const id = decodeURIComponent(pieces.join('/'));
    if (kind === 'osoba' && byId.has(id)) return personView(groupView(), id);
    if (kind === 'vetev') return groupView(id);
  } catch { /* malformed URI */ }
  return groupView();
}

export function restoreView(hash: string, saved: unknown): TreeViewState {
  const fallback = viewFromHash(hash);
  if (!saved || typeof saved !== 'object') return fallback;
  const candidate = saved as Partial<TreeViewState>;
  if (typeof candidate.group !== 'string' || !groups.some(g => g.id === candidate.group) ||
      !(candidate.focusId === null || (typeof candidate.focusId === 'string' && byId.has(candidate.focusId))) ||
      typeof candidate.depth !== 'number' || !generationLimits.some(d => d === candidate.depth)) return fallback;
  const view = {group: candidate.group, focusId: candidate.focusId, depth: candidate.depth};
  return viewHash(view) === viewHash(fallback) ? view : fallback;
}
