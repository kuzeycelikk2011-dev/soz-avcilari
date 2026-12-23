const arts = [
  ["Teşbih", "Bir varlığı veya kavramı benzetme yönüyle başka bir şeye benzetmektir.", "Cihan, pürüzsüz bir aynaya benzer."],
  ["Teşhis", "İnsan dışındaki varlıklara insan özellikleri verilmesidir.", "Rüzgâr pencereye dokunuyor."],
  ["İntak", "Konuşma özelliği olmayan varlıkların konuşturulmasıdır.", "Dağ: “Artık dayanamadım!” dedi."],
  ["Hüsnütalil", "Bir olay veya durum için güzel, hayalî bir sebep göstermektir.", "Gül, sevgiliyi görünce açmış."],
  ["Tecahül-i arif", "Bilinen bir şeyi bilmezlikten gelip soru sorarak ifade etmektir.", "Bu koca ormanı kim diken?"],
  ["Telmih", "Bir sözü, ünlü bir kişi, olay veya eserle ilişkilendirerek ima etmektir.", "Bu yol, bir daha Firdevsi’ye çıkıyor."],
  ["Tevriye", "Bir sözcüğün hem yakın hem uzak anlamda kullanılmasıdır.", "Elindeki ince kılıçla zekasını gösterdi."],
  ["Kinaye", "Asıl anlama dolaylı olarak ulaşılacak biçimde söz söylemektir.", "Elleri tutulan sofra ona kırılmış."],
  ["Tenasüp", "Birbiriyle ilgisi olan sözlerin birlikte kullanılmasıdır.", "Kalem, kâğıt, mürekkep ve kitap."],
  ["Mübalağa", "Bir düşünceyi abartarak kuvvetli biçimde ifade etmektir.", "Dağları yerinden oynattı."],
  ["İstiare", "Bir benzetmenin benzetilen veya benzeyen unsurunu çağrıştırarak kullanılmasıdır.", "Umudun parlayan bir meşalesi."],
  ["Tezat", "Anlamca birbirinin karşıtı sözcüklerin bir arada kullanılmasıdır.", "Gece geldi, gündüz geçti."],
  ["Mecaz-ı mürsel", "Bir sözcük benzetme olmadan akla yakın başka anlamda kullanılır.", "Bütün eli yara ile dolu."],
  ["İrsal-i mesel", "Deyim veya atasözüyle düşünceyi destekleyici biçimde anlatmaktır.", "Dost acı söyler."],
  ["Tariz", "Gerçek düşünceyi gizli olarak ileten ince bir alaydır.", "Ne kadar da akıllıymış!"]
];

