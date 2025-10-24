// data pertanyaan berdasarkan mata pelajaran
const questionSets = {
  geografi: [
    {question: "Ibu kota Indonesia?", answers: ["Jakarta","Bandung","Surabaya","Medan"], correct: "Jakarta"},
    {question: "Gunung tertinggi di dunia?", answers: ["Everest","Kilimanjaro","Fuji","Elbrus"], correct: "Everest"},
    {question: "Sungai terpanjang di dunia?", answers: ["Amazon","Nil","Yangtze","Mississippi"], correct: "Nil"},
    {question: "Benua terkecil di dunia?", answers: ["Australia","Eropa","Antartika","Asia"], correct: "Australia"},
    {question: "Laut terbesar di dunia?", answers: ["Pasifik","Atlantik","India","Karibia"], correct: "Pasifik"},
    {question: "Pulau terbesar di dunia?", answers: ["Greenland","Borneo","Madagaskar","Sumatera"], correct: "Greenland"},
    {question: "Ibu kota Jepang?", answers: ["Tokyo","Kyoto","Osaka","Hiroshima"], correct: "Tokyo"},
    {question: "Negara dengan populasi terbanyak?", answers: ["China","India","USA","Indonesia"], correct: "China"},
    {question: "Gurun terbesar di dunia?", answers: ["Sahara","Gobi","Kalahari","Arab"], correct: "Sahara"},
    {question: "Samudra terbesar di dunia?", answers: ["Pasifik","Atlantik","Hindia","Arktik"], correct: "Pasifik"}
  ],
  matematika: [
    {question: "Hasil dari 7 x 8?", answers: ["54","56","64","49"], correct: "56"},
    {question: "Akar kuadrat dari 144?", answers: ["10","12","14","16"], correct: "12"},
    {question: "Hasil dari 15 + 27?", answers: ["42","41","43","44"], correct: "42"},
    {question: "Hasil dari 100 ÷ 4?", answers: ["20","25","30","24"], correct: "25"},
    {question: "2 pangkat 5?", answers: ["16","32","64","25"], correct: "32"},
    {question: "Hasil dari 9 x 9?", answers: ["81","72","79","90"], correct: "81"},
    {question: "Akar kuadrat dari 225?", answers: ["14","15","16","20"], correct: "15"},
    {question: "Hasil dari 8 x 7?", answers: ["54","56","58","64"], correct: "56"},
    {question: "Hasil dari 12 + 37?", answers: ["48","49","50","51"], correct: "49"},
    {question: "Hasil dari 5²?", answers: ["20","25","30","15"], correct: "25"}
  ],
  sejarah: [
    {question: "Proklamasi Kemerdekaan Indonesia terjadi pada tahun?", answers: ["1945","1946","1947","1948"], correct: "1945"},
    {question: "Presiden pertama Indonesia?", answers: ["Soekarno","Suharto","Habibie","Yudhoyono"], correct: "Soekarno"},
    {question: "Perang Dunia II berakhir pada tahun?", answers: ["1944","1945","1946","1947"], correct: "1945"},
    {question: "Sumpah Pemuda dilakukan pada tanggal?", answers: ["28 Okt 1928","28 Okt 1927","27 Okt 1928","28 Nov 1928"], correct: "28 Okt 1928"},
    {question: "Raja Majapahit yang terkenal?", answers: ["Hayam Wuruk","Gajah Mada","Raden Wijaya","Airlangga"], correct: "Hayam Wuruk"},
    {question: "Peristiwa G30S PKI terjadi pada tahun?", answers: ["1965","1966","1967","1968"], correct: "1965"},
    {question: "Pahlawan nasional wanita Indonesia?", answers: ["Cut Nyak Dien","R.A Kartini","Dewi Sartika","Fatmawati"], correct: "Cut Nyak Dien"},
    {question: "Deklarasi kemerdekaan Amerika Serikat tahun?", answers: ["1776","1789","1800","1750"], correct: "1776"},
    {question: "Perjanjian Linggarjati terjadi tahun?", answers: ["1946","1947","1948","1945"], correct: "1946"},
    {question: "Pahlawan revolusi Indonesia?", answers: ["Jenderal Sudirman","Sukarno","Suharto","M.H Thamrin"], correct: "Jenderal Sudirman"}
  ],
  ipa: [
    {question: "Hukum Newton pertama dikenal sebagai?", answers: ["Hukum Gravitasi","Hukum Inersia","Hukum Aksi-Reaksi","Hukum Momentum"], correct: "Hukum Inersia"},
    {question: "Simbol unsur O adalah?", answers: ["O","Ox","Oz","Om"], correct: "O"},
    {question: "Fotosintesis terjadi pada?", answers: ["Daun","Akar","Batang","Bunga"], correct: "Daun"},
    {question: "Air mendidih pada suhu?", answers: ["90°C","95°C","100°C","105°C"], correct: "100°C"},
    {question: "Kecepatan cahaya kira-kira?", answers: ["3x10^8 m/s","3x10^6 m/s","3x10^5 km/s","3x10^10 m/s"], correct: "3x10^8 m/s"},
    {question: "Penyakit disebabkan bakteri?", answers: ["Flu","TBC","Demam Berdarah","Malaria"], correct: "TBC"},
    {question: "Bagian sel yang mengontrol aktivitas sel?", answers: ["Nukleus","Mitokondria","Ribosom","Lisosom"], correct: "Nukleus"},
    {question: "Hukum Ohm menyatakan?", answers: ["V=IR","F=ma","E=mc^2","P=IV"], correct: "V=IR"},
    {question: "Sifat cahaya yang dapat dibiasakan?", answers: ["Refleksi","Difraksi","Refraksi","Absorpsi"], correct: "Refraksi"},
    {question: "Gas yang dihirup manusia?", answers: ["CO2","O2","N2","H2"], correct: "O2"}
  ],
  ips: [
    {question: "Inflasi adalah?", answers: ["Kenaikan harga","Penurunan harga","Tetap harga","Perdagangan bebas"], correct: "Kenaikan harga"},
    {question: "Modal usaha dalam ekonomi?", answers: ["Tenaga kerja","Bahan mentah","Uang","Pajak"], correct: "Uang"},
    {question: "Benua Eropa termasuk negara maju?", answers: ["Ya","Tidak","Sebagian","Tidak pasti"], correct: "Ya"},
    {question: "Salah satu dampak urbanisasi?", answers: ["Kemacetan","Hujan","Tanah longsor","Gunung meletus"], correct: "Kemacetan"},
    {question: "Sejarah Indonesia disebut?", answers: ["Prasejarah","Modern","Klasik","Kontemporer"], correct: "Prasejarah"},
    {question: "Salah satu sumber daya alam?", answers: ["Emas","Kertas","Plastik","Kaca"], correct: "Emas"},
    {question: "PKN mempelajari?", answers: ["Sistem Pemerintahan","Matematika","Biologi","Fisika"], correct: "Sistem Pemerintahan"},
    {question: "Ekonomi mikro membahas?", answers: ["Individu & Rumah Tangga","Negara","Perusahaan besar","Pajak"], correct: "Individu & Rumah Tangga"},
    {question: "IPS adalah singkatan dari?", answers: ["Ilmu Pengetahuan Sosial","Ilmu Pengetahuan Sains","Ilmu Pendidikan","Ilmu Politik"], correct: "Ilmu Pengetahuan Sosial"},
    {question: "Geografi mempelajari?", answers: ["Bumi dan fenomenanya","Angka & Aljabar","Sejarah Perang Dunia","Politik Internasional"], correct: "Bumi dan fenomenanya"}
  ],
  pkn: [
    {question: "Konstitusi Indonesia adalah?", answers: ["UUD 1945","Pancasila","GBHN","Piagam Jakarta"], correct: "UUD 1945"},
    {question: "Sila pertama Pancasila?", answers: ["Ketuhanan Yang Maha Esa","Kemanusiaan","Persatuan","Keadilan"], correct: "Ketuhanan Yang Maha Esa"},
    {question: "Tugas DPR?", answers: ["Membuat UU","Membuat Pasal","Menegakkan Hukum","Mengatur Pajak"], correct: "Membuat UU"},
    {question: "Presiden Indonesia dipilih?", answers: ["Langsung","Tidak Langsung","Melalui DPR","Melalui MPR"], correct: "Langsung"},
    {question: "Salah satu hak warga negara?", answers: ["Memilih","Membuat UU","Menjalankan hukum","Mengubah konstitusi"], correct: "Memilih"},
    {question: "Pancasila ditetapkan tanggal?", answers: ["1 Juni 1945","17 Agustus 1945","28 Oktober 1928","5 Juli 1950"], correct: "1 Juni 1945"},
    {question: "Sistem pemerintahan RI?", answers: ["Presidensial","Parlementer","Monarki","Federasi"], correct: "Presidensial"},
    {question: "Tugas Mahkamah Konstitusi?", answers: ["Mengadili UU","Menulis UU","Menyusun APBN","Memilih Presiden"], correct: "Mengadili UU"},
    {question: "Pendidikan politik penting untuk?", answers: ["Kesadaran warga","Matematika","IPA","Ekonomi"], correct: "Kesadaran warga"},
    {question: "Pemilu diadakan setiap?", answers: ["5 tahun","4 tahun","6 tahun","3 tahun"], correct: "5 tahun"}
  ],
  agama: [
    {question: "Rukun Islam pertama?", answers: ["Syahadat","Shalat","Puasa","Zakat"], correct: "Syahadat"},
    {question: "Jumlah rakaat Shalat wajib sehari semalam?", answers: ["5","10","17","15"], correct: "17"},
    {question: "Puasa Ramadhan dilakukan selama?", answers: ["30 hari","29 hari","28 hari","31 hari"], correct: "30 hari"},
    {question: "Zakat Fitrah wajib saat?", answers: ["Ramadhan","Syawal","Muharram","Rabiul Awal"], correct: "Ramadhan"},
    {question: "Kitab suci umat Islam?", answers: ["Al-Qur'an","Bible","Veda","Tripitaka"], correct: "Al-Qur'an"},
    {question: "Shalat Jumat dilakukan tiap?", answers: ["Minggu","Jumat","Sabtu","Kamis"], correct: "Jumat"},
    {question: "Puasa wajib untuk?", answers: ["Muslim","Non-Muslim","Semua","Hanya anak-anak"], correct: "Muslim"},
    {question: "Rukun iman pertama?", answers: ["Iman kepada Allah","Iman kepada Malaikat","Iman kepada Kitab","Iman kepada Rasul"], correct: "Iman kepada Allah"},
    {question: "Hari raya umat Islam?", answers: ["Idul Fitri","Natal","Waisak","Nyepi"], correct: "Idul Fitri"},
    {question: "Salat Tarawih dilakukan pada?", answers: ["Ramadhan","Syawal","Muharram","Safar"], correct: "Ramadhan"}
  ],
  bahasa_indonesia: [
    {question: "Sinonim kata 'Cepat'?", answers: ["Lambat","Kilat","Pelan","Santai"], correct: "Kilat"},
    {question: "Antonim kata 'Panas'?", answers: ["Dingin","Hangat","Panas sekali","Lembap"], correct: "Dingin"},
    {question: "Kalimat tanya biasanya diakhiri?", answers: ["?","!","."], correct: "?"},
    {question: "Puisi termasuk karya?", answers: ["Sastra","Ilmiah","Sejarah","Biografi"], correct: "Sastra"},
    {question: "Pantun berisi?", answers: ["Pesan & pantun","Cerita sejarah","Artikel","Resep"], correct: "Pesan & pantun"},
    {question: "Judul yang tepat untuk teks berita?", answers: ["Headline","Cerita","Puisi","Novel"], correct: "Headline"},
    {question: "Teks prosedur memuat?", answers: ["Langkah-langkah","Cerita","Dialog","Puisi"], correct: "Langkah-langkah"},
    {question: "Kalimat efektif artinya?", answers: ["Jelas & tepat","Bingung","Panjang","Salah"], correct: "Jelas & tepat"},
    {question: "Ciri teks narasi?", answers: ["Alur cerita","Langkah-langkah","Argumentasi","Definisi"], correct: "Alur cerita"},
    {question: "Ciri teks eksposisi?", answers: ["Memberikan informasi","Menceritakan cerita","Bercerita fantasi","Menyanyi"], correct: "Memberikan informasi"}
  ],
  bahasa_inggris: [
    {question: "Sinonim 'Happy'?", answers: ["Sad","Glad","Angry","Tired"], correct: "Glad"},
    {question: "Antonim 'Hot'?", answers: ["Cold","Warm","Mild","Boiling"], correct: "Cold"},
    {question: "How do you say 'Terima kasih' in English?", answers: ["Thank you","Sorry","Please","Goodbye"], correct: "Thank you"},
    {question: "Plural of 'Child'?", answers: ["Childs","Children","Childes","Childer"], correct: "Children"},
    {question: "Past tense of 'Go'?", answers: ["Went","Goed","Goes","Going"], correct: "Went"},
    {question: "Synonym of 'Big'?", answers: ["Large","Small","Tiny","Little"], correct: "Large"},
    {question: "Opposite of 'Fast'?", answers: ["Slow","Quick","Rapid","Speedy"], correct: "Slow"},
    {question: "English greeting for morning?", answers: ["Good Morning","Good Night","Hello","Bye"], correct: "Good Morning"},
    {question: "Translate 'Saya belajar'", answers: ["I study","I studied","I studying","I learns"], correct: "I study"},
    {question: "Plural of 'Mouse'?", answers: ["Mouses","Mice","Mouse","Meese"], correct: "Mice"}
  ],
  bahasa_jawa: [
  {question: "Apa arti kata 'Sugeng'?", answers: ["Selamat","Tolong","Maaf","Terima kasih"], correct: "Selamat"},
  {question: "Apa arti kata 'Rawuh'?", answers: ["Datang","Pergi","Tidur","Makan"], correct: "Datang"},
  {question: "Sinonim kata 'Alus'?", answers: ["Halus","Kasar","Keras","Lambat"], correct: "Halus"},
  {question: "Antonim kata 'Akeh'?", answers: ["Sedikit","Banyak","Besar","Kecil"], correct: "Sedikit"},
  {question: "Apa arti kata 'Mangan'?", answers: ["Makan","Minum","Tidur","Pergi"], correct: "Makan"},
  {question: "Apa arti 'Turut'?", answers: ["Ikut","Tinggal","Pergi","Berhenti"], correct: "Ikut"},
  {question: "Sinonim kata 'Pinter'?", answers: ["Cerdas","Bodoh","Lambat","Kuat"], correct: "Cerdas"},
  {question: "Antonim kata 'Alon'?", answers: ["Cepat","Lambat","Sedang","Jauh"], correct: "Cepat"},
  {question: "Apa arti kata 'Tangi'?", answers: ["Bangun","Tidur","Makan","Pergi"], correct: "Bangun"},
  {question: "Apa arti kata 'Sami'?", answers: ["Sama","Berbeda","Besar","Kecil"], correct: "Sama"}
  ],
  pjok: [
    {question: "Olahraga apa yang menggunakan raket?", answers: ["Badminton","Sepak Bola","Renang","Basket"], correct: "Badminton"},
    {question: "Jumlah pemain sepak bola tiap tim?", answers: ["11","10","9","12"], correct: "11"},
    {question: "Lompat jauh termasuk cabang olahraga?", answers: ["Atletik","Renang","Senam","Basket"], correct: "Atletik"},
    {question: "Manfaat olahraga untuk tubuh?", answers: ["Sehat","Lapar","Mengantuk","Sakit"], correct: "Sehat"},
    {question: "Gerakan push-up melatih otot?", answers: ["Dada & Lengan","Kaki","Perut","Punggung"], correct: "Dada & Lengan"},
    {question: "Senam biasanya dilakukan di?", answers: ["Lapangan / Gym","Kolam","Ruang Kelas","Dapur"], correct: "Lapangan / Gym"},
    {question: "Renang meningkatkan kekuatan?", answers: ["Otot seluruh tubuh","Hanya kaki","Hanya tangan","Hanya punggung"], correct: "Otot seluruh tubuh"},
    {question: "Cabang olahraga voli dimainkan dengan?", answers: ["Bola","Raket","Papan","Tongkat"], correct: "Bola"},
    {question: "Lari jarak pendek disebut?", answers: ["Sprint","Maraton","Javelin","Hurdle"], correct: "Sprint"},
    {question: "Pentingnya pemanasan sebelum olahraga?", answers: ["Mencegah cedera","Membuat lelah","Membuat sakit","Tidak penting"], correct: "Mencegah cedera"}
  ]
};


