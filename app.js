const artNames = [
  "Teşbih", "Teşhis", "İntak", "Hüsnütalil", "Tecahül-i Arif",
  "Telmih", "Tevriye", "Kinaye", "Tenasüp", "Mübalağa",
  "İstiare", "Tezat", "Mecaz-ı Mürsel", "İrsal-i Mesel", "Tariz"
];

const arts = [
  ["Teşbih", "Bir varlığı veya kavramı benzetme yönüyle başka bir şeye benzetmektir."],
  ["Teşhis", "İnsan dışındaki varlıklara insan özellikleri verilmesidir."],
  ["İntak", "Konuşma özelliği olmayan varlıkların konuşturulmasıdır."],
  ["Hüsnütalil", "Bir olay veya durum için güzel, hayalî bir sebep göstermektir."],
  ["Tecahül-i Arif", "Bilinen bir şeyi bilmezlikten gelip soru sorarak ifade etmektir."],
  ["Telmih", "Bir sözü, ünlü bir kişi, olay veya eserle ilişkilendirerek ima etmektir."],
  ["Tevriye", "Bir sözcüğün hem yakın hem uzak anlamda kullanılmasıdır."],
  ["Kinaye", "Asıl anlama dolaylı olarak ulaşılacak biçimde söz söylemektir."],
  ["Tenasüp", "Birbiriyle ilgisi olan sözlerin birlikte kullanılmasıdır."],
  ["Mübalağa", "Bir düşünceyi abartarak kuvvetli biçimde ifade etmektir."],
  ["İstiare", "Bir benzetmenin benzetilen veya benzeyen unsurunu çağrıştırarak kullanılmasıdır."],
  ["Tezat", "Anlamca birbirinin karşıtı sözcüklerin bir arada kullanılmasıdır."],
  ["Mecaz-ı Mürsel", "Bir sözcüğün benzetme olmadan akla yakın başka anlamda kullanılmasıdır."],
  ["İrsal-i Mesel", "Deyim veya atasözüyle düşünceyi destekleyici biçimde anlatmaktır."],
  ["Tariz", "Gerçek düşünceyi gizli olarak ileten ince bir alaydır."]
];

