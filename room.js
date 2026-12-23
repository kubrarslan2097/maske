/* Maske — oda bağlantısı: açık MQTT sunucusu üzerinden (hesap ve kurulum gerektirmez).
   Her telefon odadaki kendi kaydını "retained" mesaj olarak yazar; bağlantısı kopunca
   sunucu "son vasiyet" mesajıyla kaydı siler. Kart ve gizli bilgiler zaten uçtan uca şifreli. */
(function () {
  // Önce standart 443 portundaki sunucu (çoğu ağda açık), sonra yedekler.
  const BROKERS = [
    ["wss://public.cloud.shiftr.io", { username: "public", password: "public" }],
    ["wss://broker.emqx.io:8084/mqtt", {}],
    ["wss://broker.hivemq.com:8884/mqtt", {}]
  ];
  const PREFIX = "maske-oyun-tr/v1/";
  const HEARTBEAT = 15000, STALE = 50000;

  async function init() {
    if (!window.mqtt) { MaskeRoom.reason = "sdk"; return null; }
    return { join };
  }

  function join(name) {
    const key = Math.random().toString(36).slice(2, 10);
    const base = PREFIX + name + "/p/", topic = base + key;
    let mine = {}, hs = [], cs = [], conn = false, left = false, client = null, bi = 0, everConnected = false, hb = null;
    const others = new Map(); // key -> {pr, seen}
    let peersArr = Object.freeze([]);
    const mk = (k, pr) => Object.freeze({ peer: k, presence: Object.freeze(pr), isMe: k === key, sameTab: k === key, kind: "viewer", guest: false, by: null, updatedAt: Date.now() });
    const rebuild = () => {
      const now = Date.now();
      for (const [k, v] of others) if (now - v.seen > STALE) others.delete(k);
      const arr = [mk(key, { ...mine })];
      for (const [k, v] of others) arr.push(mk(k, v.pr));
      peersArr = Object.freeze(arr);
      hs.forEach(h => { try { h({ peers: peersArr, joined: [], left: [], updated: [] }); } catch (e) { console.error(e); } });
    };
    const publish = () => { if (client && client.connected && !left) client.publish(topic, JSON.stringify({ p: mine, t: Date.now() }), { qos: 1, retain: true }); };
    const setConn = c => { if (c === conn) return; conn = c; cs.forEach(h => { try { h(conn); } catch (e) {} }); };

    return new Promise((resolve, reject) => {
      let settled = false;
      const api = {
        name,
        presence: async patch => { for (const k in patch) { if (patch[k] === null) delete mine[k]; else mine[k] = patch[k]; } publish(); rebuild(); },
        peers: () => peersArr,
        onPeers: h => { hs.push(h); setTimeout(() => h({ peers: peersArr, joined: peersArr, left: [], updated: [] }), 0); return () => { hs = hs.filter(x => x !== h); }; },
        onConnection: h => { cs.push(h); setTimeout(() => h(conn), 0); return () => { cs = cs.filter(x => x !== h); }; },
        connected: () => conn,
        leave: async () => {
          left = true; clearInterval(hb);
          try { client.publish(topic, "", { qos: 1, retain: true }); } catch (e) {}
          setTimeout(() => { try { client.end(true); } catch (e) {} }, 300);
        }
      };
      function start() {
        const [url, auth] = BROKERS[bi];
        const c = mqtt.connect(url, { ...auth,
          clientId: "mk_" + key, clean: true, keepalive: 20, reconnectPeriod: 2000, connectTimeout: 7000, protocolVersion: 4,
          will: { topic, payload: "", qos: 1, retain: true }
        });
        client = c;
        const failover = () => {
          if (everConnected || settled) return;
          try { c.end(true); } catch (e) {}
          bi++;
          if (bi < BROKERS.length) start(); else { settled = true; reject(Object.assign(new Error("Oda sunucusuna bağlanılamadı"), { code: "baglanti" })); }
        };
        const timer = setTimeout(failover, 8000);
        c.on("connect", () => {
          clearTimeout(timer); everConnected = true; setConn(true);
          c.subscribe(base + "+", { qos: 1 }, () => { publish(); if (!settled) { settled = true; resolve(api); } });
        });
        c.on("message", (t, buf, pkt) => {
          const k = t.slice(base.length);
          if (k === key) return;
          const s = buf && buf.length ? new TextDecoder().decode(buf) : "";
          if (!s) { others.delete(k); rebuild(); return; }
          try {
            const d = JSON.parse(s);
            if (pkt && pkt.retain && Date.now() - (d.t || 0) > STALE) return; // eski, terk edilmiş kayıt
            others.set(k, { pr: d.p || {}, seen: Date.now() });
            rebuild();
          } catch (e) {}
        });
        c.on("close", () => setConn(false));
        c.on("offline", () => setConn(false));
        c.on("error", e => { console.warn("mqtt", url, e && e.message); if (!everConnected) { clearTimeout(timer); failover(); } });
      }
      start();
      hb = setInterval(() => { publish(); rebuild(); }, HEARTBEAT);
    });
  }
  window.MaskeRoom = { init, reason: "" };
})();
