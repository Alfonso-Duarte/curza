import { userApi } from './user.api.ts';
import type { User } from './user.model.ts';

export function startUserView(): void {
  const container = document.getElementById('curza-users');
  if (!container) return;

  void userApi.list().then((items: User[]) => {
    container.dataset.count = String(items.length);
  });
}

