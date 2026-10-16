// More Level 2 questions (ages 9–13): Quran, prophets, seerah, companions, places. Same format as questions.js.
QUESTIONS.push(
  // ---------- Quran ----------

  {
    id: '2-101', level: 2, type: 'mcq', cat: 'quran',
    q: { ar: 'أيّ سورة سمّاها النبي ﷺ «السبع المثاني والقرآن العظيم»؟', en: 'Which surah did the Prophet ﷺ call “the Seven Oft-Repeated Verses (as-Sab‘ al-Mathani) and the Great Quran”?' },
    options: { ar: ['الفاتحة', 'الإخلاص', 'البقرة', 'يس'], en: ['Al-Fatihah', 'Al-Ikhlas', 'Al-Baqarah', 'Ya-Sin'] },
    answer: 0,
    explain: {
      ar: 'قال النبي ﷺ: «الحمد لله رب العالمين هي السبع المثاني والقرآن العظيم الذي أوتيته». وسُمّيت «المثاني» لأنها تُثنّى، أي تُكرَّر في كل ركعة.',
      en: 'The Prophet ﷺ said: “Al-hamdu lillahi Rabbil-‘alamin is the Seven Oft-Repeated Verses and the Great Quran that I have been given.” They are called “oft-repeated” because we recite them in every rak‘ah.',
    },
    source: { ar: 'صحيح البخاري 4474؛ سورة الحجر، الآية 87', en: 'Sahih al-Bukhari 4474; Quran 15:87' },
  },
  {
    id: '2-102', level: 2, type: 'mcq', cat: 'quran',
    q: { ar: 'ما السورة التي عدد آياتها ثلاثون آية، وشفعت لرجل كان يقرؤها حتى غُفر له؟', en: 'Which surah of thirty verses interceded for a man who used to recite it, until he was forgiven?' },
    options: { ar: ['الملك', 'يس', 'الكهف', 'الرحمن'], en: ['Al-Mulk', 'Ya-Sin', 'Al-Kahf', 'Ar-Rahman'] },
    answer: 0,
    explain: {
      ar: 'قال النبي ﷺ: «إن سورة من القرآن ثلاثون آية شفعت لرجل حتى غُفر له، وهي: تبارك الذي بيده الملك». وهي أول سورة في الجزء التاسع والعشرين، ولذلك يُسمّى «جزء تبارك».',
      en: 'The Prophet ﷺ said: “There is a surah of the Quran, thirty verses long, that interceded for a man until he was forgiven: Tabarakal-ladhi biyadihil-mulk.” It opens the 29th juz’, which is why that juz’ is called Juz’ Tabarak.',
    },
    source: { ar: 'سنن أبي داود؛ سنن الترمذي (حديث حسن)', en: 'Sunan Abi Dawud; Sunan at-Tirmidhi (graded hasan)' },
  },
  {
    id: '2-103', level: 2, type: 'mcq', cat: 'quran',
    q: { ar: 'في أي سورة تتكرر الآية: ﴿فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ﴾؟', en: 'In which surah is the verse “So which of the favours of your Lord would you deny?” repeated again and again?' },
    options: { ar: ['الرحمن', 'القمر', 'الواقعة', 'المرسلات'], en: ['Ar-Rahman', 'Al-Qamar', 'Al-Waqi‘ah', 'Al-Mursalat'] },
    answer: 0,
    explain: {
      ar: 'تكررت هذه الآية في سورة الرحمن إحدى وثلاثين مرة، والخطاب فيها للإنس والجن معًا. أما سورة المرسلات فتتكرر فيها آية أخرى: ﴿وَيْلٌ يَوْمَئِذٍ لِّلْمُكَذِّبِينَ﴾.',
      en: 'This verse is repeated 31 times in Surah Ar-Rahman, speaking to both humans and jinn. Surah Al-Mursalat has a different repeated verse: “Woe, that Day, to the deniers.”',
    },
    source: { ar: 'سورة الرحمن، الآية 13؛ سورة المرسلات، الآية 15', en: 'Quran 55:13; 77:15' },
  },
  {
    id: '2-104', level: 2, type: 'mcq', cat: 'quran',
    q: { ar: 'في أي سورة وردت قصة سليمان عليه السلام مع الهدهد وملكة سبأ؟', en: 'In which surah is the story of Sulayman (Solomon), the hoopoe and the Queen of Saba’ (Sheba)?' },
    options: { ar: ['النمل', 'سبأ', 'القصص', 'ص'], en: ['An-Naml', 'Saba’', 'Al-Qasas', 'Sad'] },
    answer: 0,
    explain: {
      ar: 'جاءت القصة في سورة النمل. أما سورة سبأ فتحكي قصة أخرى: كيف أرسل الله على قوم سبأ سيل العَرِم لمّا أعرضوا عن شكره.',
      en: 'The story is in Surah An-Naml. Surah Saba’ tells a different story: how Allah sent a great flood on the people of Saba’ when they turned away from thanking Him.',
    },
    source: { ar: 'سورة النمل، الآيات 20–44؛ سورة سبأ، الآيتان 15–16', en: 'Quran 27:20–44; 34:15–16' },
  },
  {
    id: '2-105', level: 2, type: 'mcq', cat: 'quran',
    q: { ar: 'ما أطول آية في القرآن الكريم؟', en: 'What is the longest verse (ayah) in the Quran?' },
    options: {
      ar: ['آية الدَّين في سورة البقرة', 'آية الكرسي', 'آية المواريث في سورة النساء', 'آية الوضوء في سورة المائدة'],
      en: ['The verse of debt (Ayat ad-Dayn) in Al-Baqarah', 'Ayat al-Kursi', 'The verse of inheritance in An-Nisa’', 'The verse of wudu’ in Al-Ma’idah'],
    },
    answer: 0,
    explain: {
      ar: 'آية الدَّين هي الآية 282 من سورة البقرة، وتأمر بكتابة الدَّين والإشهاد عليه حفظًا لحقوق الناس. فأطول آية في القرآن تعلّمنا الأمانة والعدل في المعاملات.',
      en: 'Ayat ad-Dayn (2:282) tells believers to write down loans and bring witnesses, to protect people’s rights. So the longest verse in the Quran teaches honesty in dealing with money.',
    },
    source: { ar: 'سورة البقرة، الآية 282', en: 'Quran 2:282' },
  },
  {
    id: '2-106', level: 2, type: 'tf', cat: 'quran',
    q: { ar: 'نزل القرآن الكريم على النبي ﷺ في مدة ثلاث عشرة سنة تقريبًا.', en: 'The Quran was revealed to the Prophet ﷺ over a period of about thirteen years.' },
    answer: false,
    explain: {
      ar: 'نزل القرآن في نحو ثلاث وعشرين سنة: ثلاث عشرة سنة في مكة، وعشر سنين في المدينة بعد الهجرة. ولهذا توصف السور بأنها مكية أو مدنية.',
      en: 'The Quran was revealed over about twenty-three years: thirteen years in Makkah and ten in Madinah after the Hijrah. That is why surahs are described as Makki or Madani.',
    },
    source: { ar: 'صحيح البخاري، كتاب مناقب الأنصار (حديث ابن عباس)', en: 'Sahih al-Bukhari, Book of the Merits of the Ansar (hadith of Ibn Abbas)' },
  },
  {
    id: '2-107', level: 2, type: 'tf', cat: 'quran',
    q: { ar: 'لبث أصحاب الكهف نائمين في كهفهم مئة سنة.', en: 'The People of the Cave slept in their cave for one hundred years.' },
    answer: false,
    explain: {
      ar: 'لبثوا ثلاثمئة سنة وتسع سنين: ﴿وَلَبِثُوا فِي كَهْفِهِمْ ثَلَاثَ مِائَةٍ سِنِينَ وَازْدَادُوا تِسْعًا﴾. أما الذي أماته الله مئة عام ثم بعثه فهو الرجل الذي مرّ على قرية خاوية، وقصته في سورة البقرة.',
      en: 'They stayed 309 years: “They remained in their cave three hundred years, and added nine.” The man whom Allah caused to die for a hundred years and then brought back is a different story, in Surah Al-Baqarah.',
    },
    source: { ar: 'سورة الكهف، الآية 25؛ سورة البقرة، الآية 259', en: 'Quran 18:25; 2:259' },
  },
  {
    id: '2-108', level: 2, type: 'tf', cat: 'quran',
    q: { ar: 'تكفّل الله تعالى بنفسه بحفظ القرآن الكريم من التحريف.', en: 'Allah Himself has promised to protect the Quran from being changed.' },
    answer: true,
    explain: {
      ar: 'قال تعالى: ﴿إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ﴾، ولذلك بقي القرآن كما أُنزل حرفًا بحرف، ويحفظه ملايين المسلمين في صدورهم.',
      en: '“Indeed, it is We who sent down the Reminder, and indeed, We will be its guardian.” That is why the Quran has stayed exactly as it was revealed, letter by letter, and millions of Muslims know it by heart.',
    },
    source: { ar: 'سورة الحجر، الآية 9', en: 'Quran 15:9' },
  },
  {
    id: '2-109', level: 2, type: 'order', cat: 'quran',
    q: { ar: 'رتّب هذه السور حسب ترتيبها في المصحف، من الأول إلى الأخير.', en: 'Put these surahs in their order in the Mushaf, from first to last.' },
    items: { ar: ['يوسف', 'الكهف', 'يس', 'الملك'], en: ['Yusuf', 'Al-Kahf', 'Ya-Sin', 'Al-Mulk'] },
    explain: {
      ar: 'يوسف هي السورة 12، والكهف 18، ويس 36، والملك 67. وهذا هو الترتيب الذي اجتمع عليه الصحابة رضي الله عنهم في مصحف عثمان رضي الله عنه.',
      en: 'Yusuf is surah 12, Al-Kahf 18, Ya-Sin 36 and Al-Mulk 67. This is the order the Companions agreed on in the Mushaf of Uthman.',
    },
    source: { ar: 'ترتيب سور المصحف', en: 'Order of the surahs in the Mushaf' },
  },
  {
    id: '2-110', level: 2, type: 'who', cat: 'quran',
    clues: {
      ar: ['كنت من قوم موسى عليه السلام، لكنني بغيت عليهم وتكبّرت.', 'آتاني الله من الكنوز ما إن مفاتحه لتثقل على الجماعة من الرجال الأقوياء.', 'قلت: إنما أوتيت هذا المال على علم عندي، فخسف الله بي وبداري الأرض.'],
      en: ['I was from the people of Musa (Moses), but I treated them with arrogance.', 'Allah gave me so much treasure that even its keys were a heavy load for a group of strong men.', 'I said my wealth came from my own knowledge, so Allah made the earth swallow me and my house.'],
    },
    options: { ar: ['قارون', 'هامان', 'فرعون', 'السامري'], en: ['Qarun (Korah)', 'Haman', 'Fir‘awn (Pharaoh)', 'As-Samiri'] },
    answer: 0,
    explain: {
      ar: 'تمنّى بعض الناس أن يكون لهم مثل مال قارون، فلما خُسف به قالوا: ﴿لَوْلَا أَن مَّنَّ اللَّهُ عَلَيْنَا لَخَسَفَ بِنَا﴾. فالمال نعمة نشكر الله عليها، لا نتكبّر بها.',
      en: 'Some people had wished for wealth like Qarun’s. When the earth swallowed him, they said: “If Allah had not been gracious to us, He would have made it swallow us too.” Wealth is a blessing to thank Allah for, not to show off.',
    },
    source: { ar: 'سورة القصص، الآيات 76–82', en: 'Quran 28:76–82' },
  },

  // ---------- Prophets ----------

  {
    id: '2-111', level: 2, type: 'mcq', cat: 'prophets',
    q: { ar: 'عن أي نبي قال الله تعالى: ﴿وَرَفَعْنَاهُ مَكَانًا عَلِيًّا﴾؟', en: 'About which prophet did Allah say: “And We raised him to a high station”?' },
    options: { ar: ['إدريس عليه السلام', 'إلياس عليه السلام', 'اليسع عليه السلام', 'ذو الكفل عليه السلام'], en: ['Idris', 'Ilyas (Elijah)', 'Al-Yasa‘ (Elisha)', 'Dhul-Kifl'] },
    answer: 0,
    explain: {
      ar: 'وصف الله إدريس عليه السلام بأنه ﴿كَانَ صِدِّيقًا نَّبِيًّا﴾، ولقيه النبي ﷺ في السماء الرابعة ليلة المعراج.',
      en: 'Allah described Idris as “a man of truth and a prophet”. On the night of the Mi‘raj, the Prophet ﷺ met him in the fourth heaven.',
    },
    source: { ar: 'سورة مريم، الآيتان 56–57؛ صحيح مسلم 162', en: 'Quran 19:56–57; Sahih Muslim 162' },
  },
  {
    id: '2-112', level: 2, type: 'mcq', cat: 'prophets',
    q: { ar: 'كم لبث نوح عليه السلام في قومه يدعوهم إلى الله، كما ذكر القرآن الكريم؟', en: 'According to the Quran, how long did Nuh (Noah) stay among his people, calling them to Allah?' },
    options: { ar: ['950 سنة', '1000 سنة', '900 سنة', '500 سنة'], en: ['950 years', '1,000 years', '900 years', '500 years'] },
    answer: 0,
    explain: {
      ar: 'قال تعالى: ﴿فَلَبِثَ فِيهِمْ أَلْفَ سَنَةٍ إِلَّا خَمْسِينَ عَامًا﴾، ومع هذه المدة الطويلة لم يؤمن معه إلا قليل.',
      en: 'Allah says: “He remained among them a thousand years minus fifty.” Even after all that time, only a few believed with him.',
    },
    source: { ar: 'سورة العنكبوت، الآية 14؛ سورة هود، الآية 40', en: 'Quran 29:14; 11:40' },
  },
  {
    id: '2-113', level: 2, type: 'mcq', cat: 'prophets',
    q: { ar: 'ما اسم والد مريم أم عيسى عليه السلام؟', en: 'What was the name of the father of Maryam, the mother of Isa (Jesus)?' },
    options: { ar: ['عمران', 'زكريا', 'هارون', 'يعقوب'], en: ['‘Imran', 'Zakariyya', 'Harun', 'Ya‘qub'] },
    answer: 0,
    explain: {
      ar: 'قال تعالى: ﴿وَمَرْيَمَ ابْنَتَ عِمْرَانَ﴾. أما زكريا عليه السلام فهو الذي كفلها، وكان قومها ينادونها: ﴿يَا أُخْتَ هَارُونَ﴾. وسورة آل عمران سُمّيت باسم عائلتها.',
      en: 'Allah says: “And Maryam, the daughter of ‘Imran.” Zakariyya was her guardian, and her people called her “sister of Harun”. Surah Al ‘Imran is named after her family.',
    },
    source: { ar: 'سورة التحريم، الآية 12؛ سورة آل عمران، الآيات 35–37؛ سورة مريم، الآية 28', en: 'Quran 66:12; 3:35–37; 19:28' },
  },
  {
    id: '2-114', level: 2, type: 'tf', cat: 'prophets',
    q: { ar: 'إسحاق عليه السلام هو الابن الأكبر لإبراهيم عليه السلام.', en: 'Ishaq (Isaac) was the elder son of Ibrahim (Abraham).' },
    answer: false,
    explain: {
      ar: 'إسماعيل عليه السلام هو الأكبر، وُلد لإبراهيم من هاجر، ثم بشّرت الملائكة إبراهيم وسارة بإسحاق على كِبَر. وقال إبراهيم: ﴿الْحَمْدُ لِلَّهِ الَّذِي وَهَبَ لِي عَلَى الْكِبَرِ إِسْمَاعِيلَ وَإِسْحَاقَ﴾.',
      en: 'Isma‘il (Ishmael) was the elder son, born to Hajar. Later the angels gave Ibrahim and Sarah the good news of Ishaq in their old age. Ibrahim said: “Praise be to Allah, who granted me in old age Isma‘il and Ishaq.”',
    },
    source: { ar: 'سورة إبراهيم، الآية 39؛ سورة هود، الآيات 69–72', en: 'Quran 14:39; 11:69–72' },
  },
  {
    id: '2-115', level: 2, type: 'tf', cat: 'prophets',
    q: { ar: 'أرسل الله هودًا عليه السلام إلى قوم ثمود.', en: 'Allah sent Prophet Hud to the people of Thamud.' },
    answer: false,
    explain: {
      ar: 'أُرسل هود عليه السلام إلى قوم عاد، وأُرسل صالح عليه السلام إلى ثمود. وكانت ثمود تنحت من الجبال بيوتًا.',
      en: 'Hud was sent to the people of ‘Ad, and Salih was sent to Thamud. Thamud were known for carving houses out of the mountains.',
    },
    source: { ar: 'سورة الأعراف، الآيات 65، 73–74', en: 'Quran 7:65, 7:73–74' },
  },
  {
    id: '2-116', level: 2, type: 'tf', cat: 'prophets',
    q: { ar: 'رفع الله عيسى عليه السلام إليه حيًّا، ولم يُقتل ولم يُصلب.', en: 'Allah raised Isa (Jesus) up to Himself alive; he was not killed and not crucified.' },
    answer: true,
    explain: {
      ar: 'قال تعالى: ﴿وَمَا قَتَلُوهُ وَمَا صَلَبُوهُ وَلَكِن شُبِّهَ لَهُمْ﴾ ﴿بَل رَّفَعَهُ اللَّهُ إِلَيْهِ﴾. وأخبر النبي ﷺ أن عيسى عليه السلام سينزل في آخر الزمان حَكَمًا عادلًا.',
      en: 'Allah says: “They did not kill him, nor did they crucify him, but it was made to appear so to them… Rather, Allah raised him up to Himself.” The Prophet ﷺ told us Isa will come down again before the Last Day as a just ruler.',
    },
    source: { ar: 'سورة النساء، الآيتان 157–158؛ صحيح البخاري وصحيح مسلم (أحاديث نزول عيسى عليه السلام)', en: 'Quran 4:157–158; Sahih al-Bukhari and Sahih Muslim (hadiths on the descent of Isa)' },
  },
  {
    id: '2-117', level: 2, type: 'order', cat: 'prophets',
    q: { ar: 'رتّب هؤلاء الأنبياء حسب النسب، من الجدّ الأعلى إلى الحفيد (الأقدم أولًا).', en: 'Put these prophets in family order, from great-grandfather down to great-grandson (oldest first).' },
    items: { ar: ['إبراهيم', 'إسحاق', 'يعقوب', 'يوسف'], en: ['Ibrahim (Abraham)', 'Ishaq (Isaac)', 'Ya‘qub (Jacob)', 'Yusuf (Joseph)'] },
    explain: {
      ar: 'قال يوسف عليه السلام: ﴿وَاتَّبَعْتُ مِلَّةَ آبَائِي إِبْرَاهِيمَ وَإِسْحَاقَ وَيَعْقُوبَ﴾، ووصفه النبي ﷺ بأنه «الكريم ابن الكريم ابن الكريم ابن الكريم»: أربعة أنبياء في نسب واحد.',
      en: 'Yusuf said: “I follow the religion of my forefathers, Ibrahim, Ishaq and Ya‘qub.” The Prophet ﷺ called him “the noble, son of the noble, son of the noble, son of the noble”: four prophets in one family line.',
    },
    source: { ar: 'سورة يوسف، الآية 38؛ صحيح البخاري، كتاب أحاديث الأنبياء', en: 'Quran 12:38; Sahih al-Bukhari, Book of the Prophets' },
  },
  {
    id: '2-118', level: 2, type: 'who', cat: 'prophets',
    clues: {
      ar: ['أثنى الله عليّ بأني كنت صادق الوعد، وكنت آمر أهلي بالصلاة والزكاة.', 'كنت رضيعًا مع أمي في وادٍ لا ماء فيه، فتفجّر لنا ماء زمزم.', 'ساعدت أبي إبراهيم عليه السلام في رفع قواعد الكعبة.'],
      en: ['Allah praised me for being true to my promise, and I used to tell my family to pray and give zakah.', 'I was a baby with my mother in a valley with no water, and the water of Zamzam gushed out for us.', 'I helped my father Ibrahim raise the foundations of the Kaaba.'],
    },
    options: { ar: ['إسماعيل عليه السلام', 'إسحاق عليه السلام', 'يعقوب عليه السلام', 'هارون عليه السلام'], en: ['Isma‘il (Ishmael)', 'Ishaq (Isaac)', 'Ya‘qub (Jacob)', 'Harun (Aaron)'] },
    answer: 0,
    explain: {
      ar: 'من ذرية إسماعيل عليه السلام جاءت قبائل العرب في الحجاز ومنها قريش، ومن نسله وُلد نبينا محمد ﷺ.',
      en: 'The Arab tribes of the Hijaz, including Quraysh, descend from Isma‘il, and our Prophet Muhammad ﷺ is one of his descendants.',
    },
    source: { ar: 'سورة مريم، الآيتان 54–55؛ سورة البقرة، الآية 127؛ صحيح البخاري 3364', en: 'Quran 19:54–55; 2:127; Sahih al-Bukhari 3364' },
  },
  {
    id: '2-119', level: 2, type: 'who', cat: 'prophets',
    clues: {
      ar: ['آتاني الله الحُكم والحكمة وأنا صبي صغير.', 'كنت بارًّا بوالديّ، ولم أكن جبارًا عصيًّا.', 'لم يُسمَّ أحد باسمي قبلي، وبُشّر بي أبي زكريا عليه السلام وهو شيخ كبير.'],
      en: ['Allah gave me wisdom and judgement while I was still a child.', 'I was dutiful to my parents, and I was never arrogant or disobedient.', 'No one before me had my name, and my father Zakariyya was given the good news of me in his old age.'],
    },
    options: { ar: ['يحيى عليه السلام', 'عيسى عليه السلام', 'إسماعيل عليه السلام', 'إسحاق عليه السلام'], en: ['Yahya (John)', 'Isa (Jesus)', 'Isma‘il (Ishmael)', 'Ishaq (Isaac)'] },
    answer: 0,
    explain: {
      ar: 'في رحلة المعراج لقي النبي ﷺ يحيى وعيسى عليهما السلام معًا في السماء الثانية، وهما ابنا خالة.',
      en: 'On the night of the Mi‘raj, the Prophet ﷺ met Yahya and Isa together in the second heaven. They were cousins, the sons of two sisters.',
    },
    source: { ar: 'سورة مريم، الآيات 7، 12–14؛ صحيح مسلم 162', en: 'Quran 19:7, 19:12–14; Sahih Muslim 162' },
  },
  {
    id: '2-120', level: 2, type: 'who', cat: 'prophets',
    clues: {
      ar: ['آمنت بإبراهيم عليه السلام وصدّقت دعوته.', 'جاءتني الملائكة في صورة ضيوف من الرجال، فخفت عليهم من قومي.', 'فعل قومي فاحشة لم يسبقهم بها أحد، فجعل الله عالي قريتهم سافلها، وهلكت امرأتي معهم.'],
      en: ['I believed in Ibrahim (Abraham) and his message.', 'Angels came to me looking like human guests, and I was afraid of what my people would do to them.', 'My people committed a shameful sin no one had done before them, so Allah turned their towns upside down, and my wife was destroyed with them.'],
    },
    options: { ar: ['لوط عليه السلام', 'شعيب عليه السلام', 'صالح عليه السلام', 'هود عليه السلام'], en: ['Lut (Lot)', 'Shu‘ayb', 'Salih', 'Hud'] },
    answer: 0,
    explain: {
      ar: 'أمر الله لوطًا عليه السلام أن يخرج بأهله في الليل ولا يلتفت منهم أحد، وجعل امرأته مثلًا لمن لا ينفعه قربه من الصالحين ما دام كافرًا.',
      en: 'Allah told Lut to leave at night with his family, and that none of them should look back. Allah made his wife an example: being close to a righteous person does not help someone who disbelieves.',
    },
    source: { ar: 'سورة العنكبوت، الآية 26؛ سورة هود، الآيات 77–82؛ سورة التحريم، الآية 10', en: 'Quran 29:26; 11:77–82; 66:10' },
  },

  // ---------- Seerah ----------

  {
    id: '2-121', level: 2, type: 'mcq', cat: 'seerah',
    q: { ar: 'بعد وفاة أمه آمنة، من الذي كفل النبي ﷺ أولًا؟', en: 'After his mother Aminah died, who was the first to take care of the young Prophet ﷺ?' },
    options: { ar: ['جده عبد المطلب', 'عمه أبو طالب', 'عمه العباس', 'عمه حمزة'], en: ['His grandfather ‘Abd al-Muttalib', 'His uncle Abu Talib', 'His uncle al-‘Abbas', 'His uncle Hamzah'] },
    answer: 0,
    explain: {
      ar: 'توفيت آمنة والنبي ﷺ في السادسة من عمره، فكفله جده عبد المطلب، فلما توفي جده والنبي ﷺ في الثامنة كفله عمه أبو طالب.',
      en: 'Aminah died when the Prophet ﷺ was six. His grandfather ‘Abd al-Muttalib took care of him, and when his grandfather died two years later, his uncle Abu Talib took over.',
    },
    source: { ar: 'سيرة ابن هشام؛ الرحيق المختوم', en: 'Sirat Ibn Hisham; Ar-Raheeq Al-Makhtum' },
  },
  {
    id: '2-122', level: 2, type: 'mcq', cat: 'seerah',
    q: { ar: 'كم كان عدد الرماة الذين وضعهم النبي ﷺ على الجبل يوم أحد؟', en: 'How many archers did the Prophet ﷺ place on the hill at the Battle of Uhud?' },
    options: { ar: ['خمسون', 'مئة', 'ثلاثون', 'سبعون'], en: ['Fifty', 'One hundred', 'Thirty', 'Seventy'] },
    answer: 0,
    explain: {
      ar: 'أمّر عليهم عبد الله بن جبير رضي الله عنه وأمرهم ألا يتركوا مكانهم، فلما ظن أكثرهم أن المعركة انتهت نزلوا، فالتفّ خالد بن الوليد (قبل إسلامه) بالخيل من خلف المسلمين.',
      en: 'He made ‘Abdullah ibn Jubayr their leader and told them not to leave their place. When most of them thought the battle was won and came down, Khalid ibn al-Walid (before he became Muslim) led the cavalry around behind the Muslims.',
    },
    source: { ar: 'صحيح البخاري، كتاب الجهاد والسير (حديث البراء بن عازب)', en: 'Sahih al-Bukhari, Book of Jihad (hadith of al-Bara’ ibn ‘Azib)' },
  },
  {
    id: '2-123', level: 2, type: 'mcq', cat: 'seerah',
    q: { ar: 'بعد نزول الوحي أول مرة، ذهبت خديجة رضي الله عنها بالنبي ﷺ إلى ابن عمها الذي كان قد قرأ الكتب السابقة. من هو؟', en: 'After the first revelation, Khadijah took the Prophet ﷺ to her cousin, an old man who had read the earlier scriptures. Who was he?' },
    options: { ar: ['ورقة بن نوفل', 'زيد بن عمرو بن نفيل', 'أبو طالب', 'أبو بكر الصديق'], en: ['Waraqah ibn Nawfal', 'Zayd ibn ‘Amr ibn Nufayl', 'Abu Talib', 'Abu Bakr as-Siddiq'] },
    answer: 0,
    explain: {
      ar: 'قال ورقة: هذا الناموس الذي نزّل الله على موسى، وتمنّى أن يكون حيًّا حين يُخرج النبيَّ ﷺ قومُه، فقال النبي ﷺ متعجبًا: «أوَمُخرجيّ هم؟».',
      en: 'Waraqah said: “This is the same angel that Allah sent to Musa,” and wished he could be alive when the Prophet’s ﷺ people would drive him out. The Prophet ﷺ asked in surprise: “Will they really drive me out?”',
    },
    source: { ar: 'صحيح البخاري 3', en: 'Sahih al-Bukhari 3' },
  },
  {
    id: '2-124', level: 2, type: 'mcq', cat: 'seerah',
    q: { ar: 'في الهجرة، من الذي لحق بالنبي ﷺ طمعًا في جائزة قريش، فساخت قوائم فرسه في الأرض؟', en: 'During the Hijrah, who chased the Prophet ﷺ hoping to win Quraysh’s reward, until his horse’s legs sank into the ground?' },
    options: { ar: ['سراقة بن مالك', 'خالد بن الوليد', 'عكرمة بن أبي جهل', 'أمية بن خلف'], en: ['Suraqah ibn Malik', 'Khalid ibn al-Walid', '‘Ikrimah ibn Abi Jahl', 'Umayyah ibn Khalaf'] },
    answer: 0,
    explain: {
      ar: 'جعلت قريش جائزة كبيرة لمن يأتي بالنبي ﷺ أو بأبي بكر. فلما ساخت قوائم فرس سراقة مرة بعد مرة طلب الأمان، وصار يردّ الطالبين عنهما، ثم أسلم بعد ذلك.',
      en: 'Quraysh had promised a big reward for anyone who caught the Prophet ﷺ or Abu Bakr. After his horse sank again and again, Suraqah asked for a promise of safety and turned other searchers away. He later became a Muslim.',
    },
    source: { ar: 'صحيح البخاري 3906؛ سيرة ابن هشام', en: 'Sahih al-Bukhari 3906; Sirat Ibn Hisham' },
  },
  {
    id: '2-125', level: 2, type: 'tf', cat: 'seerah',
    q: { ar: 'سُمّي «عام الحزن» بهذا الاسم لأن عبد المطلب جدّ النبي ﷺ توفي فيه.', en: 'The “Year of Sorrow” got its name because the Prophet’s ﷺ grandfather, ‘Abd al-Muttalib, died in it.' },
    answer: false,
    explain: {
      ar: 'عام الحزن هو العام العاشر من البعثة، وفيه توفيت خديجة رضي الله عنها وعمه أبو طالب. أما جده عبد المطلب فتوفي قبل ذلك بكثير، والنبي ﷺ في الثامنة من عمره.',
      en: 'The Year of Sorrow was the tenth year of prophethood, when Khadijah and his uncle Abu Talib both died. His grandfather ‘Abd al-Muttalib had died long before, when the Prophet ﷺ was eight.',
    },
    source: { ar: 'الرحيق المختوم؛ سيرة ابن هشام', en: 'Ar-Raheeq Al-Makhtum; Sirat Ibn Hisham' },
  },
  {
    id: '2-126', level: 2, type: 'tf', cat: 'seerah',
    q: { ar: 'في غزوة بدر أعجبت المسلمين كثرتُهم، فلم تُغنِ عنهم شيئًا في أول المعركة.', en: 'At the Battle of Badr, the Muslims were pleased with their large numbers, but their numbers did not help them at the start of the battle.' },
    answer: false,
    explain: {
      ar: 'هذا كان في غزوة حنين: ﴿وَيَوْمَ حُنَيْنٍ إِذْ أَعْجَبَتْكُمْ كَثْرَتُكُمْ فَلَمْ تُغْنِ عَنكُمْ شَيْئًا﴾. أما في بدر فكان المسلمون قليلين: ﴿وَلَقَدْ نَصَرَكُمُ اللَّهُ بِبَدْرٍ وَأَنتُمْ أَذِلَّةٌ﴾.',
      en: 'That was at the Battle of Hunayn: “On the day of Hunayn, when your great numbers pleased you, but they did not help you at all.” At Badr the Muslims were few: “Allah had already given you victory at Badr while you were few and weak.”',
    },
    source: { ar: 'سورة التوبة، الآية 25؛ سورة آل عمران، الآية 123', en: 'Quran 9:25; 3:123' },
  },
  {
    id: '2-127', level: 2, type: 'tf', cat: 'seerah',
    q: { ar: 'على القول المشهور، توفي عبد الله والد النبي ﷺ قبل أن يولد النبي ﷺ.', en: 'According to the most well-known view, the Prophet’s ﷺ father, ‘Abdullah, died before the Prophet ﷺ was born.' },
    answer: true,
    explain: {
      ar: 'توفي عبد الله في يثرب (المدينة) وهو عائد من رحلة تجارية، فوُلد النبي ﷺ يتيمًا، وقال الله له: ﴿أَلَمْ يَجِدْكَ يَتِيمًا فَآوَى﴾.',
      en: '‘Abdullah died in Yathrib (Madinah) on his way back from a trade journey, so the Prophet ﷺ was born an orphan. Allah says to him: “Did He not find you an orphan and give you shelter?”',
    },
    source: { ar: 'سيرة ابن هشام؛ سورة الضحى، الآية 6', en: 'Sirat Ibn Hisham; Quran 93:6' },
  },
  {
    id: '2-128', level: 2, type: 'order', cat: 'seerah',
    q: { ar: 'رتّب هذه الأحداث من السيرة النبوية من الأقدم إلى الأحدث.', en: 'Put these events of the seerah in order, earliest first.' },
    items: {
      ar: ['نزول الوحي في غار حراء', 'الهجرة إلى الحبشة', 'بيعتا العقبة', 'الهجرة إلى المدينة'],
      en: ['The first revelation in the Cave of Hira', 'The migration to Abyssinia', 'The Pledges of al-‘Aqabah', 'The Hijrah to Madinah'],
    },
    explain: {
      ar: 'كانت الهجرة إلى الحبشة في السنة الخامسة من البعثة، وبيعتا العقبة في موسمَي الحج في السنتين الثانية عشرة والثالثة عشرة، ثم كانت الهجرة إلى المدينة بعدها بأشهر.',
      en: 'The migration to Abyssinia was in the fifth year of prophethood. The two Pledges of al-‘Aqabah were made at the Hajj seasons of the 12th and 13th years, and the Hijrah to Madinah followed a few months later.',
    },
    source: { ar: 'الرحيق المختوم؛ سيرة ابن هشام', en: 'Ar-Raheeq Al-Makhtum; Sirat Ibn Hisham' },
  },
  {
    id: '2-129', level: 2, type: 'order', cat: 'seerah',
    q: { ar: 'رتّب هذه الأحداث التي وقعت بعد الهجرة من الأقدم إلى الأحدث.', en: 'Put these events after the Hijrah in order, from earliest to latest.' },
    items: {
      ar: ['صلح الحديبية', 'فتح خيبر', 'فتح مكة', 'غزوة تبوك'],
      en: ['The Treaty of Hudaybiyyah', 'The conquest of Khaybar', 'The conquest of Makkah', 'The expedition of Tabuk'],
    },
    explain: {
      ar: 'كان صلح الحديبية سنة 6 هـ، وفتح خيبر سنة 7 هـ، وفتح مكة سنة 8 هـ، وغزوة تبوك سنة 9 هـ، وهي آخر غزوة خرج فيها النبي ﷺ بنفسه.',
      en: 'Hudaybiyyah was in 6 AH, Khaybar in 7 AH, the conquest of Makkah in 8 AH and Tabuk in 9 AH. Tabuk was the last expedition the Prophet ﷺ led himself.',
    },
    source: { ar: 'الرحيق المختوم؛ البداية والنهاية', en: 'Ar-Raheeq Al-Makhtum; Al-Bidaya wan-Nihaya' },
  },
  {
    id: '2-130', level: 2, type: 'who', cat: 'seerah',
    clues: {
      ar: ['كنت إحدى امرأتين فقط حضرتا بيعة العقبة الثانية.', 'يوم أحد، حين تفرّق كثير من الناس، وقفت أقاتل دفاعًا عن النبي ﷺ حتى جُرحت جراحًا كثيرة.', 'أنا من الأنصار، وكنيتي «أم عُمارة».'],
      en: ['I was one of only two women at the Second Pledge of al-‘Aqabah.', 'At Uhud, when many people scattered, I stood fighting to defend the Prophet ﷺ until I was badly wounded.', 'I am from the Ansar, and I am known as “Umm ‘Umarah”.'],
    },
    options: { ar: ['نسيبة بنت كعب', 'أم سليم', 'أسماء بنت أبي بكر', 'أم أيمن'], en: ['Nusaybah bint Ka‘b', 'Umm Sulaym', 'Asma’ bint Abi Bakr', 'Umm Ayman'] },
    answer: 0,
    explain: {
      ar: 'خرجت أم عمارة رضي الله عنها يوم أحد لتسقي الجرحى، فلما رأت الخطر يقترب من النبي ﷺ دافعت عنه بنفسها، وكان ابنها معها في المعركة.',
      en: 'Umm ‘Umarah first went out at Uhud to give water to the wounded. When she saw danger coming close to the Prophet ﷺ, she defended him herself, and her son fought in the battle too.',
    },
    source: { ar: 'سيرة ابن هشام؛ الطبقات الكبرى لابن سعد', en: 'Sirat Ibn Hisham; Tabaqat Ibn Sa‘d' },
  },

  // ---------- Companions ----------

  {
    id: '2-131', level: 2, type: 'mcq', cat: 'companions',
    q: { ar: 'لما أمر أبو بكر رضي الله عنه بجمع القرآن في مصحف واحد، أيّ صحابي شاب من كتّاب الوحي تولّى هذه المهمة؟', en: 'When Abu Bakr ordered the Quran to be gathered into one copy, which young Companion, a scribe of the revelation, was given the task?' },
    options: { ar: ['زيد بن ثابت', 'أُبيّ بن كعب', 'عبد الله بن مسعود', 'معاذ بن جبل'], en: ['Zayd ibn Thabit', 'Ubayy ibn Ka‘b', '‘Abdullah ibn Mas‘ud', 'Mu‘adh ibn Jabal'] },
    answer: 0,
    explain: {
      ar: 'قال زيد رضي الله عنه: «فوالله لو كلّفوني نقل جبل من الجبال ما كان أثقل عليّ مما أمرني به من جمع القرآن». فتتبّع القرآن يجمعه من الصحف وصدور الرجال.',
      en: 'Zayd said: “By Allah, if they had asked me to move a mountain, it would not have been harder for me than collecting the Quran.” He gathered it from written pieces and from the memories of the Companions.',
    },
    source: { ar: 'صحيح البخاري 4986', en: 'Sahih al-Bukhari 4986' },
  },
  {
    id: '2-132', level: 2, type: 'mcq', cat: 'companions',
    q: { ar: 'في بيت أيّ صحابي كان المسلمون الأوائل يجتمعون سرًّا في مكة ليتعلموا الإسلام؟', en: 'In whose house did the first Muslims meet secretly in Makkah to learn Islam?' },
    options: { ar: ['الأرقم بن أبي الأرقم', 'أبو بكر الصديق', 'عثمان بن عفان', 'سعد بن أبي وقاص'], en: ['Al-Arqam ibn Abi al-Arqam', 'Abu Bakr as-Siddiq', '‘Uthman ibn ‘Affan', 'Sa‘d ibn Abi Waqqas'] },
    answer: 0,
    explain: {
      ar: 'كانت دار الأرقم عند جبل الصفا، بعيدة عن أعين قريش، فكان النبي ﷺ يلتقي فيها بأصحابه ويعلّمهم القرآن.',
      en: 'Dar al-Arqam was by the hill of as-Safa, away from the eyes of Quraysh. There the Prophet ﷺ met his Companions and taught them the Quran.',
    },
    source: { ar: 'الرحيق المختوم؛ سيرة ابن هشام', en: 'Ar-Raheeq Al-Makhtum; Sirat Ibn Hisham' },
  },
  {
    id: '2-133', level: 2, type: 'mcq', cat: 'companions',
    q: { ar: 'قال النبي ﷺ عن أحد الصحابة: «اهتزّ عرش الرحمن لموته». من هو؟', en: 'The Prophet ﷺ said about one Companion: “The Throne of the Most Merciful shook at his death.” Who was he?' },
    options: { ar: ['سعد بن معاذ', 'سعد بن أبي وقاص', 'سعد بن عبادة', 'أسيد بن حضير'], en: ['Sa‘d ibn Mu‘adh', 'Sa‘d ibn Abi Waqqas', 'Sa‘d ibn ‘Ubadah', 'Usayd ibn Hudayr'] },
    answer: 0,
    explain: {
      ar: 'كان سعد بن معاذ سيد الأوس من الأنصار، أسلم على يد مصعب بن عمير فأسلم قومه بإسلامه، وأصابه سهم يوم الخندق فتوفي بعدها بقليل رضي الله عنه.',
      en: 'Sa‘d ibn Mu‘adh was the chief of the Aws tribe of the Ansar. He accepted Islam through Mus‘ab ibn ‘Umayr and his people followed him. He was hit by an arrow at the Battle of the Trench and passed away soon after.',
    },
    source: { ar: 'صحيح البخاري، كتاب مناقب الأنصار؛ صحيح مسلم، كتاب فضائل الصحابة؛ سيرة ابن هشام', en: 'Sahih al-Bukhari, Merits of the Ansar; Sahih Muslim, Virtues of the Companions; Sirat Ibn Hisham' },
  },
  {
    id: '2-134', level: 2, type: 'tf', cat: 'companions',
    q: { ar: 'خالد بن الوليد رضي الله عنه من العشرة المبشّرين بالجنة.', en: 'Khalid ibn al-Walid was one of the ten Companions promised Paradise by name.' },
    answer: false,
    explain: {
      ar: 'العشرة المبشرون بالجنة هم: أبو بكر، وعمر، وعثمان، وعلي، وطلحة، والزبير، وعبد الرحمن بن عوف، وسعد بن أبي وقاص، وسعيد بن زيد، وأبو عبيدة بن الجراح رضي الله عنهم. أما خالد فلقّبه النبي ﷺ «سيف الله».',
      en: 'The ten are: Abu Bakr, Umar, Uthman, Ali, Talhah, az-Zubayr, ‘Abd ar-Rahman ibn ‘Awf, Sa‘d ibn Abi Waqqas, Sa‘id ibn Zayd and Abu ‘Ubaydah ibn al-Jarrah. Khalid had a different honour: the Prophet ﷺ called him “the Sword of Allah”.',
    },
    source: { ar: 'سنن الترمذي؛ سنن أبي داود (حديث العشرة المبشرين بالجنة)', en: 'Sunan at-Tirmidhi; Sunan Abi Dawud (hadith of the ten promised Paradise)' },
  },
  {
    id: '2-135', level: 2, type: 'tf', cat: 'companions',
    q: { ar: 'عمر بن الخطاب رضي الله عنه أول خليفة لُقّب بـ«أمير المؤمنين».', en: 'Umar ibn al-Khattab was the first caliph to be given the title “Amir al-Mu’minin” (Commander of the Believers).' },
    answer: true,
    explain: {
      ar: 'كان أبو بكر رضي الله عنه يُدعى «خليفة رسول الله ﷺ»، فلما تولّى عمر رضي الله عنه الخلافة لُقّب بأمير المؤمنين، وصار هذا اللقب للخلفاء من بعده.',
      en: 'Abu Bakr was called “Khalifat Rasulillah” (the successor of Allah’s Messenger ﷺ). When Umar became caliph he was called Amir al-Mu’minin, and the caliphs after him kept this title.',
    },
    source: { ar: 'البداية والنهاية لابن كثير؛ تاريخ الطبري', en: 'Al-Bidaya wan-Nihaya (Ibn Kathir); Tarikh at-Tabari' },
  },
  {
    id: '2-136', level: 2, type: 'order', cat: 'companions',
    q: { ar: 'رتّب الخلفاء الراشدين حسب ترتيب خلافتهم، الأول أولًا.', en: 'Put the Rightly-Guided Caliphs in the order they ruled, first caliph first.' },
    items: { ar: ['أبو بكر الصديق', 'عمر بن الخطاب', 'عثمان بن عفان', 'علي بن أبي طالب'], en: ['Abu Bakr as-Siddiq', 'Umar ibn al-Khattab', 'Uthman ibn Affan', 'Ali ibn Abi Talib'] },
    explain: {
      ar: 'قال النبي ﷺ: «عليكم بسنتي وسنة الخلفاء الراشدين المهديين». وكانت خلافة عثمان رضي الله عنه نحو اثنتي عشرة سنة، وهي أطول خلافة بينهم.',
      en: 'The Prophet ﷺ said: “Hold on to my Sunnah and the Sunnah of the rightly-guided caliphs.” Uthman’s caliphate, about twelve years, was the longest of the four.',
    },
    source: { ar: 'سنن أبي داود؛ سنن الترمذي (حديث العرباض بن سارية)؛ البداية والنهاية', en: 'Sunan Abi Dawud; Sunan at-Tirmidhi (hadith of al-‘Irbad ibn Sariyah); Al-Bidaya wan-Nihaya' },
  },
  {
    id: '2-137', level: 2, type: 'who', cat: 'companions',
    clues: {
      ar: ['اسمي خالد بن زيد، وأنا من بني النجار من الأنصار.', 'خرجت وأنا شيخ كبير مع جيش المسلمين إلى القسطنطينية، ودُفنت قرب أسوارها.', 'لما وصل النبي ﷺ إلى المدينة نزل في بيتي حتى بُني مسجده ومساكنه.'],
      en: ['My name is Khalid ibn Zayd, from Banu an-Najjar of the Ansar.', 'As an old man I joined the Muslim army that went to Constantinople, and I was buried near its walls.', 'When the Prophet ﷺ arrived in Madinah, he stayed in my house until his mosque and rooms were built.'],
    },
    options: { ar: ['أبو أيوب الأنصاري', 'سعد بن عبادة', 'أُبيّ بن كعب', 'أسعد بن زرارة'], en: ['Abu Ayyub al-Ansari', 'Sa‘d ibn ‘Ubadah', 'Ubayy ibn Ka‘b', 'As‘ad ibn Zurarah'] },
    answer: 0,
    explain: {
      ar: 'كان بيت أبي أيوب من طابقين، فنزل النبي ﷺ في الطابق الأسفل، ثم كره أبو أيوب أن يمشي فوق رسول الله ﷺ، فتحوّل هو إلى الأسفل وصعد النبي ﷺ إلى الأعلى.',
      en: 'Abu Ayyub’s house had two floors. The Prophet ﷺ first stayed downstairs, but Abu Ayyub felt uneasy walking above the Messenger of Allah ﷺ, so they swapped and the Prophet ﷺ moved upstairs.',
    },
    source: { ar: 'صحيح مسلم، كتاب الأشربة؛ سيرة ابن هشام؛ البداية والنهاية', en: 'Sahih Muslim, Book of Drinks; Sirat Ibn Hisham; Al-Bidaya wan-Nihaya' },
  },
  {
    id: '2-138', level: 2, type: 'who', cat: 'companions',
    clues: {
      ar: ['أنا عمّ النبي ﷺ، وأخوه من الرضاعة أيضًا.', 'لما أسلمت في مكة عرفت قريش أن النبي ﷺ قد عزّ وامتنع.', 'استُشهدت يوم أحد، وأُلقَّب «أسد الله» و«سيد الشهداء».'],
      en: ['I was the Prophet’s ﷺ uncle, and also his brother through nursing (we were nursed by the same woman).', 'When I accepted Islam in Makkah, Quraysh realized the Prophet ﷺ had become stronger and protected.', 'I was martyred at Uhud, and I am called “the Lion of Allah” and “the Master of the Martyrs”.'],
    },
    options: { ar: ['حمزة بن عبد المطلب', 'العباس بن عبد المطلب', 'جعفر بن أبي طالب', 'مصعب بن عمير'], en: ['Hamzah ibn ‘Abd al-Muttalib', 'Al-‘Abbas ibn ‘Abd al-Muttalib', 'Ja‘far ibn Abi Talib', 'Mus‘ab ibn ‘Umayr'] },
    answer: 0,
    explain: {
      ar: 'قتله وحشي يوم أحد، ثم أسلم وحشي بعد ذلك، وقتل مسيلمة الكذاب يوم اليمامة.',
      en: 'He was killed at Uhud by Wahshi, who later accepted Islam and went on to kill Musaylimah the Liar at the Battle of al-Yamamah.',
    },
    source: { ar: 'صحيح البخاري 4072، وكتاب النكاح (حديث الرضاعة)؛ سيرة ابن هشام', en: 'Sahih al-Bukhari 4072, and Book of Marriage (hadith on nursing); Sirat Ibn Hisham' },
  },
  {
    id: '2-139', level: 2, type: 'who', cat: 'companions',
    clues: {
      ar: ['كنت أول من جهر بالقرآن في مكة بعد النبي ﷺ، قرأته عند الكعبة فضربتني قريش.', 'أمر النبي ﷺ أن يُؤخذ القرآن من أربعة، وبدأ باسمي.', 'كانت ساقاي دقيقتين فضحك منهما بعض الناس، فقال النبي ﷺ: «لهما أثقل في الميزان من أُحد».'],
      en: ['After the Prophet ﷺ, I was the first to recite the Quran out loud in Makkah. I recited it by the Kaaba, and Quraysh beat me for it.', 'The Prophet ﷺ told people to learn the Quran from four men, and he named me first.', 'My shins were very thin and some people laughed, but the Prophet ﷺ said: “They will be heavier on the Scale than Mount Uhud.”'],
    },
    options: { ar: ['عبد الله بن مسعود', 'عبد الله بن عمر', 'عبد الله بن عباس', 'أُبيّ بن كعب'], en: ['‘Abdullah ibn Mas‘ud', '‘Abdullah ibn ‘Umar', '‘Abdullah ibn ‘Abbas', 'Ubayy ibn Ka‘b'] },
    answer: 0,
    explain: {
      ar: 'كان ابن مسعود رضي الله عنه كثير الدخول على النبي ﷺ وخدمته، حتى قال أبو موسى الأشعري: كنا نرى ابن مسعود وأمه من أهل بيت النبي ﷺ.',
      en: 'Ibn Mas‘ud served the Prophet ﷺ so closely that Abu Musa al-Ash‘ari said they used to think Ibn Mas‘ud and his mother were part of the Prophet’s ﷺ household.',
    },
    source: { ar: 'صحيح البخاري، كتاب فضائل الصحابة؛ مسند أحمد؛ سيرة ابن هشام', en: 'Sahih al-Bukhari, Virtues of the Companions; Musnad Ahmad; Sirat Ibn Hisham' },
  },
  {
    id: '2-140', level: 2, type: 'who', cat: 'companions',
    clues: {
      ar: ['كنت أول العرب رمى بسهم في سبيل الله.', 'حلفت أمي ألا تأكل ولا تشرب حتى أترك الإسلام، فنزل القرآن: لا نطيع الوالدين في الشرك، ونصاحبهما في الدنيا بالمعروف.', 'قال لي النبي ﷺ يوم أحد: «ارمِ فداك أبي وأمي».'],
      en: ['I was the first Arab to shoot an arrow in the path of Allah.', 'My mother swore not to eat or drink until I left Islam, and the Quran was revealed: do not obey parents in shirk, but still treat them kindly.', 'At Uhud the Prophet ﷺ said to me: “Shoot! May my father and mother be ransomed for you.”'],
    },
    options: { ar: ['سعد بن أبي وقاص', 'سعيد بن زيد', 'طلحة بن عبيد الله', 'أبو عبيدة بن الجراح'], en: ['Sa‘d ibn Abi Waqqas', 'Sa‘id ibn Zayd', 'Talhah ibn ‘Ubaydillah', 'Abu ‘Ubaydah ibn al-Jarrah'] },
    answer: 0,
    explain: {
      ar: 'سعد من العشرة المبشرين بالجنة، ومن بني زُهرة قوم آمنة أم النبي ﷺ، ولذلك قال عنه النبي ﷺ: «هذا خالي».',
      en: 'Sa‘d is one of the ten promised Paradise. He was from Banu Zuhrah, the clan of the Prophet’s ﷺ mother Aminah, so the Prophet ﷺ said about him: “This is my maternal uncle.”',
    },
    source: { ar: 'صحيح البخاري وصحيح مسلم، كتاب فضائل الصحابة؛ سورة العنكبوت، الآية 8؛ سورة لقمان، الآية 15؛ سنن الترمذي', en: 'Sahih al-Bukhari and Sahih Muslim, Virtues of the Companions; Quran 29:8; 31:15; Sunan at-Tirmidhi' },
  },
  {
    id: '2-141', level: 2, type: 'who', cat: 'companions',
    clues: {
      ar: ['أُخذت أسيرًا وأنا صغير وبِيعت عبدًا، ثم وهبتني خديجة رضي الله عنها للنبي ﷺ.', 'جاء أبي وعمي ليأخذاني إلى أهلي، فاخترت البقاء مع النبي ﷺ.', 'أنا الصحابي الوحيد الذي ذُكر اسمه في القرآن الكريم.'],
      en: ['I was captured as a young boy and sold as a slave, then Khadijah gave me to the Prophet ﷺ.', 'When my father and uncle came to take me home, I chose to stay with the Prophet ﷺ.', 'I am the only Companion mentioned by name in the Quran.'],
    },
    options: { ar: ['زيد بن حارثة', 'زيد بن ثابت', 'أسامة بن زيد', 'بلال بن رباح'], en: ['Zayd ibn Harithah', 'Zayd ibn Thabit', 'Usamah ibn Zayd', 'Bilal ibn Rabah'] },
    answer: 0,
    explain: {
      ar: 'استُشهد زيد رضي الله عنه قائدًا لجيش المسلمين في غزوة مؤتة، وكان ابنه أسامة بن زيد من أحب الناس إلى النبي ﷺ.',
      en: 'Zayd was martyred as the commander of the Muslim army at the Battle of Mu’tah. His son Usamah was one of the people most beloved to the Prophet ﷺ.',
    },
    source: { ar: 'سورة الأحزاب، الآية 37؛ صحيح البخاري، كتاب المغازي (غزوة مؤتة)؛ سيرة ابن هشام', en: 'Quran 33:37; Sahih al-Bukhari, Book of Military Expeditions (Mu’tah); Sirat Ibn Hisham' },
  },

  // ---------- Places ----------

  {
    id: '2-142', level: 2, type: 'mcq', cat: 'places',
    q: { ar: 'على أي جبل يقع غار حراء الذي نزل فيه الوحي أول مرة؟', en: 'On which mountain is the Cave of Hira, where the first revelation came?' },
    options: { ar: ['جبل النور', 'جبل ثور', 'جبل أحد', 'جبل الرحمة'], en: ['Jabal an-Nur (the Mountain of Light)', 'Jabal Thawr', 'Mount Uhud', 'Jabal ar-Rahmah'] },
    answer: 0,
    explain: {
      ar: 'كان النبي ﷺ قبل البعثة يخلو في غار حراء الليالي ذوات العدد يتعبّد، حتى جاءه جبريل عليه السلام فيه بأول آيات سورة العلق.',
      en: 'Before prophethood, the Prophet ﷺ used to spend several nights at a time worshipping alone in the Cave of Hira, until Jibril came to him there with the first verses of Surah Al-‘Alaq.',
    },
    source: { ar: 'صحيح البخاري 3؛ الرحيق المختوم', en: 'Sahih al-Bukhari 3; Ar-Raheeq Al-Makhtum' },
  },
  {
    id: '2-143', level: 2, type: 'mcq', cat: 'places',
    q: { ar: 'قال تعالى: ﴿إِنَّ أَوَّلَ بَيْتٍ وُضِعَ لِلنَّاسِ لَلَّذِي بِبَكَّةَ مُبَارَكًا﴾. ما المدينة المقصودة بـ«بكّة»؟', en: 'Allah says: “The first House set up for mankind is the one at Bakkah, blessed.” Which city is “Bakkah”?' },
    options: { ar: ['مكة', 'المدينة', 'بيت المقدس', 'الطائف'], en: ['Makkah', 'Madinah', 'Jerusalem (Bayt al-Maqdis)', 'Ta’if'] },
    answer: 0,
    explain: {
      ar: '«بكّة» من أسماء مكة، ومن أسمائها في القرآن أيضًا «أم القرى».',
      en: '“Bakkah” is one of the names of Makkah. The Quran also calls it “Umm al-Qura” (the Mother of Towns).',
    },
    source: { ar: 'سورة آل عمران، الآيتان 96–97؛ سورة الأنعام، الآية 92', en: 'Quran 3:96–97; 6:92' },
  },
  {
    id: '2-144', level: 2, type: 'mcq', cat: 'places',
    q: { ar: 'قال تعالى: ﴿فَإِذَا أَفَضْتُم مِّنْ عَرَفَاتٍ فَاذْكُرُوا اللَّهَ عِندَ الْمَشْعَرِ الْحَرَامِ﴾. أين يقع المشعر الحرام؟', en: 'Allah says: “When you leave ‘Arafat, remember Allah at al-Mash‘ar al-Haram.” Where is al-Mash‘ar al-Haram?' },
    options: { ar: ['في مزدلفة', 'في منى', 'في التنعيم', 'في قباء'], en: ['In Muzdalifah', 'In Mina', 'In at-Tan‘im', 'In Quba’'] },
    answer: 0,
    explain: {
      ar: 'بعد الوقوف بعرفة ينزل الحجاج إلى مزدلفة، فيصلّون فيها المغرب والعشاء جمعًا ويبيتون فيها، كما فعل النبي ﷺ في حجته.',
      en: 'After standing at ‘Arafat, pilgrims go to Muzdalifah, pray Maghrib and ‘Isha’ together there and spend the night, just as the Prophet ﷺ did in his Hajj.',
    },
    source: { ar: 'سورة البقرة، الآية 198؛ صحيح مسلم 1218', en: 'Quran 2:198; Sahih Muslim 1218' },
  },
  {
    id: '2-145', level: 2, type: 'mcq', cat: 'places',
    q: { ar: 'ما «مقام إبراهيم» الموجود قرب الكعبة؟', en: 'What is “Maqam Ibrahim”, near the Kaaba?' },
    options: {
      ar: ['الحجر الذي قام عليه إبراهيم عليه السلام وهو يبني الكعبة', 'الحجر الأسود في ركن الكعبة', 'المكان الذي وُلد فيه إبراهيم عليه السلام', 'البيت الذي سكنه إبراهيم عليه السلام في مكة'],
      en: ['The stone Ibrahim stood on while building the Kaaba', 'The Black Stone in the corner of the Kaaba', 'The place where Ibrahim was born', 'The house Ibrahim lived in at Makkah'],
    },
    answer: 0,
    explain: {
      ar: 'لما ارتفع البناء جاء إسماعيل عليه السلام بهذا الحجر فقام عليه إبراهيم يبني. وقال تعالى: ﴿وَاتَّخِذُوا مِن مَّقَامِ إِبْرَاهِيمَ مُصَلًّى﴾، فيُصلّي الطائفون ركعتين خلفه بعد الطواف.',
      en: 'When the walls grew high, Isma‘il brought this stone and Ibrahim stood on it to keep building. Allah says: “Take the station of Ibrahim as a place of prayer,” so pilgrims pray two rak‘ahs behind it after tawaf.',
    },
    source: { ar: 'سورة البقرة، الآية 125؛ صحيح البخاري 3364', en: 'Quran 2:125; Sahih al-Bukhari 3364' },
  },
  {
    id: '2-146', level: 2, type: 'mcq', cat: 'places',
    q: { ar: 'ما ثاني مسجد وُضع في الأرض بعد المسجد الحرام؟', en: 'Which was the second mosque ever set up on earth, after al-Masjid al-Haram?' },
    options: { ar: ['المسجد الأقصى', 'المسجد النبوي', 'مسجد قباء', 'مسجد القبلتين'], en: ['Al-Masjid al-Aqsa', 'The Prophet’s Mosque', 'Masjid Quba’', 'Masjid al-Qiblatayn'] },
    answer: 0,
    explain: {
      ar: 'سأل أبو ذر رضي الله عنه النبيَّ ﷺ: كم كان بينهما؟ فقال: «أربعون سنة». أما مسجد قباء فهو أول مسجد بناه النبي ﷺ.',
      en: 'Abu Dharr asked the Prophet ﷺ how long it was between the two, and he said: “Forty years.” Masjid Quba’ is the first mosque the Prophet ﷺ himself built.',
    },
    source: { ar: 'صحيح البخاري 3366؛ صحيح مسلم 520', en: 'Sahih al-Bukhari 3366; Sahih Muslim 520' },
  },
  {
    id: '2-147', level: 2, type: 'tf', cat: 'places',
    q: { ar: 'استقرت سفينة نوح عليه السلام بعد الطوفان على جبل الطور.', en: 'After the flood, Nuh’s (Noah’s) ark came to rest on Mount at-Tur (Sinai).' },
    answer: false,
    explain: {
      ar: 'استقرت السفينة على جبل الجوديّ: ﴿وَاسْتَوَتْ عَلَى الْجُودِيِّ﴾. أما جبل الطور فهو الذي نادى الله عنده موسى عليه السلام.',
      en: 'The ark came to rest on Mount al-Judi: “And it came to rest on al-Judi.” Mount at-Tur is where Allah called out to Musa (Moses).',
    },
    source: { ar: 'سورة هود، الآية 44؛ سورة مريم، الآية 52', en: 'Quran 11:44; 19:52' },
  },
  {
    id: '2-148', level: 2, type: 'tf', cat: 'places',
    q: { ar: 'قبل النبي ﷺ أرض مسجده في المدينة هديةً مجانية من غلامين يتيمين.', en: 'The Prophet ﷺ accepted the land for his mosque in Madinah as a free gift from two orphan boys.' },
    answer: false,
    explain: {
      ar: 'عرض الغلامان أن يهبا الأرض، فأبى النبي ﷺ أن يقبلها هبة حتى اشتراها منهما. ثم شارك بنفسه في بناء المسجد ينقل اللَّبِن مع أصحابه.',
      en: 'The two boys offered to give the land as a gift, but the Prophet ﷺ refused until he had bought it from them. Then he helped build the mosque himself, carrying mud bricks with his Companions.',
    },
    source: { ar: 'صحيح البخاري، كتاب مناقب الأنصار، باب هجرة النبي ﷺ', en: 'Sahih al-Bukhari, Merits of the Ansar, chapter on the Hijrah' },
  },
  {
    id: '2-149', level: 2, type: 'tf', cat: 'places',
    q: { ar: 'لما أعادت قريش بناء الكعبة قبل البعثة، كان النبي ﷺ هو من حلّ خلافهم على وضع الحجر الأسود في مكانه.', en: 'When Quraysh rebuilt the Kaaba before Islam, it was the Prophet ﷺ who settled their argument over who would put the Black Stone back in its place.' },
    answer: true,
    explain: {
      ar: 'كاد زعماء قريش يقتتلون على شرف وضع الحجر، فوضعه النبي ﷺ في ثوب، وأمر كل قبيلة أن تمسك بطرف منه، ثم وضعه بيده في مكانه، وكان عمره خمسًا وثلاثين سنة.',
      en: 'The leaders of Quraysh almost fought over who would have the honour. The Prophet ﷺ placed the stone on a cloth, had each clan hold an edge, and then set it in place with his own hand. He was thirty-five years old.',
    },
    source: { ar: 'سيرة ابن هشام؛ الرحيق المختوم', en: 'Sirat Ibn Hisham; Ar-Raheeq Al-Makhtum' },
  },
  {
    id: '2-150', level: 2, type: 'order', cat: 'places',
    q: { ar: 'رتّب محطات هجرة النبي ﷺ من بداية الرحلة إلى نهايتها.', en: 'Put the stops of the Prophet’s ﷺ Hijrah in order, from the start of the journey to the end.' },
    items: {
      ar: ['بيت أبي بكر في مكة', 'غار ثور', 'قباء', 'موضع المسجد النبوي في المدينة'],
      en: ['Abu Bakr’s house in Makkah', 'The Cave of Thawr', 'Quba’', 'The site of the Prophet’s Mosque in Madinah'],
    },
    explain: {
      ar: 'خرج النبي ﷺ مع أبي بكر من بيته، فاختبآ في غار ثور ثلاث ليالٍ، ثم نزلا قباء أيامًا بنى فيها النبي ﷺ مسجد قباء، ثم دخل المدينة فبركت ناقته في موضع المسجد.',
      en: 'The Prophet ﷺ set out with Abu Bakr from Abu Bakr’s house. They hid in the Cave of Thawr for three nights, then stayed in Quba’ for some days, where he built Masjid Quba’. Then he entered Madinah, and his camel knelt where his mosque would be built.',
    },
    source: { ar: 'صحيح البخاري، كتاب مناقب الأنصار، باب هجرة النبي ﷺ؛ الرحيق المختوم', en: 'Sahih al-Bukhari, Merits of the Ansar, chapter on the Hijrah; Ar-Raheeq Al-Makhtum' },
  },
);
