const arts = [
  ["Teşbih", "Bir varlığı veya kavramı benzetme yönüyle başka bir şeye benzetmektir.", "Cihan, pürüzsüz bir aynaya benzer."],
  ["Teşhis", "İnsan dışındaki varlıklara insan özellikleri verilmesidir.", "Rüzgâr pencereye dokunuyor."],
  ["İntak", "Konuşma özelliği olmayan varlıkların konuşturulmasıdır.", "Dağ: “Artık dayanamadım!” dedi."],
  ["Hüsnütalil", "Bir olay veya durum için güzel, hayalî bir sebep göstermektir.", "Gül, sevgiliyi görünce açmış."],
  ["Tecahül-i Arif", "Bilinen bir şeyi bilmezlikten gelip soru sorarak ifade etmektir.", "Bu koca ormanı kim diken?"],
  ["Telmih", "Bir sözü, ünlü bir kişi, olay veya eserle ilişkilendirerek ima etmektir.", "Bu yol, bir daha Firdevsi’ye çıkıyor."],
  ["Tevriye", "Bir sözcüğün hem yakın hem uzak anlamda kullanılmasıdır.", "Elindeki ince kılıçla zekasını gösterdi."],
  ["Kinaye", "Asıl anlama dolaylı olarak ulaşılacak biçimde söz söylemektir.", "Elleri tutulan sofra ona kırılmış."],
  ["Tenasüp", "Birbiriyle ilgisi olan sözlerin birlikte kullanılmasıdır.", "Kalem, kâğıt, mürekkep ve kitap."],
  ["Mübalağa", "Bir düşünceyi abartarak kuvvetli biçimde ifade etmektir.", "Dağları yerinden oynattı."],
  ["İstiare", "Bir benzetmenin benzetilen veya benzeyen unsurunu çağrıştırarak kullanılmasıdır.", "Umudun parlayan bir meşalesi."],
  ["Tezat", "Anlamca birbirinin karşıtı sözcüklerin bir arada kullanılmasıdır.", "Gece geldi, gündüz geçti."],
  ["Mecaz-ı Mürsel", "Bir sözcük benzetme olmadan akla yakın başka anlamda kullanılır.", "Bütün eli yara ile dolu."],
  ["İrsal-i Mesel", "Deyim veya atasözüyle düşünceyi destekleyici biçimde anlatmaktır.", "Dost acı söyler."],
  ["Tariz", "Gerçek düşünceyi gizli olarak ileten ince bir alaydır.", "Ne kadar da akıllıymış!"]
];

