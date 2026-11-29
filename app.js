(function () {
  "use strict";

  const HOST_API = "http://192.168.178.20:8095/api/status";
  const LANG_ORDER = ["de", "pl", "en"];

  const I18N = {
    de: {
      days: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"],
      months: ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"],
      nav_overview: "Überblick",
      nav_media: "Medien & TV",
      nav_plkino: "Polskie Kino",
      nav_network: "Netzwerk",
      nav_system: "System",
      kpi_device: "GERÄT",
      kpi_ip: "FESTE TV-IP",
      kpi_ip_sub: "FRITZ!Box Priorisierung aktiv",
      kpi_host: "AVOS HOST PC",
      kpi_control: "STEUERUNG",
      kpi_control_sub: "Lokal · 127.0.0.1",
      checking: "Prüfe Verbindung…",
      sec_quick: "Schnellzugriff",
      chip_ready: "Bereit",
      chip_free: "Frei",
      chip_de_ok: "In DE aktiv",
      tile_yt_desc: "Direktstart für YouTube-Wiedergabe im Vollbild oder über TizenBrew.",
      tag_plkino: "FILME · PL",
      tile_plkino_title: "Polskie Kino & Mediatheken",
      tile_plkino_desc: "35mm.online, Ninateka, TVP VOD, Player.pl, Polsat Box Go und Megogo PL.",
      tag_diag: "DIAGNOSE",
      tile_ping_title: "AVOS Host & Latenz prüfen",
      tile_ping_desc: "Misst die aktuelle Antwortzeit zum PC (192.168.178.20) im Heimnetz.",
      tag_net: "HEIMNETZ",
      tile_net_title: "Netzwerk & WLAN-Status",
      tile_net_desc: "Feste IP, Priorisierung, DLNA-Renderer-Port 9197 und WLAN-Hinweise.",
      tag_media: "MEDIATHEKEN",
      tile_media_title: "Medien, TV & DLNA",
      tile_media_desc: "ARD, ZDF, ARTE, TVP World und lokales DLNA-Streaming vom PC.",
      tile_sys_title: "System, Sprache & Steuerung",
      tile_sys_desc: "Sprache (Deutsch / Polski / English), Geräteinfos und Fernbedienung.",
      sec_media: "Streaming, Mediatheken & TV (DE / PL / EN)",
      m_republika_desc: "Polnischer Nachrichtensender TV Republika direkt im Livestream öffnen.",
      m_ard_desc: "Live-TV, Filme und Dokumentationen der ARD direkt im Vollbild.",
      m_zdf_desc: "ZDF Live-Streams, Nachrichten, Serien und Filme.",
      m_arte_desc: "Europäische Filme, Dokus und Kultur auf Deutsch, Polnisch & Englisch.",
      m_tvpw_desc: "Internationaler TVP-Nachrichtenkanal ohne regionales Geoblocking.",
      m_dlna_title: "DLNA-Direktstream vom PC",
      m_dlna_desc: "Lokale Videos & Web-Streams über AVOS dlna-cast ohne Smart Hub abspielen.",
      sec_plkino: "Polskie Kino & Polnische Film-Mediatheken (Offiziell & Legal)",
      tag_free_arch: "KOSTENLOS · ARCHIV",
      tag_free_fina: "KOSTENLOS · FINA",
      pk_35mm: "Offizielles polnisches Filmarchiv (WFDiF): hunderte restaurierte polnische Spielfilme & Klassiker kostenlos.",
      pk_nina: "Offizielle kostenlose polnische Mediathek für Filme, Dokus, Theater und Kultur (FINA).",
      pk_tvp: "Polnische Filme, Serien und Produktionen des öffentlich-rechtlichen TVP.",
      pk_player: "Große polnische Film- und Serien-Mediathek (offizielles TVN / Discovery Portal).",
      pk_polsat: "Polnische Spielfilme, Serien-Mediathek und Live-Kanäle.",
      pk_megogo: "Polnische Filme, Serien und TV-Pakete – offiziell auch aus Deutschland nutzbar.",
      sec_network: "Heimnetz & Verbindung (FRITZ!Box 7590)",
      net_cfg: "Netzwerk-Konfiguration",
      net_static: "Feste TV-IP",
      net_prio: "Priorisierung",
      net_prio_val: "Aktiv (Priorisierte Anwendungen)",
      net_test: "Live-Verbindungstest",
      net_test_desc: "Prüft die direkte Verbindung zwischen deinem Fernseher und dem AVOS Host-PC im lokalen Netz.",
      net_ready: "Bereit für Messung. Wähle „Latenz jetzt messen“.",
      btn_ping: "Latenz jetzt messen",
      btn_back: "Zurück zum Überblick",
      btn_update: "↻ AVOS TV Update laden",
      upd_title: "AVOS TV Update",
      upd_checking: "Prüfe GitHub (AXOMAT1C/avos-tv) & leere Cache…",
      upd_reloading: "Neueste Version gefunden ({ver}). Lade Oberfläche neu…",
      upd_failed: "Update-Prüfung fehlgeschlagen – lade aktuelle Ansicht neu…",
      sec_system: "System, Sprache & AVOS Design-System",
      sys_info: "Geräte- und Laufzeitdaten",
      sys_ui: "Oberfläche",
      sys_model: "TV-Modell",
      sys_res: "Auflösung",
      sys_env: "Laufzeitumgebung",
      sys_lang_title: "Sprache / Język / Language",
      sys_lang_desc: "Wähle die Anzeigesprache der AVOS TV Oberfläche. Die Auswahl wird lokal gespeichert.",
      sys_remote: "Fernbedienungs-Steuerung",
      rem_arrows: "Pfeiltasten",
      rem_arrows_v: "Navigation zwischen Tabs & Kacheln",
      rem_ok_v: "Aktion oder App öffnen",
      rem_back: "Zurück (Return)",
      rem_back_v: "Dialog schließen / zum Überblick",
      footer_brand: "AVOS V3.2 Minimal Dark · Verbunden denken. Kontrolliert handeln.",
      footer_hint: "Pfeiltasten: Navigieren · OK: Auswählen · Zurück: Übersicht",
      modal_close: "Schließen (OK / Zurück)",
      dlna_modal_title: "DLNA-Streaming ohne Smart Hub",
      dlna_modal_body: "Der DLNA-Empfänger dieses Fernsehers läuft fest auf 192.168.178.26:9197. Vom PC aus startest du lokale Videos oder Internet-Links direkt über dlna-cast.cmd play.",
      host_online: "Online",
      host_standalone: "Standalone-Modus (Host offline)",
      log_connecting: "Verbinde mit",
      log_ok: "AVOS Host erreichbar",
      log_offline: "AVOS Host-Server (192.168.178.20:8095) nicht erreichbar.\nDie TV-Oberfläche läuft vollständig lokal im Standalone-Modus."
    },
    pl: {
      days: ["Ndz", "Pon", "Wt", "Śr", "Czw", "Pt", "Sob"],
      months: ["Sty", "Lut", "Mar", "Kwi", "Maj", "Cze", "Lip", "Sie", "Wrz", "Paź", "Lis", "Gru"],
      nav_overview: "Przegląd",
      nav_media: "Media i TV",
      nav_plkino: "Polskie Kino",
      nav_network: "Sieć",
      nav_system: "System",
      kpi_device: "URZĄDZENIE",
      kpi_ip: "STAŁE IP TV",
      kpi_ip_sub: "Priorytet FRITZ!Box aktywny",
      kpi_host: "KOMPUTER AVOS",
      kpi_control: "STEROWANIE",
      kpi_control_sub: "Lokalnie · 127.0.0.1",
      checking: "Sprawdzanie połączenia…",
      sec_quick: "Szybki dostęp",
      chip_ready: "Gotowe",
      chip_free: "Darmowe",
      chip_de_ok: "Działa w DE",
      tile_yt_desc: "Szybkie uruchomienie YouTube na pełnym ekranie lub przez TizenBrew.",
      tag_plkino: "FILMY · PL",
      tile_plkino_title: "Polskie Kino i Mediateki",
      tile_plkino_desc: "35mm.online, Ninateka, TVP VOD, Player.pl, Polsat Box Go oraz Megogo PL.",
      tag_diag: "DIAGNOSTYKA",
      tile_ping_title: "Sprawdź host AVOS i ping",
      tile_ping_desc: "Mierzy czas odpowiedzi komputera PC (192.168.178.20) w sieci domowej.",
      tag_net: "SIEĆ DOMOWA",
      tile_net_title: "Status sieci i Wi-Fi",
      tile_net_desc: "Stały adres IP, priorytet, odbiornik DLNA (port 9197) i parametry sieci.",
      tag_media: "MEDIATEKI",
      tile_media_title: "Media, TV i DLNA",
      tile_media_desc: "ARD, ZDF, ARTE, TVP World oraz lokalny streaming DLNA z komputera.",
      tile_sys_title: "System, Język i Pilot",
      tile_sys_desc: "Zmiana języka (Deutsch / Polski / English), dane TV i obsługa pilota.",
      sec_media: "Streaming, Mediateki i TV (DE / PL / EN)",
      m_republika_desc: "Polska telewizja informacyjna TV Republika na żywo bezpośrednio na ekranie.",
      m_ard_desc: "Telewizja na żywo, filmy i dokumenty ARD na pełnym ekranie.",
      m_zdf_desc: "Transmisje na żywo ZDF, wiadomości, seriale i filmy.",
      m_arte_desc: "Europejskie filmy, dokumenty i kultura po polsku, niemiecku i angielsku.",
      m_tvpw_desc: "Międzynarodowy kanał informacyjny TVP bez blokady regionalnej.",
      m_dlna_title: "Bezpośredni stream DLNA z PC",
      m_dlna_desc: "Odtwarzaj lokalne filmy i linki z sieci przez AVOS dlna-cast bez Smart Hub.",
      sec_plkino: "Polskie Kino i Polskie Mediateki Filmowe (Oficjalne i Legalne)",
      tag_free_arch: "DARMOWE · ARCHIWUM",
      tag_free_fina: "DARMOWE · FINA",
      pk_35mm: "Oficjalne polskie archiwum filmowe (WFDiF): setki zrekonstruowanych polskich filmów za darmo.",
      pk_nina: "Oficjalna darmowa polska biblioteka filmów, dokumentów, teatru i kultury (FINA).",
      pk_tvp: "Polskie filmy, seriale i produkcje Telewizji Polskiej (TVP).",
      pk_player: "Bogata polska biblioteka filmów i seriali (oficjalny portal TVN / Discovery).",
      pk_polsat: "Polskie filmy fabularne, seriale VOD oraz kanały na żywo.",
      pk_megogo: "Polskie filmy, seriale i pakiety TV – legalnie dostępne również w Niemczech.",
      sec_network: "Sieć domowa i połączenie (FRITZ!Box 7590)",
      net_cfg: "Konfiguracja sieci",
      net_static: "Stałe IP telewizora",
      net_prio: "Priorytetyzacja",
      net_prio_val: "Aktywna (Aplikacje priorytetowe)",
      net_test: "Test połączenia na żywo",
      net_test_desc: "Sprawdza bezpośrednie połączenie między telewizorem a komputerem AVOS w sieci LAN.",
      net_ready: "Gotowy do pomiaru. Wybierz „Zmierz ping teraz”.",
      btn_ping: "Zmierz ping teraz",
      btn_back: "Powrót do przeglądu",
      btn_update: "↻ Pobierz aktualizację AVOS TV",
      upd_title: "Aktualizacja AVOS TV",
      upd_checking: "Sprawdzam GitHub (AXOMAT1C/avos-tv) i czyszczę pamięć podręczną…",
      upd_reloading: "Znaleziono wersję ({ver}). Przeładowuję interfejs…",
      upd_failed: "Błąd sprawdzania aktualizacji – odświeżam widok…",
      sec_system: "System, Język i AVOS Design-System",
      sys_info: "Dane urządzenia i środowiska",
      sys_ui: "Interfejs",
      sys_model: "Model TV",
      sys_res: "Rozdzielczość",
      sys_env: "Środowisko",
      sys_lang_title: "Sprache / Język / Language",
      sys_lang_desc: "Wybierz język interfejsu AVOS TV. Ustawienie zostanie zapisane lokalnie.",
      sys_remote: "Sterowanie pilotem",
      rem_arrows: "Strzałki",
      rem_arrows_v: "Nawigacja po zakładkach i kafelkach",
      rem_ok_v: "Uruchom akcję lub aplikację",
      rem_back: "Powrót (Return)",
      rem_back_v: "Zamknij okno / wróć do przeglądu",
      footer_brand: "AVOS V3.2 Minimal Dark · Połączone myślenie. Kontrolowane działanie.",
      footer_hint: "Strzałki: Nawigacja · OK: Wybierz · Powrót: Przegląd",
      modal_close: "Zamknij (OK / Powrót)",
      dlna_modal_title: "Streaming DLNA bez Smart Hub",
      dlna_modal_body: "Odbiornik DLNA tego telewizora działa pod adresem 192.168.178.26:9197. Z komputera uruchomisz lokalne wideo lub linki poleceniem dlna-cast.cmd play.",
      host_online: "Online",
      host_standalone: "Tryb lokalny (PC wyłączony)",
      log_connecting: "Łączenie z",
      log_ok: "Host AVOS osiągalny",
      log_offline: "Serwer AVOS Host (192.168.178.20:8095) nieosiągalny.\nInterfejs TV działa w pełni lokalnie w trybie samodzielnym."
    },
    en: {
      days: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      nav_overview: "Overview",
      nav_media: "Media & TV",
      nav_plkino: "Polish Cinema",
      nav_network: "Network",
      nav_system: "System",
      kpi_device: "DEVICE",
      kpi_ip: "STATIC TV IP",
      kpi_ip_sub: "FRITZ!Box priority active",
      kpi_host: "AVOS HOST PC",
      kpi_control: "CONTROL",
      kpi_control_sub: "Local · 127.0.0.1",
      checking: "Checking connection…",
      sec_quick: "Quick Access",
      chip_ready: "Ready",
      chip_free: "Free",
      chip_de_ok: "EU / DE Ready",
      tile_yt_desc: "Launch YouTube in fullscreen or run ad-free via TizenTube in TizenBrew.",
      tag_plkino: "MOVIES · PL",
      tile_plkino_title: "Polish Cinema & Libraries",
      tile_plkino_desc: "35mm.online, Ninateka, TVP VOD, Player.pl, Polsat Box Go, and Megogo PL.",
      tag_diag: "DIAGNOSTICS",
      tile_ping_title: "Check AVOS Host & Latency",
      tile_ping_desc: "Measures current round-trip latency to your PC (192.168.178.20).",
      tag_net: "HOME LAN",
      tile_net_title: "Network & Wi-Fi Status",
      tile_net_desc: "Static IP, FRITZ!Box prioritization, DLNA renderer port 9197, and info.",
      tag_media: "LIBRARIES",
      tile_media_title: "Media, TV & DLNA",
      tile_media_desc: "ARD, ZDF, ARTE, TVP World, and direct local DLNA casting from PC.",
      tile_sys_title: "System, Language & Remote",
      tile_sys_desc: "Switch language (Deutsch / Polski / English), device info, and controls.",
      sec_media: "Streaming, Media Libraries & TV (DE / PL / EN)",
      m_republika_desc: "Watch Polish live news channel TV Republika directly on your TV.",
      m_ard_desc: "ARD live television, movies, and documentaries in fullscreen.",
      m_zdf_desc: "ZDF live streams, news, series, and on-demand movies.",
      m_arte_desc: "European cinema, documentaries, and culture in German, Polish & English.",
      m_tvpw_desc: "International TVP news channel without regional geoblocking.",
      m_dlna_title: "Direct DLNA Cast from PC",
      m_dlna_desc: "Play local videos & web streams via AVOS dlna-cast without Smart Hub.",
      sec_plkino: "Polish Cinema & Legal Movie Libraries",
      tag_free_arch: "FREE · ARCHIVE",
      tag_free_fina: "FREE · FINA",
      pk_35mm: "Official Polish film archive (WFDiF): hundreds of digitally restored Polish films free.",
      pk_nina: "Official free Polish cultural library for movies, docs, and theater (FINA).",
      pk_tvp: "Polish movies, series, and productions from public broadcaster TVP.",
      pk_player: "Major Polish movie and series library (official TVN / Discovery portal).",
      pk_polsat: "Polish feature films, VOD series library, and live channels.",
      pk_megogo: "Polish movies, series, and TV packages — officially available across Germany.",
      sec_network: "Home Network & Connection (FRITZ!Box 7590)",
      net_cfg: "Network Configuration",
      net_static: "Static TV IP",
      net_prio: "Prioritization",
      net_prio_val: "Active (Prioritized Applications)",
      net_test: "Live Connection Test",
      net_test_desc: "Tests direct local network reachability between your TV and the AVOS Host PC.",
      net_ready: "Ready to test. Select \"Measure Latency Now\".",
      btn_ping: "Measure Latency Now",
      btn_back: "Back to Overview",
      btn_update: "↻ Check & Load AVOS TV Update",
      upd_title: "AVOS TV Update",
      upd_checking: "Checking GitHub (AXOMAT1C/avos-tv) & refreshing cache…",
      upd_reloading: "Latest version ready ({ver}). Reloading interface…",
      upd_failed: "Update check unreachable — reloading current view…",
      sec_system: "System, Language & AVOS Design System",
      sys_info: "Device & Runtime Information",
      sys_ui: "Interface",
      sys_model: "TV Model",
      sys_res: "Resolution",
      sys_env: "Runtime",
      sys_lang_title: "Sprache / Język / Language",
      sys_lang_desc: "Select the display language for AVOS TV. Your preference is saved locally.",
      sys_remote: "Remote Control",
      rem_arrows: "Arrow Keys",
      rem_arrows_v: "Navigate tabs and tiles",
      rem_ok_v: "Open action or app",
      rem_back: "Back (Return)",
      rem_back_v: "Close dialog / return to Overview",
      footer_brand: "AVOS V3.2 Minimal Dark · Connected thinking. Controlled action.",
      footer_hint: "Arrows: Navigate · OK: Select · Back: Overview",
      modal_close: "Close (OK / Back)",
      dlna_modal_title: "DLNA Streaming without Smart Hub",
      dlna_modal_body: "This TV's DLNA renderer listens on 192.168.178.26:9197. From your PC, stream local videos or web links directly using dlna-cast.cmd play.",
      host_online: "Online",
      host_standalone: "Standalone mode (Host offline)",
      log_connecting: "Connecting to",
      log_ok: "AVOS Host reachable",
      log_offline: "AVOS Host server (192.168.178.20:8095) unreachable.\nAVOS TV runs completely standalone on your television."
    }
  };

  function detectInitialLang() {
    try {
      const saved = localStorage.getItem("avos_tv_lang");
      if (saved && I18N[saved]) return saved;
    } catch (_) {}
    const navLang = (navigator.language || "de").slice(0, 2).toLowerCase();
    return I18N[navLang] ? navLang : "de";
  }

  let currentLang = detectInitialLang();
  let activeTab = "overview";
  let currentFocus = null;
  let modalOpen = false;
  let previousFocus = null;

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.de[key] || key;
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    try { localStorage.setItem("avos_tv_lang", lang); } catch (_) {}
    document.documentElement.lang = lang;
    const toggleBtn = document.getElementById("lang-toggle");
    if (toggleBtn) toggleBtn.textContent = lang.toUpperCase();
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    updateClock();
  }

  // Register Samsung Tizen TV remote keys when running inside Tizen
  try {
    if (window.tizen && tizen.tvinputdevice) {
      ["ColorF0Red", "ColorF1Green", "ColorF2Yellow", "ColorF3Blue"].forEach(function (k) {
        try { tizen.tvinputdevice.registerKey(k); } catch (_) {}
      });
    }
  } catch (_) {}

  function updateClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    document.getElementById("clock-time").textContent = hh + ":" + mm;
    const dict = I18N[currentLang] || I18N.de;
    document.getElementById("clock-date").textContent =
      dict.days[now.getDay()] + ", " + now.getDate() + ". " + dict.months[now.getMonth()] + " " + now.getFullYear();
  }

  function populateSystemInfo() {
    document.getElementById("sys-res").textContent = window.innerWidth + " × " + window.innerHeight;
    document.getElementById("sys-ua").textContent = navigator.userAgent;
    let env = "WebView / Browser";
    if (window.tizen) {
      env = "Samsung Tizen Native";
      try {
        tizen.systeminfo.getPropertyValue("BUILD", function (b) {
          if (b && b.model) document.getElementById("sys-model").textContent = b.model + " (Tizen)";
        });
      } catch (_) {}
    }
    document.getElementById("sys-env").textContent = env;
  }

  function getFocusableInActiveView() {
    if (modalOpen) {
      return [document.getElementById("modal-close")];
    }
    const navTabs = Array.from(document.querySelectorAll(".avos-nav .focusable"));
    const panelItems = Array.from(document.querySelectorAll("#tab-" + activeTab + " .focusable"));
    return navTabs.concat(panelItems);
  }

  function setFocus(el) {
    if (!el) return;
    if (currentFocus) currentFocus.classList.remove("focused");
    currentFocus = el;
    currentFocus.classList.add("focused");
    try { currentFocus.focus(); } catch (_) {}
  }

  function switchTab(tabName, focusPanelFirst) {
    activeTab = tabName;
    document.querySelectorAll(".nav-tab[data-tab]").forEach(function (btn) {
      const match = btn.dataset.tab === tabName;
      btn.classList.toggle("active", match);
      btn.setAttribute("aria-selected", match ? "true" : "false");
    });
    document.querySelectorAll(".tab-panel").forEach(function (panel) {
      panel.classList.toggle("active", panel.id === "tab-" + tabName);
    });
    if (focusPanelFirst) {
      const firstTile = document.querySelector("#tab-" + tabName + " .focusable");
      if (firstTile) { setFocus(firstTile); return; }
    }
    const activeNav = document.querySelector('.nav-tab[data-tab="' + tabName + '"]');
    if (activeNav) setFocus(activeNav);
  }

  function openModal(title, body) {
    previousFocus = currentFocus;
    modalOpen = true;
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").textContent = body;
    document.getElementById("avos-modal").hidden = false;
    setFocus(document.getElementById("modal-close"));
  }

  function closeModal() {
    modalOpen = false;
    document.getElementById("avos-modal").hidden = true;
    setFocus(previousFocus || document.querySelector('.nav-tab[data-tab="' + activeTab + '"]'));
  }

  function runAppUpdate() {
    openModal(t("upd_title"), t("upd_checking"));
    const ts = Date.now();
    const purgeFiles = ["package.json", "index.html", "style.css", "app.js"];
    Promise.all(
      purgeFiles.map(function (f) {
        return fetch("https://purge.jsdelivr.net/gh/AXOMAT1C/avos-tv/" + f, { cache: "no-store" }).catch(function () {});
      })
    )
      .then(function () {
        return fetch("https://raw.githubusercontent.com/AXOMAT1C/avos-tv/main/package.json?t=" + ts, { cache: "no-store" });
      })
      .then(function (r) { return r.json(); })
      .then(function (pkg) {
        const ver = (pkg && pkg.version) ? "v" + pkg.version : "latest";
        document.getElementById("modal-body").textContent = t("upd_reloading").replace("{ver}", ver);
        setTimeout(function () {
          const base = window.location.href.split("?")[0];
          window.location.replace(base + "?v=" + ts);
        }, 900);
      })
      .catch(function () {
        document.getElementById("modal-body").textContent = t("upd_failed");
        setTimeout(function () {
          window.location.reload(true);
        }, 900);
      });
  }

  function pingHost() {
    const sub = document.getElementById("host-status-sub");
    const log = document.getElementById("net-log");
    const started = performance.now();
    if (sub) sub.innerHTML = '<span class="dot info"></span>' + t("checking");
    if (log) log.textContent = t("log_connecting") + " " + HOST_API + " …";

    fetch(HOST_API, { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        const ms = Math.round(performance.now() - started);
        if (sub) sub.innerHTML = '<span class="dot ok"></span>' + t("host_online") + " · " + ms + " ms";
        if (log) {
          log.textContent =
            t("log_ok") + " (" + ms + " ms)\n" +
            "Host: " + (data.host || "192.168.178.20") + "\n" +
            "Time: " + (data.time || new Date().toLocaleTimeString()) + "\n" +
            "DLNA Cast: " + (data.dlnaReady ? "OK (Port 8765)" : "inactive");
        }
      })
      .catch(function () {
        if (sub) sub.innerHTML = '<span class="dot warn"></span>' + t("host_standalone");
        if (log) log.textContent = t("log_offline");
      });
  }

  function triggerElement(el) {
    if (!el) return;
    if (el.dataset.tab) {
      switchTab(el.dataset.tab, false);
      return;
    }
    const action = el.dataset.action;
    if (action === "switch-tab") {
      switchTab(el.dataset.target, true);
    } else if (action === "open-url") {
      window.location.href = el.dataset.url;
    } else if (action === "ping-host") {
      pingHost();
    } else if (action === "cycle-lang") {
      const next = LANG_ORDER[(LANG_ORDER.indexOf(currentLang) + 1) % LANG_ORDER.length];
      applyLanguage(next);
    } else if (action === "set-lang" && el.dataset.lang) {
      applyLanguage(el.dataset.lang);
    } else if (action === "check-update") {
      runAppUpdate();
    } else if (action === "show-dlna-modal") {
      openModal(t("dlna_modal_title"), t("dlna_modal_body"));
    } else if (action === "close-modal") {
      closeModal();
    }
  }

  function moveFocus(direction) {
    if (modalOpen) return;
    const items = getFocusableInActiveView();
    if (!items.length) return;
    if (!currentFocus || items.indexOf(currentFocus) === -1) {
      setFocus(items[0]);
      return;
    }

    const row = parseInt(currentFocus.dataset.row || "0", 10);
    const col = parseInt(currentFocus.dataset.col || "0", 10);

    if (direction === "left" || direction === "right") {
      const sameRow = items.filter(function (el) {
        return parseInt(el.dataset.row || "0", 10) === row;
      });
      const idx = sameRow.indexOf(currentFocus);
      const nextIdx = direction === "right" ? idx + 1 : idx - 1;
      if (nextIdx >= 0 && nextIdx < sameRow.length) {
        setFocus(sameRow[nextIdx]);
      }
      return;
    }

    const targetRow = direction === "down" ? row + 1 : row - 1;
    const rowItems = items.filter(function (el) {
      return parseInt(el.dataset.row || "0", 10) === targetRow;
    });
    if (rowItems.length) {
      const pick = rowItems[Math.min(col, rowItems.length - 1)];
      setFocus(pick);
    }
  }

  document.addEventListener("keydown", function (e) {
    const code = e.keyCode || e.which;
    if (code === 37 || e.key === "ArrowLeft") { e.preventDefault(); moveFocus("left"); }
    else if (code === 39 || e.key === "ArrowRight") { e.preventDefault(); moveFocus("right"); }
    else if (code === 38 || e.key === "ArrowUp") { e.preventDefault(); moveFocus("up"); }
    else if (code === 40 || e.key === "ArrowDown") { e.preventDefault(); moveFocus("down"); }
    else if (code === 13 || e.key === "Enter") { e.preventDefault(); triggerElement(currentFocus); }
    else if (code === 10009 || code === 27 || code === 8 || e.key === "Escape") {
      e.preventDefault();
      if (modalOpen) closeModal();
      else if (activeTab !== "overview") switchTab("overview", false);
      else if (window.tizen && tizen.application) {
        try { tizen.application.getCurrentApplication().exit(); } catch (_) {}
      }
    }
    else if (code === 49 || code === 403) switchTab("overview", false);
    else if (code === 50 || code === 404) switchTab("media", false);
    else if (code === 51 || code === 405) switchTab("plkino", false);
    else if (code === 52 || code === 406) switchTab("network", false);
    else if (code === 53) switchTab("system", false);
  });

  document.addEventListener("click", function (e) {
    const target = e.target.closest(".focusable");
    if (target) {
      setFocus(target);
      triggerElement(target);
    }
  });

  applyLanguage(currentLang);
  setInterval(updateClock, 15000);
  populateSystemInfo();
  switchTab("overview", true);
  pingHost();
})();
