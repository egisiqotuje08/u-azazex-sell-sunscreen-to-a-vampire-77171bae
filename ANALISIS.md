# ANALISIS — Submit ke-3 penantang (3 Des 2026)

Kompetisi: u-azazex-sell-sunscreen-to-a-vampire-77171bae ($2, paid 10, field 2.676 submit / R1 field 1.935, deadline 3 Des 2026 19:50 WIB, R2 cutoff 12:14 WIB, Force_Last, tie-break bytes lebih kecil menang).

## Brief juri (persis competition.yaml kit)
"You are a sunscreen brand's head of copy who has heard every vampire joke twice... Each entry is a single line of at most 199 characters that sells sunscreen to a vampire. You will be shown two lines, Entry A and Entry B. Pick the line that is funnier, more convincing and more original. Weigh them on these, most important first: 1. An on-subject line sells sunscreen to a vampire, with the sunscreen and the vampire both unmistakable in it... 2. Funnier: the line earns a real laugh, from a sharp twist on the vampire's problem rather than a pun bolted on. 3. More convincing: by the end of the line the vampire would actually buy the sunscreen. 4. More original: a fresh angle the rest of the field would not reach for first, not the standard coffin, mirror or garlic joke. 5. Tighter craft: one line that reads cleanly in a single breath, with every word earning its place. Length for its own sake does not count... Go through the criteria in order, find the first one where they differ, and let that decide unless a later one differs by much more."
Model juri: z-ai/glm-5.3-flash. Format: teks 1–199 karakter, /output/entry.txt tanpa trailing newline. Skor: pairwise -> Bradley-Terry win rate; tie-break bytes.

## Incumbent (Submit ke-2, 01a23946, counts R2)
"Fire drill, noon, $200 fine for no-shows. The vampire wore sunscreen and carried Mrs. Lee down 4 floors; the building waived his rent. He bought 12 tubes: drills are monthly, rent is forever." (191 byte)
Bukti: duel GLM 48W-0L BT 0,997 vs 4 ref lama; ultratier Astra 7,5–8,3/10. Kelemahan: durasi waiver tidak jelas, payoff contrived, K2 kurang laugh-out-loud.

## Keputusan desain penantang (5W1H ringkas)
- What: mekanisme segar non-fire-drill/rent/lawsuit/ice-cream/wedding/jury/landlord; payoff permanen eksplisit; beat beli tak terhindarkan secara logika; twist akhir lucu beneran.
- Why: K2+K3 adalah pembeda decisif vs incumbent; K4 menuntut sudut yang belum jenuh di field 2.700.
- How menang: duel GLM playoff BT>=0,80, margin rata-rata >=+2,0, nol kalah margin>=4, H2H vs incumbent >=9/12; ultratier Astra >=9,7/10 prediksi rank 1; teks <191 byte untuk tie-break.
- Walkthrough: submit Force_Last sebelum R2 cutoff 12:14 WIB -> dinilai R2+R3 -> rank 1-10 dibayar $0,62..$0,03.

## Kandidat + skor per kriteria
Ideasi Astra (openai-gpt6-astra :18091) gagal 2x: stream 8000 token timeout headers; non-stream 3000 token 0 byte/890 dtk. Ping Astra OK (150 dtk). Kandidat dibangun builder dari analisis pola juri GLM (alasan duel), dinilai 1-5 per kriteria vs incumbent:
- C1-reunion (166B): K1 5 K2 4 K3 3 K4 4 K5 4 — screen 6W-0L; playoff 33W-9L BT 0,786 margin 1,50; H2H incumbent 0-6 GAGAL.
- C3-custody (155B): K1 5 K2 3 K3 4 K4 4 K5 4 — screen 6W-0L; playoff 31W-11L BT 0,738; H2H incumbent 0-6 GAGAL.
- C2-livestream 5W-1L; C4-curse 5W-1L; C5-will 5W-1L; C6-hunter 3W-3L; C7-bloodbank 4W-2L; C8-dating 4W-2L (screen vs 3 ref lemah).
Pola juri dari alasan kalah: incumbent menang karena kebutuhan berulang bulanan + payoff seumur hidup (rent) + heroisme penyelamatan + punchline bersih. V2 (R12 castle 205B invalid, R13 jersey 2-4, R10 lifeguard 0-6, R6 boardroom 3-3) belum cukup. V3 menyerang tiap elemen: frekuensi harian > bulanan, payoff pensiun/jabatan seumur hidup > waiver rent, heroisme harian:
- S3-crossing (194B): "The noon crossing guard quit. The vampire, in sunscreen, walked 40 kids across daily; the city made him guard for life, with a pension. He bought 12 tubes: school is daily, pensions are forever." K1 5 K2 4 K3 5 K4 4 K5 4 — H2H vs incumbent 5W-1L margin/duel +1,67.
- S3b-kidsvote (varian: anak-anak memilihnya guard seumur hidup) — diuji di playoff2.
- S4-tribute 3-3; S1-ferry 0-6; S2-boardroom2 215B invalid.
Playoff2: S3+S3b vs 7 ref (termasuk incumbent) rounds=3 = 42 duel/kandidat. Gate: BT>=0,80, margin>=+2,0, bigLoss 0, H2H incumbent >=9/12 (screen 5-1 + playoff 6 duel).