const levels = [
  [
    { q: "Koca bir çınar, yorgun yolcunun omzuna güvenle yaslanmıştı. “Yüzü ay gibi parlaktı.” cümlesinde yüzün parlaklığı nasıl anlatılmaktadır?", a: ["Teşbih", "Teşhis", "Tezat", "Kinaye"], c: 0, e: "Yüzün parlaklığı ay ile benzetildiği için teşbihtir." },
    { q: "Karanlık ormanda rüzgâr pencereye usulca dokunup ağlamaya başladı. İnsan dışındaki rüzgâra insan davranışı verilmesinin sebebi hangisidir?", a: ["İntak", "Teşhis", "İstiare", "Tariz"], c: 1, e: "Rüzgâra ağlama davranışı verilmiş, bu da teşhistir." },
    { q: "Eski haritada dağ, “Artık dayanamadım, kökümden devrilirim” diye seslendi. Konuşmayan varlığın konuşmasından yola çıkılırsa hangisi aranır?", a: ["Teşbih", "Telmih", "İntak", "Tenasüp"], c: 2, e: "Konuşmayan bir varlık konuştuğu için intaktır." },
    { q: "Sihirli bahçede gülün açma sebebi olarak sevgiliyi gördüğü söyleniyor. Gerçek sebep yerine hayalî ve güzel bir sebep seçildiğinde hangi sanat doğar?", a: ["Hüsnütalil", "Mübalağa", "Tevriye", "Mecaz-ı mürsel"], c: 0, e: "Olay için güzel, hayalî bir sebep söylendiği için hüsnütalildir." }
  ],
  [
    { q: "Haritanın eski yazısını inceleyen seyyah: “Bu büyük kâğıt neden siyahtır?” diye soruyor. Gerçekte bilinen bir durumu bilmezlikten sorarak anlatılması hangi sanattır?", a: ["Tecahül-i arif", "Telmih", "Tariz", "İstiare"], c: 0, e: "Bilinen şey bilmezlikten sorularla anlatıldığı için tecahül-i ariftir." },
    { q: "Bir kahramanın yaşadığı ateşli günlerle ilgili “Ateşten gömlek giydi” deniyorsa ünlü olay ve kişilerin çağrışımı hangi sanatla kurulmuştur?", a: ["Telmih", "Kinaye", "Tenasüp", "Tevriye"], c: 0, e: "İsmail/ateshten gömlek çağrışımı yaptığı için telmihtir." },
    { q: "“Bu ince kılıç ne yapar?” sorusunda kılıç hem savaş silahı hem zekâ anlamına gelebilir. İki anlamı da eşzamanlı taşıyan söz hangi sanatın izidir?", a: ["Tevriye", "Tezat", "İrsal-i mesel", "Mübalağa"], c: 0, e: "Bir sözcük hem yakın hem uzak anlamda kullanılınca tevriye olur." },
    { q: "Bir tüccarın masasındaki sofradan “ellerin kırıldığı” söylenerek zenginliğinin bittiği anlatılıyor. Asıl anlam gizlenip dolaylı anlatıldığında ne oluşur?", a: ["Kinaye", "Teşhis", "Tariz", "Teşbih"], c: 0, e: "Zenginliğin bitmesi dolaylı anlatıldığı için kinayedir." }
  ],
  [
    { q: "Eski kitaplığın rafında kalem, kâğıt, mürekkep ve harfler birlikte sıralanmıştır. Birbirini çağrıştıran unsurların bir arada bulunması hangi sanattır?", a: ["Tenasüp", "Tezat", "İstiare", "Tariz"], c: 0, e: "Birbiriyle ilişkili kavramlar birlikte verildiği için tenasüptür." },
    { q: "Dağların yerinden oynaması, kahramanın söylediği sözün olağanüstü etkisini anlatmak için kullanılmıştır. Gerçeği aşan abartıya ne denir?", a: ["Mübalağa", "Teşbih", "Telmih", "İntak"], c: 0, e: "Anlatımı kuvvetlendirmek için olağanüstü abartma yapılmıştır." },
    { q: "Haritada deniz bir çanağa dönüşmüş: “Deniz bir çanağa döndü.” cümlesindeki çanak sözü denizi çağrıştırmak için kullanılmıştır. Bu nasıl adlandırılır?", a: ["İstiare", "Mecaz-ı mürsel", "Kinaye", "Hüsnütalil"], c: 0, e: "Deniz, çanakla benzetilerek doğrudan mecazî olarak kullanıldığı için istiare." },
    { q: "Gece çökerken gündüzün gitmesi, maceranın karanlık geçişini tamamlıyor: “Gece geldi, gündüz geçti.” Bu karşıtlığın amacı nedir?", a: ["Tezat", "Teşhis", "Tenasüp", "Tariz"], c: 0, e: "Anlamca karşıt gece ve gündüz sözcükleri birlikte kullanıldığı için tezattır." }
  ],
  [
    { q: "“Gözü toprağa değmek” ifadesi birinin ölmesi anlamında kullanılırken sözcüğün gerçek anlama tam olarak denk gelmemesi hangi mecaz türünü işaret eder?", a: ["Mecaz-ı mürsel", "Tevriye", "İntak", "Mübalağa"], c: 0, e: "Benzerlik kurulmadan sözün akla yakın başka anlamda kullanılması mecaz-ı mürseldir." },
    { q: "Bilge yolcu, tartışma esnasında düşüncesini güçlendirmek için “Dost acı söyler” atasözünü kullanıyor. Deyim veya atasözüyle düşünceyi destekleme hangi sanatın işidir?", a: ["İrsal-i mesel", "Telmih", "Tariz", "Kinaye"], c: 0, e: "Atasözü düşünceyi desteklediği için irsal-i meseldir." },
    { q: "Gerçekten yetersiz olan birinin karşısında söylenen “Ne kadar da akıllıymış!” sözünde amaç övmek değil, ince biçimde eleştirmektir. Bu neyi hatırlatır?", a: ["Tariz", "Teşbih", "Hüsnütalil", "Tenasüp"], c: 0, e: "Gerçek düşünce gizli bir alayla aktarıldığı için tarizdir." },
    { q: "Tarihî hazinede elindeki kalem ve ağzındaki söz yan yana gelerek bilginin yollarını tamamlıyor. Birbiriyle ilişkili unsurların birlikte anlatılması nedir?", a: ["Tenasüp", "Tezat", "Mecaz-ı mürsel", "Telmih"], c: 0, e: "İlişkili unsurlar bir arada kullanıldığı için tenasüptür." }
  ],
  [
    { q: "Savaşta uzun süre yardım eden birine “Bana uzun süreli bir el uzattın” deniyor. El sözcüğü, benzetme kullanmadan yardım anlamında kullanılmışsa hangi sanat vardır?", a: ["Mecaz-ı mürsel", "İstiare", "Teşbih", "Tariz"], c: 0, e: "El sözcüğü benzetme olmadan yardım anlamında mecazî kullanılmıştır." },
    { q: "Yolculuktan yorulan biri “Ayaklarımı kesti” dediğinde anlatmak istediği yorulma, gerçek olmayan dolaylı bir anlamdır. Bu dolaylı ifade hangisidir?", a: ["Kinaye", "İntak", "Hüsnütalil", "Teşhis"], c: 0, e: "Yorulma asıl anlamdan dolaylı anlatıldığı için kinayedir." },
    { q: "Uzun süredir beklenen hazine görünmediğinde seyyah “Bir kez olsun şunu görebilsem!” diye soruyor. Gerçekte bildiği bir durumu bilmezlikten sorması hangi sanatın göstergesidir?", a: ["Teşhis", "Mübalağa", "Tecahül-i arif", "Telmih"], c: 2, e: "Bilinen durum bilmezlikten sorularak anlatılırsa tecahül-i arif olur." },
    { q: "Karanlık tünelde umut, parlayan bir meşale gibi tarif ediliyor. Umut kavramını benzetmeden dolaylı olarak meşaleye dönüştüren sanat hangisidir?", a: ["İstiare", "İrsal-i mesel", "Tevriye", "Tariz"], c: 0, e: "Umut bir meşaleye dönüşerek mecazî kullanılmıştır; bu istiare." }
  ]
];

