import { collateralIds } from './data';
import { groups } from './graph';
import { useEffect, useMemo, useState } from 'react';
import { groupView, personView, restoreView, rootIds, viewHash, visibleGraph, type TreeViewState } from './treeView';

function currentView() {
  return restoreView(location.hash, history.state?.rodokmenView);
}

export function useTreeView() {
  const [state, setState] = useState(currentView);
  const isCollateralView = (view: TreeViewState) => rootIds(view).some(id => collateralIds.has(id));
  // An explicitly opened collateral deep link is an opt-in; ordinary visits default off.
  const [includeCollateral, setIncludeCollateral] = useState(() => isCollateralView(currentView()));
  const [canGoBack, setCanGoBack] = useState(() => history.state?.rodokmenCanGoBack === true);
  useEffect(() => {
    const sync = () => {
      const next = currentView();
      setState(next);
      if (isCollateralView(next)) setIncludeCollateral(true);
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
    includeCollateral,
    toggleCollateral: () => {
      if (includeCollateral && isCollateralView(state)) update(groupView(), true);
      setIncludeCollateral(!includeCollateral);
    },
    graph: useMemo(() => visibleGraph(state, includeCollateral), [state, includeCollateral]),
    selectedId: rootIds(state)[0],
    canGoBack,
    focusPerson: (id: string) => { if (collateralIds.has(id)) setIncludeCollateral(true); update(personView(state, id), true); },
    selectGroup: (id: string) => { if (groups.find(g=>g.id===id)?.collateral) setIncludeCollateral(true); update(groupView(id), true); },
    setDepth: (depth: number) => update({ ...state, depth }, false),
    goBack: () => history.back(),
  };
}

export type TreeViewController = ReturnType<typeof useTreeView>;