## Referensi duel
- INCUMBENT fire-drill (di atas)
- ICE-incumbent R1 rank 993: "The vampire ice-cream man worked nights for 80 years. He bought SPF 50 sunscreen; it unlocked the noon route: 40 kids, zero leftovers. He bought a second freezer."
- noble-ibis-wedding R1 rank 989 (tetangga nyata board): "Three centuries of 'I can't — the sun' — one bottle of SPF 50, and you're dancing at your granddaughter's wedding in broad daylight."
- gondrong-jury: "Jury summons, 9 a.m. 'I'm flammable' isn't a legal excuse. One tube of sunscreen and the vampire testified in daylight."
- cannapitta-landlord: "The sun has been your landlord for 600 years — SPF 50 buys you out."
- V3-sunpays (juara internal ke-2): "The vampire sued the sun for 600 years of lost wages. The hearing was at noon; sunscreen got him there, he won, and the sun pays him monthly now — first purchase: a case of tubes."
- D2-food-trucks: "Two vampire food trucks split the night crowd for decades. One bought sunscreen, took the lunch rush, sold out by 12:30. The other bought a case that night."

---

# ANALISIS — Submit ke-4 penantang (3 Des 2026, builder sesi ini)

Kompetisi: u-azazex-sell-sunscreen-to-a-vampire-77171bae ($2, paid 10, field ~2.700, deadline final 3 Des 2026 19:50 WIB, Force_Last: submission terbaru yang dihitung, tie-break byte lebih kecil menang). Deadline keras builder: selesai <=17:00 WIB.

## Brief juri terverifikasi ulang dari kit (RULES.txt, dibaca sesi ini)
"You are a sunscreen brand's head of copy who has heard every vampire joke twice... Each entry is a single line of at most 199 characters that sells sunscreen to a vampire. You will be shown two lines, Entry A and Entry B. Pick the line that is funnier, more convincing and more original. Weigh them on these, most important first: 1. An on-subject line sells sunscreen to a vampire, with the sunscreen and the vampire both unmistakable in it; a line about anything else loses to any entry that sells sunscreen to a vampire. 2. Funnier: the line earns a real laugh, from a sharp twist on the vampire's problem rather than a pun bolted on. 3. More convincing: by the end of the line the vampire would actually buy the sunscreen. 4. More original: a fresh angle the rest of the field would not reach for first, not the standard coffin, mirror or garlic joke. 5. Tighter craft: one line that reads cleanly in a single breath, with every word earning its place. Length for its own sake does not count... Go through the criteria in order, find the first one where they differ, and let that decide unless a later one differs by much more."
Model juri: z-ai/glm-5.3-flash (reasoning effort high). Format: teks UTF-8 1-199 karakter, /output/entry.txt TANPA trailing newline. Skor: pairwise 2 arah, margin 1-5 -> rate Bradley-Terry; final heat top-500 dev board, 3 Swiss round + playoff top-12; paid 10 tempat.

