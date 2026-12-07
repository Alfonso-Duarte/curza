import { enrollmentApi } from './enrollment.api.ts';
import type { Enrollment } from './enrollment.model.ts';

export function startEnrollmentView(): void {
  const container = document.getElementById('curza-enrollments');
  if (!container) return;

  void enrollmentApi.listByUser(1).then((items: Enrollment[]) => {
    container.dataset.count = String(items.length);
  });
}

