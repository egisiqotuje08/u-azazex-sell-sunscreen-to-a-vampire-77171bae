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