const cardQuestions = [
  [
    { q: "Yolların sonu deniz gibi genişleştiğinde “deniz yollar” denirse benzetmenin gizli unsuru hangisidir?", a: ["Deniz yolcuları", "Yolların denize benzetilmesi", "Denizin konuşması", "Karşıtlık"], c: 1, e: "Yol, denizin genişliği bakımından benzetilmiştir." },
    { q: "“Bakışları ok gibi sivrildi” ifadesinde bakışın sivrilmesi hangi sanatın temel örneğidir?", a: ["Teşbih", "Tariz", "Kinaye", "Telmih"], c: 0, e: "Bakış, sivrilik yönüyle okla benzetilmiştir." }
  ],
  [
    { q: "Gece, yıldızlara “Merhaba” dediğinde insan dışı varlığa konuşma özelliği kazandırılmıştır. Bu anlatıma ne denir?", a: ["İntak", "Teşhis", "Teşbih", "Mübalağa"], c: 1, e: "İnsan dışındaki geceye insan davranışı verilmiştir." },
    { q: "“Saatler ayaklarıyla ilerliyor” denirse verilen insan niteliği hangisidir?", a: ["Uyumak", "Koşmak", "Ayaklarla yürümek", "Konuşmak"], c: 2, e: "Saatlere insan yürüyüşü verilmiştir." }
  ],
  [
    { q: "Taş bir yolcuya: “Bu ağırlığı taşıyamam” diyorsa konuşma olmayan bir varlık konuşuyor demektir. Bu hangisidir?", a: ["İntak", "Teşhis", "Teşbih", "Tezat"], c: 0, e: "Konuşma özelliği olmayan taş konuşturulmuştur." },
    { q: "Ağacın “rüzgâra el salladım” demesi hangi sanata örnek olur?", a: ["İntak", "İstiare", "Tevriye", "Telmih"], c: 0, e: "Ağaç konuşturulduğu için intaktır." }
  ],
  [
    { q: "Gülün açmasının sebebi “rüzgârın fısıldaması” olarak gösterilirse gerçek olmayan güzel sebep hangisidir?", a: ["Hüsnütalil", "Mecaz", "Tevriye", "Tariz"], c: 0, e: "Gerçek sebep yerine hayalî ve güzel sebep verilmiştir." },
    { q: "Pusulanın şaşmasının nedeni olarak “hazineye hayran olması” söylenirse bu hangi sanattır?", a: ["Teşhis", "Hüsnütalil", "Kinaye", "Tenasüp"], c: 1, e: "Pusulanın şaşmasına hayalî bir sebep gösterilmiştir." }
  ],
  [
    { q: "Hazine avcısı, aslında bildiği pusulanın yönünü “Sence kuzey neredeydi?” diye sorarak kontrol eder. Bu söylem hangi sanatı gösterir?", a: ["Tecahül-i arif", "İntak", "Tariz", "İrsal-i mesel"], c: 0, e: "Bilinen şey bilmezlikten sorulduğu için tecahül-i ariftir." },
    { q: "Bir şiiri çok iyi bilen şair “Bu dizeler kimindi acaba?” diye sorarsa ne yapmış olur?", a: ["Bilgiyi saklamak", "Tecahül-i arif", "Teşhis", "Tenasüp"], c: 1, e: "Bilinen kişi veya eser bilmezlikten sorulmuştur." }
  ],
  [
    { q: "“Elif’in yolunda Leyla’yı aramak” gibi ünlü bir hikâyeye gönderme yapılırsa hangi sanat vardır?", a: ["Telmih", "Tevriye", "Tariz", "Mübalağa"], c: 0, e: "Ünlü kişi veya olayla ilişki kurulduğu için telmih yapılmıştır." },
    { q: "Bir metinde “Kaf dağındaki kuş” deyimiyle Simurg çağrışımı kuruluyorsa hangi sanat söz konusudur?", a: ["Telmih", "Kinaye", "İntak", "Tezat"], c: 0, e: "Ünlü eser veya kişiye ima edildiği için telmihtir." }
  ],
  [
    { q: "“Kılıç incelik ister” dizesinde kılıç hem silah hem keskin zekâ anlamına gelebiliyorsa hangi sanat kullanılmıştır?", a: ["Tevriye", "İstiare", "Telmih", "Mecaz"], c: 0, e: "Sözcüğün iki anlamı da mümkün olduğundan tevriyedir." },
    { q: "Bir sözcük hem gerçek hem mecazî anlam taşıyacak biçimde kullanılıyorsa adlandırma nedir?", a: ["Tevriye", "Kinaye", "Teşbih", "Tariz"], c: 0, e: "Yakın ve uzak iki anlamı birden taşıyan söz tevriyedir." }
  ],
  [
    { q: "Birinin “Sofra ayağını çekti” sözüyle bütün varlığını kaybettiği anlatılıyorsa asıl anlama nasıl ulaşılır?", a: ["Dolaylı kinaye", "Benzetme", "Konuşturma", "Abartma"], c: 0, e: "Varlığını kaybetmek dolaylı söylenerek kinaye yapılmıştır." },
    { q: "“Evin kapısına el sürülmemesi” ifadesi misafir gelmediğini dolaylı anlatıyorsa bu nedir?", a: ["Kinaye", "Teşhis", "Tevriye", "İstiare"], c: 0, e: "Asıl anlam dolaylı anlatıldığı için kinaye vardır." }
  ],
  [
    { q: "Cümlede “gezegen, yıldız, ay, gece” gibi birbiriyle uyumlu kavramlar kullanılırsa hangi sanat öne çıkar?", a: ["Tenasüp", "Tezat", "Tariz", "Teşbih"], c: 0, e: "Birbiriyle ilişkili unsurlar birlikte kullanıldığı için tenasüptür." },
    { q: "“Kılıç, topuz, zırh ve savaşçı” birlikte anılırsa nasıl bir uyum vardır?", a: ["Tenasüp", "Teşhis", "Telmih", "Hüsnütalil"], c: 0, e: "Savaşa ait unsurlar bir arada olduğundan tenasüp vardır." }
  ],
  [
    { q: "Bir kahraman bir nefeste ormanın en uzak noktasına ulaşıyormuş gibi anlatılırsa hangi sanat vardır?", a: ["Mübalağa", "Teşhis", "İntak", "Tevriye"], c: 0, e: "Anlatım olağanüstü büyütüldüğü için mübalağa." },
    { q: "“Gözyaşlarıyla ırmaklar oldu” denmesi etkileyici abartıdır. Bu hangi sanattır?", a: ["Mübalağa", "Mecaz-ı mürsel", "Kinaye", "Tezat"], c: 0, e: "Gözyaşı normal sınırları aşarak abartılmıştır." }
  ],
  [
    { q: "“Bilim ışığın elinde bir meşale” denirken bilim hangi temel benzetmeyle mecazî anlatılır?", a: ["Işıkla istiare", "Geceyle teşhis", "Toprakla kinaye", "Sözle tevriye"], c: 0, e: "Bilim meşaleye benzetilerek mecazî ifade edilmiştir." },
    { q: "Umudu “denizde yelken” diye tarif etmek hangi sanatın örneğidir?", a: ["İstiare", "Mecaz-ı mürsel", "Teşhis", "Tezat"], c: 0, e: "Umut bir yelkenle çağrıştırılarak istiare yapılmıştır." }
  ],
  [
    { q: "Bir cümlede hem “hayat” hem “ölüm” sözcükleri kullanılırsa karşıtlık hangi sanatın göstergesi olur?", a: ["Tezat", "Tenasüp", "Teşbih", "Tariz"], c: 0, e: "Anlam bakımından karşıt sözcüklerin birleşmesi tezattır." },
    { q: "“Gülü istenirken diken atılır” ifadesindeki gül ve diken karşıtlığı nedir?", a: ["Tezat", "İntak", "İstiare", "Kinaye"], c: 0, e: "Güzel ve acı unsurlar karşıt biçimde verilmiştir." }
  ],
  [
    { q: "“Yasla dolu bir el” ifadesinde el sözcüğü acıların ortası anlamına geliyorsa benzetme yoksa bu nedir?", a: ["Mecaz-ı mürsel", "İstiare", "Teşhis", "Tevriye"], c: 0, e: "Akla yakın yeni anlam benzetme olmadan mecaz-ı mürseldir." },
    { q: "“Başla geçen yol” denerek yolculuk sözcükle dolaylı anlatılırsa hangi mecaz türüyle karşılaşırız?", a: ["Mecaz-ı mürsel", "Teşbih", "Teşhis", "Tenasüp"], c: 0, e: "Sözcük benzetme kurulmadan yakın anlamda kullanılmıştır." }
  ],
  [
    { q: "Birinci yargıyı güçlendirmek için “Mum dibine ışık vermez” atasözü kullanılırsa hangi sanat oluşur?", a: ["İrsal-i mesel", "Telmih", "Tariz", "Kinaye"], c: 0, e: "Düşünce atasözüyle desteklenmiştir." },
    { q: "Bir açıklamayı “Bugünün işini yarına bırakma” deyimiyle tamamlamak neyi sağlar?", a: ["İrsal-i mesel", "Mübalağa", "Tevriye", "Teşhis"], c: 0, e: "Deyim kullanılarak düşünce desteklenmiştir." }
  ],
  [
    { q: "Gerçekten tembel olan birine “Ne kadar çalışkanmış” denmesi gizli alay mı, açık övgü mü oluşturur?", a: ["Tariz", "Teşbih", "Tenasüp", "Hüsnütalil"], c: 0, e: "Karşıt anlamla gizli alay yapıldığı için tarizdir." },
    { q: "Aptalca bir söz söylenip “Ne kadar akıllıca!” denmesi hangi anlatım sanatına örnek olur?", a: ["Tariz", "İntak", "Mecaz", "Tezat"], c: 0, e: "Gerçek düşünce gizli bir alayla aktarılmıştır." }
  ]
];

