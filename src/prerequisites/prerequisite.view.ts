import { prerequisiteApi } from './prerequisite.api.ts';
import type { Prerequisite } from './prerequisite.model.ts';

export function startPrerequisiteView(): void {
  const container = document.getElementById('curza-dag');
  if (!container) return;

  void prerequisiteApi.list().then((edges: Prerequisite[]) => {
    container.dataset.edges = String(edges.length);
  });
}