const levels = [
  [
    { q: "“Yüzü ay gibi parlaktı.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Teşbih", "Teşhis", "Tezat", "Kinaye"], c: 0, e: "Yüz, parlaklık yönüyle aya benzetildiği için teşbih yapılmıştır." },
    { q: "“Rüzgâr bütün gece pencereme ağladı.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["İntak", "Teşhis", "İstiare", "Tariz"], c: 1, e: "Rüzgâra insana özgü ağlama davranışı verildiği için teşhistir." },
    { q: "“Dağ, ‘Artık dayanamadım!’ diye seslendi.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Teşbih", "Telmih", "İntak", "Tenasüp"], c: 2, e: "Konuşma özelliği olmayan dağ konuşturulduğu için intaktır." },
    { q: "“Gül, sevgilisini görünce sevincinden açtı.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Hüsnütalil", "Mübalağa", "Tevriye", "Mecaz-ı mürsel"], c: 0, e: "Gülün açmasına gerçek dışı, güzel bir sebep gösterildiği için hüsnütalildir." },
    { q: "Kahraman, orman yolunda ay ışığının gümüş bir örtü gibi ağaçların üzerine serildiğini gördü. “Ay ışığı, dalların üstüne gümüş bir örtü gibi serilmişti.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Teşbih", "Tenasüp", "Tariz", "Kinaye"], c: 0, e: "Ay ışığı, örtüye benzetme yönüyle benzetildiği için teşbih yapılmıştır." },
    { q: "Gece boyunca fırtına dindi, fakat rüzgâr hâlâ kapının önünde sabırsızca bekliyormuş gibi uğulduyordu. “Rüzgâr, sabaha kadar kapıda nöbet tuttu.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Teşhis", "İntak", "Tezat", "Mecaz-ı mürsel"], c: 0, e: "Rüzgâra insana özgü nöbet tutma davranışı verildiği için teşhistir." },
    { q: "Küçük dere, yolcunun ayak izlerini görünce ona dönüp “Bu patikayı izlersen çeşmeye ulaşırsın.” diye seslendi. Bu cümlede hangi söz sanatı kullanılmıştır?", a: ["Teşbih", "İntak", "Mübalağa", "Kinaye"], c: 1, e: "Konuşma özelliği olmayan dere konuşturulduğu için intak yapılmıştır." },
    { q: "Yağmur dindikten sonra gökyüzünde beliren gökkuşağı, köy çocuklarının yüzünü güldürdü. “Gökkuşağı, çocukların sevincini görünce renklerini daha da parlattı.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Hüsnütalil", "Tevriye", "Mecaz-ı mürsel", "Tariz"], c: 0, e: "Gökkuşağının renklerini parlatmasına gerçek dışı ve güzel bir neden gösterildiği için hüsnütalildir." }
  ],
  [
    { q: "“Cevabın üç olduğunu bildiği hâlde, ‘İkiyle bir kaç eder?’ diye sordu.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Tecahül-i arif", "Telmih", "Tariz", "İstiare"], c: 0, e: "Cevap bilindiği hâlde bilmezlikten sorulduğu için tecahül-i ariftir." },
    { q: "“Bu çölde Mecnun'un izlerini gördü.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Telmih", "Kinaye", "Tenasüp", "Tevriye"], c: 0, e: "Mecnun anlatısına gönderme yapıldığı için telmihtir." },
    { q: "“Kıyıya oturmuş, ince kılıcını biledi.” cümlesinde “ince” sözcüğünün hem keskin hem zekice anlamı düşündürülecek biçimde kullanılmıştır. Bu cümlede hangi söz sanatı kullanılmıştır?", a: ["Tevriye", "Tezat", "İrsal-i mesel", "Mübalağa"], c: 0, e: "“İnce” sözcüğünün yakın ve uzak anlamları birlikte düşündürüldüğü için tevriyedir." },
    { q: "“Onun eli açık, gönlü de zengindi.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Kinaye", "Teşhis", "Tariz", "Teşbih"], c: 0, e: "“Eli açık” sözü cömertlik anlamını dolaylı biçimde verdiği için kinayedir." },
    { q: "Rehber, herkesin görebildiği bulutların ayı örttüğünü bildiği hâlde arkadaşına dönüp şaşkınlıkla sordu: “Ay bu gece nereye kayboldu?” Bu sözde hangi söz sanatı kullanılmıştır?", a: ["Tecahül-i arif", "Telmih", "Tezat", "İstiare"], c: 0, e: "Ayın bulutların arkasında olduğu bilindiği hâlde bilmezlikten sorulduğu için tecahül-i ariftir." },
    { q: "Eski taş köprünün üzerinde durup uzaklara bakan yolcu, kavuşmak için dağları delen Ferhat'ın hikâyesini hatırladı. “Bu yolda Ferhat'ın izleri hâlâ duruyor.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Telmih", "Kinaye", "Tenasüp", "Mübalağa"], c: 0, e: "Ferhat ile Şirin hikâyesine gönderme yapıldığı için telmih yapılmıştır." },
    { q: "Harita, yolcuyu bir kıyı kasabasına götürdü. Yaşlı balıkçı “Bugün yüzümüz güldü; ağlarımız boş dönmedi.” dedi. “Yüzümüz güldü.” sözünde hangi söz sanatı kullanılmıştır?", a: ["Tevriye", "Teşbih", "İntak", "Hüsnütalil"], c: 0, e: "“Yüzümüz güldü” sözü hem gülümsemeyi hem sevinci düşündürerek tevriye oluşturur." },
    { q: "Hazineyi bulmak için günlerce çalışan ekip sonunda sandığı açtı. Rehber, “Alın teri döken sonunda muradına erer.” diyerek onların emeğini övdü. Bu sözde hangi söz sanatı kullanılmıştır?", a: ["İrsal-i mesel", "Tariz", "İstiare", "Mecaz-ı mürsel"], c: 0, e: "Düşünceyi desteklemek için atasözü kullanıldığı için irsal-i meseldir." }
  ],
  [
    { q: "“Kalem, kâğıt ve mürekkep masanın üzerinde duruyordu.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Tenasüp", "Tezat", "İstiare", "Tariz"], c: 0, e: "Birbiriyle ilişkili kavramlar birlikte kullanıldığı için tenasüptür." },
    { q: "“Bir haykırışıyla dağları yerinden oynattı.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Mübalağa", "Teşbih", "Telmih", "İntak"], c: 0, e: "Haykırışın etkisi gerçeği aşacak biçimde büyütüldüğü için mübalağadır." },
    { q: "“Deniz, kıyıda uzanan mavi bir çanaktı.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["İstiare", "Mecaz-ı mürsel", "Kinaye", "Hüsnütalil"], c: 0, e: "Deniz, çanağa benzetilerek benzetmenin bir unsuru söylenmeden kullanıldığı için istiaredir." },
    { q: "“Gece çekildi, gündüz yeniden doğdu.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Tezat", "Teşhis", "Tenasüp", "Tariz"], c: 0, e: "Karşıt anlamlı gece ve gündüz sözcükleri birlikte kullanıldığı için tezattır." },
    { q: "Yolcu mağaranın girişinde bir sürü ışık gördüğünü söyleyince rehberi gülümseyerek cevap verdi: “Bir kibritle bütün dağları aydınlatmışsın!” Bu cümlede hangi söz sanatı kullanılmıştır?", a: ["Mübalağa", "Teşbih", "İntak", "Kinaye"], c: 0, e: "Bir kibritin bütün dağları aydınlatması olanaksız ölçüde büyütüldüğü için mübalağadır." },
    { q: "Kıyıdaki uçurumdan aşağı baktığında deniz, gün batımının turuncu ışıklarıyla geniş bir aynayı andırıyordu. “Deniz, akşam güneşini içine alan dev bir aynaydı.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["İstiare", "Mecaz-ı mürsel", "Tezat", "Tariz"], c: 0, e: "Deniz aynaya benzetilmiş, benzetmenin bir unsuru söylenmeden kullanıldığı için istiaredir." },
    { q: "Tapınağın kapısındaki yazı, yolcunun hem neşeli hem de endişeli olduğunu anlatıyordu: “İçim gülerken gözlerim sessizce ağlıyordu.” Bu cümlede hangi söz sanatı kullanılmıştır?", a: ["Tezat", "Tenasüp", "İntak", "Kinaye"], c: 0, e: "Gülmek ve ağlamak karşıt duygular olarak bir arada verildiği için tezattır." },
    { q: "Kâşif, uzun ve yorucu bir günün sonunda arkadaşlarına “Bir saattir yürüyoruz; yol sanki hiç bitmeyecek.” dedi. “Yol hiç bitmeyecek.” sözünde hangi söz sanatı kullanılmıştır?", a: ["Mübalağa", "Teşhis", "Telmih", "Tevriye"], c: 0, e: "Yolun hiç bitmeyeceği söylenerek durum gerçek ölçüsünün ötesinde abartılmıştır." }
  ],
  [
    { q: "“Bütün köy, meydandaki konuşmayı dinlemeye geldi.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Mecaz-ı mürsel", "Tevriye", "İntak", "Mübalağa"], c: 0, e: "“Köy” sözcüğü köy halkı anlamında kullanılmış, benzetme yapılmadığı için mecaz-ı mürsel oluşmuştur." },
    { q: "“Dost acı söyler; doğru söz insanı uyandırır.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["İrsal-i mesel", "Telmih", "Tariz", "Kinaye"], c: 0, e: "Düşünceyi desteklemek için atasözü kullanıldığı için irsal-i meseldir." },
    { q: "“Ne kadar da düzenlisin; odanda adım atacak yer yok!” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Tariz", "Teşbih", "Hüsnütalil", "Tenasüp"], c: 0, e: "Övgü gibi görünen sözle gizli bir eleştiri yapıldığı için tarizdir." },
    { q: "“Kalem, kâğıt, mürekkep ve defter masada duruyordu.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Tenasüp", "Tezat", "Mecaz-ı mürsel", "Telmih"], c: 0, e: "Yazı araçları bir arada anıldığı için tenasüptür." },
    { q: "Köy meydanındaki kalabalık, yaşlı anlatıcının yıllar önce yaşanan fırtınayı anlattığı konuşmayı dikkatle dinledi. “Bütün köy, onun anlattığı hikâyeye kulak kesildi.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Mecaz-ı mürsel", "İstiare", "Teşhis", "Tevriye"], c: 0, e: "“Köy” sözcüğü köy halkı anlamında kullanılmış, benzetme yapılmadığı için mecaz-ı mürsel oluşmuştur." },
    { q: "Yolculuk sırasında bilge kadın, arkadaşının her şeyi tek başına yapmaya çalıştığını görünce ona “Bir elin nesi var, iki elin sesi var.” dedi. Bu cümlede hangi söz sanatı kullanılmıştır?", a: ["İrsal-i mesel", "Telmih", "Tariz", "Kinaye"], c: 0, e: "Anlatım atasözüyle desteklendiği için irsal-i mesel kullanılmıştır." },
    { q: "Kâşif çadırını o kadar dağınık bırakmıştı ki haritayı bulmak saatler aldı. Arkadaşı çadıra bakıp gülümseyerek “Düzenin insanı büyülüyor doğrusu!” dedi. Bu sözde hangi söz sanatı kullanılmıştır?", a: ["Tariz", "Teşbih", "Hüsnütalil", "Tenasüp"], c: 0, e: "Övgü görünümündeki sözle gizli bir eleştiri yapıldığı için tarizdir." },
    { q: "Yolcu, eski kütüphanenin kapısında durup içerideki raflara göz gezdirdi. “Raflarda tarih, coğrafya, şiir ve masal kitapları sıralanıyordu.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Tenasüp", "Tezat", "Mecaz-ı mürsel", "Telmih"], c: 0, e: "Kitap türleri bir arada ve ilişkili biçimde sıralandığı için tenasüptür." }
  ],
  [
    { q: "“Bütün salon, sahnedeki oyuncuyu ayakta alkışladı.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Mecaz-ı mürsel", "İstiare", "Teşbih", "Tariz"], c: 0, e: "“Salon” sözcüğü salondaki insanlar anlamında kullanıldığı için mecaz-ı mürseldir." },
    { q: "“Eli uzun olduğu için kimse ona güvenmiyor.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Kinaye", "İntak", "Hüsnütalil", "Teşhis"], c: 0, e: "“Eli uzun” sözü hem gerçek anlamı hem hırsızlık anlamını düşündürerek kinaye oluşturur." },
    { q: "“Güneşin doğduğunu bildiği hâlde, ‘Güneş bugün neden doğmadı?’ diye sordu.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Tecahül-i arif", "Mübalağa", "Teşhis", "Telmih"], c: 0, e: "Güneşin doğduğu bilindiği hâlde bilmezlikten sorulduğu için tecahül-i ariftir." },
    { q: "“Umut, karanlık gecede yol gösteren bir meşaledir.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["İstiare", "İrsal-i mesel", "Tevriye", "Tariz"], c: 0, e: "Umut meşaleye benzetilip benzetmenin bir unsuru söylenmediği için istiaredir." },
    { q: "Şehir halkı, sahnedeki oyuncunun uzun süren gösterisini izlemek için büyük salonda toplanmıştı. Gösteri bitince “Bütün salon, oyuncuyu ayakta alkışladı.” denildi. Bu cümlede hangi söz sanatı kullanılmıştır?", a: ["Mecaz-ı mürsel", "Teşbih", "İntak", "Tariz"], c: 0, e: "“Salon” sözcüğü salondaki insanlar anlamında kullanıldığı için mecaz-ı mürseldir." },
    { q: "“Bu kalem, yazdıklarıyla nice kapıları açtı.” cümlesinde kalemin kendisi değil, yazarı ve yazdıkları kastedilmektedir. Bu cümlede hangi söz sanatı kullanılmıştır?", a: ["Mecaz-ı mürsel", "İstiare", "Teşhis", "Kinaye"], c: 0, e: "Kalem sözcüğü yazarı ve eserleri yerine kullanıldığı için mecaz-ı mürseldir." },
    { q: "Yol arkadaşı bütün parasını kaybedince rehberi “Artık cebinde akrep var; bir lokma ekmeğe bile para vermez.” dedi. “Cebinde akrep var.” sözünde hangi söz sanatı kullanılmıştır?", a: ["Kinaye", "İntak", "Hüsnütalil", "Teşbih"], c: 0, e: "Cimrilik, gerçek anlamın da çağrışımı korunarak dolaylı anlatıldığı için kinayedir." },
    { q: "Yolcu, sisli patikada karanlığa bakarken içinden “Şu ışığı bir görebilsem, belki doğru yolu bulurum.” diye geçirdi. Işığın ne olduğu anlatıcı tarafından bilindiği hâlde bu sözde hangi söz sanatı kullanılmıştır?", a: ["Tecahül-i arif", "Mübalağa", "Teşhis", "Telmih"], c: 0, e: "Anlatıcının bildiği bir durum bilmezlikten sorulduğu için tecahül-i ariftir." }
  ]
];

