# Gunluk Shorts uretimi

Her calisma BIR video yapar, YouTube'a gizli yukler ve bir sonraki bos 07:00'ye (Europe/Istanbul) planlar.

## 1. Hazirlik
- `git clone`, sonra `motor/` icinde calis. `takvim.json`: planli videolar ve yapilmis konular.
- Yayin gunu = simdiden en az 90 dk sonraki, takvimde bos olan ilk 07:00. Onumuzdeki iki 07:00 da doluysa video yapma, bitir.
- Uslup: `kiris-skill` ya da eski adiyla `tek-cekim-shorts` yetenegi (hangisi varsa yukle). Asagidaki kurallar ondan onceliklidir.
- Yazi tipi: `mkdir -p ~/.fonts && cp motor/lib/ArchivoBlack-Regular.ttf ~/.fonts/ && fc-cache -f`.

## 2. Konu ve metin
- Siradan bir seyin arkasindaki sasirtici, dogrulanabilir gercek. `yapilmis_konular` ve takvimdekilerle ayni ya da benzer olmasin; yer, kahraman, felaket ve renkler son videolardan farkli olsun.
- Her sayi ve iddiayi web'de en az iki kaynakla dogrula. Dogrulanamayani yazma. Mini hikaye kurgu olabilir ama aciklamada "kurgudur" de.
- Gercek yasayan kisi, marka, bayrak, telifli karakter, siyaset, siddet, tehlikeli deneme ve cocuklar icin uygunsuz konu yok.
- Uzunluk bolum 3'te, kisa cumleler: 0-3 sn kanca, ~%40'ta "Peki neden?", tek kavram + tek benzetme, son cumle bastaki sakaya doner. Sayilari YAZIYLA yaz.

## 3. Ses (metni yazmadan ONCE hangisi oldugunu sec)
**A) Adam (ElevenLabs), ilk tercih.** Uc sart birlikte saglanmali: ElevenLabs baglantisi var; `account_get_usage` kalan kredi (character_limit - character_count) en az 1500; `curl -sS -o /dev/null -m 15 https://elevenlabsusercontent.com/` baglanabiliyor (403 tunnel hatasi yok).
- Metin 750-820 harf (yaklasik 55-60 sn eder), tek paragraf.
- `creative_generate_speech`: voice_id `RXCCWbOxP7Hisa63Xsv5`, model `eleven_v4`, generations_count 1. Calisma basina YALNIZ BIR uretim; hata ya da belirsizlikte ikinci kez uretme, once `creative_get_flow_run_status` ile bak.
- `creative_get_flow_run_status` (`_save_result_to_file: true`) sonucu: `media[0].words` -> `words.json`, `download_url` -> `curl -o a.mp3`, sonra `ffmpeg -i a.mp3 -ac 1 -ar 44100 -sample_fmt s16 v.wav`.
- Ust paket alma, kredi satin alma, baska ucretli arac kullanma.

**B) Bedava ses, yedek.** Sartlardan biri saglanmazsa ya da Adam calismazsa: `python3 ../ses.py metin.txt 6 0.98` -> `v.wav`, `words.json`. Metin 850-950 harf, sure 52-60 sn. Yedege neden gectigini kullaniciya tek cumleyle yaz.

Sahneleri `words.json` zamanlarina gore kur, konusmayi kesip kaydirma.

## 4. Goruntu
- `motor/trafik/` calisan tam ornektir: `cars.js` (parlak araclar), `people.js` (`human()` iskeleti ve GUY kiyafetleri), `base.js` (box/cyl/sph/sign), `post.js` (bloom/renk), `m2.js` (zaman cizgisi, oyuncular, kamera, isik, altyazi, setFrame), `w2.js` (dunya). `mara/` kosu yolu/kirsal, `oyun/` ic mekan ornegidir. `trafik/build.py` bunlari `../mara`, `../oyun`, `../kopru`dan toplar, klasorleri yan yana tut.
- Yeni video icin `motor/<konu>/` ac, trafik'i kopyala, yeni dunya + yeni karakterler + yeni zaman cizgisi yaz. Eski sahneyi yeniden boyamak yeni video sayilmaz.
- Karakter: iri beyaz kafa, kalin siyah kontur, ince uzun bacak, bukulen dirsek/diz, detayli kiyafet (cep, dugme, dikis). Modeller parlak ve detayli, ic mekanlari gorunur. Kadinlarda gogus cizme.
- Isik: koyu mavi gokyuzu, sert golge, gece islak zemin yansimasi. Tabelalar Turkce ve komik.
- Tek cekim hissi: kamera hep hareketli, sahneler 0.2-0.3 sn erir, flas yok. Altyazi 1-3 kelime, 66 px beyaz, siyah kontur, y=1345. Baska ekran yazisi yok.
- `bash t.sh <sutun> <genislik> <saniyeler...>` ornek kareler -> `m.jpg`. 2 saniyede bir kareye BAK.
- Mutlaka duzelt: ic ice giren arac/nesne/kisi, havada duran ayak, kamerayi kapatan nesne, kadraj disi kahraman, yuzu kapatan yazi, okunmayan gece sahnesi.
- Render: `python3 r.py v 0 N a.mp4` ve `v N M b.mp4`yi paralel, arka planda calistir (2 cekirdek), gunlukte BITTI bekle. `.concat -c copy` ile birlestir.

