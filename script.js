const questions = [
  [
    "Saat mempelajari materi baru, kamu lebih mudah memahami jika…",
    [
      "Melihat gambar, diagram, atau catatan berwarna",
      "Mendengarkan penjelasan orang lain",
      "Langsung mencoba atau mempraktikkan"
    ]
  ],
  [
    "Ketika mengingat suatu informasi, kamu biasanya…",
    [
      "Mengingat bentuk tulisan atau gambarnya",
      "Mengingat suara atau penjelasannya",
      "Mengingat kegiatan saat mempelajarinya"
    ]
  ],
  [
    "Cara belajar yang paling menarik bagimu adalah…",
    [
      "Membaca rangkuman dan melihat infografik",
      "Diskusi atau mendengarkan podcast",
      "Praktik, eksperimen, atau simulasi"
    ]
  ],
  [
    "Saat mengikuti instruksi, kamu lebih suka…",
    [
      "Melihat contoh atau langkah tertulis",
      "Mendengar instruksi dijelaskan",
      "Mencoba langkahnya secara langsung"
    ]
  ],
  [
    "Ketika menghafal materi, kamu cenderung…",
    [
      "Membuat peta konsep atau catatan visual",
      "Mengulang materi dengan suara",
      "Berjalan atau melakukan gerakan sambil mengulang"
    ]
  ],
  [
    "Di kelas, hal yang paling membantumu fokus adalah…",
    [
      "Slide, ilustrasi, dan tulisan di papan",
      "Penjelasan guru atau diskusi",
      "Aktivitas dan praktik langsung"
    ]
  ],
  [
    "Jika menemui materi yang sulit, kamu akan…",
    [
      "Mencari diagram atau video dengan ilustrasi",
      "Meminta seseorang menjelaskan",
      "Mencoba latihan atau contoh soal"
    ]
  ],
  [
    "Kegiatan kelompok yang paling kamu sukai adalah…",
    [
      "Membuat poster atau rangkuman visual",
      "Presentasi dan bertukar pendapat",
      "Membuat proyek atau demonstrasi"
    ]
  ]
];

let answers = Array(8).fill(null);
let idx = 0;
let name = "";
const types = ["Visual", "Auditori", "Kinestetik"];
const letters = ["A", "B", "C"];

function show(id) {
  ["landing", "intro", "quiz", "result"].forEach((x) => {
    document.getElementById(x).classList.toggle("hidden", x !== id);
  });

  const badgeMap = {
    landing: "01 / 03",
    intro: "02 / 03",
    quiz: "03 / 03",
    result: "SELESAI"
  };
  document.getElementById("step-badge").textContent = badgeMap[id] || "01 / 03";
}

function startQuiz() {
  show("intro");
}

function begin() {
  name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("Isi nama dan alamat email yang valid terlebih dahulu.");
    return;
  }
  show("quiz");
  render();
}

function render() {
  const percent = Math.round(((idx + 1) / 8) * 100);
  document.getElementById("count").textContent = `Pertanyaan ${idx + 1} dari 8`;
  document.getElementById("pct").textContent = `${percent}%`;
  document.getElementById("bar").style.width = `${percent}%`;
  document.getElementById("q-num").textContent = `Pertanyaan ${idx + 1}`;
  document.getElementById("question").textContent = questions[idx][0];

  const el = document.getElementById("options");
  el.innerHTML = "";
  questions[idx][1].forEach((t, j) => {
    const b = document.createElement("button");
    b.className = "option" + (answers[idx] === j ? " selected" : "");
    b.innerHTML = `<span class="opt-letter">${letters[j]}</span><span>${t}</span>`;
    b.onclick = () => {
      answers[idx] = j;
      render();
    };
    el.appendChild(b);
  });

  const nextBtn = document.getElementById("next");
  nextBtn.textContent = idx === 7 ? "Lihat Hasil" : "Lanjut";
  nextBtn.disabled = answers[idx] === null;
}

function previous() {
  if (idx > 0) {
    idx--;
    render();
  } else {
    show("intro");
  }
}

function nextQuestion() {
  if (answers[idx] === null) {
    alert("Pilih salah satu jawaban terlebih dahulu.");
    return;
  }
  if (idx < 7) {
    idx++;
    render();
  } else {
    result();
  }
}

function result() {
  const scores = [0, 0, 0];
  answers.forEach((a) => scores[a]++);
  const max = Math.max(...scores);
  const winners = scores.map((s, i) => (s === max ? i : -1)).filter((i) => i >= 0);
  const i = winners[0];

  const data = [
    [
      "Visual",
      "Kamu cenderung lebih mudah memahami informasi melalui hal yang dapat dilihat.",
      "Gunakan mind map, diagram, warna, flashcard, dan rangkuman bergambar."
    ],
    [
      "Auditori",
      "Kamu cenderung terbantu oleh suara, penjelasan, dan percakapan.",
      "Coba diskusi, membaca materi dengan suara, merekam penjelasan, atau mendengarkan podcast edukasi."
    ],
    [
      "Kinestetik",
      "Kamu cenderung memahami materi dengan mencoba dan terlibat langsung.",
      "Perbanyak latihan, eksperimen, simulasi, praktik, dan jeda belajar dengan aktivitas."
    ]
  ];

  const title = winners.length > 1 ? "Campuran: " + winners.map((x) => types[x]).join(" & ") : data[i][0];
  const desc = winners.length > 1
    ? "Jawabanmu menunjukkan kecenderungan yang seimbang pada beberapa gaya belajar."
    : data[i][1];
  const tip = winners.length > 1
    ? "Gabungkan cara belajar yang sesuai: gunakan visual, dengarkan penjelasan, dan praktikkan materi."
    : data[i][2];

  document.getElementById("result").innerHTML = `
    <div class="app-bar">
      <button class="icon-btn" onclick="show('landing')" aria-label="Beranda">←</button>
      <span class="app-title">Hasil Kuis</span>
      <button class="icon-btn" onclick="location.reload()" aria-label="Ulangi">↻</button>
    </div>
    <div class="screen-body">
      <div class="result-hero">
        <div class="result-icon">🎓</div>
        <div class="q-label">Hasil kuis ${name}</div>
        <h2>${title}</h2>
        <p class="muted-sm">${desc}</p>
      </div>

      <div class="tips-box">
        <strong>Tips belajar:</strong><br>${tip}
      </div>

      <div class="score-pills">
        <span class="score-pill">Visual: ${scores[0]}</span>
        <span class="score-pill">Auditori: ${scores[1]}</span>
        <span class="score-pill">Kinestetik: ${scores[2]}</span>
      </div>

      <p class="muted-sm">Catatan: hasil ini hanya refleksi awal, bukan diagnosis atau penilaian ilmiah.</p>
    </div>
    <div class="bottom-bar">
      <button class="btn-primary full" onclick="location.reload()">Ulangi Kuis</button>
    </div>
  `;
  show("result");
}
