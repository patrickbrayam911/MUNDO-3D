import React, { useEffect, useRef } from 'react';
import { mountScrollWorld } from '../lib/scrub-engine.js';

// Monta o voo do scroll-world uma única vez. O motor não tem desmontagem, então
// o data-mounted evita montar duas vezes no StrictMode do React em desenvolvimento.
export default function ScrollWorld({ config }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.dataset.mounted) return;
    el.dataset.mounted = '1';
    mountScrollWorld(el, config);
    // Os botões do motor abrem na mesma aba; o do WhatsApp abre em nova aba, com segurança.
    el.querySelectorAll('a[href^="https://wa.me/"]').forEach(a => {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });
    // O motor escapa os títulos (sem HTML). Para destacar uma palavra, divido o
    // texto do título em nós de texto + <span class="hl">, sem usar innerHTML.
    const titles = el.querySelectorAll('.sw-copy');
    config.sections.forEach((s, i) => {
      const h = titles[i] && titles[i].querySelector('.sw-copy__title');
      if (!h || !s.highlight) return;
      const text = h.textContent;
      const at = text.indexOf(s.highlight);
      if (at < 0) return;
      const hl = document.createElement('span');
      hl.className = 'hl';
      hl.textContent = s.highlight;
      h.replaceChildren(text.slice(0, at), hl, text.slice(at + s.highlight.length));
    });
  }, [config]);

  return <div id="mundo" ref={ref} className="mundo" />;
}
