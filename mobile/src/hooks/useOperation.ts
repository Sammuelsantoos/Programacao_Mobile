import { useCallback, useRef, useState } from 'react';

export type FailureHandler = (error: unknown) => void;

export function message(error: unknown) {
  return error instanceof Error ? error.message : 'Não foi possível concluir a operação.';
}

export function useOperation(onError?: FailureHandler) {
  const lock = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const run = useCallback(async (work: () => Promise<void>) => {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError('');
    try {
      await work();
    } catch (error) {
      onError?.(error);
      setError(message(error));
    } finally {
      setBusy(false);
      lock.current = false;
    }
  }, [onError]);
  return { run, busy, error };
}
