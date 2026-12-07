import { courseApi } from './course.api.ts';
import type { Course } from './course.model.ts';

export function startCourseView(): void {
  const container = document.getElementById('curza-courses');
  if (!container) return;

  void courseApi.list().then((items: Course[]) => {
    container.dataset.count = String(items.length);
  });
}

