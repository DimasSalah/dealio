export interface Question {
  id: number
  text: string
}

export interface VibeData {
  id: string
  name: string
  emoji: string
  color: string
  textColor: string
  suit: string
  questions: Question[]
}

export const vibes: VibeData[] = [
  {
    id: 'relationship',
    name: 'Relationship',
    emoji: '💘',
    color: '#ff3333',
    textColor: '#ffffff',
    suit: '♥',
    questions: [
      { id: 1, text: 'Jujur-jujuran, apa definisi "cheat" atau selingkuh versi lu? Apakah *micro-cheating* kayak nge-like foto *second account* mantan atau nge-reply Story pake emoji "😍" itu udah termasuk selingkuh?' },
      { id: 2, text: 'Hal fisik atau *vibes* pertama apa dari seseorang yang langsung bikin lu mikir, "Duh, minimal jadi pacar gue lah"? Jangan bilang "hatinya" ya, basi!' },
      { id: 3, text: 'Sebutin satu *red flag* dari seseorang yang sebenernya udah jelas banget keliatan, tapi tetep lu trabas gara-gara lu telanjur buta karena cinta!' },
      { id: 4, text: 'Menurut lu, cinta itu murni perasaan pas awal doang yang bakal abis, atau pilihan sadar buat tetep bertahan pas lagi bosen-bosennya?' },
      { id: 5, text: 'Hal sepele atau *acts of service* sekecil apa dari pasangan yang bisa langsung bikin lu ngerasa disayang banget dan langsung *melting*?' },
      { id: 6, text: 'Kapan lu sadar kalau lu udah bener-bener nyaman dan bisa jadi "manusia seutuhnya" di depan pacar/crush? Pas udah berani kentut di depannya gak?' },
      { id: 7, text: 'Bentuk perhatian paling *memorable* atau membekas apa yang pernah lu terima dari mantan/pasangan, yang kalau diinget lagi masih bikin tersentuh?' },
      { id: 8, text: 'Lebih susah mana: nurunin gengsi buat minta maaf duluan pas lu salah, atau ikhlas memaafkan pas doi ngulangin kesalahan yang sama?' },
      { id: 9, text: 'Sebutin satu hal finansial atau prinsip hidup yang wajib banget dibahas sebelum mutusin buat serius/nikah, biar gak kaget pas udah jalan bareng!' },
      { id: 10, text: 'Kalau lagi berantem atau *overthinking*, lu tipe yang butuh ditenangin dan ditemenin saat itu juga, atau tipe yang *silent treatment* butuh ruang sendiri?' },
      { id: 11, text: 'Apa batasan atau *boundaries* paling saklek dalam hubungan yang kalau dilanggar sekali aja, langsung fix kata "putus" hari itu juga?' },
      { id: 12, text: 'Pernah gak lu suka atau jatuh cinta sama seseorang cuma gara-gara hal yang super random dan gak penting? (Contoh: gara-gara wangi parfumnya atau cara dia ketawa)' },
      { id: 13, text: 'Jujur, cemburu itu tanda beneran sayang, tanda gak percaya diri (insecure), atau tanda emang posesif aja bawaannya?' },
      { id: 14, text: 'Apa versi *relationship goals* yang paling realistis buat lu sekarang? Gak usah muluk-muluk kayak jalan-jalan ke Paris ya!' },
      { id: 15, text: 'Sebutin satu hal minor yang bisa bikin lu langsung *ilfeel* tingkat dewa dan langsung ilang *respect* sama gebetan/pacar!' },
      { id: 16, text: 'Apa pelajaran idup atau trauma terbesar yang lu dapetin dari hubungan masa lalu, yang bikin lu jadi lebih protektif sama diri sendiri sekarang?' },
      { id: 17, text: 'Mending dapet pacar yang posesif parah tapi serba sat set ngabarin, atau dapet pacar yang cuek bebek tapi ngebebasin lu main sama siapa aja?' },
      { id: 18, text: 'Menurut lu, wajar gak sih kalau pacar lu masih temenan deket atau curhat-curhatan sama mantannya? Ataukah itu lampu merah?' },
      { id: 19, text: 'Kalau pasangan lu dapet rezeki nomplok, lu tipikal yang pengen tahu semua detail keuangannya atau cuek aja yang penting dinafkahin?' },
      { id: 20, text: 'Sebutin satu hal yang menurut lu paling sering memicu "bosen" dalam hubungan jangka panjang, dan gimana cara lu ngatasinnya?' },
      { id: 21, text: 'Tunjuk satu orang di sini yang menurut lu kalau pacaran bucinnya paling gak ngotak, sampe dunia serasa milik berdua yang lain ngontrak!' },
      { id: 22, text: 'Lebih mending pacaran sama orang yang seagama dan sefrekuensi tapi beda strata ekonomi jauh, atau yang setara segalanya tapi beda prinsip hidup?' },
      { id: 23, text: 'Apa pendapat lu tentang tren "split bill" pas *first date*? Siapa yang harusnya bayar, atau wajib dibagi dua?' },
      { id: 24, text: 'Pernah gak lu bertahan di hubungan yang *toxic* cuma karena lu takut kesepian atau takut gak dapet ganti yang lebih baik?' },
      { id: 25, text: 'Menurut lu, cinta itu butuh diperjuangin mati-matian sampai berdarah-darah, atau kalau udah jodoh ya bakal mengalir lancar gitu aja?' },
      { id: 26, text: 'Kalau pacar lu ketauan masih nyimpen barang dari mantan (kayak baju atau hadiah berharga), lu bakal suruh buang atau lu biarin aja?' },
      { id: 27, text: 'Seberapa penting sih restu orang tua buat lu? Kalau lu cinta mati tapi orang tua gak sreg, lu bakal lanjut atau mundur teratur?' },
      { id: 28, text: 'Apa rahasia terbesar tentang gaya pacaran lu yang gak bakal pernah lu ceritain ke orang tua lu sampai kapan pun?' },
      { id: 29, text: 'Tunjuk satu orang di sini yang paling keliatan kayak "pakar cinta/tempat curhat" padahal kisah cintanya sendiri paling tragis dan mengenaskan!' },
      { id: 30, text: 'Terakhir, kalau lu bisa ngasih satu nasihat buat diri lu sendiri pas pertama kali kenal cinta-cintaan, lu mau ngomong apa ke diri lu yang dulu?' }
    ]
  },
  {
    id: 'pdkt',
    name: 'PDKT',
    emoji: '🫦',
    color: '#ff69b4',
    textColor: '#000000',
    suit: '♦',
    questions: [
      { id: 1, text: 'Jujur, pas pertama kali kamu nge-notice aku (di sosmed/real life), impresi pertama kamu tuh gimana? Jangan bohong ya!' },
      { id: 2, text: 'Menurut kamu, kita ini tipikal yang sat set langsung klop, atau tipe slow-burn yang butuh waktu buat PDKT?' },
      { id: 3, text: 'Mending dapet chat singkat dari aku tapi sering, atau dapet esai panjang tapi dibalesnya agak lama?' },
      { id: 4, text: 'Kira-kira, kode paling jelas apa yang pernah aku kasih ke kamu, tapi kamunya gak peka?' },
      { id: 5, text: 'Kamu lebih suka kita random deep talk jam 2 pagi di chat, atau langsung diajak jalan random tanpa plan?' },
      { id: 6, text: 'Ada gak sih kebiasaan atau cara chat aku yang awalnya bikin kamu mikir, "Ih, nih orang kok gini ya?"' },
      { id: 7, text: 'Pernah gak kamu sengaja telat bales chat aku demi gengsi (biar gak keliatan se-bucin itu)? Go ahead, spill!' },
      { id: 8, text: 'Menurut kamu, hal paling random apa dari aku yang ternyata bikin kamu mikir, "Lucu juga ya nih orang"?' },
      { id: 9, text: 'Sejauh apa kamu pernah nyari tau tentang aku sebelum kita se-akrab sekarang? Jujur, sempet stalking akun lama gak?' },
      { id: 10, text: 'Pas pertama kali kita mau chat atau ketemu, kamu lebih ke arah deg-degan seru atau malah overthinking parah?' },
      { id: 11, text: 'Sebutin satu hal minor dari aku (bisa cara ngomong, gaya chat, atau habit) yang menurut kamu "gemes"!' },
      { id: 12, text: 'Kalau tiba-tiba aku ngilang seharian tanpa kabar, kamu bakal nyariin atau tipikal yang nungguin dengan tenang?' },
      { id: 13, text: 'Di antara kita berdua, siapa sih yang sebenernya paling jago bikin suasana jadi baper atau salting?' },
      { id: 14, text: 'Ada gak momen pas kita lagi interaksi yang menurut kamu awkward banget, tapi kamunya tetep berusaha santai?' },
      { id: 15, text: 'Menurut kamu, di titik mana sebuah hubungan PDKT tuh udah lampu hijau buat naik level ke pacaran?' },
      { id: 16, text: 'Ada gak satu lagu atau video random yang pas kamu liat, kamu langsung mikir: "Wah, ini mah dia banget"? Spill dong!' },
      { id: 17, text: 'Jujur, seberapa sering kamu buka-tutup chat dari aku cuma buat mastiin udah dibales atau belum?' },
      { id: 18, text: 'Kalau tiba-tiba kita dapet *love language* yang beda jauh, kamu tipe yang bakal adaptasi atau tetep pakai cara kamu sendiri?' },
      { id: 19, text: 'Dari semua topik yang pernah kita obrolin, mana yang menurut kamu paling seru sampe bikin kamu mager tidur?' },
      { id: 20, text: 'Sebutin satu *red flag* atau kebiasaan buruk kamu yang menurut kamu aku harus tau dari sekarang. Biar gak kaget!' },
      { id: 21, text: 'Kamu tipe yang kalau lagi kangen langsung bilang "Kangen nih," atau tipikal gengsi yang cuma ngirim meme random?' },
      { id: 22, text: 'Menurut kamu, *style* pakaian aku pas kita ketemu tuh udah pas, atau ada yang pengen kamu komentarin tapi sungkan?' },
      { id: 23, text: 'Hal paling sepele apa dari aku yang sukses bikin kamu senyum-senyum sendiri pas lagi liat HP?' },
      { id: 24, text: 'Kalau nanti kita jalan lagi, kamu lebih milih tempat yang *aesthetic-fancy* buat foto-foto, atau tempat makan pinggir jalan yang penting obrolannya asik?' },
      { id: 25, text: 'Pernah gak kamu sengaja *re-post* sesuatu di Story IG cuma demi mancing biar aku yang nge-reply duluan?' },
      { id: 26, text: 'Sejauh ini, apa hal dari aku yang paling bertolak belakang atau beda banget sama ekspektasi awal kamu?' },
      { id: 27, text: 'Kamu lebih suka dipuji karena pencapaian/kerjaan kamu, atau dipuji karena hal kecil kayak wangi parfum atau pilihan lagu kamu?' },
      { id: 28, text: 'Di skala 1-10, seberapa misterius sih aku di mata kamu pas awal-awal kita kenal?' },
      { id: 29, text: 'Kalau ada temen kamu yang nanya, "Eh, lu lagi deket sama siapa sih?", kamu bakal ceritain aku kayak gimana ke mereka?' },
      { id: 30, text: 'Terakhir, apa satu pertanyaan yang sebenernya pengen banget kamu tanyain ke aku dari kemarin, tapi kamunya masih ragu atau malu?' }
    ]
  },
  {
    id: 'fun',
    name: 'Fun',
    emoji: '🎉',
    color: '#ffd400',
    textColor: '#000000',
    suit: '♣',
    questions: [
      { id: 1, text: 'Jujur-jujuran, kalau nanti lu mati, skenario sekonyol apa yang bakal jadi penyebabnya? (Misal: kesedek boba, kesamber petir pas main HP sambil nge-charge, atau digebukin warga gara-gara lupa matiin lampu sen)' },
      { id: 2, text: 'Kalau hidup lu yang serabutan ini dijadikan sinetron stripping di TV, judul azab se-absurd apa yang paling cocok buat lu?' },
      { id: 3, text: 'Mending bisa terbang tapi cuma setinggi motor matic bit karbu, atau bisa invisible tapi cuma pas lu lagi nongkrong di wc umum?' },
      { id: 4, text: 'Spill dong hal paling cringe pas zaman sekolah yang bikin lu pengen pindah warga negara setiap kali inget momen itu!' },
      { id: 5, text: 'Kalau lu diibaratkan sebagai jajanan pasar atau menu warmindo, lu tuh tipe yang kayak gimana? Apakah Indomie telor kornet tapi kuahnya abis, atau gorengan sisa kemarin?' },
      { id: 6, text: 'Coba tunjuk satu orang di sini yang kalau dapet masalah dikit langsung bikin status galau pake lagu sendu, alias paling tantrum di medsos!' },
      { id: 7, text: 'Lagu apa yang jadi soundtrack hidup lu minggu ini? Lagu pop Indo yang meratapi nasib dompet kering atau lagu jedag-jedug koplo?' },
      { id: 8, text: 'Kalau lu punya khodam pribadi yang super sakti, tugas pertama apa yang bakal lu suruh ke dia? (Awas aja kalau disuruh nyariin link pinjol)' },
      { id: 9, text: 'Sebutin satu habit atau ritual aneh lu pas lagi di kamar mandi yang kalau orang rumah tau pasti bakal langsung istighfar!' },
      { id: 10, text: 'Kalau bisa tukeran nasib sehari sama salah satu orang di sini, lu mau tukeran sama siapa dan hal licik apa yang mau lu lakuin pake saldo m-banking dia?' },
      { id: 11, text: 'Coba tunjukkin satu meme atau stiker WhatsApp di HP lu yang paling akurat menggambarkan kondisi mental lu detik ini!' },
      { id: 12, text: 'Apa useless skill alias keahlian gak penting yang pengen banget lu kuasai cuma buat pamer gak jelas pas ronda malam atau nongkrong?' },
      { id: 13, text: 'Kalau kita tiba-tiba tersesat di hutan angker, siapa orang pertama yang bakal lu jadiin tumbal sajen ke wewe gombel biar lu bisa selamat?' },
      { id: 14, text: 'Apa alasan terlambat paling "ngadi-ngadi" tapi kreatif yang pernah lu pake? (Contoh: ban bocor tapi bocornya di dalem)' },
      { id: 15, text: 'Kalau tongkrongan ini bikin grup kasidah atau orkes dangdut keliling, coba bagi tugas! Siapa yang megang kendang, siapa yang cuma joget pasrah di belakang?' },
      { id: 16, text: 'Sebutin satu konspirasi teori lokal paling gak masuk akal yang sebenernya lu percayai diam-diam karena keseringan nonton TikTok konspirasi!' },
      { id: 17, text: 'Kalau semua hewan di Indo bisa ngomong, hewan apa yang bakal punya attitude paling ngeselin dan suka nge-roast lu pas lagi jalan kaki?' },
      { id: 18, text: 'Mending bau badan lu kayak bau terasi mateng seumur hidup, atau tiap kali lu ngomong, suara lu berubah jadi suara mbak-mbak GPS maps?' },
      { id: 19, text: 'Apa satu barang paling random di kamar lu yang kalau emak lu lagi beberes, pasti bakal langsung dipertanyakan kegunaannya?' },
      { id: 20, text: 'Kalau besok dapet duit kaget 10 miliar dari bansos gaib, hal impulsif dan gak berguna apa yang bakal langsung lu beli hari itu juga?' },
      { id: 21, text: 'Coba tebak, siapa di antara kita yang screen time HP-nya paling parah, alias matanya udah kayak kesirep sama algoritma live TikTok?' },
      { id: 22, text: 'Kalau lu dapet kekuatan super tapi syaratnya harus kayang sambil jalan mundur pas di lampu merah, lu mau kekuatan apa?' },
      { id: 23, text: 'Apa sekte makanan paling sesat yang menurut lu enak banget, padahal orang normal liatnya pengen manggil dinas kesehatan?' },
      { id: 24, text: 'Kalau kita semua keciduk satpol PP pas lagi nongkrong, kira-kira masing-masing dari kita ditangkap karena tuduhan konyol apa?' },
      { id: 25, text: 'Sebutin satu tren lokal zaman sekarang yang menurut lu paling aneh, cringe, dan bikin lu bener-bener gak habis fikri!' },
      { id: 26, text: 'Kalau lu terpaksa harus ganti nama legal di KTP besok, nama se-absurd apa yang bakal lu pilih biar pas dipanggil antrean BPJS bikin seisi ruangan nengok?' },
      { id: 27, text: 'Mending gak bisa pake emoji sama sekali pas chat seumur hidup, atau cuma bisa bales chat pake stiker bapak-bapak WhatsApp yang ada tulisan "Semangat Pagi"? Calon turn-off parah!' },
      { id: 28, text: 'Apa satu kebohongan atau takhayul paling konyol pas kecil yang lu percayai banget, tapi pas gede baru sadar kalau lu cuma dikadalin orang tua?' },
      { id: 29, text: 'Tunjuk satu orang di sini yang mukanya paling keliatan kayak "banyak tanggungan paylater" atau yang auranya paling pasrah sama hidup!' },
      { id: 30, text: 'Kalau tiba-tiba ada invasi alien atau zombie lokal (pocong/kuntilanak) menyerang bumi, siapa di antara kita yang bakal pertama kali numpang idup ke musuh demi selamat?' }
    ]
  },
  {
    id: 'deeptalk',
    name: 'Deep Talk',
    emoji: '🌊',
    color: '#3a86ff',
    textColor: '#ffffff',
    suit: '♠',
    questions: [
      { id: 1, text: 'Hal apa yang belum pernah kamu ceritain ke siapapun?' },
      { id: 2, text: 'Kapan terakhir kali kamu nangis dan kenapa?' },
      { id: 3, text: 'Apa hal yang sedang kamu coba maafkan dari diri sendiri?' },
      { id: 4, text: 'Kapan kamu merasa paling menjadi diri sendiri?' },
      { id: 5, text: 'Apa ketakutan yang akhir-akhir ini sering muncul?' },
      { id: 6, text: 'Apa versi bahagia yang paling sederhana buat kamu?' },
      { id: 7, text: 'Siapa yang paling membentuk cara kamu melihat hidup?' },
      { id: 8, text: 'Apa mimpi lama yang masih kamu simpan diam-diam?' },
      { id: 9, text: 'Hal apa yang ingin kamu dengar saat sedang berat?' },
      { id: 10, text: 'Apa yang kamu harap orang lain lebih pahami tentang kamu?' },
      { id: 11, text: 'Kapan kamu merasa benar-benar didengar?' },
      { id: 12, text: 'Apa keputusan kecil yang ternyata mengubah hidupmu?' },
      { id: 13, text: 'Apa yang sedang kamu pelajari dengan cara yang sulit?' },
      { id: 14, text: 'Kalau bisa ngobrol dengan dirimu lima tahun lalu, mau bilang apa?' },
      { id: 15, text: 'Apa hal yang ingin kamu lepaskan tahun ini?' }
    ]
  },
  {
    id: 'aneh',
    name: 'Aneh',
    emoji: '🌀',
    color: '#06d6a0',
    textColor: '#000000',
    suit: '♦',
    questions: [
      { id: 1, text: 'Kalau semut bisa ngomong, kira-kira topik gosipnya apa?' },
      { id: 2, text: 'Kalau awan punya rasa, rasa apa yang paling masuk akal?' },
      { id: 3, text: 'Kenapa kita bilang tidur ayam, padahal ayam juga bingung?' },
      { id: 4, text: 'Kalau kursi bisa mengeluh, kursi mana yang paling drama?' },
      { id: 5, text: 'Apa benda yang kelihatan biasa tapi mungkin punya rahasia?' },
      { id: 6, text: 'Kalau warna bisa berbohong, warna apa paling mencurigakan?' },
      { id: 7, text: 'Apakah ikan sadar kalau dia basah?' },
      { id: 8, text: 'Kalau bayanganmu resign, apa yang kamu lakukan?' },
      { id: 9, text: 'Menurutmu, pintu lebih sering sedih dibuka atau ditutup?' },
      { id: 10, text: 'Kalau angka punya kepribadian, angka 7 tipe orang seperti apa?' },
      { id: 11, text: 'Kenapa sendok terasa lebih serius daripada garpu?' },
      { id: 12, text: 'Kalau mimpi punya rating, mimpi teranehmu dapat berapa bintang?' },
      { id: 13, text: 'Apa hewan yang paling mungkin punya akun rahasia?' },
      { id: 14, text: 'Kalau kulkas bisa nge-chat, dia akan protes soal apa?' },
      { id: 15, text: 'Apa teori absurd yang diam-diam kamu rasa masuk akal?' }
    ]
  },
  {
    id: 'spicy',
    name: 'Spicy',
    emoji: '🔥',
    color: '#ff6b35',
    textColor: '#000000',
    suit: '♥',
    questions: [
      { id: 1, text: 'Pernah gak lu pura-pura bego atau gak tahu apa-apa tentang suatu info/gosip, padahal aslinya lu udah megang bukti valid sampe ke akar-akarnya? Spill dong momennya!' },
      { id: 2, text: 'Tunjuk satu orang di sini yang bakat alamnya paling cocok jadi "main character" di drama kehidupan nyata alias ratu/raja drama!' },
      { id: 3, text: 'Apa *unpopular opinion* atau opini panas lu tentang tren/kebiasaan Gen Z sekarang yang kalau lu ucapin keras-keras di Twitter/X bakal bikin lu di-cancel massal?' },
      { id: 4, text: 'Kalau dipaksa *spill* satu kebiasaan paling toxic atau manipulatif yang diam-diam sering lu pake buat ngedapetin kemauan lu, apa itu?' },
      { id: 5, text: 'Tunjuk satu orang di tongkrongan ini yang radarnya paling peka kalau ada hawa-hawa canggung (*awkward moment*) atau ada dua orang yang lagi musuhan diem-diem!' },
      { id: 6, text: 'Menurut lu, apa kebohongan kecil paling klise yang paling sering diucapin anak muda Indo zaman sekarang cuma demi formalitas atau nyari aman?' },
      { id: 7, text: 'Pernah gak lu sengaja narik ulur chat, telat bales, atau bikin *story* pancingan cuma buat ngeliat reaksi seseorang dan bikin dia nyariin lu?' },
      { id: 8, text: 'Jujur-jujuran, apa hal pertama yang diam-diam lu nilai dan lu "hakimi" dari penampilan atau *vibes* orang yang baru pertama kali lu temui?' },
      { id: 9, text: 'Tunjuk satu orang di sini yang mukanya paling mencurigakan dan paling mungkin punya "secret folder" atau akun *second/alter* yang isinya aneh-aneh!' }, // wait, user had: "atau akun second/alter"
      { id: 10, text: 'Sebutin satu chat paling nekat, emosional, atau *spicy* yang udah lu ketik panjang lebar, tapi akhirnya lu hapus lagi karena nyali lu mendadak ciut!' },
      { id: 11, text: 'Coba *self-awareness* dikit: apa satu *red flag* terbesar dalam diri lu sendiri yang bikin lu ngerasa, "Sebenernya kasihan juga ya orang yang dapetin gue"?' },
      { id: 12, text: 'Kalau seluruh dunia dipaksa jujur selama 60 detik tanpa konsekuensi, pertanyaan sakral apa yang bakal lu ajuin ke satu orang spesifik di masa lalu lu?' },
      { id: 13, text: 'Apa momen paling menegangkan alias "hampir ketahuan" pas lu lagi ngelakuin hal rahasia/dilarang? Gimana cara lu ngeles pas detik-detik krusial itu?' },
      { id: 14, text: 'Tunjuk satu orang di grup ini yang mukanya paling *poker face*, alias jago banget keliatan tenang dan kalem padahal isi otaknya lagi *panicking* setengah mati!' },
      { id: 15, text: 'Apa rahasia paling gak penting dan konyol yang sebenernya kalau bocor pun gak bakal bikin lu dipenjara, tapi tetep lu simpen rapat-rapat karena tengsin?' },
      { id: 16, text: 'Pernah gak lu sengaja nge-mute atau nge-hide *story* seseorang karena lu ngerasa syirik, males liat hidupnya yang pamer, atau emang lagi gak sreg aja sama dia?' },
      { id: 17, text: 'Jujur, seberapa sering lu manfaatin temen atau kenalan lu cuma demi kelancaran urusan pribadi, koneksi kerjaan, atau diskonan doang?' },
      { id: 18, text: 'Tunjuk satu orang di sini yang kalau ngomong suka gak disaring, paling berpotensi bikin sakit hati, tapi anehnya omongannya sering bener!' },
      { id: 19, text: 'Apa hal paling memalukan yang pernah lu cari di Google *search bar* pake mode *Incognito* karena lu takut algoritmanya bikin malu?' },
      { id: 20, text: 'Pernah gak lu sengaja dateng ke suatu acara atau tempat tongkrongan cuma karena tahu di sana bakal ada musuh lu atau orang yang lu benci, sekadar mau pamer hidup lu lebih oke?' },
      { id: 21, text: 'Di antara kita semua di sini, siapa orang yang diam-diam menurut lu paling pinter nge-gosting orang lain tanpa merasa bersalah sedikit pun?' },
      { id: 22, text: 'Apa gosip atau rumor paling liar tentang diri lu sendiri yang pernah lu denger dari orang lain, padahal fakta aslinya gak kayak gitu sama sekali?' },
      { id: 23, text: 'Kalau lu dibayar 50 juta buat nge-block satu temen terdekat lu di sini selama satu tahun penuh tanpa alasan, lu bakal ambil duitnya gak? Tunjuk orangnya!' },
      { id: 24, text: 'Pernah gak lu nge-stalk mantan atau saingan lu pake *fake account* sampai gak sengaja kepencet *like* di postingan jadul mereka? Gimana cara lu nutupin kepanikan itu?' },
      { id: 25, text: 'Sebutin satu hal dari temen di tongkrongan ini yang sebenernya lu kurang suka atau bikin lu risih, tapi selama ini lu pilih diem demi menjaga kedamaian!' },
      { id: 26, text: 'Menurut lu, di antara kita semua, siapa yang gayanya paling keliatan sok kaya atau paling tinggi gengsinya padahal aslinya dompetnya megap-megap?' },
      { id: 27, text: 'Apa kebohongan paling parah yang pernah lu karang bebas buat ngehindari janjian nongkrong atau kerjaan kelompok? (Misal: mendadak nenek sakit padahal sehat walafiat)' },
      { id: 28, text: 'Pernah gak lu nemu rahasia gelap atau aib temen lu sendiri secara gak sengaja, tapi sampai detik ini lu pura-pura gak tahu demi menjaga perasaan dia?' },
      { id: 29, text: 'Tunjuk satu orang di sini yang kalau urusan asmara/PDKT gerakannya paling licik, *undercover*, tahu-tahu udah jadian aja tanpa ada hilalnya!' },
      { id: 30, text: 'Terakhir, seandainya ada satu orang di ruangan ini yang mendadak nge-backstab atau ngomongin lu di belakang, kira-kira siapa orang pertama yang bakal lu curigai?' }
    ]
  }
]

export function getVibeById(id: string) {
  return vibes.find((vibe) => vibe.id === id)
}
