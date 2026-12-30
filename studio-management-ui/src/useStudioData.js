import { useCallback, useEffect, useRef, useState } from 'react';
import { getStudioData } from './api.js';

// Veriyi sayfa açılınca ve sekmeye geri dönülünce API'den alır.
export function useStudioData() {
  const [state, setState] = useState({ status: 'loading', data: null });
  const request = useRef(null);

  const load = useCallback(() => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;

    getStudioData(controller.signal)
      .then((data) => setState({ status: 'ready', data }))
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.error(error);
        setState({ status: 'error', data: null });
      });
  }, []);

  useEffect(() => {
    load();
    window.addEventListener('focus', load);
    return () => {
      window.removeEventListener('focus', load);
      request.current?.abort();
    };
  }, [load]);

  const retry = () => {
    setState({ status: 'loading', data: null });
    load();
  };

  return { ...state, retry };
}
