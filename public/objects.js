'use strict';

window.TARGETS = [
  { label: 'cell phone', name: 'HP', emoji: '📱', hint: 'Yang lagi kamu pegang juga boleh 😏', level: 1 },
  { label: 'laptop', name: 'Laptop', emoji: '💻', hint: 'Buka setengah supaya layar & keyboard kelihatan', level: 1 },
  { label: 'bottle', name: 'Botol Minum', emoji: '🧴', hint: 'Tumbler, botol air mineral, atau botol teh', also: ['cup'], level: 1 },
  { label: 'book', name: 'Buku / Binder', emoji: '📖', hint: 'Buku catatan, binder, atau modul kuliah', level: 1 },
  { label: 'backpack', name: 'Tas Ransel', emoji: '🎒', hint: 'Angkat tasmu ke depan kamera', level: 1 },
  { label: 'mouse', name: 'Mouse', emoji: '🖱️', hint: 'Mouse wireless dari tas laptop', level: 1 },
  { label: 'cup', name: 'Tumbler / Gelas', emoji: '🥤', hint: 'Tumbler, gelas, atau cup minuman', level: 1 },
  { label: 'handbag', name: 'Tas Selempang / Tote', emoji: '👜', hint: 'Sling bag, tote bag, atau tas tangan', level: 1 },
  { label: 'chair', name: 'Kursi', emoji: '🪑', hint: 'Arahkan kamera ke kursi yang kamu duduki', level: 1 },
  { label: 'remote', name: 'Remote', emoji: '🎛️', hint: 'Remote TV atau remote AC', level: 1 },
  { label: 'scissors', name: 'Gunting', emoji: '✂️', hint: 'Cek kotak alat tulis atau laci meja', level: 2 },
  { label: 'clock', name: 'Jam', emoji: '🕒', hint: 'Jam dinding atau jam meja', level: 2 },
  { label: 'dining table', name: 'Meja', emoji: '🍽️', hint: 'Meja belajar, meja makan, atau meja kelas', level: 2 },
  { label: 'tv', name: 'TV / Monitor', emoji: '📺', hint: 'TV, monitor komputer, atau layar proyektor', level: 2 },
  { label: 'bowl', name: 'Mangkuk', emoji: '🥣', hint: 'Mangkuk makan atau wadah bundar', level: 2 },
  { label: 'spoon', name: 'Sendok', emoji: '🥄', hint: 'Sendok makan atau sendok teh', level: 2 },
  { label: 'potted plant', name: 'Tanaman Pot', emoji: '🪴', hint: 'Tanaman hias di meja atau di sudut ruangan', level: 2 },
  { all: ['laptop', 'mouse'], name: 'Laptop + Mouse', emoji: '💻🖱️', hint: 'Setup nugas lengkap', level: 3 },
  { all: ['laptop', 'cell phone'], name: 'Laptop + HP', emoji: '💻📱', hint: 'Letakkan keduanya berdampingan', level: 3 },
  { all: ['laptop', 'book'], name: 'Laptop + Buku', emoji: '💻📖', hint: 'Belajar sambil membuka catatan', level: 3 },
  { all: ['laptop', 'cup'], name: 'Laptop + Gelas', emoji: '💻🥤', hint: 'Nugas ditemani minuman', level: 3 },
  { all: ['backpack', 'laptop'], name: 'Ransel + Laptop', emoji: '🎒💻', hint: 'Isi wajib tas mahasiswa', level: 3 },
  { all: ['book', 'bottle'], name: 'Buku + Botol', emoji: '📖🧴', hint: 'Siap kuliah pagi', level: 3 },
  { all: ['backpack', 'bottle'], name: 'Ransel + Botol', emoji: '🎒🧴', hint: 'Siap berangkat ngampus', level: 3 },
  { all: ['cell phone', 'book'], name: 'HP + Buku', emoji: '📱📖', hint: 'Foto catatan teman sebelum ujian', level: 3 },
  { all: ['cell phone', 'cup'], name: 'HP + Gelas', emoji: '📱🥤', hint: 'Scroll HP sambil minum', level: 3 },
  { all: ['cell phone', 'bottle'], name: 'HP + Botol', emoji: '📱🧴', hint: 'Dua benda yang selalu dibawa', level: 3 },
  { all: ['book', 'cup'], name: 'Buku + Gelas', emoji: '📖🥤', hint: 'Baca buku sambil ngopi', level: 3 },
  { all: ['cell phone', 'mouse'], name: 'HP + Mouse', emoji: '📱🖱️', hint: 'Dua benda kecil dari tas', level: 3 }
];

window.ALIASES = { cup: ['cup', 'wine glass'] };

window.LABEL_ID = {
  person: 'orang', bicycle: 'sepeda', car: 'mobil', motorcycle: 'motor', airplane: 'pesawat',
  bus: 'bus', train: 'kereta', truck: 'truk', boat: 'perahu', 'traffic light': 'lampu lalu lintas',
  'fire hydrant': 'hidran', 'stop sign': 'rambu stop', 'parking meter': 'meteran parkir',
  bench: 'bangku', bird: 'burung', cat: 'kucing', dog: 'anjing', horse: 'kuda', sheep: 'domba',
  cow: 'sapi', elephant: 'gajah', bear: 'beruang', zebra: 'zebra', giraffe: 'jerapah',
  backpack: 'tas ransel', umbrella: 'payung', handbag: 'tas tangan', tie: 'dasi', suitcase: 'koper',
  frisbee: 'frisbee', skis: 'ski', snowboard: 'snowboard', 'sports ball': 'bola', kite: 'layang-layang',
  'baseball bat': 'tongkat bisbol', 'baseball glove': 'sarung tangan bisbol', skateboard: 'skateboard',
  surfboard: 'papan selancar', 'tennis racket': 'raket tenis', bottle: 'botol', 'wine glass': 'gelas kaki',
  cup: 'gelas', fork: 'garpu', knife: 'pisau', spoon: 'sendok', bowl: 'mangkuk', banana: 'pisang',
  apple: 'apel', sandwich: 'roti isi', orange: 'jeruk', broccoli: 'brokoli', carrot: 'wortel',
  'hot dog': 'hot dog', pizza: 'pizza', donut: 'donat', cake: 'kue', chair: 'kursi', couch: 'sofa',
  'potted plant': 'tanaman pot', bed: 'kasur', 'dining table': 'meja makan', toilet: 'kloset', tv: 'TV',
  laptop: 'laptop', mouse: 'mouse', remote: 'remot', keyboard: 'keyboard', 'cell phone': 'HP',
  microwave: 'microwave', oven: 'oven', toaster: 'pemanggang roti', sink: 'wastafel',
  refrigerator: 'kulkas', book: 'buku', clock: 'jam', vase: 'vas', scissors: 'gunting',
  'teddy bear': 'boneka', 'hair drier': 'pengering rambut', toothbrush: 'sikat gigi'
};
