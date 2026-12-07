import { pathApi } from './path.api.ts';
import type { LearningPath } from './path.model.ts';

export function startPathView(): void {
  const container = document.getElementById('curza-paths');
  if (!container) return;

  void pathApi.list().then((items: LearningPath[]) => {
    container.dataset.count = String(items.length);
  });
}