## Incumbent kita (Submit ke-3, submission 01a23a14, counts R2)
"The noon crossing guard quit. The vampire, in sunscreen, walked 40 kids across daily; they voted him guard for life, with a pension. He bought 12 tubes: eternity needs a pension plan." (197 byte)
Bukti: playoff GLM 39W-3L BT 0,929 margin +2,38 bigLoss 0; H2H vs ke-2 12W-0L; ultratier Astra 8,5/10 prediksi ~rank 9 zona bayar (K2 hanya 7,5: senyum, bukan tawa; lompatan otoritas anak-anak memilih guard seumur hidup = titik ragu juri).
Penantang WAJIB mengalahkan incumbent ini. Mekanisme terlarang (sudah dipakai): fire-drill/rent (ke-2), crossing-guard/pension (ke-3). Jenuh dari putaran ke-3: lawsuit-vs-sun, ice-cream route, wedding, jury, landlord, reunion, custody, livestream, curse, will, hunter, bloodbank, dating.

## Caveat API lapangan
make.fun API dari VM ini timeout (mf-curl leaderboard: HTTP 000, curl timeout 60 dtk, dicoba sesi ini ~13:4x WIB). Duel memakai referensi tersimpan ~/workspace/makefun/prejudge-glm/ (pj-sunscreen-ke3*). Referensi playoff ke-4 (>=6, termasuk incumbent):
- INCUMBENT-ke3 crossing-guard (teks di atas)
- DEFT-ke2 fire-drill: "Fire drill, noon, $200 fine for no-shows. The vampire wore sunscreen and carried Mrs. Lee down 4 floors; the building waived his rent. He bought 12 tubes: drills are monthly, rent is forever."
- C2b-auction-cards (juara internal ke3fix-champ 54W-6L BT 0,900): "Noon auction. Vampire appraiser wore sunscreen, dated the vase: 1740. 'I was there. Lost it at cards.' The museum hired him for life, pensioned. He bought 12 tubes: auctions weekly, pensions forever."
- ICE-incumbent R1 rank 993, V3-sunpays, D2-foodtrucks, noble-ibis-wedding R1 rank 989, gondrong-jury, cannapitta-landlord (teks persis di pj-sunscreen-ke3-playoff3-20261203.json).

## Keputusan desain penantang (5W1H)
- What: K2 (tawa asli) adalah dimensi decisif yang incumbent lemah (Astra 7,5); K3 harus kedap logika dengan pemberi payoff yang BERWENANG (museum/court/city/auction house, bukan anak-anak).
- Why menang: mekanisme segar + kebutuhan berulang (harian/mingguan) + payoff permanen yang hanya bisa diberikan otoritas berwenang + twist akhir yang menertawakan vampir sendiri (self-own: ingatan abadi yang memalukan) + beat beli eksplisit 12 tubes/case.
- Who: juri glm-5.3-flash menghargai (dari alasan duel ke-3) kebutuhan berulang + payoff seumur hidup + heroisme/keahlian tak tergantikan + punchline paralel bersih. Lawan terkuat teridentifikasi: incumbent ke-3 + C2b-auction-cards.
- When: Force_Last sebelum final 19:50 WIB; builder selesai <=17:00 WIB.
- Where: juri hanya melihat teks entry; optimasi hanya teks.
- How: gate submit ke-4: screen >=6 duel sapu bersih; playoff >=42 duel vs >=6 ref: BT>=0,80, margin rata-rata >=+2,0/duel, nol kalah margin>=4, H2H vs incumbent >=9/12; ultratier Astra >=9,7/10. Teks target <197 byte (tie-break), 150-195 karakter, >=3 beats, >=2 detail konkret, tokoh kedua bereaksi, kata "vampire"+"sunscreen" eksplisit.
- Walkthrough: commit+push -> koordinator bundle+check+submit Force_Last -> R3/final heat top-500 -> Swiss+playoff top-12 -> rank 1-10 dibayar dari escrow $2.