const cardQuestions = [
  [
    { q: "“Yollar, uçsuz bir deniz gibi uzanıyordu.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Teşbih", "Tariz", "Kinaye", "Telmih"], c: 0, e: "Yollar, uzunluk yönüyle denize benzetilmiştir." },
    { q: "“Bakışları ok gibi sivriydi.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Teşbih", "Tariz", "Kinaye", "Telmih"], c: 0, e: "Bakışlar sivrilik yönüyle oka benzetilmiştir." }
  ],
  [
    { q: "“Rüzgâr kapıyı öfkeyle çaldı.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["İntak", "Teşhis", "Teşbih", "Mübalağa"], c: 1, e: "Rüzgâra insana özgü öfkelenme davranışı verildiği için teşhistir." },
    { q: "“Saatler, yorgun düşüp duvarda uyuyakaldı.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Teşhis", "Teşbih", "İntak", "Mübalağa"], c: 0, e: "Saatlere insana özgü yorulma ve uyuma özellikleri verildiği için teşhistir." }
  ],
  [
    { q: "“Taş, ‘Bu ağırlığı artık taşıyamam!’ diye yakındı.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["İntak", "Teşhis", "Teşbih", "Tezat"], c: 0, e: "Konuşma özelliği olmayan taş konuşturulduğu için intaktır." },
    { q: "“Ağaç, ‘Rüzgâra el salladım.’ diye fısıldadı.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["İntak", "İstiare", "Tevriye", "Telmih"], c: 0, e: "Ağaç konuşturulduğu için intak yapılmıştır." }
  ],
  [
    { q: "“Gül, sevgilisinin türküsünü duyunca utancından kızardı.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Hüsnütalil", "Mecaz-ı mürsel", "Tevriye", "Tariz"], c: 0, e: "Gülün kızarmasına gerçek dışı, güzel bir sebep gösterildiği için hüsnütalildir." },
    { q: "“Pusula, hazineyi görünce heyecandan şaşırdı.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Hüsnütalil", "Teşhis", "Kinaye", "Tenasüp"], c: 0, e: "Pusulanın şaşmasına hayalî ve güzel bir sebep gösterildiği için hüsnütalildir." }
  ],
  [
    { q: "“Cevabın üç olduğunu bildiği hâlde, ‘İkiyle bir kaç eder?’ diye sordu.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Tecahül-i arif", "İntak", "Tariz", "İrsal-i mesel"], c: 0, e: "Cevap bilindiği hâlde bilmezlikten sorulduğu için tecahül-i ariftir." },
    { q: "Şairin kim olduğunu bilen anlatıcı “Bu güzel şiirin şairi kimdi, bilen var mı?” diye soruyor. Bu sözde hangi söz sanatı kullanılmıştır?", a: ["Tecahül-i arif", "Teşhis", "Tenasüp", "Teşbih"], c: 0, e: "Anlatıcı bildiği hâlde bilmezlikten sorarak tecahül-i arif yapmıştır." }
  ],
  [
    { q: "“Bu çölde Mecnun'un izlerini gördü.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Telmih", "Tevriye", "Tariz", "Mübalağa"], c: 0, e: "Mecnun anlatısına gönderme yapıldığı için telmihtir." },
    { q: "“Kafdağı'nın ardındaki Simurg'u aradı.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Telmih", "Kinaye", "İntak", "Tezat"], c: 0, e: "Simurg ve Kafdağı anlatısına gönderme yapıldığı için telmihtir." }
  ],
  [
    { q: "“Yaz geldi; artık şu mektubu da yaz.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Tevriye", "İstiare", "Telmih", "Mecaz-ı mürsel"], c: 0, e: "İlk “yaz” mevsimi, ikincisi yazma eylemini düşündürdüğü için tevriye vardır." },
    { q: "“Bâkî kalan bu kubbede hoş bir sada imiş.” dizesinde “bâkî” sözcüğü hem şairin adını hem kalıcılığı düşündürmektedir. Hangi söz sanatı kullanılmıştır?", a: ["Tevriye", "Kinaye", "Teşbih", "Tariz"], c: 0, e: "“Bâkî” sözcüğünün hem özel ad hem kalıcı anlamı düşündürülerek tevriye yapılmıştır." }
  ],
  [
    { q: "“Onun eli açık, gönlü de zengindi.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Kinaye", "Benzetme", "Konuşturma", "Abartma"], c: 0, e: "“Eli açık” sözü cömertlik anlamını dolaylı biçimde verdiği için kinayedir." },
    { q: "“Bu evde her zaman kapımız açıktır.” cümlesinde misafirperverlik anlatılmaktadır. Hangi söz sanatı kullanılmıştır?", a: ["Kinaye", "Teşhis", "Tevriye", "İstiare"], c: 0, e: "Kapının açık olması hem gerçek hem misafirperverlik anlamını düşündürdüğü için kinayedir." }
  ],
  [
    { q: "“Gökyüzünde ay, yıldızlar ve gezegenler parlıyordu.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Tenasüp", "Tezat", "Tariz", "Teşbih"], c: 0, e: "Birbiriyle ilişkili gök cisimleri birlikte anıldığı için tenasüptür." },
    { q: "“Kılıcını kuşandı, zırhını giydi ve kalkanını aldı.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Tenasüp", "Teşhis", "Telmih", "Hüsnütalil"], c: 0, e: "Savaşla ilgili kavramlar bir arada kullanıldığı için tenasüptür." }
  ],
  [
    { q: "“Bir adımda dünyanın öbür ucuna vardı.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Mübalağa", "Teşhis", "İntak", "Tevriye"], c: 0, e: "Bir adımda dünyanın öbür ucuna varmak gerçek dışı biçimde abartıldığı için mübalağadır." },
    { q: "“Gözyaşları sel oldu, bütün şehri kapladı.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Mübalağa", "Mecaz-ı mürsel", "Kinaye", "Tezat"], c: 0, e: "Gözyaşının sel olup şehri kaplaması abartıldığı için mübalağadır." }
  ],
  [
    { q: "“Bilim, karanlıkta yolumuzu aydınlatan bir meşaledir.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["İstiare", "Teşhis", "Kinaye", "Tevriye"], c: 0, e: "Bilim meşaleye benzetilmiş, benzetmenin bir unsuru söylenmediği için istiare yapılmıştır." },
    { q: "“Umut, fırtınalı denizde yol alan bir yelkendir.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["İstiare", "Mecaz-ı mürsel", "Teşhis", "Tezat"], c: 0, e: "Umut yelkene benzetilerek istiare yapılmıştır." }
  ],
  [
    { q: "“Bir yanım yaşama sevinci, bir yanım ölüm korkusuydu.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Tezat", "Tenasüp", "Teşbih", "Tariz"], c: 0, e: "Karşıt anlamlı yaşama ve ölüm kavramları birlikte kullanıldığı için tezattır." },
    { q: "“Gündüz güler yüzünü gösterdi, gece kara örtüsünü serdi.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Tezat", "İntak", "İstiare", "Kinaye"], c: 0, e: "Gündüz ve gece karşıtlığı birlikte verildiği için tezattır." }
  ],
  [
    { q: "“Bütün sınıf, gezi için erkenden okul bahçesinde toplandı.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Mecaz-ı mürsel", "İstiare", "Teşhis", "Tevriye"], c: 0, e: "“Sınıf” sözcüğü sınıftaki öğrenciler anlamında kullanıldığı için mecaz-ı mürseldir." },
    { q: "“Ankara, yeni kararını bu sabah açıkladı.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Mecaz-ı mürsel", "Teşbih", "Teşhis", "Tenasüp"], c: 0, e: "“Ankara” sözcüğü devlet yönetimi anlamında kullanıldığı için mecaz-ı mürseldir." }
  ],
  [
    { q: "“Mum dibine ışık vermez; insan da en yakınına bazen fayda sağlayamaz.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["İrsal-i mesel", "Telmih", "Tariz", "Kinaye"], c: 0, e: "Düşünce bir atasözüyle desteklendiği için irsal-i meseldir." },
    { q: "“Dost acı söyler; bu yüzden eleştirisini dikkatle dinlemelisin.” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["İrsal-i mesel", "Mübalağa", "Tevriye", "Teşhis"], c: 0, e: "Düşünceyi desteklemek için atasözü kullanıldığı için irsal-i meseldir." }
  ],
  [
    { q: "“Ne kadar da çalışkansın; bugün yine bütün gün uyudun!” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Tariz", "Teşbih", "Tenasüp", "Hüsnütalil"], c: 0, e: "Övgü gibi görünen sözle gizli bir eleştiri yapıldığı için tarizdir." },
    { q: "“Harika bir zamanlama; tam da tren hareket ettikten sonra geldin!” cümlesinde hangi söz sanatı kullanılmıştır?", a: ["Tariz", "İntak", "Mecaz-ı mürsel", "Tezat"], c: 0, e: "Övgü görünümündeki sözle karşısındakine ince bir eleştiri yöneltildiği için tarizdir." }
  ]
];