// state
let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 10;
let selectedSubject = null;

// element
const landing = document.getElementById('landing');
const startBtn = document.getElementById('start-btn');
const quiz = document.getElementById('quiz');
const scoreboard = document.getElementById('scoreboard');
const finalScore = document.getElementById('final-score');
const questionEl = document.getElementById('question');
const answerButtons = document.getElementById('answer-buttons');
const scoreEl = document.getElementById('score');
const timerFill = document.getElementById('timer-fill');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionContainer = document.getElementById('question-container');
const subjectButtons = document.querySelectorAll("#subject-buttons button");

// pilih mata pelajaran
subjectButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    selectedSubject = btn.dataset.subject;
    document.getElementById('subject-selection').classList.add('hidden');
    startBtn.style.display = 'inline-block';
  });
});

// start quiz
startBtn.addEventListener('click', () => {
  if(!selectedSubject) { alert("Silahkan pilih mata pelajaran terlebih dahulu!"); return; }
  landing.classList.add('hidden');
  quiz.classList.remove('hidden');
  restartBtn.style.display = 'none';
  currentQuestion = 0;
  score = 0;
  showQuestion();
});

// fungsionalitas quiz
function showQuestion() {
  clearInterval(timer);
  timeLeft = 10;
  updateTimerBar();

  questionContainer.classList.add('hidden');
  setTimeout(()=> { questionContainer.classList.remove('hidden'); }, 100);

  const q = questionSets[selectedSubject][currentQuestion];
  questionEl.textContent = q.question;
  answerButtons.innerHTML = '';

  const shuffled = q.answers.sort(() => Math.random() - 0.5);
  shuffled.forEach(ans => {
    const btn = document.createElement('button');
    btn.textContent = ans;
    btn.onclick = () => revealAnswer(ans);
    answerButtons.appendChild(btn);
  });

  nextBtn.style.display = 'none';
  restartBtn.style.display = 'none';

  timer = setInterval(() => {
    timeLeft--;
    updateTimerBar();
    if(timeLeft <= 0){ clearInterval(timer); revealAnswer(null); }
  }, 1000);
}