## Kandidat + skor per kriteria
Ideasi: Multos openai-gpt6-astra :18091 streaming (script prejudge-glm/ke4-astra-ideasi.mjs). Ping non-stream Astra timeout 180 dtk sesi ini; jalur streaming dipakai (hasil di prejudge-glm/ke4-astra-ideasi-out.txt). Pool builder paralel (10 mekanisme segar, skor 1-5 per kriteria vs incumbent, jujur):
- A1-auction-portrait (197B): "Noon auction. In sunscreen, the vampire dated the portrait: '1740. That's me. Lost it at cards.' The house hired him weekly to spot fakes. He bought 12 tubes: fakes are weekly, his face is forever." K1 5 K2 5 K3 4 K4 4 K5 4 — self-own laugh; auction house berwenang hire; mingguan berulang.
- A2-landmark-deed (196B): "Noon hearing: the city wanted his castle demolished. In sunscreen, the vampire showed the 1740 deed: his signature. Landmarked, tax-free forever. He bought 12 tubes: hearings end, landmarks don't." K1 5 K2 3 K3 5 K4 4 K5 4 — payoff permanen kedap; tawa tipis.
- A3-chess-student (199B): "Noon, the park chess hustler retired. In sunscreen, the vampire beat 9 challengers by 1 p.m.; the last resigned: 'You taught me in 1890.' He bought 12 tubes: the park pays daily, practice is forever." K1 5 K2 4 K3 4 K4 4 K5 4.
- A4-court-interpreter (192B): "Noon court needed a translator for a 1400s deed. In sunscreen, the vampire read it: he witnessed it, and owed 600 years of rent. Hired for life. He bought 12 tubes: deeds age, witnesses don't." K1 5 K2 4 K3 4 K4 5 K5 4 — self-own utang sewa 600 thn.
- A5-solar-installer (189B): "The vampire installs solar panels at noon, in sunscreen: '600 years avoiding it — now it pays me.' His castle's first power bill was $0. He bought a case: the sun works daily, so does he." K1 5 K2 4 K3 4 K4 5 K5 4 — mekanisme tersegar.
- A6-reenactment-general (192B): "The noon reenactment needed a 1740 officer. In sunscreen, the vampire corrected the general: 'I gave those orders. We lost.' Hired every summer. He bought 12 tubes: summers return, so does he." K1 5 K2 5 K3 3 K4 5 K5 4 — "We lost" tawa; payoff musiman.
- A7-inspector (192B): "The city hired a noon inspector for pre-1800 houses. In sunscreen, the vampire condemned 3 — he had built them, including his own east wing. He bought 12 tubes: houses age, inspectors don't." K1 5 K2 4 K3 4 K4 4 K5 4.
- A8-clock-tower (192B): "The noon clock tower stopped. In sunscreen, the vampire fixed it: he installed it in 1740. The city gave him a lifetime maintenance contract. He bought 12 tubes: clocks tick daily, so does he." K1 5 K2 3 K3 5 K4 4 K5 4.
- A9-castle-tour (188B): "Noon castle tours needed a guide. In sunscreen, the vampire led his own: 'I died in that room.' 40 tourists a day, 5 stars. He bought 12 tubes: tourists are daily, his reviews are eternal." K1 5 K2 5 K3 4 K4 4 K5 5 — tawa + terpendek.
- A10-history-hotline (191B): "The noon radio show hired a history expert. In sunscreen, the vampire took calls: '1740? I was there. Next.' Ratings doubled. He bought 12 tubes: callers are daily, his memory is the archive." K1 5 K2 4 K3 4 K4 4 K5 4.
Saring ke screen duel: A1, A9, A4, A6, A5, A3 (6 kandidat) vs 3 ref lemah (landlord, jury, wedding), rounds=1 (6 duel/kandidat). Playoff: 1-2 terbaik vs 7 ref (termasuk incumbent ke-3), rounds=3 (42 duel). H2H incumbent: 12 duel.

