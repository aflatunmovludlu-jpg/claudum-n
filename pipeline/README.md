# Gündəlik psixologiya videoları — iş axını

Hər gecə avtomatik hazırlanan 9:16 qısa videolar (Reels/TikTok/Shorts) üçün alətlər.

## Üslub (istifadəçinin referans videolarından)
- Tünd göy/qara fon, vinyetka, yuxarıdan spot işıq.
- Sadə düz (flat) 2D personajlar: ağ yumru baş, nöqtə gözlər, kostyum; səhnəyə görə üz ifadəsi.
- Altyazı ekranın aşağı-orta hissəsində, **böyük hərflərlə, qalın (Montserrat 900)**, 2–3 söz qrupları.
  Deyilmiş söz ağ, hələ deyilməmiş söz boz; açar sözlər **sarı** (müsbət/əsas anlayış) və **qırmızı** (təhlükə/mənfi).
- Səhnənin yuxarı hissəsində qısa başlıq "tag"ları (rəngli lövhə üzərində yazı), personajlar, ikonlar.
- Hər 2–6 saniyədə səhnə dəyişir, yüngül kamera zoom-u, keçiddə whoosh, elementlər çıxanda pop səsi.
- Psixologiya / fəlsəfə / insan davranışı mövzuları; ilk cümlə güclü "hook" olmalıdır
  (tanış bir inancı sındıran sual və ya paradoks). Sonda düşündürücü nəticə.

## Texniki tələblər
- 1080×1920, 30 fps, maksimum ~80 saniyə.
- Səsləndirmə: ElevenLabs (`eleven_v4`). Səsləri növbələ (bir gün kişi, bir gün qadın):
  - Kişi: Ruslan `Nixt8tE3wPMyiOvLshXG` (kinematik), Abbas `IVMbfLv3KqUc4qDj6Yif`, Arif `ZQJv3hwvRAIC7fvWZ1Qr`
  - Qadın: Amalya `DZaip8UahF0Qri1FxU8M`, Leyla `BSUWh3WMOo1ZcNYKH87p`
- Azərbaycan dilində ~150–165 söz ≈ 60–75 san. Çox uzun çıxarsa `prep_audio.py` ilə pauzaları qısalt və tempi ≤1.06 et.
- SFX: `sfx/` (myinstants.com-dan). pixabay.com bu mühitdən Cloudflare-ə görə 403 verir — əlçatan olsa, oradan da götür.

## Addımlar
1. Mövzu seç (`../output/topics.md`-də əvvəlkilərə bax, təkrarlama), ssenari yaz.
2. ElevenLabs TTS → mp3 + söz zamanlamaları (TTS cavabında `words` gəlməsə, `creative_attach_reference_file` + `creative_transcribe_audio` ilə al).
3. `python3 prep_audio.py voice.mp3 words.json 0.35 1.0 vo.wav words_out.json [fixes.json]`
4. Səhnə faylı yaz (nümunə: `examples/mehbus_dilemmasi_p1.js`) — `window.PART_FN = (at, words) => ({scenes, KW, duration})`.
   Zamanlamanı rəqəmlə yox, sözə bağla: `at('məhbus')` həmin sözün başlama anını, `at('bu', 3)` 3-cü təkrarını qaytarır
   (kiçik hərf, durğu işarələri nəzərə alınmır). Belə olduqda səs yenidən yaradılanda səhnələr özü uyğunlaşır.
   Nümunə söz/SFX faylları: `examples/data/`.
   Primitivlər `engine.js`-dədir: `person`, `tag`, `bubble`, `thought`, `heart`, `bars`, `portrait`, `wolf`, `monitor`, `trophy`, `bat`, `check`, `cross`, `txt` və s.
5. Yoxlama kadrları: `node render.js scenes.js words_out.json stills /tmp/x 1 5 10 ...`
6. Video: `node render.js scenes.js words_out.json video silent.mp4`
7. Səs miksi: `python3 mix.py vo.wav cues.json <dur> mix.wav`
8. Birləşdir: `ffmpeg -i silent.mp4 -i mix.wav -c:v copy -c:a aac -b:a 192k -af loudnorm=I=-14:TP=-1.5 -shortest ../output/<mövzu>.mp4`
9. `../output/topics.md`-ə əlavə et, commit + push.