const questions = [
  [
    { q: "“Yüzü ay gibi parlaktı.” cümlesindeki söz sanatı hangisidir?", a: ["Teşbih", "Teşhis", "Tezat", "Kinaye"], c: 0, e: "Yüz, parlaklığı bakımından ay ile benzetildiği için teşbihtir." },
    { q: "Rüzgârın “ağladı” denmesi hangi sanata örnektir?", a: ["İntak", "Teşhis", "İstiare", "Tariz"], c: 1, e: "İnsan dışındaki rüzgâra insan davranışı olan ağlamak verilmiştir." },
    { q: "Dağın “Artık dayanamadım, kökümden devrilirim” demesi hangi sanattır?", a: ["Teşbih", "Telmih", "İntak", "Tenasüp"], c: 2, e: "Konuşmayan bir varlık konuştuğu için intaktır." },
    { q: "Gülün açmasının sebebi olarak “sevgiliyi gördüğü” söylenmesi nedir?", a: ["Hüsnütalil", "Mübalağa", "Tevriye", "Mecaz-ı mürsel"], c: 0, e: "Gerçek sebep yerine güzel ve hayalî bir sebep gösterilmiştir." }
  ],
  [
    { q: "“Söyleyin bakalım bu büyük kâğıt neden siyahtır?” sözü hangi sanata örnektir?", a: ["Tecahül-i arif", "Telmih", "Tariz", "İstiare"], c: 0, e: "Bilinen bir şeyi bilmezlikten gelerek soru yöneltilmiştir." },
    { q: "Bir metinde “Ateşten gömlek” ifadesiyle yaşanan zorluk anlatılırsa hangisi yapılmıştır?", a: ["Telmih", "Kinaye", "Tenasüp", "Tevriye"], c: 0, e: "Ferhatın başına gelen olaylarla çağrışım kurulan telmih yapılmıştır." },
    { q: "“Bu ince kılıç ne yapar?” sözünde kılıç hem silah hem de ince zeka olabilir. Bu neyi hatırlatır?", a: ["Tevriye", "Tezat", "İrsal-i mesel", "Mübalağa"], c: 0, e: "Sözcük iki anlamda kullanılabilen tevriyedir." },
    { q: "“Elleri tutulan sofra ona kırılmış” denmesi neyi anlatır?", a: ["Kinaye", "Teşhis", "Tariz", "Teşbih"], c: 0, e: "Zenginliğinin bittiği dolaylı biçimde kinaye ile anlatılmıştır." }
  ],
  [
    { q: "“Kalem, kâğıt, mürekkep” gibi unsurların birlikte anılması hangi sanattır?", a: ["Tenasüp", "Tezat", "İstiare", "Tariz"], c: 0, e: "Birbiriyle ilgisi olan kavramlar birlikte verilmiştir." },
    { q: "“Dağları yerinden oynatmak” hangi sanattır?", a: ["Mübalağa", "Teşbih", "Telmih", "İntak"], c: 0, e: "Anlatımı kuvvetlendirmek için olağanüstü büyüklükte abartma yapılmıştır." },
    { q: "“Deniz bir çanağa döndü.” cümlesinde “çanak” sözcüğü deniz için kullanılmıştır. Bu nedir?", a: ["İstiare", "Mecaz-ı mürsel", "Kinaye", "Hüsnütalil"], c: 0, e: "Deniz benzetildiği çanağa benzeyen unsuruyla dolaylı kullanılmıştır." },
    { q: "“Gece geldi, gündüz geçti.” cümlesindeki sanat nedir?", a: ["Tezat", "Teşhis", "Tenasüp", "Tariz"], c: 0, e: "Anlamca karşıt gece ve gündüz sözcükleri birlikte kullanılmıştır." }
  ],
  [
    { q: "“Gözü toprağa değmek” ifadesinde söz, gözün toprağa değmesi anlamından başka neyi anlatır?", a: ["Mecaz-ı mürsel", "Tevriye", "İntak", "Mübalağa"], c: 0, e: "Sözcük benzetme olmadan söz konusu duruma yakın yeni anlamda kullanılır." },
    { q: "“Dost acı söyler.” atasözünün kullanılması hangi sanattır?", a: ["İrsal-i mesel", "Telmih", "Tariz", "Kinaye"], c: 0, e: "Düşünceyi açıklamak için atasözünden yararlanılmasıdır." },
    { q: "“Ne kadar da akıllıymış!” sözü biri gerçekten aptalken söylenirse nedir?", a: ["Tariz", "Teşbih", "Hüsnütalil", "Tenasüp"], c: 0, e: "Gerçek amaç gizli bir alay ile aktarılmıştır." },
    { q: "“Elinde kalem, ağzında söz” şeklinde kalem ve sözün birlikte kullanılması hangi sanattır?", a: ["Tenasüp", "Tezat", "Mecaz-ı mürsel", "Telmih"], c: 0, e: "Birbiriyle ilişkili unsurlar birlikte anlatılmıştır." }
  ],
  [
    { q: "“Bana uzun süreli bir el uzattın.” ifadesinde el sözcüğü yardım anlamında kullanıldıysa bu nedir?", a: ["Mecaz-ı mürsel", "İstiare", "Teşbih", "Tariz"], c: 0, e: "Benzetme kurmadan el sözcüğü yardım anlamında mecazî olarak kullanılmıştır." },
    { q: "“Ayaklarımı kesti.” denerek yorulduğu anlatılırsa hangi sanattır?", a: ["Kinaye", "İntak", "Hüsnütalil", "Teşhis"], c: 0, e: "Yorumun asıl anlamı dolaylı şekilde kinaye ile ifade edilir." },
    { q: "“Bir kez olsun şunu görebilsem!” diyerek uzun süredir görmek istediği durum tarif edilirse bu nedir?", a: ["Teşhis", "Mübalağa", "Tecahül-i arif", "Telmih"], c: 2, e: "Gerçekte bilinen veya yaşanan bir durumu bilmezlikten sormak tecahül-i ariftir." },
    { q: "Bir şiirde umut, karanlıkta parlayan bir meşale diye anlatılırsa hangi söz sanatı öne çıkar?", a: ["İstiare", "İrsal-i mesel", "Tevriye", "Tariz"], c: 0, e: "Umudu bir meşaleye benzeterek mecazî olarak kullanmak istiareye örnektir." }
  ]
];