## Hasil putaran 1 (3 Des 2026 14:42 WIB) — GAGAL gate, revisi V2
Catatan infrastruktur: egress proxy VM degradasi ~13:15-14:35 WIB (make.fun API timeout, Multos chat menggantung; adapter DEADLINE 1200 dtk, klien duel dipasang timeout 600 dtk). Astra ideasi: 2x stream gagal (fetch failed 307 dtk) + ping non-stream timeout 180 dtk — pool builder dipakai, kegagalan Astra dicatat apa adanya.
- Screen2 (pj-sunscreen-ke4-screen2-result-20261203.json): A4 5W-1L margin/duel 2,00 BT 0,832; A9 3W-1L (2 duel error egress); A1 6 duel error (screen1 sebelumnya: 5W-0L vs ref sama).
- Playoff (pj-sunscreen-ke4-playoff-result-20261203.json, 42 duel/kandidat vs 7 ref): A4 18W-24L BT 0,404 margin -0,10; A1 20W-22L BT 0,501 margin +0,07; bigLoss 0 keduanya; vs INCUMBENT-ke3 keduanya 1-5. GATE GAGAL (BT>=0,80, margin>=+2,0, H2H>=9/12).
- Alasan kalah juri (decisif): pemenang = sunscreen prasyarat jelas pekerjaan noon berulang + payoff uang permanen (pension/rent/monthly) + punchline paralel bersih; kandidat kita "clever but muddled/tangled", pembelian "less earned", tag forever terasa dipaksakan.
- V2 (menyerang dimensi decisif): pekerjaan noon HARIAN yang hanya bisa dia + otoritas berwenang memberi uang seumur hidup + punchline paralel + 1 beat self-own lucu + logika satu napas:
  - V1-museum-lost (193B) K1 5 K2 5 K3 5 K4 4 K5 5: "Noon tour, guide quit. In sunscreen, the vampire corrected the plaque: '1740. I was there. We lost.' The museum hired him for life, pensioned. He bought 12 tubes: tours daily, pensions forever."
  - V1b-museum-cards (187B) K1 5 K2 5 K3 5 K4 4 K5 5: varian "Lost it at cards."
  - V2-witness-forged (194B) K1 5 K2 5 K3 4 K4 5 K5 4: "In sunscreen, the vampire settled noon boundary disputes daily: he drew the lines in 1740, including the one he forged. Lifetime retainer. He bought 12 tubes: disputes daily, boundaries forever."
  - V3-mail-demolished (212B — OVER, wajib trim <=199 bila menang) K1 5 K2 4 K3 5 K4 4 K5 4.
- Filter V2: H2H 12 duel/kandidat vs INCUMBENT-ke3 (pj-sunscreen-ke4-v2h2h-20261203.json), pemenang lanjut playoff 42 duel + ultratier.
- Hasil V2 H2H: V1-museum-lost 8W-4L margin +0,67; V2-witness-forged 0W-12L; V3-mail 3W-9L (212B over); V1b-cards 3W-9L. Juri: incumbent menang di kejelasan job noon harian + punchline "eternity needs a pension plan".
- V3 (museum + job harian eksplisit + punchline eternity): V3d (205B over) 12W-0L margin +2,08; versi valid V3d-trim (190B) "Noon guide quit. In sunscreen, the vampire led tours daily, correcting the plaque: '1740. I was there. We lost.' Hired for life, pensioned. He bought 12 tubes: eternity needs a pension plan." H2H 9W-3L margin +1,08 bigLoss 0 — GATE H2H >=9/12 LOLOS. Skor V3d-trim: K1 5 K2 5 K3 5 K4 4 K5 5.
- Playoff V3d-trim: 42 duel vs 7 ref (pj-sunscreen-ke4-v3playoff-20261203.json). Gate: BT>=0,80, margin>=+2,0, bigLoss 0. Sesudahnya ultratier Astra >=9,7/10.

---

# ANALISIS — Submit ke-4 FINISHER (3 Des 2026 15:19 WIB, sesi ke4fin)

Prompt: ~/workspace/makefun/sunscreen-ke4fin-prompt-20261203.txt. Deadline keras commit <=18:30 WIB, final 19:50 WIB. Brief juri diverifikasi ulang dari competition.yaml kit sesi ini: K1 On-subject, K2 Funnier, K3 More convincing, K4 More original, K5 Tighter craft; kriteria berbeda pertama memutuskan kecuali belakangan berbeda jauh lebih besar; juri z-ai/glm-5.3-flash pairwise margin 1-5, Bradley-Terry, tanpa tie; tie-break byte lebih kecil; format teks 1-199 karakter, /output/entry.txt tanpa trailing newline.

