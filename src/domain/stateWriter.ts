export type SaveError = 'conflict' | 'write-failed';

interface StateStore {
  read: () => Promise<string | null>;
  write: (value: string) => Promise<void>;
  exclusive: <T>(fn: () => Promise<T>) => Promise<T>;
}

// The last successful serialized value is the revision. This works with pre-existing
// records too, without inserting another critical write into every save.
export function createStateWriter(store: StateStore, initial: string | null) {
  let revision = initial;
  let queue = Promise.resolve();
  return {
    changed: (value: string | null) => value !== revision,
    save(
      next: string,
      prepare?: () => Promise<void | (() => Promise<void>)>
    ): Promise<SaveError | null> {
      const attempt = queue.then(() => store.exclusive(async (): Promise<SaveError | null> => {
        const current = await store.read();
        if (current !== revision) return 'conflict';
        const rollback = await prepare?.();
        try {
          if (current !== next) await store.write(next);
        } catch (error) {
          await rollback?.();
          throw error;
        }
        revision = next;
        return null;
      })).catch((): SaveError => 'write-failed');
      queue = attempt.then(() => undefined);
      return attempt;
    },
  };
}