let state = {
  coins: 0,
  level: 0,
  question: 0,
  score: 0,
  lives: 3,
  joker: 2,
  answered: false,
  mode: "single",
  turn: 0,
  playerScores: [0, 0],
  treasure: JSON.parse(localStorage.getItem("sozTreasure") || "[false,false,false,false,false]"),
  cardProgress: JSON.parse(localStorage.getItem("sozCardProgress") || "{}")
};

function shuffle(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function shuffleAnswers(question) {
  const answers = shuffle(question.a.map((answer, index) => ({ answer, correct: index === question.c })));
  return {
    ...question,
    a: answers.map(item => item.answer),
    c: answers.findIndex(item => item.correct)
  };
}

const questionSceneLeads = [
  "Kâşif, fısıltılı ormandaki eski işaretleri incelerken yol defterine şu cümleyi yazdı:",
  "Mağaranın duvarındaki gizli yazıyı çözen maceracı, arkadaşlarına şu cümleyi okudu:",
  "Gölge köprünün ortasında duran rehber, aşağıdaki vadiyi göstererek şu cümleyi kurdu:",
  "Eski tapınağın taş kapısındaki bilmeceyi inceleyen yolcu, bulduğu cümleyi yüksek sesle okudu:",
  "Altın sandığa ulaşan ekip, son ipucunu tartışırken bu cümle üzerinde durdu:"
];

function prepareQuestion(question, levelIndex) {
  const prompt = question.q.length < 160
    ? `${questionSceneLeads[levelIndex]} ${question.q}`
    : question.q;
  return shuffleAnswers({ ...question, q: prompt });
}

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

function celebrate(originElement) {
  if (!originElement) return;
  const rect = originElement.getBoundingClientRect();
  const colors = ["#dba84d", "#4c9575", "#be7048", "#6b5d95", "#f2cf7b"];
  for (let i = 0; i < 16; i++) {
    const particle = document.createElement("div");
    particle.className = "celebration-particle";
    particle.style.left = `${rect.left + rect.width / 2}px`;
    particle.style.top = `${rect.top + rect.height / 2}px`;
    particle.style.background = colors[i % colors.length];
    particle.style.setProperty("--dx", `${(Math.random() - .5) * 170}px`);
    particle.style.setProperty("--dy", `${-35 - Math.random() * 130}px`);
    particle.style.setProperty("--spin", `${Math.round((Math.random() - .5) * 540)}deg`);
    particle.style.animationDelay = `${(i % 4) * 25}ms`;
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 1100);
  }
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
  document.body.classList.remove("game-world", "world-scene-0", "world-scene-1", "world-scene-2", "world-scene-3", "world-scene-4");
  saveState();
  const opened = state.treasure.filter(Boolean).length;

  app.innerHTML = `
    <section class="hero treasure-home">
      <div class="hero-copy-wrap">
        <div class="eyebrow">Kayıp sözler haritası</div>
        <h1>Söz <em>Avcıları</em></h1>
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
        <div class="map-stamp">KAYIP<br>ADA</div>
        <svg class="map-art" viewBox="0 0 420 420">
          <path class="map-mountain" d="M25 168 86 82l42 48 53-75 62 91 47-52 90 91-1 116H25Z"/>
          <path class="map-sandbar" d="M32 281c53-45 100-23 141-49s88-52 137-28 69 37 84 80c-42 31-87 55-147 47-67-9-124 18-215-5Z"/>
          <path class="map-river" d="M83 115c42 32 11 67 54 94s74 9 77 54 35 55 74 75"/>
          <path class="map-trail" d="M55 278c46-39 72-37 117-43s82-44 105-73 52-45 80-31"/>
          <g class="map-palm-svg"><path d="M333 332v-55m0 9c-21-26-26-5-26-5m26 5c20-27 26-7 26-7m-26 7c-5-30 12-29 12-29m-12 29c-27-15-33 3-33 3"/><path d="M325 278c-22-20-35-9-35-9m43 2c10-25 29-19 29-19"/></g>
        </svg>
        <div class="map-stop stop-one">1</div>
        <div class="map-stop stop-two">2</div>
        <div class="map-stop stop-three">3</div>
        <div class="map-stop stop-four">4</div>
        <div class="map-stop stop-five">✦</div>
        <div class="chest"><div class="chest-lid"></div><div class="chest-lock">◆</div></div>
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
  state.joker = 2;
  state.roundQuestions = levels.map((level, index) => shuffle(level).slice(0, 4).map(question => prepareQuestion(question, index)));

  openModal(`
    <div class="eyebrow">${mode === "single" ? "Tek maceracı" : "İki maceracı"}</div>
    <h2>Harita açılıyor</h2>
    <p>Beş bölgeyi geç, her doğru cevapla hazineye yaklaş.</p>
    <div class="modal-rule"><span>1</span><div><strong>5 gizli bölge</strong><small>Her bölgede dört kapsamlı soru vardır.</small></div></div>
    <div class="modal-rule"><span>✂</span><div><strong>İki joker hakkı</strong><small>Tüm macera boyunca toplam iki kez kullanabilirsin.</small></div></div>
    <div class="modal-rule"><span>◆</span><div><strong>Hazine anahtarı</strong><small>Doğru cevaplar 20 puan kazandırır.</small></div></div>
    <button class="primary-button" id="startGame" style="width:100%;margin-top:18px">Macera Başlasın</button>
  `);
  document.getElementById("startGame").addEventListener("click", () => {
    closeModal();
    renderQuestion();
  });
}

function renderQuestion() {
  document.body.classList.remove("world-scene-0", "world-scene-1", "world-scene-2", "world-scene-3", "world-scene-4");
  document.body.classList.add("game-world", `world-scene-${state.level}`);
  const question = state.roundQuestions[state.level][state.question];
  const playerName = state.mode === "two" ? `Maceracı ${state.turn + 1}` : "Tek Maceracı";
  const progress = ((state.question + 1) / 4) * 100;
  const scenes = [
    ["🌿", "Fısıltılı Orman", "Eski patikada ilk izleri takip et."],
    ["🪨", "Gizli Mağara", "Taş duvarlardaki işaretleri çöz."],
    ["🌉", "Gölge Köprü", "Uçurumun üzerindeki geçidi aş."],
    ["🏛️", "Eski Tapınak", "Tapınağın kapısını açacak ipuçlarını bul."],
    ["💎", "Altın Sandık", "Son bilmeceleri çöz ve hazineye ulaş."]
  ][state.level];

  app.innerHTML = `
    <section class="game-layout">
      <div class="section-title">
        <div><div class="eyebrow">Bölge ${state.level + 1}</div><h2>${["Orman İzi","Gizli Mağara","Gölge Köprü","Eski Tapınak","Altın Sandık"][state.level]}</h2></div>
        <button class="back-button" id="gameHome">← Harita</button>
      </div>
      <div class="adventure-scene scene-${state.level}">
        <span class="scene-landscape" aria-hidden="true"></span>
        <span class="scene-glint" aria-hidden="true"></span>
        <span class="scene-icon">${scenes[0]}</span>
        <span class="scene-copy"><strong>${scenes[1]}</strong><small>${scenes[2]}</small></span>
        <span class="scene-stamp">${state.level + 1} / 5</span>
      </div>
      <div class="game-header">
        <div class="level-badge"><div><strong>${state.question + 1}</strong>/4</div></div>
        <div>
          <div class="progress-label"><span>${playerName}</span><strong>${state.mode === "two" ? `${state.playerScores[state.turn]} puan` : `${state.score} puan`}</strong></div>
          <div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div>
        </div>
        <button class="joker-button" id="jokerButton" ${state.joker ? "" : "disabled"}>✂ İki şık sil <b>${state.joker}/2</b></button>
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
        ${state.mode === "two" ? `<div class="game-stat">M1 <strong>${state.playerScores[0]}</strong> — <strong>${state.playerScores[1]}</strong> M2</div>` : `<div class="game-stat">Macera jokeri <strong id="jokerCount">${state.joker}/2</strong></div>`}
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
  const question = state.roundQuestions[state.level][state.question];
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
  document.getElementById("jokerButton").innerHTML = `✂ İki şık sil <b>${state.joker}/2</b>`;
  const jokerCount = document.getElementById("jokerCount");
  if (jokerCount) jokerCount.textContent = `${state.joker}/2`;
}

function answerQuestion(index) {
  if (state.answered) return;
  state.answered = true;
  const question = state.roundQuestions[state.level][state.question];
  const buttons = [...document.querySelectorAll(".answer")];
  buttons[question.c].classList.add("correct");

  if (index === question.c) {
    state.score += 20;
    state.coins += 20;
    if (state.mode === "two") state.playerScores[state.turn] += 20;
    celebrate(buttons[question.c]);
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
  document.body.classList.add("game-world", `world-scene-${state.level}`);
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
    celebrate(document.querySelector(".big-chest"));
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
      renderQuestion();
    }
  });
}

function renderCards() {
  document.body.classList.remove("game-world", "world-scene-0", "world-scene-1", "world-scene-2", "world-scene-3", "world-scene-4");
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
        celebrate(buttons[question.c]);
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
