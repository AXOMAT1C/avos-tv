(function () {
  "use strict";

  const HOST_API = "http://192.168.178.20:8095/api/status";
  let activeTab = "overview";
  let currentFocus = null;
  let modalOpen = false;
  let previousFocus = null;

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
    const days = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
    const months = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
    document.getElementById("clock-date").textContent =
      days[now.getDay()] + ", " + now.getDate() + ". " + months[now.getMonth()] + " " + now.getFullYear();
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
    document.querySelectorAll(".nav-tab").forEach(function (btn) {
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

  function pingHost() {
    const sub = document.getElementById("host-status-sub");
    const log = document.getElementById("net-log");
    const started = performance.now();
    if (sub) sub.innerHTML = '<span class="dot info"></span>Prüfe 192.168.178.20…';
    if (log) log.textContent = "Verbinde mit " + HOST_API + " …";

    fetch(HOST_API, { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        const ms = Math.round(performance.now() - started);
        if (sub) sub.innerHTML = '<span class="dot ok"></span>Online · ' + ms + " ms";
        if (log) {
          log.textContent =
            "AVOS Host erreichbar (" + ms + " ms)\n" +
            "Host: " + (data.host || "192.168.178.20") + "\n" +
            "Zeit: " + (data.time || new Date().toLocaleTimeString("de-DE")) + "\n" +
            "DLNA Cast: " + (data.dlnaReady ? "bereit (Port 8765)" : "inaktiv");
        }
      })
      .catch(function () {
        if (sub) sub.innerHTML = '<span class="dot warn"></span>Standalone-Modus (Host offline)';
        if (log) {
          log.textContent =
            "AVOS Host-Server (192.168.178.20:8095) nicht erreichbar.\n" +
            "Die TV-Oberfläche läuft vollständig lokal im Standalone-Modus.";
        }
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
    } else if (action === "show-modal") {
      openModal(el.dataset.title || "Info", el.dataset.body || "");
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

  updateClock();
  setInterval(updateClock, 15000);
  populateSystemInfo();
  switchTab("overview", true);
  pingHost();
})();