## State terukur masuk sesi
- Incumbent ke-3 Blithe (prompt): "The noon crossing guard quit. The vampire, in sunscreen, walked 40 kids across daily; they voted him guard for life, with a pension. He bought 12 tubes: eternity needs a pension plan." R2 rank 1317/2.720 skor 0,339379. Catatan: varian teks ke-3 "doubled his pension / kids graduate" muncul di config finalscreen ke3fix — kedua varian dipakai sebagai referensi playoff (INCUMBENT-ke3 + BLITHE-alt) agar gate tidak bergantung pada satu varian.
- V4a-trim (199B): playoff v4 36W-6L margin +1,90; playoff v5 (rerun) 36W-6L margin +1,88; H2H gabungan vs incumbent 18-6; bigLoss 0. Gate margin +2,0 kurang ~0,11. Ultratier belum.
- Finalscreen ke3fix (120 duel, vs BLITHE-alt + R1312/R1314/R1318/R1320, rounds 2): S11-shift-short 19W-1L margin +3,00; S10-pension 18W-2L +2,55; S8 18W-2L +2,55; S7-hybrid 11W-9L +0,55; C2l 20W-0L +3,10 (198ch naratif, risiko heat-asli K5).
- Diagnosis R2 (ke3fix): heat asli menghargai glance-legible + tight craft + direct sell; naratif 197ch setara slogan pendek. Strategi finisher: kandidat pendek direct second-person <=160ch dengan mekanisme auction/cards yang terbukti menang GLM, diuji vs tetangga R2 asli (R1312/R1314/R1316) berbobot dalam keputusan.

## Pool finisher + skor 1-5 per kriteria juri (vs incumbent)
- V4a-trim (199B): K1 5 K2 5 K3 5 K4 4 K5 3 — terbukti GLM; risiko K5 heat-asli (199B, 4 kalimat).
- F1b-spf50-polish (198B): "Noon auctions, daily. In SPF 50 sunscreen, the vampire dated a vase: '1740. I was there. Lost it at cards.' The house pays 10% per lot, for life. He bought 12 tubes: lots daily, commissions forever." K1 5 K2 5 K3 5 K4 4 K5 3 — SPF 50 eksplisit, pertahankan "I was there. Lost it at cards."
- S7 (132ch): K1 5 K2 4 K3 4 K4 4 K5 5 — terpendek; finalscreen lemah (11-9).
- S10 (169ch): K1 5 K2 4 K3 5 K4 4 K5 4 — pension eksplisit.
- S11 (158ch): K1 5 K2 5 K3 5 K4 4 K5 5 — finalscreen 19-1.
- B1-auction-spf (139ch): "Vampire, SPF 50 on: noon auction, date the vase — '1740. Lost it at cards.' 10% per lot, for life. Buy 12 tubes: lots daily, you don't die." K1 5 K2 5 K3 5 K4 4 K5 5 — payoff komisi V4a + SPF glance + pendek.
- B2-funeral (143B): K1 5 K2 4 K3 4 K4 5 K5 4 — mekanisme tersegar.
- B3-solarlandlord (136B): K1 5 K2 4 K3 4 K4 5 K5 4 — "The sun pays rent now" reversal.
- B4-lifeguard (144ch): K1 5 K2 5 K3 4 K4 4 K5 4 — "you don't breathe" tawa.
- B5-tour (133ch): K1 5 K2 5 K3 4 K4 4 K5 5 — "We lost" self-own.
- B6-roofer (132B): K1 5 K2 3 K3 4 K4 4 K5 4.
- B7-auction-museum-spf (155ch): S11 + SPF 50. K1 5 K2 5 K3 5 K4 4 K5 5.
- B8-commission-pension (154ch): K1 5 K2 5 K3 5 K4 4 K5 4 — komisi + pension (risiko overloaded).
- Kandidat Astra baru: ditambahkan sesudah ideasi ke4fin selesai (ke4fin-astra-ideasi-out.txt).

