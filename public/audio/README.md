# Audio Files Guide — `BANGLADESH: A Journey to Victory`

Drop your own audio files directly into the folders below. The website **automatically scans** `public/audio/` (via the Vite plugin) and attaches every file you add — **no code editing required**.

**Supported formats:** `.mp3`, `.wav`, `.ogg`, `.m4a`, `.opus`, `.flac`, `.aac`  
*(If you use `.wav` or `.ogg` instead of `.mp3`, just keep the exact same filename before the extension.)*

Any slot without a file gracefully falls back to a subtle Web Audio API ambient synth (for ambience) or silent captions (zero console errors). Audio **never autoplays** until a visitor turns sound on.

---

## 1. Main Background Score (optional, loops softly across all scenes)
- `public/audio/music/theme.mp3`

## 2. Chapter Ambient Soundscapes (looped & smoothly crossfaded per chapter)
- `public/audio/ambient/opening.mp3` — Misty river dawn
- `public/audio/ambient/ch01.mp3` — Chapter 01: River current, wooden boat, birds / twilight crickets
- `public/audio/ambient/ch02.mp3` — Chapter 02: Dhaka monsoon rain, distant city & march atmosphere
- `public/audio/ambient/ch03.mp3` — Chapter 03: Storm wind, distant crowd / thunder, crackling embers
- `public/audio/ambient/ch04.mp3` — Chapter 04: Quiet monsoon rain, solemn vigil drone
- `public/audio/ambient/ch05.mp3` — Chapter 05: Rising wind, victory dawn swell / distant cheering
- `public/audio/ambient/ch06.mp3` — Chapter 06: Bright morning river breeze, hopeful harmony

## 3. Transition & Interaction SFX (optional short one-shots)
- `public/audio/sfx/transition.mp3` — Soft whoosh / brush sweep when advancing a scene
- `public/audio/sfx/hotspot.mp3` — Subtle tone when opening an archival plate
- `public/audio/sfx/lamp.mp3` — Gentle chime when lighting a memorial lamp in Ch 04

## 4. Voice-Over Narration — English (`public/audio/narration/en/`)
| File | Scene | Script |
| --- | --- | --- |
| `opening.mp3` | Opening | Bangladesh. A story, a struggle, a victory. |
| `ch01-1.mp3` | Ch 01 · Beat 1 | Before the smoke of war reached the horizon, Bengal breathed through hundreds of rivers—where wooden nouka boats carried songs, harvests, and entire lives across the water. |
| `ch01-2.mp3` | Ch 01 · Beat 2 | Golden jute, emerald paddy fields, and banyan-shaded courtyards sustained the region—yet after the 1947 Partition, East Bengal’s wealth was steadily drained westward. |
| `ch01-3.mp3` | Ch 01 · Beat 3 | Separated by roughly 1,600 kilometers from West Pakistan, East Bengal held the majority of the country’s population—and refused to surrender its thousand-year mother tongue, Bangla. |
| `ch02-1.mp3` | Ch 02 · Beat 1 | When students marched past Section 144 demanding Bangla as a state language, police opened fire in Dhaka. Their sacrifice ignited the cultural awakening of an entire nation. |
| `ch02-2.mp3` | Ch 02 · Beat 2 | Demolished in days, rebuilt in memory—the Shaheed Minar became the beating heart of Bengali conscience. In 1956, Bangla won constitutional status as a state language. |
| `ch02-3.mp3` | Ch 02 · Beat 3 | Every winter, barefoot processions returned at dawn. In December 1970, East Pakistan voted with one voice—the Awami League won 167 of 169 seats in the province, only to have power withheld. |
| `ch03-1.mp3` | Ch 03 · Beat 1 | More than a million voices gathered beneath the rain trees of Ramna Race Course. In nineteen historic minutes, the call for freedom became irreversible. |
| `ch03-2.mp3` | Ch 03 · Beat 2 | After Operation Searchlight struck Dhaka on the night of 25 March, independence was proclaimed. On 17 April 1971, the Mujibnagar Government took its oath beneath a mango grove in Meherpur. |
| `ch03-3.mp3` | Ch 03 · Beat 3 | Students, farmers, soldiers, and naval commandos united as the Mukti Bahini. Divided into eleven operational sectors, they turned Bengal’s monsoon rivers into corridors of resistance. |
| `ch04-1.mp3` | Ch 04 · Beat 1 | Doors stood open in the monsoon rain. Nearly ten million people fled across the border seeking shelter—one of the largest human displacements in recorded history. |
| `ch04-2.mp3` | Ch 04 · Beat 2 | Freedom was bought not only on battlefields, but in every household—by unnamed civilians, displaced families, and hundreds of thousands of women later honored as Birangona. |
| `ch04-3.mp3` | Ch 04 · Beat 3 | Two days before liberation, teachers, physicians, writers, and journalists were taken from their homes. Across the dark water, we light a single flame so no name is forgotten. |
| `ch05-1.mp3` | Ch 05 · Beat 1 | As dusk settled over Ramna Race Course in Dhaka, Lt. Gen. A. A. K. Niazi signed the Instrument of Surrender before the joint Bangladesh and Indian Forces. |
| `ch05-2.mp3` | Ch 05 · Beat 2 | Roughly 93,000 personnel laid down their weapons—the largest surrender since the Second World War. Standing witness for Bangladesh was Deputy Chief of Staff Group Captain A. K. Khandker. |
| `ch05-3.mp3` | Ch 05 · Beat 3 | Across Dhaka and every distant village, tears met joy as the crimson sun rose inside emerald green. Nine months of unimaginable sacrifice had given birth to Bangladesh. |
| `ch06-1.mp3` | Ch 06 · Beat 1 | Thirty-five kilometers northwest of Dhaka, seven triangular planes rise 150 feet into the air—marking seven decisive milestones from 1952 to 1971 in stone and silence. |
| `ch06-2.mp3` | Ch 06 · Beat 2 | From burned bridges and silence grew a nation of classrooms, literature, technology, architecture, and young builders carrying the memory of 1971 forward. |
| `ch06-3.mp3` | Ch 06 · Beat 3 | The story didn’t end in 1971. It lives in us—in every bridge we cross, every truth we preserve, and every voice that refuses to forget. |

## 5. Voice-Over Narration — বাংলা (`public/audio/narration/bn/`)
Use the exact same filenames (`opening.mp3`, `ch01-1.mp3` … `ch06-3.mp3`) for your Bengali narration recordings. When a visitor switches to **বাংলা**, the player automatically switches to `public/audio/narration/bn/`!

> **Tip:** You can also open the **Sound** drawer in the top-left of the website and click **Rescan Files** or **Preview Local Audio File** to verify your recordings immediately.