let state = {
  coins: Number(localStorage.getItem("sozCoins") || 120),
  level: 0,
  question: 0,
  score: 0,
  lives: 2,
  joker: 1,
  answered: false,
  mode: "single",
  turn: 0,
  playerScores: [0, 0],
  treasure: JSON.parse(localStorage.getItem("sozTreasure") || "[false,false,false,false,false]")
};

const app = document.getElementById("app");
const modalBackdrop = document.getElementById("modalBackdrop");

function saveCoins() {
  localStorage.setItem("sozCoins", state.coins);
  localStorage.setItem("sozTreasure", JSON.stringify(state.treasure));
  document.getElementById("coinCount").textContent = state.coins;
}

function openModal(html) {
  document.getElementById("modalContent").innerHTML = html;
  modalBackdrop.hidden = false;
}

function closeModal() {
  modalBackdrop.hidden = true;
}

document.getElementById("modalClose").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => { if (e.target === modalBackdrop) closeModal(); });
document.getElementById("homeBrand").addEventListener("click", renderHome);
document.getElementById("soundButton").addEventListener("click", () => {
  const button = document.getElementById("soundButton");
  button.textContent = button.textContent === "♪" ? "×" : "♪";
});

function renderHome() {
  closeModal();
  saveCoins();
  app.innerHTML = `
    <section class="hero">
      <div>
        <div class="eyebrow">Edebiyat macerası</div>
        <h1>Sözlerin <em>Gizli Gücü</em></h1>
        <p class="hero-copy">Söz sanatlarının dünyasında yolculuğa çık. Soruları çöz, hazineleri aç ve kelimelerin en güzel oyununu keşfet.</p>
        <div class="mode-grid">
          <button class="mode-card" data-mode="single">
            <div class="mode-icon">♟</div>
            <div><h3>Tek Kişilik</h3><p>5 bölümde kendini geliştir.</p></div>
          </button>
          <button class="mode-card featured" data-mode="two">
            <div class="mode-icon">⚔</div>
            <div><h3>İki Kişilik</h3><p>Arkadaşınla bilgini yarışa dönüştür.</p></div>
          </button>
          <button class="mode-card" data-mode="cards">
            <div class="mode-icon">▦</div>
            <div><h3>Söz Kartları</h3><p>Tüm sanatları kartlardan öğren.</p></div>
          </button>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="art-orbit"></div>
        <div class="float-card one">Ben<br>bir kelime<br>yim</div>
        <div class="float-card two">Harfler<br>konuşur</div>
        <div class="book">
          <div class="book-label">Sözler kitabı</div>
          <h2>Gizli<br>Sanatlar</h2>
          <div class="book-pen">✎</div>
        </div>
      </div>
    </section>`;

  document.querySelectorAll(".mode-card").forEach(card => {
    card.addEventListener("click", () => {
      const mode = card.dataset.mode;
      if (mode === "cards") renderCards();
      else startGame(mode);
    });
  });
}

function startGame(mode) {
  state.mode = mode;
  state.level = 0;
  state.question = 0;
  state.answered = false;
  state.score = 0;
  state.playerScores = [0, 0];
  state.turn = 0;
  state.joker = 1;

  openModal(`
    <div class="eyebrow">${mode === "single" ? "Tek kişi" : "İki kişi"}</div>
    <h2>Macerana hazırsın</h2>
    <p>${mode === "single"
      ? "Her doğru cevap 20 puan kazanır. Yanlış cevapta sorunun açıklaması görünür."
      : "Oyuncular sıra ile cevap verir. En çok puan toplayan oyuncu bölümü kazanır."}</p>
    <div class="modal-rule"><span>1</span><div><strong>5 bölüm</strong><small>Her bölüm 4 sorudan oluşur.</small></div></div>
    <div class="modal-rule"><span>✦</span><div><strong>Şık silme jokeri</strong><small>Her bölümde bir kez kullanılabilir.</small></div></div>
    <div class="modal-rule"><span>◆</span><div><strong>Puan & hazine</strong><small>Doğru cevaplar puan kazandırır, puanla anahtar alınır.</small></div></div>
    <button class="primary-button" id="startGame" style="width:100%;margin-top:18px">Oyuna Başla</button>
  `);
  document.getElementById("startGame").addEventListener("click", () => {
    closeModal();
    renderQuestion();
  });
}

