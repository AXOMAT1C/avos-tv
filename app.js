(function () {
  "use strict";

  const HOST_BASE = "http://192.168.178.20:8095";
  const LANG_ORDER = ["de", "pl", "en"];
  const CITIES = {
    Berlin: { lat: 52.52, lon: 13.405 },
    "München": { lat: 48.1351, lon: 11.582 },
    Hamburg: { lat: 53.5511, lon: 9.9937 },
    Warschau: { lat: 52.2297, lon: 21.0122 }
  };

  const I18N = {
    de: {
      days: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"],
      months: ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"],
      nav_overview: "Überblick", nav_media: "TV & Radio", nav_plkino: "Polskie Kino", nav_pcnews: "PC & News", nav_system: "System",
      kpi_weather: "LIVE-WETTER", kpi_host: "AVOS HOST PC", kpi_ip: "FESTE TV-IP", kpi_ip_sub: "FRITZ!Box Priorisierung aktiv", kpi_radio: "WEBRADIO",
      radio_idle: "Bereit", checking: "Prüfe Verbindung…", sec_quick: "Schnellzugriff",
      chip_full: "Vollbild", chip_free: "Frei", chip_de_ok: "In DE aktiv",
      tile_rep_desc: "Startet den offiziellen TV Republika Livestream direkt im Vollbild-Player (Zurück = Beenden).",
      tag_plkino: "FILME · PL", tile_plkino_title: "Polskie Kino & Mediatheken", tile_plkino_desc: "35mm.online, Ninateka, TVP VOD, Player.pl, Polsat Box Go und Megogo PL.",
      tile_pcnews_title: "PC-Videos, Monitor & News", tile_pcnews_desc: "Tagesschau & RMF24 Schlagzeilen, lokale PC-Videos direkt abspielen und PC-Auslastung.",
      tile_media_title: "Live-TV, Mediatheken & Radio", tile_media_desc: "TV Republika, ARD, ZDF, RMF FM, Deutschlandfunk & Lofi Webradio.",
      tile_amb_title: "AVOS Ambient-Modus", tile_amb_desc: "Minimalistische Vollbild-Uhr mit Datum und Live-Wetter im AVOS-Design.",
      tag_search: "SUCHE", tile_search_title: "Schnellsuche", tile_search_desc: "Direkt nach Videos, Sendern oder Themen suchen und auf dem TV öffnen.",
      sec_media: "Live-TV (Vollbild), Mediatheken & Webradio",
      m_ard_desc: "Live-TV, Filme und Dokumentationen der ARD.", m_zdf_desc: "ZDF Live-Streams, Nachrichten, Serien und Filme.",
      r_rmf_desc: "Polens meistgehörtes Radio – mit OK direkt starten oder pausieren.",
      r_dlf_desc: "Nachrichten, Kultur & Hintergrund live direkt im AVOS-Player.",
      r_lofi_desc: "Entspannte Ambient- & Downtempo-Beats ohne Werbung.",
      sec_plkino: "Polskie Kino & Polnische Film-Mediatheken (Offiziell & Legal)",
      tag_free_arch: "KOSTENLOS · ARCHIV", tag_free_fina: "KOSTENLOS · FINA",
      pk_35mm: "Offizielles polnisches Filmarchiv (WFDiF): hunderte restaurierte polnische Filme kostenlos.",
      pk_nina: "Offizielle kostenlose polnische Mediathek für Filme, Dokus & Kultur (FINA).",
      pk_tvp: "Polnische Filme, Serien und Produktionen des öffentlich-rechtlichen TVP.",
      pk_player: "Große polnische Film- und Serien-Mediathek (TVN / Discovery).",
      pk_polsat: "Polnische Spielfilme, Serien-Mediathek und Live-Kanäle.",
      pk_megogo: "Polnische Filme, Serien und TV-Pakete – offiziell auch aus Deutschland nutzbar.",
      sec_pcnews: "Live-Nachrichten (DE & PL), PC-Monitor & Lokale Videos",
      news_title: "Aktuelle Schlagzeilen (Tagesschau & RMF24)", pc_title: "AVOS Host PC & Lokale Videos",
      btn_refresh: "↻ Aktualisieren", btn_dlna_stop: "⏹ DLNA Stopp", vid_loading: "Suche lokale PC-Videos…",
      vid_empty: "Keine Videos im PC-Ordner Videos/Downloads gefunden (oder PC-Server aus).",
      sec_system: "System, Sprache, Design, Wetter-Stadt & Update",
      sys_lang_title: "Sprache / Język / Language", sys_theme_title: "AVOS Design & Nachtmodus", sys_city_title: "Wetter-Standort",
      btn_night: "☾ Nachtmodus", sys_info: "Gerät, Update & Steuerung", sys_ui: "Oberfläche", sys_model: "TV-Modell", sys_res: "Auflösung", sys_env: "Laufzeit",
      btn_update: "↻ AVOS TV Update laden", btn_ambient: "Ambient-Modus", btn_search_go: "Auf YouTube suchen",
      footer_brand: "AVOS V3.2 Minimal Dark · Verbunden denken. Kontrolliert handeln.",
      footer_hint: "Pfeiltasten: Navigieren · OK: Auswählen · Rot: TV Republika · Grün: Polskie Kino · Gelb: News · Blau: Nachtmodus",
      modal_close: "Schließen (Zurück)", player_exit_hint: "Zurück = Beenden", ambient_hint: "Beliebige Taste zum Beenden",
      search_title: "Schnellsuche (YouTube)", search_body: "Suchbegriff eingeben und bestätigen:",
      upd_title: "AVOS TV Update", upd_checking: "Prüfe GitHub (AXOMAT1C/avos-tv) & leere Cache…",
      upd_reloading: "Neueste Version gefunden ({ver}). Lade Oberfläche neu…", upd_failed: "Lade aktuelle Oberfläche neu…",
      host_online: "Online", host_standalone: "Standalone (PC aus)", radio_playing: "Läuft"
    },
    pl: {
      days: ["Ndz", "Pon", "Wt", "Śr", "Czw", "Pt", "Sob"],
      months: ["Sty", "Lut", "Mar", "Kwi", "Maj", "Cze", "Lip", "Sie", "Wrz", "Paź", "Lis", "Gru"],
      nav_overview: "Przegląd", nav_media: "TV i Radio", nav_plkino: "Polskie Kino", nav_pcnews: "PC i News", nav_system: "System",
      kpi_weather: "POGODA LIVE", kpi_host: "KOMPUTER AVOS", kpi_ip: "STAŁE IP TV", kpi_ip_sub: "Priorytet FRITZ!Box aktywny", kpi_radio: "RADIO LIVE",
      radio_idle: "Gotowe", checking: "Sprawdzanie…", sec_quick: "Szybki dostęp",
      chip_full: "Pełny ekran", chip_free: "Darmowe", chip_de_ok: "Działa w DE",
      tile_rep_desc: "Uruchamia oficjalny stream TV Republika na pełnym ekranie (Powrót = Zamknij).",
      tag_plkino: "FILMY · PL", tile_plkino_title: "Polskie Kino i Mediateki", tile_plkino_desc: "35mm.online, Ninateka, TVP VOD, Player.pl, Polsat Box Go oraz Megogo PL.",
      tile_pcnews_title: "Filmy z PC, Monitor i Newsy", tile_pcnews_desc: "Wiadomości RMF24 i Tagesschau, lokalne filmy z komputera oraz status PC.",
      tile_media_title: "TV na żywo, Mediateki i Radio", tile_media_desc: "TV Republika, ARD, ZDF, RMF FM, Deutschlandfunk oraz radio Ambient.",
      tile_amb_title: "Tryb Ambient AVOS", tile_amb_desc: "Minimalistyczny wygaszacz z dużym zegarem, datą i pogodą na żywo.",
      tag_search: "SZUKAJ", tile_search_title: "Szybkie wyszukiwanie", tile_search_desc: "Szukaj filmów i kanałów na YouTube bezpośrednio z telewizora.",
      sec_media: "TV na żywo (Pełny ekran), Mediateki i Radio",
      m_ard_desc: "Telewizja na żywo, filmy i dokumenty ARD.", m_zdf_desc: "Transmisje ZDF, wiadomości, seriale i filmy.",
      r_rmf_desc: "Najpopularniejsze radio w Polsce – naciśnij OK aby włączyć lub zatrzymać.",
      r_dlf_desc: "Niemieckie radio informacyjne i kulturalne na żywo w AVOS.",
      r_lofi_desc: "Relaksująca muzyka Ambient i Lofi bez reklam.",
      sec_plkino: "Polskie Kino i Polskie Mediateki Filmowe (Oficjalne i Legalne)",
      tag_free_arch: "DARMOWE · ARCHIWUM", tag_free_fina: "DARMOWE · FINA",
      pk_35mm: "Oficjalne polskie archiwum filmowe (WFDiF): setki odnowionych polskich filmów za darmo.",
      pk_nina: "Oficjalna darmowa biblioteka filmów, dokumentów i kultury (FINA).",
      pk_tvp: "Polskie filmy, seriale i produkcje Telewizji Polskiej (TVP).",
      pk_player: "Bogata polska biblioteka filmów i seriali (TVN / Discovery).",
      pk_polsat: "Polskie filmy fabularne, seriale VOD i kanały na żywo.",
      pk_megogo: "Polskie filmy, seriale i pakiety TV – legalnie dostępne w Niemczech.",
      sec_pcnews: "Wiadomości na żywo (PL i DE), Monitor PC i Lokalne Filmy",
      news_title: "Najnowsze wiadomości (RMF24 & Tagesschau)", pc_title: "Komputer AVOS i Lokalne Filmy",
      btn_refresh: "↻ Odśwież", btn_dlna_stop: "⏹ Zatrzymaj DLNA", vid_loading: "Szukam filmów na komputerze…",
      vid_empty: "Brak filmów w folderze Wideo/Pobrane na PC (lub serwer PC jest wyłączony).",
      sec_system: "System, Język, Wygląd, Miasto Pogody i Aktualizacja",
      sys_lang_title: "Sprache / Język / Language", sys_theme_title: "Styl AVOS i Tryb Nocny", sys_city_title: "Miasto dla pogody",
      btn_night: "☾ Tryb nocny", sys_info: "Urządzenie, Aktualizacja i Pilot", sys_ui: "Interfejs", sys_model: "Model TV", sys_res: "Rozdzielczość", sys_env: "Środowisko",
      btn_update: "↻ Pobierz aktualizację AVOS TV", btn_ambient: "Tryb Ambient", btn_search_go: "Szukaj w YouTube",
      footer_brand: "AVOS V3.2 Minimal Dark · Połączone myślenie. Kontrolowane działanie.",
      footer_hint: "Strzałki: Nawigacja · OK: Wybierz · Czerw.: TV Republika · Ziel.: Kino · Żółty: News · Nieb.: Noc",
      modal_close: "Zamknij (Powrót)", player_exit_hint: "Powrót = Zamknij", ambient_hint: "Naciśnij dowolny przycisk aby wyjść",
      search_title: "Szybkie wyszukiwanie (YouTube)", search_body: "Wpisz hasło i zatwierdź:",
      upd_title: "Aktualizacja AVOS TV", upd_checking: "Sprawdzam GitHub (AXOMAT1C/avos-tv) i czyszczę pamięć…",
      upd_reloading: "Znaleziono wersję ({ver}). Przeładowuję…", upd_failed: "Odświeżam aktualny widok…",
      host_online: "Online", host_standalone: "Tryb lokalny (PC wyłączony)", radio_playing: "Gra"
    },
    en: {
      days: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      nav_overview: "Overview", nav_media: "TV & Radio", nav_plkino: "Polish Cinema", nav_pcnews: "PC & News", nav_system: "System",
      kpi_weather: "LIVE WEATHER", kpi_host: "AVOS HOST PC", kpi_ip: "STATIC TV IP", kpi_ip_sub: "FRITZ!Box priority active", kpi_radio: "WEBRADIO",
      radio_idle: "Ready", checking: "Checking…", sec_quick: "Quick Access",
      chip_full: "Fullscreen", chip_free: "Free", chip_de_ok: "EU / DE Ready",
      tile_rep_desc: "Launches the official TV Republika live stream fullscreen inside AVOS (Back = Exit).",
      tag_plkino: "MOVIES · PL", tile_plkino_title: "Polish Cinema & Libraries", tile_plkino_desc: "35mm.online, Ninateka, TVP VOD, Player.pl, Polsat Box Go, and Megogo PL.",
      tile_pcnews_title: "PC Videos, Monitor & News", tile_pcnews_desc: "Tagesschau & RMF24 headlines, direct PC video playback, and live host stats.",
      tile_media_title: "Live TV, Libraries & Radio", tile_media_desc: "TV Republika, ARD, ZDF, RMF FM, Deutschlandfunk & Ambient Webradio.",
      tile_amb_title: "AVOS Ambient Mode", tile_amb_desc: "Minimalist fullscreen clock with date and live weather in AVOS Dark style.",
      tag_search: "SEARCH", tile_search_title: "Quick Search", tile_search_desc: "Search videos, channels, or topics on YouTube straight from your TV.",
      sec_media: "Live TV (Fullscreen), Media Libraries & Webradio",
      m_ard_desc: "ARD live TV, movies, and documentaries.", m_zdf_desc: "ZDF live streams, news, series, and movies.",
      r_rmf_desc: "Poland's most popular radio station — press OK to play or pause.",
      r_dlf_desc: "German news & culture live stream directly in AVOS.",
      r_lofi_desc: "Ad-free Ambient & Downtempo beats.",
      sec_plkino: "Polish Cinema & Legal Movie Libraries",
      tag_free_arch: "FREE · ARCHIVE", tag_free_fina: "FREE · FINA",
      pk_35mm: "Official Polish film archive (WFDiF): hundreds of restored Polish films free.",
      pk_nina: "Official free Polish cultural library for movies & documentaries (FINA).",
      pk_tvp: "Polish movies, series, and shows from public broadcaster TVP.",
      pk_player: "Major Polish movie and series VOD library (TVN / Discovery).",
      pk_polsat: "Polish feature films, VOD series, and live channels.",
      pk_megogo: "Polish movies, series, and TV packages — available across Germany.",
      sec_pcnews: "Live News (DE & PL), PC Monitor & Local Videos",
      news_title: "Latest Headlines (Tagesschau & RMF24)", pc_title: "AVOS Host PC & Local Videos",
      btn_refresh: "↻ Refresh", btn_dlna_stop: "⏹ Stop DLNA", vid_loading: "Scanning local PC videos…",
      vid_empty: "No videos found in PC Videos/Downloads folder (or PC host offline).",
      sec_system: "System, Language, Theme, Weather City & Update",
      sys_lang_title: "Sprache / Język / Language", sys_theme_title: "AVOS Theme & Night Mode", sys_city_title: "Weather Location",
      btn_night: "☾ Night Mode", sys_info: "Device, Update & Controls", sys_ui: "Interface", sys_model: "TV Model", sys_res: "Resolution", sys_env: "Runtime",
      btn_update: "↻ Check & Load AVOS TV Update", btn_ambient: "Ambient Mode", btn_search_go: "Search YouTube",
      footer_brand: "AVOS V3.2 Minimal Dark · Connected thinking. Controlled action.",
      footer_hint: "Arrows: Navigate · OK: Select · Red: TV Republika · Green: PL Cinema · Yellow: News · Blue: Night",
      modal_close: "Close (Back)", player_exit_hint: "Back = Exit", ambient_hint: "Press any key to exit",
      search_title: "Quick Search (YouTube)", search_body: "Enter search query and confirm:",
      upd_title: "AVOS TV Update", upd_checking: "Checking GitHub (AXOMAT1C/avos-tv) & refreshing cache…",
      upd_reloading: "Latest version ready ({ver}). Reloading…", upd_failed: "Reloading current view…",
      host_online: "Online", host_standalone: "Standalone (PC offline)", radio_playing: "Playing"
    }
  };

  function getSaved(key, fallback) {
    try { return localStorage.getItem(key) || fallback; } catch (_) { return fallback; }
  }
  function saveVal(key, val) {
    try { localStorage.setItem(key, val); } catch (_) {}
  }

  let currentLang = getSaved("avos_tv_lang", (navigator.language || "de").slice(0, 2).toLowerCase());
  if (!I18N[currentLang]) currentLang = "de";
  let currentCity = getSaved("avos_tv_city", "Berlin");
  if (!CITIES[currentCity]) currentCity = "Berlin";
  let currentTheme = getSaved("avos_tv_theme", "default");
  let nightMode = getSaved("avos_tv_night", "0") === "1";

  let activeTab = "overview";
  let currentFocus = null;
  let modalOpen = false;
  let playerOpen = false;
  let ambientOpen = false;
  let previousFocus = null;
  let activeRadioUrl = "";
  let latestWeatherText = "-- °C";

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.de[key] || key;
  }

  function applyTheme(theme) {
    currentTheme = theme;
    saveVal("avos_tv_theme", theme);
    document.body.classList.remove("theme-ice", "theme-mono");
    if (theme === "ice") document.body.classList.add("theme-ice");
    if (theme === "mono") document.body.classList.add("theme-mono");
  }

  function applyNight(on) {
    nightMode = on;
    saveVal("avos_tv_night", on ? "1" : "0");
    document.body.classList.toggle("night-mode", on);
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    saveVal("avos_tv_lang", lang);
    document.documentElement.lang = lang;
    const toggleBtn = document.getElementById("lang-toggle");
    if (toggleBtn) toggleBtn.textContent = lang.toUpperCase();
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    updateClock();
  }

  try {
    if (window.tizen && tizen.tvinputdevice) {
      ["ColorF0Red", "ColorF1Green", "ColorF2Yellow", "ColorF3Blue", "MediaPlay", "MediaPause", "MediaStop"].forEach(function (k) {
        try { tizen.tvinputdevice.registerKey(k); } catch (_) {}
      });
    }
  } catch (_) {}

  function updateClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const timeStr = hh + ":" + mm;
    const dict = I18N[currentLang] || I18N.de;
    const dateStr = dict.days[now.getDay()] + ", " + now.getDate() + ". " + dict.months[now.getMonth()] + " " + now.getFullYear();
    document.getElementById("clock-time").textContent = timeStr;
    document.getElementById("clock-date").textContent = dateStr;
    document.getElementById("ambient-time").textContent = timeStr;
    document.getElementById("ambient-date").textContent = dateStr;
  }

  function weatherLabel(code) {
    if (code === 0) return currentLang === "pl" ? "Bezchmurnie" : currentLang === "en" ? "Clear" : "Klar";
    if (code <= 3) return currentLang === "pl" ? "Pochmurno" : currentLang === "en" ? "Cloudy" : "Bewölkt";
    if (code <= 48) return currentLang === "pl" ? "Mgła" : currentLang === "en" ? "Fog" : "Nebel";
    if (code <= 67) return currentLang === "pl" ? "Deszcz" : currentLang === "en" ? "Rain" : "Regen";
    if (code <= 77) return currentLang === "pl" ? "Śnieg" : currentLang === "en" ? "Snow" : "Schnee";
    return currentLang === "pl" ? "Opady" : currentLang === "en" ? "Showers" : "Schauer";
  }

  function loadWeather() {
    try {
      const cached = JSON.parse(localStorage.getItem("avos_cache_weather") || "null");
      if (cached && cached.city === currentCity && cached.now) {
        latestWeatherText = cached.amb;
        document.getElementById("weather-now").textContent = cached.now;
        document.getElementById("weather-sub").innerHTML = cached.sub;
        document.getElementById("ambient-weather").textContent = cached.amb;
      }
    } catch (_) {}

    const c = CITIES[currentCity] || CITIES.Berlin;
    const url = "https://api.open-meteo.com/v1/forecast?latitude=" + c.lat + "&longitude=" + c.lon +
      "&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=Europe%2FBerlin&forecast_days=3";
    fetch(url)
      .then(function (r) { return r.json(); })
      .then(function (d) {
        const temp = Math.round(d.current.temperature_2m);
        const cond = weatherLabel(d.current.weather_code);
        const min0 = Math.round(d.daily.temperature_2m_min[0]);
        const max0 = Math.round(d.daily.temperature_2m_max[0]);
        latestWeatherText = currentCity + " · " + temp + " °C · " + cond;
        const nowTxt = temp + " °C · " + currentCity;
        const subHtml = '<span class="dot ok"></span>' + cond + " · " + min0 + "° / " + max0 + "°";
        document.getElementById("weather-now").textContent = nowTxt;
        document.getElementById("weather-sub").innerHTML = subHtml;
        document.getElementById("ambient-weather").textContent = latestWeatherText;
        try { localStorage.setItem("avos_cache_weather", JSON.stringify({ city: currentCity, now: nowTxt, sub: subHtml, amb: latestWeatherText })); } catch (_) {}
      })
      .catch(function () {
        document.getElementById("weather-sub").innerHTML = '<span class="dot warn"></span>' + currentCity;
      });
  }

  function loadHostAndMedia() {
    const sub = document.getElementById("host-status-sub");
    const started = performance.now();
    fetch(HOST_BASE + "/api/status", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        const ms = Math.round(performance.now() - started);
        if (sub) sub.innerHTML = '<span class="dot ok"></span>' + t("host_online") + " · " + ms + " ms · RAM " + d.memPct + "%";
        const hostEl = document.getElementById("pc-host");
        const statsEl = document.getElementById("pc-stats");
        if (hostEl) hostEl.textContent = (d.host || "PC") + " (192.168.178.20)";
        if (statsEl) statsEl.textContent = d.memUsedGB + " / " + d.memTotalGB + " GB (" + d.memPct + "%) · " + d.uptimeHours + "h";
      })
      .catch(function () {
        if (sub) sub.innerHTML = '<span class="dot warn"></span>' + t("host_standalone");
      });

    // News via local hub (Tagesschau + RMF24) with direct Tagesschau fallback
    const newsEl = document.getElementById("news-list");
    fetch(HOST_BASE + "/api/news", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        const list = currentLang === "pl" ? (d.pl || []).concat(d.de || []) : (d.de || []).concat(d.pl || []);
        renderNews(list.slice(0, 5));
      })
      .catch(function () {
        fetch("https://www.tagesschau.de/api2u/news/?regions=1")
          .then(function (r) { return r.json(); })
          .then(function (j) {
            renderNews((j.news || []).slice(0, 5).map(function (n) {
              return { source: "Tagesschau", title: n.title };
            }));
          })
          .catch(function () {
            if (newsEl) newsEl.innerHTML = '<div class="news-item"><div class="news-title">News offline.</div></div>';
          });
      });

    // Local PC Videos
    const vidEl = document.getElementById("video-list");
    fetch(HOST_BASE + "/api/videos", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        const vids = d.videos || [];
        if (!vidEl) return;
        if (!vids.length) {
          vidEl.innerHTML = '<div class="news-item"><div class="news-title">' + t("vid_empty") + "</div></div>";
          return;
        }
        vidEl.innerHTML = "";
        vids.slice(0, 5).forEach(function (v, idx) {
          const btn = document.createElement("button");
          btn.className = "video-item focusable";
          btn.dataset.row = String(2 + idx);
          btn.dataset.col = "0";
          btn.dataset.action = "play-video";
          btn.dataset.url = v.streamUrl;
          btn.dataset.title = v.name;
          btn.innerHTML = '<span>▶ ' + v.name + '</span><span class="mono" style="color:#9EA3AD">' + v.sizeMB + " MB</span>";
          vidEl.appendChild(btn);
        });
      })
      .catch(function () {
        if (vidEl) vidEl.innerHTML = '<div class="news-item"><div class="news-title">' + t("vid_empty") + "</div></div>";
      });
  }

  function renderNews(items) {
    const el = document.getElementById("news-list");
    if (!el || !items.length) return;
    try { localStorage.setItem("avos_cache_news", JSON.stringify(items)); } catch (_) {}
    el.innerHTML = "";
    items.forEach(function (it) {
      const div = document.createElement("div");
      div.className = "news-item";
      div.innerHTML = '<div class="news-meta">' + (it.source || "NEWS") + '</div><div class="news-title">' + it.title + "</div>";
      el.appendChild(div);
    });
  }

  function toggleRadio(url, name, btnEl) {
    const audio = document.getElementById("radio-audio");
    const kpiVal = document.getElementById("radio-kpi-val");
    const kpiSub = document.getElementById("radio-kpi-sub");
    document.querySelectorAll(".tile.playing").forEach(function (el) { el.classList.remove("playing"); });

    if (activeRadioUrl === url && !audio.paused) {
      audio.pause();
      audio.src = "";
      activeRadioUrl = "";
      if (kpiVal) kpiVal.textContent = t("radio_idle");
      if (kpiSub) kpiSub.innerHTML = '<span class="dot ok"></span>RMF FM · DLF · Lofi';
      return;
    }

    activeRadioUrl = url;
    audio.src = url;
    audio.play().catch(function () {});
    if (btnEl) btnEl.classList.add("playing");
    if (kpiVal) kpiVal.textContent = name;
    if (kpiSub) kpiSub.innerHTML = '<span class="dot ok"></span>' + t("radio_playing") + " · Live Audio";
  }

  function openFullscreenEmbed(embedUrl, title) {
    previousFocus = currentFocus;
    playerOpen = true;
    const overlay = document.getElementById("player-overlay");
    const frame = document.getElementById("player-frame");
    const vid = document.getElementById("player-video");
    document.getElementById("player-title").textContent = title || "Live Stream";
    vid.pause(); vid.src = ""; vid.hidden = true;
    frame.src = embedUrl; frame.hidden = false;
    overlay.hidden = false;
  }

  function openFullscreenVideo(videoUrl, title) {
    previousFocus = currentFocus;
    playerOpen = true;
    const overlay = document.getElementById("player-overlay");
    const frame = document.getElementById("player-frame");
    const vid = document.getElementById("player-video");
    document.getElementById("player-title").textContent = title || "Video";
    frame.src = ""; frame.hidden = true;
    vid.src = videoUrl; vid.hidden = false;
    overlay.hidden = false;
    vid.play().catch(function () {});
  }

  function closeFullscreenPlayer() {
    playerOpen = false;
    const overlay = document.getElementById("player-overlay");
    const frame = document.getElementById("player-frame");
    const vid = document.getElementById("player-video");
    frame.src = ""; frame.hidden = true;
    vid.pause(); vid.src = ""; vid.hidden = true;
    overlay.hidden = true;
    setFocus(previousFocus || document.querySelector('.nav-tab[data-tab="' + activeTab + '"]'));
  }

  function openAmbient() {
    previousFocus = currentFocus;
    ambientOpen = true;
    updateClock();
    document.getElementById("ambient-weather").textContent = latestWeatherText;
    document.getElementById("ambient-overlay").hidden = false;
  }

  function closeAmbient() {
    ambientOpen = false;
    document.getElementById("ambient-overlay").hidden = true;
    setFocus(previousFocus || document.querySelector('.nav-tab[data-tab="' + activeTab + '"]'));
  }

  function openModal(title, body, isSearch) {
    previousFocus = currentFocus;
    modalOpen = true;
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").textContent = body;
    const inp = document.getElementById("search-input");
    const go = document.getElementById("search-go");
    inp.hidden = !isSearch;
    go.hidden = !isSearch;
    document.getElementById("avos-modal").hidden = false;
    if (isSearch) {
      inp.value = "";
      setTimeout(function () { inp.focus(); }, 60);
      setFocus(go);
    } else {
      setFocus(document.getElementById("modal-close"));
    }
  }

  function closeModal() {
    modalOpen = false;
    document.getElementById("avos-modal").hidden = true;
    setFocus(previousFocus || document.querySelector('.nav-tab[data-tab="' + activeTab + '"]'));
  }

  function runAppUpdate() {
    openModal(t("upd_title"), t("upd_checking"), false);
    const ts = Date.now();
    ["package.json", "index.html", "style.css", "app.js"].forEach(function (f) {
      fetch("https://purge.jsdelivr.net/gh/AXOMAT1C/avos-tv/" + f, { cache: "no-store" }).catch(function () {});
      fetch("https://purge.jsdelivr.net/gh/AXOMAT1C/avos-tv@main/" + f, { cache: "no-store" }).catch(function () {});
    });
    fetch("https://raw.githubusercontent.com/AXOMAT1C/avos-tv/main/package.json?t=" + ts, { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (pkg) {
        const ver = pkg && pkg.version ? "v" + pkg.version : "latest";
        document.getElementById("modal-body").textContent = t("upd_reloading").replace("{ver}", ver);
        setTimeout(function () {
          window.location.replace(window.location.href.split("?")[0] + "?v=" + ts);
        }, 1200);
      })
      .catch(function () {
        document.getElementById("modal-body").textContent = t("upd_failed");
        setTimeout(function () { window.location.reload(true); }, 1000);
      });
  }

  function populateSystemInfo() {
    document.getElementById("sys-res").textContent = window.innerWidth + " × " + window.innerHeight;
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
      return Array.from(document.querySelectorAll("#avos-modal .focusable:not([hidden])"));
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
      btn.classList.toggle("active", btn.dataset.tab === tabName);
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

  function triggerElement(el) {
    if (!el) return;
    if (el.dataset.tab) { switchTab(el.dataset.tab, false); return; }
    const action = el.dataset.action;
    if (action === "switch-tab") switchTab(el.dataset.target, true);
    else if (action === "open-url") window.location.href = el.dataset.url;
    else if (action === "play-embed") openFullscreenEmbed(el.dataset.embed, el.dataset.title);
    else if (action === "play-video") openFullscreenVideo(el.dataset.url, el.dataset.title);
    else if (action === "toggle-radio") toggleRadio(el.dataset.stream, el.dataset.name, el);
    else if (action === "open-ambient") openAmbient();
    else if (action === "open-search") openModal(t("search_title"), t("search_body"), true);
    else if (action === "run-search") {
      const q = document.getElementById("search-input").value.trim();
      if (q) window.location.href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
    }
    else if (action === "cycle-lang") applyLanguage(LANG_ORDER[(LANG_ORDER.indexOf(currentLang) + 1) % LANG_ORDER.length]);
    else if (action === "set-lang" && el.dataset.lang) applyLanguage(el.dataset.lang);
    else if (action === "set-theme" && el.dataset.theme) applyTheme(el.dataset.theme);
    else if (action === "toggle-night") applyNight(!nightMode);
    else if (action === "set-city" && el.dataset.city) { currentCity = el.dataset.city; saveVal("avos_tv_city", currentCity); loadWeather(); }
    else if (action === "refresh-pcnews") loadHostAndMedia();
    else if (action === "stop-dlna") fetch(HOST_BASE + "/api/dlna/stop", { method: "POST", body: "{}" }).catch(function () {});
    else if (action === "check-update") runAppUpdate();
    else if (action === "close-modal") closeModal();
  }

  function moveFocus(direction) {
    const items = getFocusableInActiveView();
    if (!items.length) return;
    if (modalOpen) {
      const idx = items.indexOf(currentFocus);
      const next = direction === "right" || direction === "down" ? (idx + 1) % items.length : (idx - 1 + items.length) % items.length;
      setFocus(items[next]);
      return;
    }
    if (!currentFocus || items.indexOf(currentFocus) === -1) { setFocus(items[0]); return; }
    const row = parseInt(currentFocus.dataset.row || "0", 10);
    const col = parseInt(currentFocus.dataset.col || "0", 10);

    if (direction === "left" || direction === "right") {
      const sameRow = items.filter(function (el) { return parseInt(el.dataset.row || "0", 10) === row; });
      const idx = sameRow.indexOf(currentFocus);
      const nextIdx = direction === "right" ? idx + 1 : idx - 1;
      if (nextIdx >= 0 && nextIdx < sameRow.length) setFocus(sameRow[nextIdx]);
      return;
    }
    const targetRow = direction === "down" ? row + 1 : row - 1;
    const rowItems = items.filter(function (el) { return parseInt(el.dataset.row || "0", 10) === targetRow; });
    if (rowItems.length) setFocus(rowItems[Math.min(col, rowItems.length - 1)]);
  }

  document.addEventListener("keydown", function (e) {
    const code = e.keyCode || e.which;
    if (ambientOpen) { e.preventDefault(); closeAmbient(); return; }
    if (playerOpen) {
      if (code === 10009 || code === 27 || code === 8 || e.key === "Escape") {
        e.preventDefault();
        closeFullscreenPlayer();
      }
      return;
    }
    if (document.activeElement && document.activeElement.id === "search-input") {
      if (code === 13) { e.preventDefault(); triggerElement(document.getElementById("search-go")); }
      else if (code === 10009 || code === 27) { e.preventDefault(); closeModal(); }
      return;
    }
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
    else if (code === 49) switchTab("overview", false);
    else if (code === 50) switchTab("media", false);
    else if (code === 51) switchTab("plkino", false);
    else if (code === 52) switchTab("pcnews", false);
    else if (code === 53) switchTab("system", false);
    else if (code === 403) openFullscreenEmbed("https://www.youtube.com/embed/live_stream?channel=UCc282c_TN8xIba_Z6GaDnQw&autoplay=1&rel=0", "TV Republika — LIVE");
    else if (code === 404) switchTab("plkino", true);
    else if (code === 405) switchTab("pcnews", true);
    else if (code === 406) applyNight(!nightMode);
  });

  document.addEventListener("click", function (e) {
    if (ambientOpen) { closeAmbient(); return; }
    const target = e.target.closest(".focusable");
    if (target) { setFocus(target); triggerElement(target); }
  });

  applyTheme(currentTheme);
  applyNight(nightMode);
  applyLanguage(currentLang);
  setInterval(updateClock, 15000);
  populateSystemInfo();
  switchTab("overview", true);
  try {
    const cachedNews = JSON.parse(localStorage.getItem("avos_cache_news") || "null");
    if (Array.isArray(cachedNews) && cachedNews.length) renderNews(cachedNews);
  } catch (_) {}
  loadWeather();
  loadHostAndMedia();
  setInterval(loadWeather, 15 * 60 * 1000);
  setInterval(loadHostAndMedia, 30 * 1000);
})();