function revealAnswer(ans) {
  clearInterval(timer);
  const correct = questionSets[selectedSubject][currentQuestion].correct;
  Array.from(answerButtons.children).forEach(btn => {
    if(btn.textContent === correct) btn.classList.add('correct');
    else if(btn.textContent === ans) btn.classList.add('wrong');
    btn.disabled = true;
  });

  if(ans === correct) score += 10;
  animateScore(score);

  nextBtn.style.display = 'block';
}

function nextQuestion() {
  currentQuestion++;
  if(currentQuestion < questionSets[selectedSubject].length) showQuestion();
  else {
    quiz.classList.add('hidden');
    scoreboard.classList.remove('hidden');
    finalScore.textContent = score;
    restartBtn.style.display = 'block';
  }
}

function updateTimerBar() {
  timerFill.style.width = `${(timeLeft/10)*100}%`;
  timerFill.style.background = (timeLeft <= 3) ? "#e74c3c" : "#0ff";
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  animateScore(score);
  scoreboard.classList.add('hidden');
  quiz.classList.remove('hidden');
  restartBtn.style.display = 'none';
  showQuestion();
}

function animateScore(val) {
  let start = parseInt(scoreEl.textContent);
  let end = val;
  let step = (end - start) / 10;
  let i = 0;
  let interval = setInterval(() => {
    if(i >= 10){ clearInterval(interval); scoreEl.textContent = end; return; }
    scoreEl.textContent = Math.round(start + step * i);
    i++;
  }, 30);
}