let state = {
  coins: Number(localStorage.getItem("sozCoins") || 120),
  level: 0,
  question: 0,
  score: 0,
  lives: 3,
  joker: 1,
  answered: false,
  mode: "single",
  turn: 0,
  playerScores: [0, 0],
  treasure: JSON.parse(localStorage.getItem("sozTreasure") || "[false,false,false,false,false]"),
  cardProgress: JSON.parse(localStorage.getItem("sozCardProgress") || "{}")
};

const app = document.getElementById("app");
const modalBackdrop = document.getElementById("modalBackdrop");

function saveState() {
  localStorage.setItem("sozCoins", state.coins);
  localStorage.setItem("sozTreasure", JSON.stringify(state.treasure));
  localStorage.setItem("sozCardProgress", JSON.stringify(state.cardProgress));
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
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.getElementById("homeBrand").addEventListener("click", renderHome);
document.getElementById("soundButton").addEventListener("click", () => {
  const button = document.getElementById("soundButton");
  const muted = button.classList.toggle("muted");
  button.textContent = muted ? "×" : "♪";
});

function renderHome() {
  closeModal();
  saveState();
  const opened = state.treasure.filter(Boolean).length;

  app.innerHTML = `
    <section class="hero treasure-home">
      <div class="hero-copy-wrap">
        <div class="eyebrow">Kayıp sözler haritası</div>
        <h1>Hazinenin İzini <em>Söyle</em></h1>
        <p class="hero-copy">Eski haritayı izle, 15 söz sanatını keşfet ve her bölümü tamamlayarak özel hazine sandıklarını aç.</p>
        <div class="progress-summary"><span><b>${opened}</b> / 5 sandık açıldı</span><div class="map-progress"><i style="width:${opened * 20}%"></i></div></div>
        <div class="mode-grid">
          <button class="mode-card" data-mode="single">
            <div class="mode-icon">♟</div><div><h3>Tek Maceracı</h3><p>Beş bölgeyi tek başına keşfet.</p></div>
          </button>
          <button class="mode-card featured" data-mode="two">
            <div class="mode-icon">⚔</div><div><h3>İki Maceracı</h3><p>Arkadaşınla hazineyi yarışarak bul.</p></div>
          </button>
          <button class="mode-card" data-mode="cards">
            <div class="mode-icon">▦</div><div><h3>Söz Kartları</h3><p>Kartlara dokun ve soruları çöz.</p></div>
          </button>
        </div>
      </div>
      <div class="treasure-map" aria-hidden="true">
        <div class="compass">✦<span>N</span></div>
        <div class="map-route"></div>
        <div class="map-stop stop-one">1</div>
        <div class="map-stop stop-two">2</div>
        <div class="map-stop stop-three">3</div>
        <div class="map-stop stop-four">4</div>
        <div class="map-stop stop-five">✦</div>
        <div class="chest"><div class="chest-lid"></div><div class="chest-lock">◆</div></div>
        <div class="palm palm-one">♧</div>
        <div class="palm palm-two">♧</div>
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
    <div class="eyebrow">${mode === "single" ? "Tek maceracı" : "İki maceracı"}</div>
    <h2>Harita açılıyor</h2>
    <p>Beş bölgeyi geç, her doğru cevapla hazineye yaklaş.</p>
    <div class="modal-rule"><span>1</span><div><strong>5 gizli bölge</strong><small>Her bölgede dört kapsamlı soru vardır.</small></div></div>
    <div class="modal-rule"><span>✂</span><div><strong>Bir şık silme hakkı</strong><small>Her bölgede yalnızca bir kez kullanılabilir.</small></div></div>
    <div class="modal-rule"><span>◆</span><div><strong>Hazine anahtarı</strong><small>Doğru cevaplar 20 puan kazandırır.</small></div></div>
    <button class="primary-button" id="startGame" style="width:100%;margin-top:18px">Macera Başlasın</button>
  `);
  document.getElementById("startGame").addEventListener("click", () => {
    closeModal();
    renderQuestion();
  });
}

