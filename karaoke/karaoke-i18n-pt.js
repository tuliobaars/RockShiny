/* ---------------------------------------------------------------------------
 * karaoke-i18n-pt.js -- Brazilian Portuguese (PT-BR) translation & switcher
 * for RockShiny Karaoke (98-song standalone player).
 *
 * Activates when ?lang=pt or window.RSKaraokeLang === "pt".
 * Adds a PT/EN toggle and a link to RockShiny Studio right in the top bar.
 * ------------------------------------------------------------------------- */
(function (root) {
  "use strict";

  function isPt() {
    if (root.RSKaraokeLang) return String(root.RSKaraokeLang).toLowerCase().startsWith("pt");
    try {
      const q = new URLSearchParams(root.location && root.location.search || "").get("lang");
      return !!(q && q.toLowerCase().startsWith("pt"));
    } catch (e) {
      return false;
    }
  }

  const PT = isPt();

  // Inject quick language toggle + Studio link into the top bar once DOM is ready
  function injectHeaderLinks() {
    const bar = document.querySelector(".rs-kp-bar");
    if (!bar || bar.querySelector(".rs-kp-lang")) return;

    const studioLink = document.createElement("a");
    studioLink.className = "rs-kp-btn rs-kp-studio-link";
    studioLink.href = PT
      ? "https://tuliobaars.github.io/RockShinyStudio/pt.html"
      : "https://tuliobaars.github.io/RockShinyStudio/";
    studioLink.target = "_blank";
    studioLink.rel = "noopener";
    studioLink.textContent = PT ? "Est\u00fadio / DJ" : "Studio / DJ";
    studioLink.title = PT ? "Abrir o RockShiny Studio e Modo DJ em Portugu\u00eas" : "Open RockShiny Studio & DJ Mode";
    studioLink.style.textDecoration = "none";

    const langBtn = document.createElement("a");
    langBtn.className = "rs-kp-btn rs-kp-lang";
    langBtn.href = PT ? "./index.html" : "./pt.html";
    langBtn.textContent = PT ? "EN" : "PT";
    langBtn.title = PT ? "Switch to English" : "Mudar para Portugu\u00eas (BR)";
    langBtn.style.textDecoration = "none";
    langBtn.style.fontWeight = "800";

    const fullBtn = document.getElementById("rs-kp-full");
    if (fullBtn && fullBtn.parentNode === bar) {
      bar.insertBefore(studioLink, fullBtn);
      bar.insertBefore(langBtn, fullBtn);
    } else {
      bar.appendChild(studioLink);
      bar.appendChild(langBtn);
    }
  }

  if (!PT) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", injectHeaderLinks);
    else injectHeaderLinks();
    return;
  }

  document.documentElement.lang = "pt-BR";
  document.title = "RockShiny Karaok\u00ea";

  const EXACT = {
    "karaoke": "karaok\u00ea",
    "Song": "M\u00fasica",
    "Stage": "Palco",
    "Sheet": "Letra",
    "Speed": "Veloc.",
    "Audio\u2026": "\u00c1udio\u2026",
    "Lyrics\u2026": "Letras\u2026",
    "Original voice": "Voz original",
    "Voice": "Voz",
    "Sing": "Cantar",
    "Stop": "Parar",
    "Close": "Fechar",
    "No song loaded": "Nenhuma m\u00fasica carregada",
    "No songs in this page": "Nenhuma m\u00fasica nesta p\u00e1gina",
    "Click a line to sing from there.": "Clique em qualquer frase para cantar a partir dali.",
    "play / pause": "tocar / pausar",
    "previous / next line": "frase anterior / pr\u00f3xima",
    "restart": "recome\u00e7ar",
    "full screen": "tela cheia",
    "Space": "Espa\u00e7o",
    "Home": "In\u00edcio",
    "Intro": "Intro",
    "Instrumental": "Instrumental",
    "Verse": "Verso",
    "Chorus": "Refr\u00e3o",
    "Bridge": "Ponte",
    "Outro": "Final",
    "Solo": "Solo",
    "Pre-Chorus": "Pr\u00e9-Refr\u00e3o",
    "New personal best!": "Novo recorde pessoal!",
    "Practice run (you jumped around): not a record": "Treino livre (voc\u00ea pulou trechos): n\u00e3o conta como recorde",
    "pitch": "afina\u00e7\u00e3o",
    "timing": "ritmo",
    "lines": "frases",
    "best streak": "melhor sequ\u00eancia",
    "Perfect": "Perfeito",
    "Great": "\u00d3timo",
    "Good": "Bom",
    "OK": "OK",
    "Miss": "Quase",
  };

  const TITLES = {
    "Shuffle: another song, picked at random": "Aleat\u00f3rio: escolhe outra m\u00fasica ao acaso",
    "Big lines, one at a time": "Letras grandes, uma frase por vez",
    "The whole lyric sheet, scrolling": "Letra completa rolando na tela",
    "Smaller text": "Diminuir letra",
    "Bigger text": "Aumentar letra",
    "Lyrics timing: + highlights later, \u2212 earlier (Shift = 100 ms steps; double-click the value to reset)":
      "Sincronia da letra: + atrasa, \u2212 adianta (Shift = 100 ms; clique duplo para zerar)",
    "Load audio: play along with your own copy of the song (any audio file the browser plays)":
      "Carregar \u00e1udio: toque com seu pr\u00f3prio arquivo de m\u00fasica",
    "Load lyrics: a .lrc file (synced lyrics) for this song; it is synced to the audio automatically":
      "Carregar letra: arquivo .lrc sincronizado para esta m\u00fasica",
    "Full screen (F)": "Tela cheia (F)",
    "Play / pause (Space)": "Tocar / pausar (Espa\u00e7o)",
    "Back to the start (Home)": "Voltar ao in\u00edcio (Home)",
    "Previous line (\u2191)": "Frase anterior (\u2191)",
    "Next line (\u2193)": "Pr\u00f3xima frase (\u2193)",
    "Original voice volume": "Volume da voz original (diminua para modo karaok\u00ea)",
    "Sing & score: your microphone, scored as you sing (headphones recommended)":
      "Cantar e pontuar: usa seu microfone para avaliar a afina\u00e7\u00e3o (fones recomendados)",
    "These lyrics are timed per line: the syllable highlight is estimated, not measured.":
      "Letra sincronizada por frase: o destaque por s\u00edlaba \u00e9 estimado.",
  };

  function translateText(str) {
    if (!str) return str;
    const tr = str.trim();
    if (!tr) return str;
    if (EXACT[tr]) return str.replace(tr, EXACT[tr]);
    if (/^Song finished/.test(tr)) {
      return tr
        .replace("Song finished", "M\u00fasica conclu\u00edda")
        .replace("sung against the charted melody", "avaliado pela melodia original")
        .replace("sung against the song's key, line by line", "avaliado pelo tom da m\u00fasica, frase por frase")
        .replace("timing only", "apenas ritmo");
    }
    if (/^Scoring stopped/.test(tr)) {
      return tr
        .replace("Scoring stopped", "Pontua\u00e7\u00e3o encerrada")
        .replace("sung against the charted melody", "avaliado pela melodia original")
        .replace("sung against the song's key, line by line", "avaliado pelo tom da m\u00fasica, frase por frase")
        .replace("timing only", "apenas ritmo");
    }
    if (/^Best: /.test(tr)) return tr.replace(/^Best: /, "Melhor: ");
    if (/^New personal best! \(was /.test(tr)) return tr.replace("New personal best! (was ", "Novo recorde pessoal! (era ");
    if (/^(Verse|Chorus|Bridge|Pre-Chorus|Solo|Outro|Intro)\s+\d+$/.test(tr)) {
      return tr
        .replace(/^Pre-Chorus/, "Pr\u00e9-Refr\u00e3o")
        .replace(/^Verse/, "Verso")
        .replace(/^Chorus/, "Refr\u00e3o")
        .replace(/^Bridge/, "Ponte")
        .replace(/^Outro/, "Final");
    }
    if (tr.startsWith("Audio failed:")) return tr.replace("Audio failed:", "Erro no \u00e1udio:");
    if (tr.startsWith("Playback blocked:")) return tr.replace("Playback blocked:", "Reprodu\u00e7\u00e3o bloqueada:");
    if (tr.startsWith("No lyrics found online")) return "Nenhuma letra encontrada. Carregue um arquivo .lrc pelo bot\u00e3o Letras\u2026";
    return str;
  }

  function translateNode(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      const next = translateText(node.nodeValue);
      if (next !== node.nodeValue) node.nodeValue = next;
      return;
    }
    if (node.nodeType !== 1) return;
    // Never touch actual song lyrics, titles, or song selector options!
    if (
      node.id === "rs-kp-song" ||
      (node.classList &&
        (node.classList.contains("rs-k-line") ||
          node.classList.contains("rs-k-card-title") ||
          node.classList.contains("rs-k-card-sub")))
    ) {
      return;
    }
    if (node.title) {
      if (TITLES[node.title]) node.title = TITLES[node.title];
      else if (node.title.includes("click to sing from here")) {
        node.title = node.title.replace("click to sing from here", "clique para cantar daqui");
      }
    }
    if (node.tagName === "INPUT" && node.placeholder) {
      if (/^Search (\d+ )?songs/.test(node.placeholder)) {
        node.placeholder = node.placeholder.replace(/^Search /, "Buscar ").replace("songs", "m\u00fasicas");
      }
    }
    for (let ch = node.firstChild; ch; ch = ch.nextSibling) {
      translateNode(ch);
    }
  }

  function start() {
    injectHeaderLinks();
    let queued = false;
    const apply = () => {
      queued = false;
      obs.disconnect();
      translateNode(document.body);
      obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["title", "placeholder"] });
    };
    const obs = new MutationObserver(() => {
      if (!queued) { queued = true; requestAnimationFrame(apply); }
    });
    apply();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})(window);