function renderQuestion() {
  const question = questions[state.level][state.question];
  const playerName = state.mode === "two" ? `Oyuncu ${state.turn + 1}` : "Tek Kişilik";
  const progress = (state.question / 4) * 100;

  app.innerHTML = `
    <section class="game-layout">
      <div class="section-title">
        <div><div class="eyebrow">Bölüm ${state.level + 1}</div><h2>${["Kelime Dünyası","Gizli Anlamlar","Şiir Aynaları","İnce Sözler","Son Anahtar"][state.level]}</h2></div>
        <button class="back-button" id="gameHome">← Ana menü</button>
      </div>
      <div class="game-header">
        <div class="level-badge"><div><strong>${state.question + 1}</strong>/4</div></div>
        <div>
          <div class="progress-label"><span>${playerName}</span><strong>${state.score} puan</strong></div>
          <div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div>
        </div>
        <button class="joker-button" id="jokerButton" ${state.joker ? "" : "disabled"}>✂ Şık Sil <b>${state.joker}</b></button>
      </div>
      <article class="question-card">
        ${state.mode === "two" ? `<div class="player-turn">Şu an: Oyuncu ${state.turn + 1} • Puan ${state.playerScores[state.turn]}</div>` : ""}
        <h2>${question.q}</h2>
        <div class="answers">
          ${question.a.map((answer, i) => `<button class="answer" data-index="${i}"><span class="answer-letter">${["A","B","C","D"][i]}</span>${answer}</button>`).join("")}
        </div>
        <div class="explanation" id="explanation"></div>
        <button class="next-button" id="nextButton">${state.question === 3 ? "Bölümü Tamamla" : "Sonraki Soru"} →</button>
      </article>
      <div class="game-footer">
        <div class="game-stat">Hazine anahtarı: <strong>${state.coins >= 100 ? "Alınabilir" : `${100 - state.coins} puan kaldı`}</strong></div>
        ${state.mode === "two" ? `<div class="game-stat">O1 <strong>${state.playerScores[0]}</strong> — <strong>${state.playerScores[1]}</strong> O2</div>` : `<div class="game-stat">Şık silme: <strong>${state.joker}</strong></div>`}
      </div>
    </section>
  `;

  document.getElementById("gameHome").addEventListener("click", renderHome);
  document.getElementById("jokerButton").addEventListener("click", useJoker);
  document.querySelectorAll(".answer").forEach(button => button.addEventListener("click", () => answerQuestion(Number(button.dataset.index))));
  document.getElementById("nextButton").addEventListener("click", nextQuestion);
}

function useJoker() {
  if (!state.joker || state.answered) return;
  const question = questions[state.level][state.question];
  const buttons = [...document.querySelectorAll(".answer")];
  let removed = 0;
  for (let i = 0; i < buttons.length && removed < 2; i++) {
    if (i !== question.c) {
      buttons[i].classList.add("hidden-answer");
      removed++;
    }
  }
  state.joker--;
  document.getElementById("jokerButton").disabled = true;
  document.getElementById("jokerButton").innerHTML = "✂ Şık Sil <b>0</b>";
}

function answerQuestion(index) {
  if (state.answered) return;
  state.answered = true;
  const question = questions[state.level][state.question];
  const buttons = [...document.querySelectorAll(".answer")];
  buttons[question.c].classList.add("correct");

  if (index === question.c) {
    state.score += 20;
    state.coins += 20;
    if (state.mode === "two") state.playerScores[state.turn] += 20;
  } else {
    buttons[index].classList.add("wrong");
  }

  const explanation = document.getElementById("explanation");
  explanation.innerHTML = `<strong>${index === question.c ? "Aferin! " : "Dikkat! "}</strong>${question.e}`;
  explanation.classList.add("show");
  document.getElementById("nextButton").classList.add("show");
  saveCoins();

  buttons.forEach(button => button.disabled = true);
}