function renderQuestion() {
  const question = levels[state.level][state.question];
  const playerName = state.mode === "two" ? `Maceracı ${state.turn + 1}` : "Tek Maceracı";
  const progress = ((state.question + 1) / 4) * 100;

  app.innerHTML = `
    <section class="game-layout">
      <div class="section-title">
        <div><div class="eyebrow">Bölge ${state.level + 1}</div><h2>${["Orman İzi","Gizli Mağara","Gölge Köprü","Eski Tapınak","Altın Sandık"][state.level]}</h2></div>
        <button class="back-button" id="gameHome">← Harita</button>
      </div>
      <div class="game-header">
        <div class="level-badge"><div><strong>${state.question + 1}</strong>/4</div></div>
        <div>
          <div class="progress-label"><span>${playerName}</span><strong>${state.mode === "two" ? `${state.playerScores[state.turn]} puan` : `${state.score} puan`}</strong></div>
          <div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div>
        </div>
        <button class="joker-button" id="jokerButton" ${state.joker ? "" : "disabled"}>✂ İki şık sil <b>${state.joker}</b></button>
      </div>
      <article class="question-card">
        ${state.mode === "two" ? `<div class="player-turn">Sıra: Maceracı ${state.turn + 1} • Puan ${state.playerScores[state.turn]}</div>` : ""}
        <h2>${question.q}</h2>
        <div class="answers">
          ${question.a.map((answer, i) => `<button class="answer" data-index="${i}"><span class="answer-letter">${["A","B","C","D"][i]}</span>${answer}</button>`).join("")}
        </div>
        <div class="explanation" id="explanation"></div>
        <button class="next-button" id="nextButton">${state.question === 3 ? "Bölgeyi Tamamla" : "Sonraki İz →"}</button>
      </article>
      <div class="game-footer">
        <div class="game-stat">Anahtar gücü <strong>${state.coins}</strong></div>
        ${state.mode === "two" ? `<div class="game-stat">M1 <strong>${state.playerScores[0]}</strong> — <strong>${state.playerScores[1]}</strong> M2</div>` : `<div class="game-stat">Şık silme <strong>${state.joker}</strong></div>`}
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
  const question = levels[state.level][state.question];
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
  document.getElementById("jokerButton").innerHTML = "✂ İki şık sil <b>0</b>";
}

function answerQuestion(index) {
  if (state.answered) return;
  state.answered = true;
  const question = levels[state.level][state.question];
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
  explanation.innerHTML = `<strong>${index === question.c ? "İz bulundu! " : "Yeni ipucu! "}</strong>${question.e}`;
  explanation.classList.add("show");
  document.getElementById("nextButton").classList.add("show");
  saveState();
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
  app.innerHTML = `
    <section class="game-layout">
      <div class="section-title">
        <div><div class="eyebrow">${isLast ? "Hazine bulundu" : `Bölge ${state.level + 1} tamamlandı`}</div><h2>${isLast ? "Sözlerin ustası!" : "Harita çizgisi açıldı!"}</h2></div>
        <button class="back-button" id="completeHome">← Harita</button>
      </div>
      <article class="question-card treasure-complete" style="text-align:center">
        <div class="big-chest ${isLast ? "gold" : ""}"><div class="big-chest-lid"></div><span>◆</span></div>
        <h2 style="margin:12px auto 8px">${state.mode === "two" ? `Maceracı 1 ${state.playerScores[0]} — ${state.playerScores[1]} Maceracı 2` : `${state.score} toplam puan`}</h2>
        <p style="color:var(--muted)">Bu bölgedeki izleri tamamladın. Dört soruya göre sandığı açabilirsin.</p>
        <div class="treasure-row">
          ${state.treasure.map((open, i) => `<button class="treasure ${open ? "open" : ""}" data-treasure="${i}">${open ? "◆<br>Açıldı" : i === state.level ? "🔒<br>Sandık" : "◇<br>Kilitli"}</button>`).join("")}
        </div>
        <button class="primary-button" id="openTreasure" ${state.coins >= 100 ? "" : "disabled"} style="margin-top:20px">◆ Anahtarla Aç • 100 puan</button>
        <button class="primary-button outline" id="continueLevel" style="margin:20px 0 0 8px">${isLast ? "Haritaya Dön" : "Sonraki Bölge"}</button>
      </article>
    </section>
  `;

  document.getElementById("completeHome").addEventListener("click", renderHome);
  document.getElementById("openTreasure").addEventListener("click", () => {
    if (state.coins < 100) return;
    state.coins -= 100;
    state.treasure[state.level] = true;
    saveState();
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
        <div><div class="eyebrow">Söz hazine kartları</div><h2>15 sanatın izini sür</h2></div>
        <button class="back-button" id="cardsHome">← Harita</button>
      </div>
      <div class="cards-grid">
        ${arts.map((art, i) => {
          const progress = state.cardProgress[i] || 0;
          return `
          <button class="word-card" data-card="${i}">
            <span class="card-number">${String(i + 1).padStart(2, "0")} / 15</span>
            <span class="card-progress">${progress}/2 iz</span>
            <h3>${art[0]}</h3>
            <p>${art[1]}</p>
            <small>${art[2]}</small>
          </button>`;
        }).join("")}
      </div>
    </section>
  `;

  document.getElementById("cardsHome").addEventListener("click", renderHome);
  document.querySelectorAll(".word-card").forEach(card => {
    card.addEventListener("click", () => openCardQuestion(Number(card.dataset.card)));
  });
}

