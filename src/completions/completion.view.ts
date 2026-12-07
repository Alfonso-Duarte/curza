import { completionApi } from './completion.api.ts';
import type { CourseCompletion } from './completion.model.ts';

export function startCompletionView(): void {
  const container = document.getElementById('curza-completions');
  if (!container) return;

  void completionApi.listByUser(1).then((items: CourseCompletion[]) => {
    container.dataset.count = String(items.length);
  });
}

