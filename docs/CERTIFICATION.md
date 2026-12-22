# Awaiting certification

The "Riwayat and study" screen (`#riwayat/<surah>/<ayah>`) lives only on the branch
`preview/awaiting-certification`. Do not merge it into `main` until every row below is signed off.

| Item | Source | What to certify | Signed by / date |
|---|---|---|---|
| Warsh, Qalun, al-Duri, Shu'bah text and fonts | King Fahd Complex files, via github.com/thetruetruth/quran-data-kfgqpc | Text matches the Complex's own release; terms of use allow this app | |
| Matching of ayah numbers between riwayat | Computed by `tools/build-riwayat.py` | Spot-check split and joined ayahs. Hafs 1:1 is unmatched in Warsh, Qalun and al-Duri | |
| Surah recitations (Warsh, Qalun, al-Duri, Shu'bah) | mp3quran.net, streamed, not copied | Permission to stream; riwayah of each reciter checked by listening | |
| Reasons of revelation (English) | al-Wahidi, loaded from github.com/spa5k/tafsir_api (origin altafsir.com) | Rights to the English translation; scholar review | |
| I'rab | al-Darwish, loaded from github.com/spa5k/tafsir_api (origin qul.tarteel.ai) | Rights to the book; scholar review | |

Not built: mutun shelf (needs a text edition and permission for each text) and store packages
(need the Apple and Google developer accounts and signing certificates).