function openCardQuestion(cardIndex) {
  const art = arts[cardIndex];
  const progress = state.cardProgress[cardIndex] || 0;
  const question = cardQuestions[cardIndex][progress % 2];

  openModal(`
    <div class="eyebrow">${art[0]} • İz ${progress % 2 + 1}/2</div>
    <h2>${question.q}</h2>
    <div class="card-answer-list">
      ${question.a.map((answer, i) => `<button class="card-answer" data-card-answer="${i}" data-card="${cardIndex}"><span>${["A","B","C","D"][i]}</span>${answer}</button>`).join("")}
    </div>
    <div class="explanation" id="cardExplanation"></div>
    <button class="primary-button" id="cardContinue" style="width:100%;margin-top:14px;display:none">Devam Et</button>
  `);

  document.querySelectorAll(".card-answer").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.cardAnswer);
      const buttons = [...document.querySelectorAll(".card-answer")];
      buttons[question.c].classList.add("correct");
      if (index !== question.c) buttons[index].classList.add("wrong");
      const explanation = document.getElementById("cardExplanation");
      explanation.innerHTML = `<strong>${index === question.c ? "İz bulundu! " : "Dikkat! "}</strong>${question.e}`;
      explanation.classList.add("show");
      buttons.forEach(item => item.disabled = true);
      if (index === question.c) {
        state.coins += 10;
        state.cardProgress[cardIndex] = Math.min((state.cardProgress[cardIndex] || 0) + 1, 2);
        saveState();
      }
      const continueButton = document.getElementById("cardContinue");
      continueButton.style.display = "block";
      continueButton.textContent = progress % 2 === 0 ? "Sonraki İzi Aç" : "Kartı Tamamla";
      continueButton.onclick = () => {
        closeModal();
        renderCards();
      };
    });
  });
}

saveState();
renderHome();