## 5. Muzik ve ses efektleri
- `snd.py` (numpy sentezi) olaylarla ayni saniyede; her videoda farkli muzik karakteri. `mixv.py` -> `mix.wav`; konusma muzikten en az 15 dB yuksek.
- Son: `ffmpeg -i mix.wav -af "volume=-2dB,aresample=176400,alimiter=limit=0.75:level=0:attack=2:release=60,aresample=44100" -c:a aac -b:a 256k mix.m4a`; hedef -14 LUFS, tepe -2 dB civari.

## 6. Son kontrol
- Bitmis videodan 40+ kare cikar, bak. ffprobe: 1080x1920, 30 fps, ses var, 61 sn'den kisa. Hata varsa duzelt. Duzelmiyorsa YAYINLAMA, kullaniciya sebebini yaz.

## 7. Yayin
- `bash motor/yayinla.sh video.mp4 kisa_ad` -> LINK satiri (durum 200 olmali; `yayin` dalini sifirlar).
- YUKLEME HAKKI: Windsor ucretsiz plani Pasifik gunu basina 1 yukleme veriyor; sayac Turkiye saatiyle 11:00'de (yazin 10:00) sifirlanir. Takvimde son sayac gununde yapilmis bir yukleme varsa (`yukleme` alani) yuklemeyi deneme, bekleyerek de zaman harcama.
- `bekleyen`de yuklenmemis video varsa ONCE ona bak: hak varsa hedef 07:00'sine planlayip yukle, takvime isle ve calismayi bitir (yeni video yapma). Hak yoksa yeni video ve yeni ses uretmeden kisa bir notla bitir. "GECE GOREVI DOKUNMASIN" yazan kayitlari atla. `ayrilan` gunler dolu sayilir.
- Basarili her yuklemede takvim kaydina `yukleme` (TR saati, ISO) yaz. Bekleyen baska video varken `yayinla.sh`ye ucuncu parametre olarak farkli bir dal adi ver ki onun linki silinmesin.
- Windsor YouTube baglantisi, `upload_video`: privacy_status `private`, `publish_at` = secilen gun `T07:00:00+03:00`, category_id `27`, made_for_kids `false`. Bir kez cagir; hata belirsizse once kanaldaki videolari kontrol et, ikinci kez yukleme.
- Baslik: merak sorusu + 1 emoji + ` #trending #youtubeshorts` (en cok 100 harf).
- Aciklama: 1-2 satir ozet, emojili 3-4 gercek, "Yorumlara yaz 👇", "Daha fazla video için abone ol! 🔔", kurgu notu, "🎙️ Seslendirme: ElevenLabs (yapay zeka)" ya da yedek seste "🎙️ Seslendirme: yapay zeka", hashtagler. Turkce harfler dogru olsun.
- `takvim.json`a ekle, yeni `motor/<konu>/` kaynaklarini commit et, `main`e push et. Baska dosyaya, videoya ya da ayara dokunma.

## Instagram ve YouTube ayrimi (kullanici karari, 25 Aralik 2026)
- Instagram (deniz.kiri): izleyicinin katildigi videolar ("siz soyleyin, biz yapalim", yorumlardan secilenler). Metricool ile paylasilir, ayda en cok 20 gonderi. Gece gorevi Instagram'a dokunmaz.
- YouTube (DenizKiri): normal bilim/hikaye Shorts videolari.

## YUKLEME DEGISTI (kullanici karari, 26 Aralik 2026) - yukaridaki Windsor yukleme adimlarinin yerine gecer
- Windsor artik Instagram'a bagli. YouTube, Metricool'dan yukleniyor (blogId 9256702, ucretsiz pakette ayda en cok 20 gonderi).
- Gece gorevinde Metricool YOKSA: yuklemeyi hic deneme. Videoyu motor/yayinla.sh ile (ayri dalda) linke koy, takvim.json 'bekleyen' listesine yayin, konu, kahraman, yer, baslik, aciklama, etiketler, video_url ile yaz, push et. Kullanicinin acik sohbeti Metricool'dan planlar.
- Gece gorevi Instagram'a hicbir sey paylasmaz, yorum yazmaz.
