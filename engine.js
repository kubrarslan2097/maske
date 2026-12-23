/* Maske — oyun motoru (saf fonksiyonlar). Tarayıcıda window.ME, node'da module.exports. */
(function (root) {
  // Somut, çizilebilir, tahmin edilebilir kelimeler. Soyut kavramlar çıkarıldı.
  const WORDS = (
    "Lahmacun,Mantı,Baklava,Simit,Menemen,Kumpir,Döner,İskender,Künefe,Sütlaç,Pide,Kokoreç,Midye dolma,Çiğ köfte,Ayran,Şalgam,Boza,Salep,Türk kahvesi,Çay,Lokum,Pişmaniye,Aşure,Gözleme,Börek,Karpuz,Kiraz,Nar,İncir,Muz,Ananas,Limon,Patlıcan,Mısır,Patlamış mısır,Pizza,Hamburger,Sushi,Makarna,Çorba,Pilav,Yoğurt,Bal,Peynir,Zeytin,Yumurta,Çikolata,Dondurma,Pasta,Kurabiye,Waffle,Krep,Tost,Sandviç,Salata,Turşu,Ketçap,Mayonez,Limonata,Kola,Süt,Kahvaltı,Mangal,Kestane,Fındık,Ceviz,Pamuk şeker,Sakız,Kek," +
    "Plaj,Kütüphane,Hastane,Havalimanı,Sinema,Tiyatro,Müze,Hayvanat bahçesi,Lunapark,Otel,Market,Pazar,Berber,Kuaför,Fırın,Kasap,Eczane,Okul,Ofis,Fabrika,Çiftlik,Orman,Çöl,Mağara,Şelale,Ada,Göl,Volkan,Buzul,Kale,Saray,Köprü,Deniz feneri,Liman,Tren istasyonu,Metro,Otogar,Stadyum,Spor salonu,Havuz,Hamam,Sauna,Kayak merkezi,Düğün salonu,Kafe,Restoran,Mutfak,Banyo,Balkon,Bodrum,Asansör,Otopark,Benzin istasyonu,Karakol,İtfaiye,Uzay istasyonu,Denizaltı,Sirk,Kapalıçarşı,Kapadokya,Pamukkale,Galata Kulesi,Kız Kulesi,Boğaz," +
    "Kedi,Köpek,Aslan,Kaplan,Fil,Zürafa,Zebra,Penguen,Kutup ayısı,Panda,Kanguru,Koala,Maymun,Goril,Yunus,Balina,Köpekbalığı,Ahtapot,Denizanası,Kaplumbağa,Timsah,Yılan,Kertenkele,Bukalemun,Kurbağa,Kartal,Baykuş,Papağan,Flamingo,Tavuk,Horoz,İnek,Koyun,Keçi,At,Eşek,Deve,Tavşan,Sincap,Kirpi,Tilki,Kurt,Ayı,Geyik,Yarasa,Arı,Kelebek,Karınca,Örümcek,Sivrisinek,Salyangoz,Hamster,Akvaryum balığı,Martı,Güvercin,Leylek,Tavus kuşu,Deniz yıldızı,Istakoz,Yengeç," +
    "Doktor,Hemşire,Diş hekimi,Öğretmen,Pilot,Hostes,Aşçı,Garson,Polis,İtfaiyeci,Asker,Avukat,Hakim,Mühendis,Mimar,Ressam,Fotoğrafçı,Gazeteci,Şarkıcı,Oyuncu,Dansçı,Sihirbaz,Palyaço,Futbolcu,Hakem,Kaptan,Astronot,Veteriner,Çiftçi,Balıkçı,Marangoz,Elektrikçi,Tesisatçı,Postacı,Kurye,Taksici,Kasiyer,Kütüphaneci,Yazılımcı,Youtuber,Dedektif,Korsan,Şövalye,Kral,Prenses,Büyücü,Vampir,Robot,Uzaylı,Süper kahraman,Hayalet,Zombi,Ejderha,Deniz kızı,Tek boynuzlu at," +
    "Şemsiye,Gözlük,Saat,Telefon,Kulaklık,Laptop,Kamera,Televizyon,Kumanda,Buzdolabı,Çamaşır makinesi,Ütü,Süpürge,Fön makinesi,Ayna,Yastık,Battaniye,Çadır,Uyku tulumu,Sırt çantası,Valiz,Cüzdan,Anahtar,Kilit,Mum,Fener,Pusula,Harita,Dürbün,Teleskop,Mikroskop,Gitar,Piyano,Davul,Keman,Bağlama,Mikrofon,Hoparlör,Balon,Uçurtma,Top,Kaykay,Bisiklet,Paten,Oyun konsolu,Satranç,Tavla,Okey,İskambil,Zar,Yapboz,Kitap,Defter,Kalem,Silgi,Makas,Bant,Takvim,Diş fırçası,Tarak,Parfüm,Ruj,Kolye,Yüzük,Şapka,Atkı,Eldiven,Bot,Terlik,Pijama,Mayo,Kravat,Gelinlik,Taç,Kılıç,Kalkan,Hazine sandığı,Sihirli değnek,Hediye kutusu,Nazar boncuğu,Çaydanlık,Cezve,Tencere,Tava,Çatal,Kaşık,Bıçak,Termos,Mikrodalga,Klima,Vantilatör,Priz,Ampul,Pasaport," +
    "Uçak,Helikopter,Roket,Tren,Otobüs,Taksi,Ambulans,İtfaiye aracı,Kamyon,Traktör,Motosiklet,Scooter,Gemi,Vapur,Yelkenli,Kano,Sıcak hava balonu,Teleferik,Tramvay,Dolmuş,Limuzin,Karavan," +
    "Yağmur,Kar,Gökkuşağı,Şimşek,Fırtına,Kasırga,Deprem,Ay,Yıldız,Gezegen,Kuyruklu yıldız,Bulut,Sis,Rüzgar,Kardan adam,Kumdan kale,Ateş,Duman,Buz,Lav,Kaktüs,Gül,Lale,Ayçiçeği,Palmiye,Çam ağacı,Mantar," +
    "Doğum günü,Düğün,Bayram,Yılbaşı,Piknik,Kamp ateşi,Konser,Festival,Karaoke,Saklambaç,Futbol,Basketbol,Voleybol,Tenis,Yüzme,Boks,Güreş,Okçuluk,Bowling,Paraşüt,Dalış,Sörf,Kayak,Maraton,Yoga,Tombala,Gün batımı"
  ).split(",").map(s => s.trim()).filter(Boolean);

  const TRMAP = { "ı": "i", "İ": "i", "ş": "s", "Ş": "s", "ğ": "g", "Ğ": "g", "ü": "u", "Ü": "u", "ö": "o", "Ö": "o", "ç": "c", "Ç": "c", "â": "a", "î": "i", "û": "u", "I": "i" };
  const tr = s => String(s || "").replace(/[ıİşŞğĞüÜöÖçÇâîûI]/g, c => TRMAP[c]).toLowerCase();
  const norm = s => tr(s).replace(/[^a-z0-9]/g, "");
  function lev(a, b) {
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }
  const tol = n => (n <= 3 ? 0 : n <= 7 ? 1 : 2);
  /** Tahmin doğru mu? Türkçe karakter, büyük/küçük harf, boşluk ve küçük yazım hataları tolere edilir.
   *  "döner kebap" → "Döner" (doğru kelime tahminin içinde), "kahve" → "Türk kahvesi" (asıl kelimenin son parçası). */
  function match(guess, word) {
    const a = norm(guess), b = norm(word);
    if (a.length < 2) return false;
    if (lev(a, b) <= tol(b.length)) return true;
    if (b.length >= 3 && a.includes(b)) return true;
    const toks = tr(word).split(/[^a-z0-9]+/).filter(Boolean);
    if (toks.length > 1) {
      const head = toks[toks.length - 1];
      if (head.length >= 4 && a.length >= 4 && lev(a, head) <= 2) return true;
    }
    return false;
  }

  const rid = rand => Math.floor(rand() * 2176782336).toString(36).padStart(6, "0").slice(-6);
  const hk = G => G.gid + "." + G.hand;
  const doneKey = G => hk(G) + "-" + G.rnd + "-" + G.turn;
  const bwKey = G => hk(G) + "-" + G.rnd;
  const voteKey = G => hk(G) + "-" + G.vr;
  const TURN_MS = 30000, BETWEEN_MS = 8000, GUESS_MS = 30000;
  const handsFor = n => (n >= 4 ? n : 2 * n);
  function shuffle(a, rand) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  function newGame(pl, rand) {
    return { v: 2, gid: rid(rand), ph: "lobby", hand: -1, hands: 0, pl: (pl || []).map(p => ({ id: p.id, n: p.n })), sc: {}, order: [], rnd: 1, turn: 0, ts: 0, bt: 0, vr: 1, cand: null, roles: {}, votes: {}, acc: null, res: null, dl: 0 };
  }
  /** Yeni el: Maskeli sırayla gelir (herkes bir kez olmadan kimse ikinci kez olmaz), Maskeli ilk konuşan olmaz. */
  function newHand(G, H, rand, now) {
    const ids = G.pl.map(p => p.id);
    ids.forEach(id => { if (G.sc[id] == null) G.sc[id] = 0; });
    if (G.hand < 0) { G.hands = handsFor(ids.length); H.q = null; }
    G.hand++;
    H.u = H.u || [];
    let avail = WORDS.map((_, i) => i).filter(i => !H.u.includes(i));
    if (!avail.length) { H.u = []; avail = WORDS.map((_, i) => i); }
    const wi = avail[Math.floor(rand() * avail.length)];
    H.u.push(wi); H.w = WORDS[wi];
    H.q = (H.q || []).filter(id => ids.includes(id));
    if (!H.q.length) { H.q = shuffle(ids, rand); if (H.q.length > 1 && H.q[0] === H.mk) H.q.push(H.q.shift()); }
    H.mk = H.q.shift();
    const others = ids.filter(id => id !== H.mk);
    const first = others[Math.floor(rand() * others.length)];
    const st = ids.indexOf(first);
    G.order = ids.slice(st).concat(ids.slice(0, st));
    Object.assign(G, { ph: "reveal", rnd: 1, turn: 0, ts: 0, bt: 0, vr: 1, cand: null, roles: {}, votes: {}, acc: null, res: null, dl: 0 });
  }
  /** Kurucunun bildiği gizli rol ("#" = Maskeli). */
  const plainRole = (H, id) => (id === H.mk ? "#" : H.w);

  function startVote(G) { Object.assign(G, { ph: "vote", vr: 1, cand: null, votes: {}, pick: null, pt: 0, pby: null }); }
  function startTurn(G, now) { G.ts = now; }
  function advance(G, now) {
    G.turn++;
    if (G.turn >= G.order.length) {
      G.turn = 0;
      if (G.rnd < 3) { G.ph = "between"; G.bt = now + BETWEEN_MS; } else startVote(G);
    } else startTurn(G, now);
  }
  function nextRound(G, now) { G.rnd++; G.turn = 0; G.ph = "clue"; startTurn(G, now); }
  const isPlayer = (G, t) => G.pl.some(p => p.id === t);
  /** Ortak karar: grup konuşur, herhangi biri bir kişiyi işaretler (son işaret geçerli), herhangi biri kararı kesinleştirir. */
  function decide(G, H, t, now) {
    G.acc = t;
    if (t === H.mk) { G.ph = "guess"; G.dl = now + GUESS_MS; } else finish(G, H, false, false, "");
  }
  function finish(G, H, caught, ok, gx) {
    const d = {};
    G.pl.forEach(p => { d[p.id] = caught && p.id !== H.mk ? 1 : 0; });
    d[H.mk] = caught ? (ok ? 2 : 0) : 3;
    Object.keys(d).forEach(id => { G.sc[id] = (G.sc[id] || 0) + d[id]; });
    G.res = { w: H.w, mk: H.mk, acc: G.acc, caught, ok, gx: gx || "", d };
    G.ph = "result";
  }

  function once(G, H, I, now) {
    const ids = G.pl.map(p => p.id), n = ids.length, get = id => I[id] || {};
    switch (G.ph) {
      case "reveal":
        if (ids.every(id => get(id).seen === hk(G))) { G.ph = "clue"; startTurn(G, now); return true; }
        return false;
      case "clue": {
        if (!G.ts) { startTurn(G, now); return true; }
        const k = doneKey(G);
        if (ids.some(id => get(id).done === k) || now > G.ts + TURN_MS) { advance(G, now); return true; }
        return false;
      }
      case "between": {
        const k = bwKey(G); let v = 0, a = 0;
        ids.forEach(id => { const b = get(id).bw; if (b && b.k === k) { a++; if (b.v === "vote") v++; } });
        if (v * 2 > n) { startVote(G); return true; }
        if ((v + (n - a)) * 2 <= n || now > G.bt) { nextRound(G, now); return true; }
        return false;
      }
      case "vote": {
        const k = voteKey(G);
        let best = null;
        Object.keys(I).forEach(id => { const x = get(id).pick; if (x && x.k === k && isPlayer(G, x.t) && (+x.n || 0) > (G.pt || 0) && (!best || +x.n > +best.n || (+x.n === +best.n && id < best.by))) best = { t: x.t, n: +x.n, by: id }; });
        if (best && best.t !== G.pick) { G.pick = best.t; G.pt = best.n; G.pby = best.by; return true; }
        if (G.pick && Object.keys(I).some(id => { const l = get(id).lock; return l && l.k === k && l.t === G.pick; })) { decide(G, H, G.pick, now); return true; }
        return false;
      }
      case "guess": {
        const g = get(H.mk).guess;
        if (g && g.k === hk(G)) { finish(G, H, true, match(g.x, H.w), String(g.x).slice(0, 40)); return true; }
        if (now > G.dl + 1500) { finish(G, H, true, false, ""); return true; }
        return false;
      }
    }
    return false;
  }
  /** Oyuncu girdilerine (I: pid → {seen, done, bw, vote, guess}) bakıp durumu ilerletir. */
  function step(G, H, I, now) { let ch = false; for (let i = 0; i < 30 && once(G, H, I, now); i++) ch = true; return ch; }

  /* Kurucu düğmeleri */
  function skip(G, H, I, now) {
    switch (G.ph) {
      case "reveal": G.ph = "clue"; startTurn(G, now); break;
      case "clue": advance(G, now); break;
      case "between": nextRound(G, now); break;
      case "vote": if (!G.pick) return false; decide(G, H, G.pick, now); break;
      case "guess": finish(G, H, true, false, ""); break;
      default: return false;
    }
    return true;
  }
  function forceVote(G) { if (G.ph !== "between") return false; startVote(G); return true; }
  function acceptGuess(G) {
    const r = G.res;
    if (G.ph !== "result" || !r || !r.caught || r.ok) return false;
    r.ok = true; r.d[r.mk] += 2; G.sc[r.mk] = (G.sc[r.mk] || 0) + 2;
    return true;
  }
  function next(G, H, rand, now) {
    if (G.ph !== "result") return false;
    if (G.hand + 1 >= G.hands) G.ph = "final"; else newHand(G, H, rand, now);
    return true;
  }
  function restart(G, H, rand, now) { G.gid = rid(rand); G.hand = -1; G.sc = {}; H.q = null; newHand(G, H, rand, now); return true; }
  /** Oyun sürerken yeni oyuncu: bir sonraki elden itibaren oynar, onun da Maskeli olabilmesi için el sayısı 1 artar. */
  function addPlayer(G, H, p) {
    if (G.pl.length >= 8 || G.pl.some(x => x.id === p.id)) return false;
    G.pl.push({ id: p.id, n: String(p.n || "Oyuncu").slice(0, 14) });
    G.sc[p.id] = G.sc[p.id] || 0;
    if (G.hand >= 0) { (H.q = H.q || []).push(p.id); G.hands++; }
    return true;
  }
  /** El aralarında oyuncu çıkarma (en az 3 kişi kalmalı). */
  function removePlayer(G, H, id) {
    if (!["result", "final"].includes(G.ph) || G.pl.length <= 3 || !G.pl.some(p => p.id === id)) return false;
    G.pl = G.pl.filter(p => p.id !== id);
    if (H.q && H.q.includes(id)) { H.q = H.q.filter(x => x !== id); G.hands = Math.max(G.hand + 1, G.hands - 1); }
    return true;
  }

  const api = { WORDS, norm, match, newGame, newHand, plainRole, step, skip, forceVote, acceptGuess, next, restart, addPlayer, removePlayer, hk, doneKey, bwKey, voteKey, TURN_MS, BETWEEN_MS, rid };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.ME = api;
})(typeof window !== "undefined" ? window : globalThis);