function nextQuestion() {
  state.answered = false;
  if (state.question < 3) {
    state.question++;
    if (state.mode === "two") state.turn = 1 - state.turn;
    renderQuestion();
  } else {
    renderLevelComplete();
  }
}

function renderLevelComplete() {
  const isLast = state.level === 4;
  const treasureAvailable = state.coins >= 100;
  app.innerHTML = `
    <section class="game-layout">
      <div class="section-title">
        <div><div class="eyebrow">${isLast ? "Macera tamamlandı" : `Bölüm ${state.level + 1} tamamlandı`}</div><h2>${isLast ? "Sözlerin ustası!" : "Hazine yolunda ilerliyorsun!"}</h2></div>
        <button class="back-button" id="completeHome">← Ana menü</button>
      </div>
      <article class="question-card" style="text-align:center">
        <div style="font-size:64px;margin-bottom:8px">${isLast ? "👑" : "🏆"}</div>
        <h2 style="margin:0 auto 10px">${state.mode === "two" ? `Skor: Oyuncu 1 ${state.playerScores[0]} — ${state.playerScores[1]} Oyuncu 2` : `${state.score} toplam puan`}</h2>
        <p style="color:var(--muted)">Bu bölümde 4 soruyu gördün. Şimdi hazineyi açabilirsin.</p>
        <div class="treasure-row" style="margin:20px auto 0;max-width:520px">
          ${state.treasure.map((open, i) => `<button class="treasure ${open ? "open" : ""}" data-treasure="${i}">${open ? "◆<br>Açıldı" : i === state.level ? "🔒<br>Hazine" : "◇<br>Kilitli"}</button>`).join("")}
        </div>
        <button class="primary-button" id="buyKey" style="margin-top:20px" ${treasureAvailable ? "" : "disabled"}>◆ Anahtar al • 100 puan</button>
        <button class="primary-button" id="continueLevel" style="margin:20px 0 0 8px">${isLast ? "Ana Menü" : "Sonraki Bölüm"}</button>
      </article>
    </section>
  `;
  document.getElementById("completeHome").addEventListener("click", renderHome);
  document.getElementById("buyKey").addEventListener("click", () => {
    if (state.coins < 100) return;
    state.coins -= 100;
    state.treasure[state.level] = true;
    saveCoins();
    renderLevelComplete();
  });
  document.getElementById("continueLevel").addEventListener("click", () => {
    if (isLast) renderHome();
    else {
      state.level++;
      state.question = 0;
      state.answered = false;
      state.joker = 1;
      renderQuestion();
    }
  });
}

function renderCards() {
  app.innerHTML = `
    <section>
      <div class="section-title">
        <div><div class="eyebrow">Kartlar</div><h2>Söz sanatları</h2></div>
        <button class="back-button" id="cardsHome">← Ana menü</button>
      </div>
      <div class="cards-grid">
        ${arts.map((art, i) => `
          <button class="word-card" data-card="${i}">
            <span class="card-number">${String(i + 1).padStart(2,"0")} / 15</span>
            <h3>${art[0]}</h3>
            <p>${art[1]}</p>
          </button>
        `).join("")}
      </div>
    </section>
  `;
  document.getElementById("cardsHome").addEventListener("click", renderHome);
  document.querySelectorAll(".word-card").forEach(card => {
    card.addEventListener("click", () => {
      const art = arts[Number(card.dataset.card)];
      openModal(`<div class="eyebrow">Söz kartı</div><h2>${art[0]}</h2><p style="font-size:18px">${art[1]}</p><button class="primary-button" id="modalGotIt" style="width:100%;margin-top:12px">Anladım</button>`);
      document.getElementById("modalGotIt").addEventListener("click", closeModal);
    });
  });
}

saveCoins();
renderHome();
