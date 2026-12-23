import type { Store } from './store';

const examples = [
  [
    'How do I prevent stale search results in React?',
    'When I type quickly an earlier network response can replace the latest results. What should I clean up?',
    'react,fetch',
    'Create an AbortController in the effect and abort it in the cleanup function. Ignore AbortError and keep genuine network failures visible.',
  ],
  [
    'When should I use unknown instead of any?',
    'My API returns JSON. I need to read a nested field without losing type safety in the rest of the application.',
    'typescript,validation',
    'Treat external values as unknown. Check the shape with a type guard or parse it using a schema before reading nested fields.',
  ],
  [
    'Як зберегти фільтри під час переходу між сторінками?',
    'Хочу, щоб пошук і вибрані теги залишалися після оновлення сторінки та працювали в посиланні на результати.',
    'next.js,typescript',
    'Зберігай параметри пошуку в URL. При зміні фільтра скидай номер сторінки та залишай решту параметрів без змін.',
  ],
  [
    'How can I test a keyboard-only checkout flow?',
    'I want a browser test that checks focus order, validation messages and form submission without using a mouse.',
    'accessibility,playwright',
    '',
  ],
] as const;

export function seedDemo(store: Store) {
  store.db.transaction(() => {
    if (store.db.prepare('SELECT 1 FROM users LIMIT 1').get()) return;
    const a = store.createUser('Mira', 'mira@example.invalid', 'disabled');
    const b = store.createUser('Kai', 'kai@example.invalid', 'disabled');
    for (const [title, body, tags, reply] of examples) {
      const id = store.create(a.id, { title, body, tags });
      if (reply) store.accept(store.create(b.id, { body: reply }, id), a.id);
    }
  })();
}
