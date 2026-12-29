import { useEffect, useMemo, useState } from 'react';
import { groupView, personView, restoreView, rootIds, viewHash, visibleGraph, type TreeViewState } from './treeView';

function currentView() {
  return restoreView(location.hash, history.state?.rodokmenView);
}

export function useTreeView() {
  const [state, setState] = useState(currentView);
  const [canGoBack, setCanGoBack] = useState(() => history.state?.rodokmenCanGoBack === true);
  useEffect(() => {
    const sync = () => {
      setState(currentView());
      setCanGoBack(history.state?.rodokmenCanGoBack === true);
    };
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  function update(next: TreeViewState, navigate: boolean) {
    if (next === state) return;
    const push = navigate && viewHash(next) !== viewHash(state);
    const url = location.pathname + location.search + viewHash(next);
    const goingBack = push || canGoBack;
    const entry = { ...history.state, rodokmenView: next, rodokmenCanGoBack: goingBack };
    if (push) history.pushState(entry, '', url);
    else history.replaceState(entry, '', url);
    setState(next);
    setCanGoBack(goingBack);
  }

  return {
    state,
    graph: useMemo(() => visibleGraph(state), [state]),
    selectedId: rootIds(state)[0],
    canGoBack,
    focusPerson: (id: string) => update(personView(state, id), true),
    selectGroup: (id: string) => update(groupView(id), true),
    setDepth: (depth: number) => update({ ...state, depth }, false),
    goBack: () => history.back(),
  };
}

export type TreeViewController = ReturnType<typeof useTreeView>;
