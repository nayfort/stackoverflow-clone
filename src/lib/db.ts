import 'server-only';
import { seedDemo } from './demo';
import { resolve } from 'node:path';
import { Store } from './store';

const globalStore = globalThis as typeof globalThis & { questionStore?: Store };
export function getStore() {
  if (process.env.PORTFOLIO_DEMO === 'true') {
    if (!globalStore.questionStore) {
      const db = new Store('/tmp/community-demo.sqlite');
      seedDemo(db);
      globalStore.questionStore = db;
    }
    return globalStore.questionStore;
  }
  return (globalStore.questionStore ??= new Store(
    resolve(/* turbopackIgnore: true */ process.env.DATABASE_PATH || 'data/community.sqlite'),
  ));
}