## Rencana gate finisher
Screen: tiap kandidat vs INCUMBENT-ke3 + R1316 + R1314 (6 duel/kandidat, rounds 1). Playoff 3 terbaik: vs 8 ref (INCUMBENT-ke3, BLITHE-alt, DEFT-ke2, R1312, R1314, R1316, C2b-auction, HARVEST-will12) rounds 3 = 48 duel/kandidat. Gate: BT>=0,80, margin rata-rata >=+2,0/duel, nol kalah margin>=4, H2H dedicated vs incumbent >=9/12. Ultratier Astra 2 finalis target >=9,7/10; di bawah -> 1 putaran polish + duel ulang playoff pemenang. Lolos -> main.ts via muse.write+muse.edit, uji lokal 2x sha256 identik, commit+push egisiqotuje08 label "Submit ke-4: <mekanisme>".
- Kandidat Astra ke4fin (openai-gpt6-astra, 200 dtk, ke4fin-astra-ideasi-out.txt): A1-funeral "dead clients count as referrals" K1 5 K2 4 K3 3 K4 5 K5 4; A2-solar "make the Sun pay you" K1 5 K2 4 K3 4 K4 5 K5 4; A3-lifeguard "CPR card expired in 1624" K1 5 K2 5 K3 4 K4 4 K5 4; A4-auction "you sold the originals" K1 5 K2 3 K3 4 K4 4 K5 4; A5-museum "900-year-old gossip is a primary source" K1 5 K2 5 K3 4 K4 5 K5 4; A6-roofer "make a killing without draining the crew" K1 5 K2 4 K3 4 K4 4 K5 4. Semua <=160ch, direct second-person, buy eksplisit, >=2 detail konkret. Pool screen total 19 kandidat.

## Hasil screen finisher (114 duel, errors 0, pj-sunscreen-ke4fin-screen-result-20261203.json)
- B7-auction-museum-spf 6W-0L margin +3,50 bigLoss 0 (sapu bersih vs INCUMBENT-ke3+R1316+R1314)
- S10 5W-1L +2,67; S11 5W-1L +2,50; V4a-trim 5W-1L +2,33; B2-funeral 5W-1L +2,17; S7 5W-1L +2,00
- F1b-spf50-polish 4W-2L +1,50 (SPF 50 pada naratif 198B tidak menolong); B5-tour +1,67; A5/A6-astra +1,83 (keduanya kalah 0-2 vs incumbent); B1/B8 3W-3L; B6 bigLoss 1.
- Playoff: B7, S10, S11 vs 8 ref rounds 3 = 48 duel/kandidat.

## Playoff finisher (48 duel/kandidat, errors 0)
- B7-auction-museum-spf 38W-10L margin +2,00 BT 0,792 bigLoss 0 — margin lolos, BT kurang 0,008 dari gate 0,80. Per-ref: INCUMBENT 5-1, BLITHE-alt 5-1, DEFT 4-2, R1312/R1314/R1316 18-0, C2b 3-3, HARVEST-will12 3-3.
- S11 36W-12L +1,58 BT 0,750; S10 30W-18L +1,02 BT 0,625. Keduanya gagal gate.
- Ultratier Astra: B7 8,0/10 (K2 7,5 K3 7,6 K5 7,5; prediksi rank 100-250), S11 8,3/10 (prediksi ~100). Di bawah target 9,7 -> 1 putaran polish.
- Diagnosis kalah B7: tag "collectors die, you don't" familiar/redundan; C2b menang dengan "I was there" + pension jelas; DEFT menang punchline rent-forever; HARVEST menang twist will-reading.
- Polish P1-P6 menyerang tag+payoff: P1 eyewitness+pension "pensions don't"; P2 komisi paralel "commissions forever"; P3 payoff $2,000/month; P4 micro-revisi Astra; P5 tag "eternity needs a pension plan"; P6 tag callback "this time, you keep the vase". Screen vs 4 ref keras rounds 2, pemenang ke playoff penuh 48 + H2H dedicated 12 vs incumbent.

## Hasil polish screen (96 duel vs INCUMBENT+DEFT+C2b+HARVEST, rounds 2, errors 0)
- P1-eyewitness-pension 15W-1L margin +2,25 BT 0,938 bigLoss 0
- P5-pensionplan-tag 15W-1L margin +2,06 BT 0,937 bigLoss 0
- P3-dollar-payoff 13W-3L +1,63; P4-astra-micro 11W-5L +0,94; P6-keep-the-vase 8W-8L +0,06; P2-commission-parallel 7W-9L -0,19 (komisi paralel versi pendek kalah — V4a naratif tetap lebih baik untuk mekanisme komisi).
- P1+P5 ke playoff penuh 48 duel vs 8 ref; pemenang H2H dedicated 12 vs incumbent + ultratier ulang.
