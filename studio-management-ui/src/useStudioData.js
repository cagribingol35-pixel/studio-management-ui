import { useCallback, useEffect, useRef, useState } from 'react';
import { getStudioData } from './api.js';

const REFRESH_MS = 3000;

// Sayfa görünürken veriyi birkaç saniyede bir API'den yeniler.
export function useStudioData() {
  const [state, setState] = useState({
    status: 'loading',
    live: false,
    data: null
  });
  const refreshRef = useRef(() => {});

  useEffect(() => {
    let timer;
    let controller;
    let failing = false;

    async function refresh() {
      clearTimeout(timer);
      controller?.abort();
      const current = new AbortController();
      controller = current;

      try {
        const data = await getStudioData(current.signal);
        if (current.signal.aborted) return;
        failing = false;
        // Değişen bir şey yoksa sayfa yeniden çizilmez.
        setState((old) =>
          old.live && JSON.stringify(old.data) === JSON.stringify(data)
            ? old
            : { status: 'ready', live: true, data }
        );
      } catch (error) {
        if (current.signal.aborted) return;
        if (!failing) console.error(error);
        failing = true;
        // Bağlantı kısa süre koparsa son bilgiler ekranda kalır.
        setState((old) =>
          old.data
            ? { ...old, live: false }
            : { status: 'error', live: false, data: null }
        );
      }

      if (!document.hidden) timer = setTimeout(refresh, REFRESH_MS);
    }

    function onVisibilityChange() {
      if (document.hidden) clearTimeout(timer);
      else refresh();
    }

    refreshRef.current = refresh;
    refresh();
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      clearTimeout(timer);
      controller?.abort();
    };
  }, []);

  const refresh = useCallback(() => refreshRef.current(), []);

  return { ...state, refresh };
}
