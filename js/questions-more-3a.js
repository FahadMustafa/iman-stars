// More Level 3 questions (adults): Quran, prophets, seerah, companions, places. Same format as questions.js.
QUESTIONS.push(
  // ---------------------------------------------------------------- MCQ
  {
    id: '3-101', level: 3, type: 'mcq', cat: 'quran',
    q: { ar: 'ما أطول آية في القرآن الكريم؟', en: 'Which is the longest verse in the Quran?' },
    options: {
      ar: ['آية الدَّين (البقرة 282)', 'آية الكرسي (البقرة 255)', 'آية المواريث (النساء 12)', 'آية الوضوء (المائدة 6)'],
      en: ['Ayat ad-Dayn, the verse of debt (al-Baqarah 282)', 'Ayat al-Kursi (al-Baqarah 255)', 'The verse of inheritance (an-Nisa’ 12)', 'The verse of wudu (al-Ma’idah 6)'],
    },
    answer: 0,
    explain: {
      ar: 'آية الدَّين تملأ صفحة كاملة تقريبًا في مصحف المدينة، وفيها أحكام كتابة الدَّين والإشهاد عليه، والرهن عند السفر.',
      en: 'Ayat ad-Dayn fills almost a whole page of the Madinah mushaf. It sets out writing down loans, taking witnesses, and taking a pledge when travelling.',
    },
    source: { ar: 'سورة البقرة، الآية 282؛ تفسير ابن كثير', en: 'Quran 2:282; Tafsir Ibn Kathir' },
  },
  {
    id: '3-102', level: 3, type: 'mcq', cat: 'quran',
    q: { ar: 'كم سورة في القرآن افتُتحت بالحروف المقطَّعة (مثل: الم، حم، ق)؟', en: 'How many surahs open with the “disjointed letters” (like Alif-Lam-Mim, Ha-Mim, Qaf)?' },
    options: { ar: ['29 سورة', '19 سورة', '24 سورة', '33 سورة'], en: ['29', '19', '24', '33'] },
    answer: 0,
    explain: {
      ar: 'افتُتحت 29 سورة بالحروف المقطعة، وعدد هذه الحروف بلا تكرار أربعة عشر حرفًا، أي نصف حروف الهجاء.',
      en: '29 surahs open with these letters. Counted without repeats, the letters used are fourteen: exactly half the Arabic alphabet.',
    },
    source: { ar: 'تفسير ابن كثير، أول سورة البقرة', en: 'Tafsir Ibn Kathir, opening of Surah al-Baqarah' },
  },
  {
    id: '3-103', level: 3, type: 'mcq', cat: 'quran',
    q: { ar: 'أيّ سورة كان الصحابة يسمّونها «سورة بني إسرائيل»؟', en: 'Which surah did the Companions call “Surat Bani Isra’il”?' },
    options: { ar: ['الإسراء', 'البقرة', 'الأعراف', 'طه'], en: ['Al-Isra’', 'Al-Baqarah', 'Al-A‘raf', 'Taha'] },
    answer: 0,
    explain: {
      ar: 'قال ابن مسعود رضي الله عنه: «بنو إسرائيل والكهف ومريم وطه والأنبياء: هنّ من العِتاق الأُوَل، وهنّ من تِلادي»، أي من أوائل ما حفظ.',
      en: 'Ibn Mas‘ud said: “Bani Isra’il, al-Kahf, Maryam, Taha and al-Anbiya’ are among the earliest and finest, and they are my old treasures”, meaning among the first he memorised.',
    },
    source: { ar: 'صحيح البخاري، كتاب التفسير، سورة بني إسرائيل', en: 'Sahih al-Bukhari, Book of Tafsir, Surat Bani Isra’il' },
  },
  {
    id: '3-104', level: 3, type: 'mcq', cat: 'quran',
    q: { ar: 'في المذهب الحنبلي، أيّ سورة فيها سجدتا تلاوة؟', en: 'In the Hanbali madhab, which surah contains two prostrations of recitation?' },
    options: { ar: ['الحج', 'الأعراف', 'مريم', 'الفرقان'], en: ['Al-Hajj', 'Al-A‘raf', 'Maryam', 'Al-Furqan'] },
    answer: 0,
    explain: {
      ar: 'سجدات التلاوة عند الحنابلة أربع عشرة، منها اثنتان في الحج (الآية 18 والآية 77)، أما سجدة «ص» فهي عندهم سجدة شكر لا سجدة تلاوة.',
      en: 'The Hanbalis count fourteen prostrations of recitation, two of them in al-Hajj (verses 18 and 77). The prostration in Surah Sad is counted as a prostration of thanks, not of recitation.',
    },
    source: { ar: 'سورة الحج، الآيتان 18 و77؛ زاد المستقنع، باب سجود التلاوة', en: 'Quran 22:18 and 22:77; Zad al-Mustaqni‘, chapter on the prostration of recitation' },
  },
  {
    id: '3-105', level: 3, type: 'mcq', cat: 'prophets',
    q: { ar: 'وصف الله نبيَّين في سورة مريم بأنه ﴿كَانَ صِدِّيقًا نَّبِيًّا﴾، أحدهما إبراهيم عليه السلام، فمن الآخر؟', en: 'In Surah Maryam, Allah describes two prophets as “a man of truth, a prophet” (siddiqan nabiyya). One is Ibrahim. Who is the other?' },
    options: { ar: ['إدريس عليه السلام', 'إسماعيل عليه السلام', 'موسى عليه السلام', 'زكريا عليه السلام'], en: ['Idris', 'Isma‘il', 'Musa', 'Zakariyya'] },
    answer: 0,
    explain: {
      ar: 'قال تعالى: ﴿وَاذْكُرْ فِي الْكِتَابِ إِدْرِيسَ إِنَّهُ كَانَ صِدِّيقًا نَّبِيًّا ۝ وَرَفَعْنَاهُ مَكَانًا عَلِيًّا﴾، وقد لقيه النبي ﷺ ليلة المعراج في السماء الرابعة.',
      en: 'Allah says: “And mention Idris in the Book; he was a man of truth, a prophet, and We raised him to a high station.” The Prophet ﷺ met him in the fourth heaven on the night of the Mi‘raj.',
    },
    source: { ar: 'سورة مريم، الآيات 41 و56–57؛ صحيح مسلم 162', en: 'Quran 19:41 and 19:56–57; Sahih Muslim 162' },
  },
  {
    id: '3-106', level: 3, type: 'mcq', cat: 'prophets',
    q: { ar: 'أنكر نبيُّ الله إلياس عليه السلام على قومه عبادة أيّ صنم؟', en: 'Prophet Ilyas (Elijah) rebuked his people for worshipping which idol?' },
    options: { ar: ['بَعْل', 'وَدّ', 'هُبَل', 'اللات'], en: ['Ba‘l', 'Wadd', 'Hubal', 'Al-Lat'] },
    answer: 0,
    explain: {
      ar: 'قال تعالى: ﴿أَتَدْعُونَ بَعْلًا وَتَذَرُونَ أَحْسَنَ الْخَالِقِينَ﴾. وذُكر إلياس أيضًا في سورة الأنعام مع زكريا ويحيى وعيسى عليهم السلام.',
      en: 'Allah says: “Do you call upon Ba‘l and abandon the Best of creators?” Ilyas is also named in Surah al-An‘am alongside Zakariyya, Yahya and Isa.',
    },
    source: { ar: 'سورة الصافات، الآيات 123–125؛ سورة الأنعام، الآية 85', en: 'Quran 37:123–125; Quran 6:85' },
  },
  {
    id: '3-107', level: 3, type: 'mcq', cat: 'prophets',
    q: { ar: 'اتفق موسى عليه السلام مع الرجل الصالح في مدين على أن يعمل ثماني سنين، فإن أتمّ عشرًا فمن عنده. فأيّ الأجلين قضى؟', en: 'Musa agreed to work for the righteous man of Madyan for eight years, or ten if he chose. Which term did he complete?' },
    options: {
      ar: ['أتمّ العشر، وهي أكثرهما وأطيبهما', 'ثماني سنين فقط', 'سبع سنين', 'اثنتي عشرة سنة'],
      en: ['The full ten: the longer and better term', 'Exactly eight years', 'Seven years', 'Twelve years'],
    },
    answer: 0,
    explain: {
      ar: 'سُئل ابن عباس رضي الله عنهما: أيَّ الأجلين قضى موسى؟ فقال: «قضى أكثرهما وأطيبهما؛ إن رسول الله إذا قال فعل».',
      en: 'Ibn Abbas was asked which term Musa completed. He said: “He completed the longer and better of the two. When a messenger of Allah says something, he does it.”',
    },
    source: { ar: 'سورة القصص، الآيتان 27–28؛ صحيح البخاري، كتاب الشهادات', en: 'Quran 28:27–28; Sahih al-Bukhari, Book of Testimonies' },
  },
  {
    id: '3-108', level: 3, type: 'mcq', cat: 'prophets',
    q: { ar: 'أيّ نبيّ قال الله عنه: ﴿إِنَّهُ كَانَ عَبْدًا شَكُورًا﴾؟', en: 'About which prophet did Allah say: “Indeed, he was a very grateful servant” (‘abdan shakura)?' },
    options: { ar: ['نوح عليه السلام', 'إبراهيم عليه السلام', 'داود عليه السلام', 'سليمان عليه السلام'], en: ['Nuh (Noah)', 'Ibrahim (Abraham)', 'Dawud (David)', 'Sulayman (Solomon)'] },
    answer: 0,
    explain: {
      ar: 'قال تعالى: ﴿ذُرِّيَّةَ مَنْ حَمَلْنَا مَعَ نُوحٍ إِنَّهُ كَانَ عَبْدًا شَكُورًا﴾. وفي حديث الشفاعة يقول الناس لنوح: «وقد سمّاك الله عبدًا شكورًا».',
      en: 'Allah says: “The descendants of those We carried with Nuh; indeed he was a very grateful servant.” In the hadith of intercession, people say to Nuh: “Allah called you a grateful servant.”',
    },
    source: { ar: 'سورة الإسراء، الآية 3؛ صحيح البخاري، كتاب التفسير', en: 'Quran 17:3; Sahih al-Bukhari, Book of Tafsir' },
  },
  {
    id: '3-109', level: 3, type: 'mcq', cat: 'seerah',
    q: { ar: 'مَن قاد جيش هوازن ضد المسلمين في غزوة حنين؟', en: 'Who led the army of Hawazin against the Muslims at the Battle of Hunayn?' },
    options: { ar: ['مالك بن عوف النصري', 'دريد بن الصِّمّة', 'عروة بن مسعود الثقفي', 'عيينة بن حصن'], en: ['Malik ibn ‘Awf an-Nasri', 'Durayd ibn as-Simmah', '‘Urwah ibn Mas‘ud ath-Thaqafi', '‘Uyaynah ibn Hisn'] },
    answer: 0,
    explain: {
      ar: 'ساق مالك بن عوف مع الجيش النساء والذراري والأموال ليقاتل الرجال دونها، فاعترض عليه الشيخ دريد بن الصمة. ثم أسلم مالك بعد ذلك، وأعطاه النبي ﷺ مئة من الإبل.',
      en: 'Malik ibn ‘Awf brought the women, children and herds along so his men would not flee; the old warrior Durayd ibn as-Simmah objected. Malik later accepted Islam, and the Prophet ﷺ gave him a hundred camels.',
    },
    source: { ar: 'سيرة ابن هشام، غزوة حنين؛ الرحيق المختوم', en: 'Sirat Ibn Hisham, the Battle of Hunayn; ar-Raheeq al-Makhtum' },
  },
  {
    id: '3-110', level: 3, type: 'mcq', cat: 'seerah',
    q: { ar: 'بحسب قول أبي موسى الأشعري رضي الله عنه في الصحيحين، لماذا سُمّيت غزوة «ذات الرِّقاع» بهذا الاسم؟', en: 'According to Abu Musa al-Ash‘ari in Bukhari and Muslim, why was the expedition of “Dhat ar-Riqa‘” (the one with rags) given that name?' },
    options: {
      ar: ['نقبت أقدامهم فلفّوا عليها الخِرَق', 'رقّعوا راياتهم الممزّقة', 'وقعت عند جبل فيه بقع ملوّنة', 'لبسوا ثيابًا مرقّعة لفقرهم'],
      en: ['Their feet were torn, so they wrapped them in rags', 'They patched their torn banners', 'It took place by a mountain with coloured patches', 'They wore patched clothes because they were poor'],
    },
    answer: 0,
    explain: {
      ar: 'قال أبو موسى: كنا ستة نفر بيننا بعير نعتقبه، فنقبت أقدامنا، فكنا نلفّ على أرجلنا الخِرَق. وفي هذه الغزوة صلّى النبي ﷺ صلاة الخوف.',
      en: 'Abu Musa said they were six men sharing one camel, taking turns to ride; their feet were torn and they wrapped them in rags. The Prophet ﷺ prayed the fear prayer (salat al-khawf) on this expedition.',
    },
    source: { ar: 'صحيح البخاري 4128، صحيح مسلم 1816', en: 'Sahih al-Bukhari 4128; Sahih Muslim 1816' },
  },
  {
    id: '3-111', level: 3, type: 'mcq', cat: 'companions',
    q: { ar: 'مَن الصحابي الوحيد الذي ذُكر اسمه صراحةً في القرآن الكريم؟', en: 'Who is the only Companion mentioned by name in the Quran?' },
    options: { ar: ['زيد بن حارثة', 'زيد بن ثابت', 'أبو بكر الصديق', 'أسامة بن زيد'], en: ['Zayd ibn Harithah', 'Zayd ibn Thabit', 'Abu Bakr as-Siddiq', 'Usamah ibn Zayd'] },
    answer: 0,
    explain: {
      ar: 'قال تعالى: ﴿فَلَمَّا قَضَىٰ زَيْدٌ مِّنْهَا وَطَرًا زَوَّجْنَاكَهَا﴾. وكان يُدعى «زيد بن محمد» حتى نزل: ﴿ادْعُوهُمْ لِآبَائِهِمْ﴾. أما أبو بكر فأُشير إليه دون ذكر اسمه: ﴿ثَانِيَ اثْنَيْنِ إِذْ هُمَا فِي الْغَارِ﴾.',
      en: 'Allah says: “When Zayd had ended his marriage to her, We married her to you.” He was called “Zayd ibn Muhammad” until “Call them by their fathers” was revealed. Abu Bakr is referred to (“the second of two, when they were in the cave”) but not named.',
    },
    source: { ar: 'سورة الأحزاب، الآيتان 5 و37؛ صحيح البخاري 4782', en: 'Quran 33:5 and 33:37; Sahih al-Bukhari 4782' },
  },
  {
    id: '3-112', level: 3, type: 'mcq', cat: 'companions',
    q: { ar: 'أيّ شهداء أُحد لُقّب بـ«غسيل الملائكة»؟', en: 'Which martyr of Uhud was given the title “the one washed by the angels”?' },
    options: { ar: ['حنظلة بن أبي عامر', 'حمزة بن عبد المطلب', 'مصعب بن عمير', 'عبد الله بن عمرو بن حرام'], en: ['Hanzalah ibn Abi ‘Amir', 'Hamzah ibn ‘Abd al-Muttalib', 'Mus‘ab ibn ‘Umayr', '‘Abdullah ibn ‘Amr ibn Haram'] },
    answer: 0,
    explain: {
      ar: 'خرج حنظلة إلى أُحد صبيحة عرسه وهو جُنُب حين سمع النداء، فاستشهد، فقال النبي ﷺ: إن صاحبكم تغسله الملائكة. ومن عجيب أمره أن أباه أبا عامر «الراهب» كان يقاتل يومها في صفّ قريش.',
      en: 'Hanzalah rushed out to Uhud the morning after his wedding, before taking a ghusl, and was martyred; the Prophet ﷺ said the angels were washing him. Strikingly, his father Abu ‘Amir “the monk” fought that day on the side of Quraysh.',
    },
    source: { ar: 'سيرة ابن هشام، غزوة أحد؛ الإصابة لابن حجر', en: 'Sirat Ibn Hisham, the Battle of Uhud; Ibn Hajar, al-Isabah' },
  },
  {
    id: '3-113', level: 3, type: 'mcq', cat: 'companions',
    q: { ar: 'مَن الصحابي الذي جعل النبي ﷺ شهادته بشهادة رجلين؟', en: 'Which Companion did the Prophet ﷺ count as equal to two witnesses?' },
    options: { ar: ['خزيمة بن ثابت الأنصاري', 'حذيفة بن اليمان', 'زيد بن ثابت', 'أبو أيوب الأنصاري'], en: ['Khuzaymah ibn Thabit al-Ansari', 'Hudhayfah ibn al-Yaman', 'Zayd ibn Thabit', 'Abu Ayyub al-Ansari'] },
    answer: 0,
    explain: {
      ar: 'شهد خزيمة للنبي ﷺ في بيع فرس لم يحضره، فلما سأله قال: أُصدّقك بخبر السماء، فجعل شهادته بشهادة رجلين. وعند جمع القرآن وجد زيد بن ثابت آيةً من الأحزاب مكتوبةً عند خزيمة.',
      en: 'Khuzaymah testified for the Prophet ﷺ in a horse sale he had not witnessed, saying: “I believe you about the news of the heavens.” When the Quran was compiled, Zayd ibn Thabit found a verse of al-Ahzab written down with Khuzaymah.',
    },
    source: { ar: 'سنن أبي داود، كتاب الأقضية؛ صحيح البخاري، كتاب الجهاد والسير', en: 'Sunan Abi Dawud, Book of Judgements; Sahih al-Bukhari, Book of Jihad' },
  },
  {
    id: '3-114', level: 3, type: 'mcq', cat: 'places',
    q: { ar: 'لما نزل قوله تعالى: ﴿وَأَنذِرْ عَشِيرَتَكَ الْأَقْرَبِينَ﴾، صعد النبي ﷺ على أيّ موضع ونادى: «يا صباحاه»؟', en: 'When “And warn your nearest kin” was revealed, where did the Prophet ﷺ climb up to call out “Ya sabahah!” (an alarm call)?' },
    options: { ar: ['جبل الصفا', 'جبل المروة', 'جبل أبي قبيس', 'جبل حراء'], en: ['As-Safa', 'Al-Marwah', 'Abu Qubays', 'Hira’'] },
    answer: 0,
    explain: {
      ar: 'جمع النبي ﷺ قريشًا وقال: أرأيتكم لو أخبرتكم أن خيلًا بالوادي تريد أن تُغير عليكم أكنتم مصدّقيّ؟ قالوا: ما جرّبنا عليك إلا صدقًا. فقال أبو لهب: تبًّا لك، فنزلت سورة المسد.',
      en: 'He asked Quraysh: “If I told you horsemen in the valley were about to attack you, would you believe me?” They said: “We have only known you to be truthful.” Abu Lahab cursed him, and Surah al-Masad was revealed.',
    },
    source: { ar: 'سورة الشعراء، الآية 214؛ صحيح البخاري 4770، صحيح مسلم 208', en: 'Quran 26:214; Sahih al-Bukhari 4770; Sahih Muslim 208' },
  },
  {
    id: '3-115', level: 3, type: 'mcq', cat: 'places',
    q: { ar: 'ما اسم الجبل الصغير الذي وضع عليه النبي ﷺ الرماة يوم أُحد؟', en: 'What was the small hill where the Prophet ﷺ placed the archers at Uhud?' },
    options: { ar: ['جبل عَينَين (جبل الرماة)', 'جبل سَلْع', 'جبل ثور', 'جبل أبي قبيس'], en: ['Jabal ‘Aynayn (the Archers’ Hill)', 'Jabal Sal‘', 'Jabal Thawr', 'Jabal Abu Qubays'] },
    answer: 0,
    explain: {
      ar: 'وضع النبي ﷺ خمسين راميًا عليهم عبد الله بن جبير، وقال: لا تبرحوا مكانكم. فلما نزل أكثرهم يطلبون الغنيمة التفّ خالد بن الوليد بالخيل من خلف المسلمين.',
      en: 'He placed fifty archers under ‘Abdullah ibn Jubayr and told them not to leave their position. When most came down for the spoils, Khalid ibn al-Walid (not yet Muslim) swept round behind the Muslims with the cavalry.',
    },
    source: { ar: 'صحيح البخاري 3039؛ سيرة ابن هشام، غزوة أحد', en: 'Sahih al-Bukhari 3039; Sirat Ibn Hisham, the Battle of Uhud' },
  },
  {
    id: '3-116', level: 3, type: 'mcq', cat: 'places',
    q: { ar: 'ما الميقات الذي وقّته النبي ﷺ لأهل نجد؟', en: 'Which miqat did the Prophet ﷺ set for the people of Najd?' },
    options: { ar: ['قرن المنازل', 'ذات عِرق', 'يلملم', 'الجُحفة'], en: ['Qarn al-Manazil', 'Dhat ‘Irq', 'Yalamlam', 'Al-Juhfah'] },
    answer: 0,
    explain: {
      ar: 'يُعرف قرن المنازل اليوم بالسيل الكبير، وقال النبي ﷺ عن المواقيت: «هنّ لهنّ ولمن أتى عليهنّ من غير أهلهنّ ممن أراد الحج والعمرة».',
      en: 'Qarn al-Manazil is known today as as-Sayl al-Kabir. The Prophet ﷺ said the miqats are “for their people and for anyone else who passes by them intending Hajj or ‘Umrah.”',
    },
    source: { ar: 'صحيح البخاري 1524، صحيح مسلم 1181', en: 'Sahih al-Bukhari 1524; Sahih Muslim 1181' },
  },
  {
    id: '3-117', level: 3, type: 'mcq', cat: 'places',
    q: { ar: 'أين صلّى النبي ﷺ أول جمعة له بعد الهجرة؟', en: 'Where did the Prophet ﷺ lead his first Jumu‘ah after the Hijrah?' },
    options: {
      ar: ['في بني سالم بن عوف، في طريقه من قباء إلى المدينة', 'في مسجد قباء', 'في المسجد النبوي بعد بنائه', 'في دار أبي أيوب الأنصاري'],
      en: ['Among Banu Salim ibn ‘Awf, on his way from Quba’ into Madinah', 'In Masjid Quba’', 'In the Prophet’s Mosque, once it was built', 'In the house of Abu Ayyub al-Ansari'],
    },
    answer: 0,
    explain: {
      ar: 'أقام النبي ﷺ في قباء أيامًا، ثم خرج يوم الجمعة فأدركته الصلاة في بني سالم بن عوف، فصلّاها في بطن الوادي، فكانت أول جمعة صلّاها بالمدينة.',
      en: 'After a few days in Quba’, he set off on a Friday; the prayer time came while he was among Banu Salim ibn ‘Awf, so he prayed it in their valley. It was the first Jumu‘ah he led in Madinah.',
    },
    source: { ar: 'سيرة ابن هشام، الهجرة؛ الرحيق المختوم', en: 'Sirat Ibn Hisham, the Hijrah; ar-Raheeq al-Makhtum' },
  },
  {
    id: '3-118', level: 3, type: 'mcq', cat: 'places',
    q: { ar: 'لمن كانت الأرض التي بُني عليها المسجد النبوي؟', en: 'Who owned the land on which the Prophet’s Mosque was built?' },
    options: {
      ar: ['غلامان يتيمان: سهل وسُهيل', 'أبو أيوب الأنصاري', 'سعد بن عبادة', 'بنو سالم بن عوف'],
      en: ['Two orphan boys, Sahl and Suhayl', 'Abu Ayyub al-Ansari', 'Sa‘d ibn ‘Ubadah', 'Banu Salim ibn ‘Awf'],
    },
    answer: 0,
    explain: {
      ar: 'كانت مِربدًا (موضعًا لتجفيف التمر) ليتيمين في حجر أسعد بن زرارة، فقالا: بل نهبه لك يا رسول الله، فأبى أن يقبله هبةً حتى ابتاعه منهما.',
      en: 'It was a date-drying yard belonging to two orphans in the care of As‘ad ibn Zurarah. They offered it as a gift, but the Prophet ﷺ refused and insisted on buying it from them.',
    },
    source: { ar: 'صحيح البخاري، كتاب مناقب الأنصار، باب هجرة النبي ﷺ', en: 'Sahih al-Bukhari, Book of the Merits of the Ansar, chapter on the Hijrah' },
  },
  {
    id: '3-119', level: 3, type: 'mcq', cat: 'places',
    q: { ar: 'تقع بلدة مؤتة التي دارت عندها المعركة الشهيرة في أيّ دولة اليوم؟', en: 'The town of Mu’tah, where the famous battle was fought, is in which country today?' },
    options: { ar: ['الأردن', 'سوريا', 'فلسطين', 'العراق'], en: ['Jordan', 'Syria', 'Palestine', 'Iraq'] },
    answer: 0,
    explain: {
      ar: 'مؤتة قرية قرب الكَرَك في جنوب الأردن، وفي بلدة المزار القريبة منها أضرحة قادة المعركة الثلاثة: زيد بن حارثة وجعفر بن أبي طالب وعبد الله بن رواحة رضي الله عنهم.',
      en: 'Mu’tah is a village near al-Karak in southern Jordan. The three commanders martyred there, Zayd ibn Harithah, Ja‘far ibn Abi Talib and ‘Abdullah ibn Rawahah, are buried nearby at al-Mazar.',
    },
    source: { ar: 'معجم البلدان لياقوت؛ البداية والنهاية، غزوة مؤتة', en: 'Yaqut, Mu‘jam al-Buldan; al-Bidaya wan-Nihaya, the Battle of Mu’tah' },
  },
  {
    id: '3-120', level: 3, type: 'mcq', cat: 'places',
    q: { ar: 'في غزوة الأحزاب، من أيّ جهة من المدينة حُفر الخندق؟', en: 'At the Battle of al-Ahzab, on which side of Madinah was the trench dug?' },
    options: { ar: ['الشمال', 'الجنوب', 'الشرق', 'الغرب'], en: ['The north', 'The south', 'The east', 'The west'] },
    answer: 0,
    explain: {
      ar: 'كانت المدينة محميّة شرقًا وغربًا بالحرّات (الأراضي البركانية الوعرة)، وجنوبًا بالنخيل الكثيف والبيوت، فبقيت الجهة الشمالية مكشوفة، فحُفر فيها الخندق.',
      en: 'Madinah was shielded east and west by rough lava fields (harrah) and in the south by dense palm groves and houses, leaving only the north open, so that is where the trench was dug.',
    },
    source: { ar: 'الرحيق المختوم، غزوة الأحزاب', en: 'ar-Raheeq al-Makhtum, the Battle of al-Ahzab' },
  },

  // ---------------------------------------------------------------- TRUE / FALSE
  {
    id: '3-121', level: 3, type: 'tf', cat: 'quran',
    q: { ar: 'أُعطي النبي ﷺ خواتيم سورة البقرة ليلة المعراج.', en: 'On the night of the Mi‘raj, the Prophet ﷺ was given the closing verses of Surah al-Baqarah.' },
    answer: true,
    explain: {
      ar: 'صحيح. قال ابن مسعود رضي الله عنه: أُعطي رسول الله ﷺ ثلاثًا: الصلوات الخمس، وخواتيم سورة البقرة، وغُفر لمن لم يشرك بالله من أمته شيئًا المُقحِمات.',
      en: 'True. Ibn Mas‘ud said the Prophet ﷺ was given three things there: the five prayers, the closing verses of al-Baqarah, and forgiveness of the major sins for those of his Ummah who die without shirk.',
    },
    source: { ar: 'صحيح مسلم، كتاب الإيمان، باب في ذكر سدرة المنتهى', en: 'Sahih Muslim, Book of Faith, chapter on Sidrat al-Muntaha' },
  },
  {
    id: '3-122', level: 3, type: 'tf', cat: 'quran',
    q: { ar: 'سورة الأنبياء تأتي في المصحف بعد سورة مريم مباشرة.', en: 'In the mushaf, Surah al-Anbiya’ comes directly after Surah Maryam.' },
    answer: false,
    explain: {
      ar: 'خطأ. بعد مريم (19) تأتي سورة طه (20)، ثم الأنبياء (21) التي تبدأ بقوله تعالى: ﴿اقْتَرَبَ لِلنَّاسِ حِسَابُهُمْ وَهُمْ فِي غَفْلَةٍ مُّعْرِضُونَ﴾.',
      en: 'False. After Maryam (19) comes Taha (20), then al-Anbiya’ (21), which opens: “Mankind’s reckoning has drawn near, yet they turn away in heedlessness.”',
    },
    source: { ar: 'ترتيب المصحف العثماني؛ سورة الأنبياء، الآية 1', en: 'The order of the Uthmani mushaf; Quran 21:1' },
  },
  {
    id: '3-123', level: 3, type: 'tf', cat: 'quran',
    q: { ar: 'ذكر القرآن اسم امرأة فرعون صراحةً: آسية.', en: 'The Quran mentions Pharaoh’s wife by her name, Asiyah.' },
    answer: false,
    explain: {
      ar: 'خطأ. يقول القرآن: ﴿امْرَأَتَ فِرْعَوْنَ﴾ دون ذكر اسمها، ومريم عليها السلام هي المرأة الوحيدة المذكورة باسمها. واسم آسية جاء في الحديث: «ولم يكمل من النساء إلا آسية امرأة فرعون ومريم بنت عمران».',
      en: 'False. The Quran says only “the wife of Pharaoh”; Maryam is the only woman named in it. The name Asiyah comes from the hadith: “None of the women reached perfection except Asiyah, the wife of Pharaoh, and Maryam bint ‘Imran.”',
    },
    source: { ar: 'سورة التحريم، الآية 11؛ صحيح البخاري 3411، صحيح مسلم 2431', en: 'Quran 66:11; Sahih al-Bukhari 3411; Sahih Muslim 2431' },
  },
  {
    id: '3-124', level: 3, type: 'tf', cat: 'prophets',
    q: { ar: 'في سورة مريم أثنى الله على إسحاق عليه السلام بأنه ﴿كَانَ صَادِقَ الْوَعْدِ﴾.', en: 'In Surah Maryam, Allah praises Ishaq as “true to his promise” (sadiq al-wa‘d).' },
    answer: false,
    explain: {
      ar: 'خطأ. الموصوف بذلك هو إسماعيل عليه السلام: ﴿وَاذْكُرْ فِي الْكِتَابِ إِسْمَاعِيلَ إِنَّهُ كَانَ صَادِقَ الْوَعْدِ وَكَانَ رَسُولًا نَّبِيًّا﴾، وكان يأمر أهله بالصلاة والزكاة.',
      en: 'False. It is Isma‘il: “And mention Isma‘il in the Book; he was true to his promise, and he was a messenger and a prophet.” He also used to command his family to pray and give zakat.',
    },
    source: { ar: 'سورة مريم، الآيتان 54–55', en: 'Quran 19:54–55' },
  },
  {
    id: '3-125', level: 3, type: 'tf', cat: 'prophets',
    q: { ar: 'ذُكر اسم الخضر صراحةً في سورة الكهف.', en: 'Al-Khidr is mentioned by name in Surah al-Kahf.' },
    answer: false,
    explain: {
      ar: 'خطأ. وصفه القرآن بقوله: ﴿فَوَجَدَا عَبْدًا مِّنْ عِبَادِنَا آتَيْنَاهُ رَحْمَةً مِّنْ عِندِنَا﴾ دون تسميته، وإنما جاء اسمه «الخضر» في حديث النبي ﷺ عن قصة موسى معه.',
      en: 'False. The Quran calls him only “one of Our servants, to whom We had given mercy from Us.” His name, al-Khidr, comes from the Prophet’s ﷺ hadith telling the story of Musa and him.',
    },
    source: { ar: 'سورة الكهف، الآية 65؛ صحيح البخاري 122', en: 'Quran 18:65; Sahih al-Bukhari 122' },
  },
  {
    id: '3-126', level: 3, type: 'tf', cat: 'prophets',
    q: { ar: 'قوم يونس عليه السلام هم الوحيدون الذين نفعهم إيمانهم بعد أن رأوا العذاب مقبلًا، فكُشف عنهم.', en: 'The people of Yunus are the only people whose faith benefited them after they saw the punishment coming, so it was lifted from them.' },
    answer: true,
    explain: {
      ar: 'صحيح. قال تعالى: ﴿فَلَوْلَا كَانَتْ قَرْيَةٌ آمَنَتْ فَنَفَعَهَا إِيمَانُهَا إِلَّا قَوْمَ يُونُسَ لَمَّا آمَنُوا كَشَفْنَا عَنْهُمْ عَذَابَ الْخِزْيِ﴾، وكانوا مئة ألف أو يزيدون.',
      en: 'True. Allah says: “If only there had been a town that believed and its faith benefited it, except the people of Yunus: when they believed, We removed from them the punishment of disgrace.” They numbered a hundred thousand or more.',
    },
    source: { ar: 'سورة يونس، الآية 98؛ سورة الصافات، الآية 147', en: 'Quran 10:98; Quran 37:147' },
  },
  {
    id: '3-127', level: 3, type: 'tf', cat: 'seerah',
    q: { ar: 'كان خالد بن الوليد أحد القادة الثلاثة الذين عيّنهم النبي ﷺ لغزوة مؤتة.', en: 'Khalid ibn al-Walid was one of the three commanders the Prophet ﷺ appointed for the Battle of Mu’tah.' },
    answer: false,
    explain: {
      ar: 'خطأ. عيّن النبي ﷺ زيد بن حارثة، فإن قُتل فجعفر، فإن قُتل فعبد الله بن رواحة. فلما استشهدوا أخذ خالد الراية من غير إمرة، ففتح الله عليه، وسمّاه النبي ﷺ يومها «سيفًا من سيوف الله».',
      en: 'False. The Prophet ﷺ appointed Zayd ibn Harithah, then Ja‘far, then ‘Abdullah ibn Rawahah. After all three were martyred, Khalid took the banner without being appointed, and the Prophet ﷺ called him “a sword from the swords of Allah” that day.',
    },
    source: { ar: 'صحيح البخاري، كتاب المغازي، باب غزوة مؤتة', en: 'Sahih al-Bukhari, Book of Military Expeditions, chapter on Mu’tah' },
  },
  {
    id: '3-128', level: 3, type: 'tf', cat: 'seerah',
    q: { ar: 'اعتمر النبي ﷺ أربع عُمَر، كلها في ذي القعدة إلا التي كانت مع حجته.', en: 'The Prophet ﷺ performed four ‘umrahs, all of them in Dhul-Qa‘dah except the one combined with his Hajj.' },
    answer: true,
    explain: {
      ar: 'صحيح. قال أنس رضي الله عنه ذلك، وهي: عمرة الحديبية (صُدّ عن البيت)، وعمرة القضاء من العام المقبل، وعمرة الجِعرانة بعد حنين، والعمرة مع حجة الوداع.',
      en: 'True, as Anas reported: the ‘Umrah of Hudaybiyyah (when he was blocked), the make-up ‘Umrah the following year, the ‘Umrah from al-Ji‘ranah after Hunayn, and the one with the Farewell Hajj.',
    },
    source: { ar: 'صحيح البخاري 1778، صحيح مسلم 1253', en: 'Sahih al-Bukhari 1778; Sahih Muslim 1253' },
  },
  {
    id: '3-129', level: 3, type: 'tf', cat: 'seerah',
    q: { ar: 'قتل عليُّ بن أبي طالب رضي الله عنه أبا جهل يوم بدر.', en: 'Ali ibn Abi Talib killed Abu Jahl at the Battle of Badr.' },
    answer: false,
    explain: {
      ar: 'خطأ. ضربه غلامان من الأنصار، معاذ بن عمرو بن الجموح ومعاذ ابن عفراء، حتى أثخناه، ثم وجده عبد الله بن مسعود رضي الله عنه في آخر رمق فأجهز عليه.',
      en: 'False. Two young Ansari boys, Mu‘adh ibn ‘Amr ibn al-Jamuh and Mu‘adh ibn ‘Afra’, struck him down, and ‘Abdullah ibn Mas‘ud found him at his last breath and finished him.',
    },
    source: { ar: 'صحيح البخاري، كتاب فرض الخمس وكتاب المغازي', en: 'Sahih al-Bukhari, Book of the Khumus and Book of Military Expeditions' },
  },
  {
    id: '3-130', level: 3, type: 'tf', cat: 'companions',
    q: { ar: 'شهد عثمان بن عفان رضي الله عنه غزوة بدر.', en: 'Uthman ibn Affan fought at the Battle of Badr.' },
    answer: false,
    explain: {
      ar: 'خطأ. تخلّف عثمان لتمريض زوجته رقية بنت النبي ﷺ وكانت مريضة، وتوفيت أثناء الغزوة، فقال له النبي ﷺ: «إن لك أجر رجل ممن شهد بدرًا وسهمه».',
      en: 'False. He stayed behind to nurse his wife Ruqayyah, the Prophet’s ﷺ daughter, who died during the campaign. The Prophet ﷺ told him: “You have the reward and the share of a man who was present at Badr.”',
    },
    source: { ar: 'صحيح البخاري، كتاب فضائل الصحابة، مناقب عثمان', en: 'Sahih al-Bukhari, Book of the Virtues of the Companions, virtues of Uthman' },
  },
  {
    id: '3-131', level: 3, type: 'tf', cat: 'companions',
    q: { ar: 'استشهد أبو عبيدة بن الجراح رضي الله عنه في معركة اليرموك.', en: 'Abu ‘Ubaydah ibn al-Jarrah was killed in the Battle of Yarmuk.' },
    answer: false,
    explain: {
      ar: 'خطأ. شهد اليرموك وعاش بعدها، وتوفي في طاعون عَمَواس بالشام سنة 18هـ وهو أمير جيوشها، ودُفن في غور الأردن.',
      en: 'False. He fought at Yarmuk and survived. He died in the plague of ‘Amwas in 18 AH while commander of the armies in Sham, and was buried in the Jordan Valley.',
    },
    source: { ar: 'سير أعلام النبلاء، ترجمة أبي عبيدة؛ البداية والنهاية', en: 'Siyar A‘lam an-Nubala’, biography of Abu ‘Ubaydah; al-Bidaya wan-Nihaya' },
  },
  {
    id: '3-132', level: 3, type: 'tf', cat: 'companions',
    q: { ar: 'يوم فتح مكة أمر النبي ﷺ بلالًا فأذّن على ظهر الكعبة.', en: 'On the day of the conquest of Makkah, the Prophet ﷺ had Bilal call the adhan from the roof of the Kaaba.' },
    answer: true,
    explain: {
      ar: 'صحيح. صعد بلال رضي الله عنه على ظهر الكعبة فأذّن، وقريش تسمع، في البلد الذي عُذّب فيه من قبل على رمضائها.',
      en: 'True. Bilal climbed onto the Kaaba and called the adhan as Quraysh listened, in the very city where he had once been tortured on its burning sand.',
    },
    source: { ar: 'سيرة ابن هشام، فتح مكة؛ البداية والنهاية', en: 'Sirat Ibn Hisham, the conquest of Makkah; al-Bidaya wan-Nihaya' },
  },
  {
    id: '3-133', level: 3, type: 'tf', cat: 'places',
    q: { ar: 'أخبر النبي ﷺ أن المسجد الأقصى وُضع بعد المسجد الحرام بأربعين سنة.', en: 'The Prophet ﷺ said that al-Masjid al-Aqsa was established forty years after al-Masjid al-Haram.' },
    answer: true,
    explain: {
      ar: 'صحيح. سأله أبو ذر رضي الله عنه: أيُّ مسجد وُضع في الأرض أول؟ قال: «المسجد الحرام»، قال: ثم أيّ؟ قال: «المسجد الأقصى»، قال: كم كان بينهما؟ قال: «أربعون سنة».',
      en: 'True. Abu Dharr asked which mosque was set up on earth first. He said: “Al-Masjid al-Haram.” Then which? “Al-Masjid al-Aqsa.” How long between them? “Forty years.”',
    },
    source: { ar: 'صحيح البخاري 3366، صحيح مسلم 520', en: 'Sahih al-Bukhari 3366; Sahih Muslim 520' },
  },
  {
    id: '3-134', level: 3, type: 'tf', cat: 'places',
    q: { ar: 'كان النبي ﷺ يأتي مسجد قباء كل سبت، ماشيًا وراكبًا.', en: 'The Prophet ﷺ used to visit Masjid Quba’ every Saturday, walking or riding.' },
    answer: true,
    explain: {
      ar: 'صحيح. رواه ابن عمر رضي الله عنهما، وكان ابن عمر يفعله اقتداءً به. وفي حديث آخر أن من تطهّر في بيته ثم أتى مسجد قباء فصلى فيه كان له كأجر عمرة.',
      en: 'True, as Ibn Umar reported, and Ibn Umar kept up the practice himself. Another hadith says that whoever purifies himself at home and then prays in Masjid Quba’ gets a reward like that of an ‘Umrah.',
    },
    source: { ar: 'صحيح البخاري، كتاب فضل الصلاة في مسجد مكة والمدينة؛ صحيح مسلم 1399؛ سنن ابن ماجه 1412', en: 'Sahih al-Bukhari, Book of Prayer in the Mosques of Makkah and Madinah; Sahih Muslim 1399; Sunan Ibn Majah 1412' },
  },

  // ---------------------------------------------------------------- WHO AM I?
  {
    id: '3-135', level: 3, type: 'who', cat: 'prophets',
    clues: {
      ar: ['سمّاني الله باسمٍ لم يُسمَّ به أحد قبلي.', 'وصفني الله بأني سيّد وحَصور ونبيّ من الصالحين.', 'آتاني الله الحكم صبيًّا، وأبي زكريا عليه السلام.'],
      en: ['Allah gave me a name that no one had ever been given before me.', 'Allah described me as noble, chaste, and a prophet from among the righteous.', 'Allah gave me wisdom while still a child, and my father is Zakariyya.'],
    },
    options: { ar: ['يحيى عليه السلام', 'عيسى عليه السلام', 'إسماعيل عليه السلام', 'إسحاق عليه السلام'], en: ['Yahya (John)', 'Isa (Jesus)', 'Isma‘il', 'Ishaq (Isaac)'] },
    answer: 0,
    explain: {
      ar: 'قال تعالى: ﴿يَا زَكَرِيَّا إِنَّا نُبَشِّرُكَ بِغُلَامٍ اسْمُهُ يَحْيَىٰ لَمْ نَجْعَل لَّهُ مِن قَبْلُ سَمِيًّا﴾. ولقيه النبي ﷺ مع ابن خالته عيسى في السماء الثانية ليلة المعراج.',
      en: 'Allah says: “O Zakariyya, We give you good news of a boy whose name is Yahya; We have not given that name to anyone before.” The Prophet ﷺ met him with his cousin Isa in the second heaven on the Mi‘raj.',
    },
    source: { ar: 'سورة مريم، الآيتان 7 و12؛ سورة آل عمران، الآية 39؛ صحيح مسلم 162', en: 'Quran 19:7, 19:12; Quran 3:39; Sahih Muslim 162' },
  },
  {
    id: '3-136', level: 3, type: 'who', cat: 'prophets',
    clues: {
      ar: ['تقاسم تسعة رهط من المفسدين في مدينتي ليُبيّتوني وأهلي ليلًا.', 'كان قومي ينحتون من الجبال بيوتًا، ويتخذون من السهول قصورًا.', 'عقر قومي الناقة التي جعلها الله لهم آية.'],
      en: ['Nine corrupt men of my town swore an oath to attack me and my family by night.', 'My people carved homes out of the mountains and built palaces on the plains.', 'My people hamstrung the she-camel that Allah had sent them as a sign.'],
    },
    options: { ar: ['صالح عليه السلام', 'هود عليه السلام', 'شعيب عليه السلام', 'لوط عليه السلام'], en: ['Salih', 'Hud', 'Shu‘ayb', 'Lut (Lot)'] },
    answer: 0,
    explain: {
      ar: 'قوم صالح هم ثمود، ومساكنهم في الحِجر. ولما مرّ النبي ﷺ بديارهم في طريقه إلى تبوك نهى أصحابه أن يدخلوها إلا باكين، وألّا يستقوا من آبارها إلا بئر الناقة.',
      en: 'Salih’s people were Thamud, who lived at al-Hijr. Passing their ruins on the way to Tabuk, the Prophet ﷺ told his Companions to enter only weeping, and to draw water only from the she-camel’s well.',
    },
    source: { ar: 'سورة النمل، الآيتان 48–49؛ سورة الأعراف، الآيتان 74 و77؛ صحيح البخاري، كتاب أحاديث الأنبياء', en: 'Quran 27:48–49; Quran 7:74, 7:77; Sahih al-Bukhari, Book of the Prophets' },
  },
  {
    id: '3-137', level: 3, type: 'who', cat: 'quran',
    clues: {
      ar: ['أمرني النبي ﷺ أن أتعلم كتابة اليهود، فتعلمتها في نحو نصف شهر.', 'كنت من كُتّاب الوحي للنبي ﷺ.', 'أمرني أبو بكر بجمع القرآن بعد اليمامة، فقلت: لو كلّفوني نقل جبل ما كان أثقل عليّ.'],
      en: ['The Prophet ﷺ told me to learn the Jews’ script, and I learned it in about half a month.', 'I was one of the scribes who wrote down the revelation for the Prophet ﷺ.', 'Abu Bakr told me to gather the Quran after Yamamah. I said moving a mountain would have been lighter for me.'],
    },
    options: { ar: ['زيد بن ثابت', 'أُبيّ بن كعب', 'زيد بن حارثة', 'عبد الله بن مسعود'], en: ['Zayd ibn Thabit', 'Ubayy ibn Ka‘b', 'Zayd ibn Harithah', '‘Abdullah ibn Mas‘ud'] },
    answer: 0,
    explain: {
      ar: 'كان زيد شابًّا عاقلًا، ثم كان على رأس اللجنة التي نسخت المصاحف في عهد عثمان رضي الله عنه، فجمع القرآن مرتين.',
      en: 'Zayd was a bright young man, and later he also headed the committee that copied the mushafs under Uthman, so he worked on gathering the Quran twice.',
    },
    source: { ar: 'صحيح البخاري 4986؛ سنن الترمذي 2715', en: 'Sahih al-Bukhari 4986; Sunan at-Tirmidhi 2715' },
  },
  {
    id: '3-138', level: 3, type: 'who', cat: 'quran',
    clues: {
      ar: ['سألني النبي ﷺ: أيّ آية في كتاب الله أعظم؟ فقلت: آية الكرسي، فضرب في صدري وقال: «ليهنك العلم أبا المنذر».', 'جمع عمر رضي الله عنه الناس في التراويح على إمامتي.', 'قال لي النبي ﷺ: «إن الله أمرني أن أقرأ عليك ﴿لَمْ يَكُنِ الَّذِينَ كَفَرُوا﴾»، قلت: وسمّاني؟ قال: نعم، فبكيت.'],
      en: ['The Prophet ﷺ asked me which verse in Allah’s Book is greatest. I said Ayat al-Kursi; he struck my chest and said: “Congratulations on your knowledge, Abu al-Mundhir!”', 'Umar gathered the people behind me to pray taraweeh in one congregation.', 'The Prophet ﷺ told me: “Allah has commanded me to recite Surah al-Bayyinah to you.” I asked: “He named me?” He said yes, and I wept.'],
    },
    options: { ar: ['أُبيّ بن كعب', 'عبد الله بن مسعود', 'معاذ بن جبل', 'زيد بن ثابت'], en: ['Ubayy ibn Ka‘b', '‘Abdullah ibn Mas‘ud', 'Mu‘adh ibn Jabal', 'Zayd ibn Thabit'] },
    answer: 0,
    explain: {
      ar: 'أُبيّ من الأربعة الذين قال النبي ﷺ: «خذوا القرآن من أربعة»: ابن مسعود، وسالم مولى أبي حذيفة، ومعاذ بن جبل، وأُبيّ بن كعب.',
      en: 'Ubayy was one of the four the Prophet ﷺ named when he said: “Learn the Quran from four: Ibn Mas‘ud, Salim the freed slave of Abu Hudhayfah, Mu‘adh ibn Jabal and Ubayy ibn Ka‘b.”',
    },
    source: { ar: 'صحيح مسلم 810 و799؛ صحيح البخاري 2010؛ صحيح البخاري، كتاب فضائل الصحابة', en: 'Sahih Muslim 810 and 799; Sahih al-Bukhari 2010; Sahih al-Bukhari, Book of the Virtues of the Companions' },
  },
  {
    id: '3-139', level: 3, type: 'who', cat: 'companions',
    clues: {
      ar: ['أخذ النبي ﷺ بيدي وقال: «والله إني لأحبك»، وأوصاني ألّا أدع دبر كل صلاة: اللهم أعنّي على ذكرك وشكرك وحسن عبادتك.', 'كنت رديف النبي ﷺ على حمار حين حدّثني عن حق الله على العباد وحق العباد على الله.', 'بعثني النبي ﷺ إلى اليمن وقال: «إنك تأتي قومًا من أهل الكتاب».'],
      en: ['The Prophet ﷺ took my hand and said: “By Allah, I love you,” then told me never to stop saying after every prayer: “O Allah, help me to remember You, thank You and worship You well.”', 'I rode behind the Prophet ﷺ on a donkey when he told me the right of Allah over His servants, and their right over Him.', 'The Prophet ﷺ sent me to Yemen and said: “You are going to a people of the Book.”'],
    },
    options: { ar: ['معاذ بن جبل', 'أبو موسى الأشعري', 'علي بن أبي طالب', 'أُبيّ بن كعب'], en: ['Mu‘adh ibn Jabal', 'Abu Musa al-Ash‘ari', 'Ali ibn Abi Talib', 'Ubayy ibn Ka‘b'] },
    answer: 0,
    explain: {
      ar: 'شهد معاذ بيعة العقبة الثانية وهو شاب، وتوفي في طاعون عمواس بالشام سنة 18هـ ولم يتجاوز الأربعين من عمره.',
      en: 'Mu‘adh was at the Second Pledge of al-‘Aqabah as a young man, and died in the plague of ‘Amwas in 18 AH, before reaching the age of forty.',
    },
    source: { ar: 'سنن أبي داود 1522؛ صحيح البخاري 2856، صحيح مسلم 30؛ صحيح مسلم 19؛ سير أعلام النبلاء', en: 'Sunan Abi Dawud 1522; Sahih al-Bukhari 2856; Sahih Muslim 30; Sahih Muslim 19; Siyar A‘lam an-Nubala’' },
  },
  {
    id: '3-140', level: 3, type: 'who', cat: 'companions',
    clues: {
      ar: ['لما بلغني خبر النبي ﷺ أرسلت أخي أُنيسًا إلى مكة ليأتيني بخبره.', 'جهرتُ بالشهادتين عند الكعبة فضربتني قريش حتى أنقذني العباس.', 'أنا من قبيلة غِفار، واسمي جُندب بن جُنادة.'],
      en: ['When I heard of the Prophet ﷺ, I sent my brother Unays to Makkah to find out about him.', 'I declared the Shahadah out loud by the Kaaba, and Quraysh beat me until al-‘Abbas rescued me.', 'I am from the tribe of Ghifar, and my name is Jundub ibn Junadah.'],
    },
    options: { ar: ['أبو ذر الغفاري', 'عمرو بن عبسة', 'سلمان الفارسي', 'أبو موسى الأشعري'], en: ['Abu Dharr al-Ghifari', '‘Amr ibn ‘Abasah', 'Salman al-Farisi', 'Abu Musa al-Ash‘ari'] },
    answer: 0,
    explain: {
      ar: 'عاد أبو ذر إلى قومه غفار فدعاهم، فأسلم نصفهم ثم أسلم سائرهم بعد الهجرة، فقال النبي ﷺ: «غِفار غفر الله لها».',
      en: 'Abu Dharr went back to Ghifar and called them to Islam; half of them accepted, and the rest after the Hijrah. The Prophet ﷺ said: “Ghifar, may Allah forgive them.”',
    },
    source: { ar: 'صحيح البخاري 3522، صحيح مسلم 2474', en: 'Sahih al-Bukhari 3522; Sahih Muslim 2474' },
  },
  {
    id: '3-141', level: 3, type: 'who', cat: 'companions',
    clues: {
      ar: ['استخلفني النبي ﷺ على المدينة أكثر من مرة أؤمّ الناس وهو في غزواته.', 'كنت أؤذّن الأذان الثاني للفجر، فقال النبي ﷺ: كلوا واشربوا حتى تسمعوا أذاني.', 'أنا الأعمى الذي نزل فيه: ﴿عَبَسَ وَتَوَلَّىٰ﴾.'],
      en: ['The Prophet ﷺ left me in charge of leading the prayer in Madinah more than once while he was away on campaigns.', 'I called the second adhan for Fajr; the Prophet ﷺ told people to eat and drink until they heard my call.', 'I am the blind man about whom “He frowned and turned away” was revealed.'],
    },
    options: { ar: ['عبد الله ابن أم مكتوم', 'عبد الله بن زيد', 'أبو محذورة', 'سعد القَرَظ'], en: ['‘Abdullah ibn Umm Maktum', '‘Abdullah ibn Zayd', 'Abu Mahdhurah', 'Sa‘d al-Qaraz'] },
    answer: 0,
    explain: {
      ar: 'لما نزل: ﴿لَّا يَسْتَوِي الْقَاعِدُونَ مِنَ الْمُؤْمِنِينَ﴾ شكا ابن أم مكتوم عذره، فنزل: ﴿غَيْرُ أُولِي الضَّرَرِ﴾، فنزلت في سببه آيتان من القرآن.',
      en: 'When “Not equal are those believers who stay behind” was revealed, Ibn Umm Maktum mentioned his blindness, and “except those who have a disability” was added: so two passages of the Quran came down because of him.',
    },
    source: { ar: 'سنن أبي داود 595؛ صحيح البخاري 617؛ صحيح البخاري 4592', en: 'Sunan Abi Dawud 595; Sahih al-Bukhari 617; Sahih al-Bukhari 4592' },
  },
  {
    id: '3-142', level: 3, type: 'who', cat: 'seerah',
    clues: {
      ar: ['أُسر ابني حبيب عند مسيلمة فقطّعه عضوًا عضوًا، فخرجت إلى اليمامة وقُطعت يدي فيها.', 'كنت إحدى امرأتين فقط شهدتا بيعة العقبة الثانية.', 'قاتلت بالسيف يوم أُحد أذبّ عن رسول الله ﷺ.'],
      en: ['Musaylimah captured my son Habib and cut him apart limb by limb; I went out to al-Yamamah myself and lost my hand there.', 'I was one of only two women at the Second Pledge of al-‘Aqabah.', 'At Uhud I fought with a sword to defend the Messenger of Allah ﷺ.'],
    },
    options: { ar: ['نُسيبة بنت كعب (أم عُمارة)', 'أم سُليم', 'رُفيدة الأسلمية', 'أسماء بنت يزيد'], en: ['Nusaybah bint Ka‘b (Umm ‘Umarah)', 'Umm Sulaym', 'Rufaydah al-Aslamiyyah', 'Asma’ bint Yazid'] },
    answer: 0,
    explain: {
      ar: 'خرجت أم عمارة يوم أُحد تسقي الجرحى، فلما انكشف المسلمون قاتلت دون النبي ﷺ حتى جُرحت جراحات كثيرة، وشهدت أيضًا الحديبية وحنينًا.',
      en: 'Umm ‘Umarah went out at Uhud to give water to the wounded; when the Muslims scattered, she fought around the Prophet ﷺ and received many wounds. She was also at Hudaybiyyah and Hunayn.',
    },
    source: { ar: 'سيرة ابن هشام، بيعة العقبة وغزوة أحد؛ الإصابة لابن حجر', en: 'Sirat Ibn Hisham, the Pledge of al-‘Aqabah and the Battle of Uhud; Ibn Hajar, al-Isabah' },
  },
  {
    id: '3-143', level: 3, type: 'who', cat: 'seerah',
    clues: {
      ar: ['زارني أبو بكر وعمر بعد وفاة النبي ﷺ، فبكيت لأن الوحي قد انقطع من السماء.', 'كنت مع النبي ﷺ وهو صغير حين توفيت أمه بالأبواء، فرجعت به إلى مكة.', 'اسمي بَرَكة، وتزوجت زيد بن حارثة فولدت له أسامة.'],
      en: ['Abu Bakr and Umar visited me after the Prophet ﷺ died, and I wept because revelation from the heavens had stopped.', 'I was with the Prophet ﷺ as a small child when his mother died at al-Abwa’, and I brought him back to Makkah.', 'My name is Barakah; I married Zayd ibn Harithah and bore him Usamah.'],
    },
    options: { ar: ['أم أيمن', 'حليمة السعدية', 'ثُويبة', 'أم سُليم'], en: ['Umm Ayman', 'Halimah as-Sa‘diyyah', 'Thuwaybah', 'Umm Sulaym'] },
    answer: 0,
    explain: {
      ar: 'ورث النبي ﷺ أم أيمن عن أبيه، فكانت حاضنته في صغره، ثم أعتقها لما تزوج خديجة رضي الله عنها، وهاجرت الهجرتين إلى الحبشة والمدينة.',
      en: 'The Prophet ﷺ inherited Umm Ayman from his father, and she nursed and raised him as a child. He freed her when he married Khadijah, and she made both emigrations, to Abyssinia and to Madinah.',
    },
    source: { ar: 'صحيح مسلم 2454؛ سيرة ابن هشام؛ الإصابة لابن حجر', en: 'Sahih Muslim 2454; Sirat Ibn Hisham; Ibn Hajar, al-Isabah' },
  },
  {
    id: '3-144', level: 3, type: 'who', cat: 'seerah',
    clues: {
      ar: ['كتب لي عامر بن فُهيرة أمانًا في رقعة من أَدَم.', 'أنا من بني مُدلج، استقسمت بالأزلام فخرج ما أكره فعصيته.', 'لحقت بالنبي ﷺ وأبي بكر في الهجرة فساخت يدا فرسي في الأرض.'],
      en: ['‘Amir ibn Fuhayrah wrote me a guarantee of safety on a piece of leather.', 'I am from Banu Mudlij; I drew divining arrows and they told me to stop, but I ignored them.', 'I chased the Prophet ﷺ and Abu Bakr during the Hijrah, and my horse’s forelegs sank into the ground.'],
    },
    options: { ar: ['سُراقة بن مالك', 'بُريدة الأسلمي', 'عامر بن فهيرة', 'عبد الله بن أُريقط'], en: ['Suraqah ibn Malik', 'Buraydah al-Aslami', '‘Amir ibn Fuhayrah', '‘Abdullah ibn Urayqit'] },
    answer: 0,
    explain: {
      ar: 'طمع سراقة في جائزة قريش (مئة ناقة لمن يأتي بالنبي ﷺ أو أبي بكر)، فعاد يردّ الطلب عنهما، وأسلم بعد ذلك يوم الجعرانة.',
      en: 'Suraqah was after Quraysh’s reward of a hundred camels for the Prophet ﷺ or Abu Bakr; afterwards he turned other pursuers away from them. He accepted Islam later, at al-Ji‘ranah.',
    },
    source: { ar: 'صحيح البخاري، كتاب مناقب الأنصار، باب هجرة النبي ﷺ؛ سيرة ابن هشام', en: 'Sahih al-Bukhari, Book of the Merits of the Ansar, chapter on the Hijrah; Sirat Ibn Hisham' },
  },

  // ---------------------------------------------------------------- ORDER
  {
    id: '3-145', level: 3, type: 'order', cat: 'seerah',
    q: { ar: 'رتّب هذه الأحداث من الأقدم إلى الأحدث:', en: 'Put these events in order, earliest first:' },
    items: {
      ar: ['صلح الحديبية', 'غزوة خيبر', 'غزوة مؤتة', 'فتح مكة'],
      en: ['Treaty of Hudaybiyyah', 'Battle of Khaybar', 'Battle of Mu’tah', 'Conquest of Makkah'],
    },
    explain: {
      ar: 'الحديبية في ذي القعدة 6هـ، وخيبر في المحرم 7هـ، ومؤتة في جمادى الأولى 8هـ، والفتح في رمضان 8هـ. وكان نقضُ قريش لصلح الحديبية سببَ الفتح.',
      en: 'Hudaybiyyah: Dhul-Qa‘dah 6 AH; Khaybar: Muharram 7 AH; Mu’tah: Jumada al-Ula 8 AH; the conquest: Ramadan 8 AH. It was Quraysh breaking the Treaty of Hudaybiyyah that led to the conquest.',
    },
    source: { ar: 'الرحيق المختوم؛ سيرة ابن هشام', en: 'ar-Raheeq al-Makhtum; Sirat Ibn Hisham' },
  },
  {
    id: '3-146', level: 3, type: 'order', cat: 'seerah',
    q: { ar: 'رتّب أحداث العهد المكي هذه من الأقدم إلى الأحدث:', en: 'Put these events of the Makkan period in order, earliest first:' },
    items: {
      ar: ['الهجرة الأولى إلى الحبشة', 'حصار الشِّعب (المقاطعة)', 'الخروج إلى الطائف', 'بيعة العقبة الأولى'],
      en: ['First emigration to Abyssinia', 'The boycott in Shi‘b Abi Talib', 'The journey to Ta’if', 'The First Pledge of al-‘Aqabah'],
    },
    explain: {
      ar: 'الهجرة إلى الحبشة في السنة الخامسة من البعثة، وبدأ حصار الشعب في السابعة ودام نحو ثلاث سنين، والطائف في العاشرة بعد وفاة أبي طالب وخديجة، وبيعة العقبة الأولى في الثانية عشرة.',
      en: 'Abyssinia: 5th year of prophethood; the boycott began in the 7th year and lasted about three years; Ta’if: 10th year, after the deaths of Abu Talib and Khadijah; the First Pledge of al-‘Aqabah: 12th year.',
    },
    source: { ar: 'الرحيق المختوم؛ سيرة ابن هشام', en: 'ar-Raheeq al-Makhtum; Sirat Ibn Hisham' },
  },
  {
    id: '3-147', level: 3, type: 'order', cat: 'companions',
    q: { ar: 'رتّب وفاة هؤلاء الصحابة من الأقدم إلى الأحدث:', en: 'Put the deaths of these Companions in order, earliest first:' },
    items: {
      ar: ['حمزة بن عبد المطلب', 'سعد بن معاذ', 'جعفر بن أبي طالب', 'أبو بكر الصديق'],
      en: ['Hamzah ibn ‘Abd al-Muttalib', 'Sa‘d ibn Mu‘adh', 'Ja‘far ibn Abi Talib', 'Abu Bakr as-Siddiq'],
    },
    explain: {
      ar: 'استشهد حمزة في أُحد سنة 3هـ، وتوفي سعد بن معاذ سنة 5هـ من جرح أصابه في الخندق بعد الحكم في بني قريظة، واستشهد جعفر في مؤتة سنة 8هـ، وتوفي أبو بكر سنة 13هـ.',
      en: 'Hamzah was martyred at Uhud in 3 AH; Sa‘d ibn Mu‘adh died in 5 AH of a wound from the Trench, after judging Banu Qurayzah; Ja‘far was martyred at Mu’tah in 8 AH; Abu Bakr died in 13 AH.',
    },
    source: { ar: 'سير أعلام النبلاء؛ الإصابة لابن حجر', en: 'Siyar A‘lam an-Nubala’; Ibn Hajar, al-Isabah' },
  },
  {
    id: '3-148', level: 3, type: 'order', cat: 'places',
    q: { ar: 'رتّب هذه المواضع بحسب مرور الحاج بها، من عصر يوم التاسع إلى ضحى يوم النحر:', en: 'Put these places in the order a pilgrim reaches them, from the afternoon of the 9th of Dhul-Hijjah to the morning of the 10th:' },
    items: {
      ar: ['عرفة', 'مزدلفة', 'وادي مُحسِّر', 'جمرة العقبة'],
      en: ['Arafah', 'Muzdalifah', 'Wadi Muhassir', 'Jamrat al-‘Aqabah'],
    },
    explain: {
      ar: 'دفع النبي ﷺ من عرفة بعد الغروب، وبات بمزدلفة وصلى بها الفجر، ثم لما أتى بطن مُحسِّر حرّك ناقته قليلًا، ثم رمى جمرة العقبة بسبع حصيات.',
      en: 'The Prophet ﷺ left Arafah after sunset, spent the night at Muzdalifah and prayed Fajr there; on reaching the valley of Muhassir he sped his camel up a little, then he stoned Jamrat al-‘Aqabah with seven pebbles.',
    },
    source: { ar: 'صحيح مسلم 1218 (حديث جابر في صفة حجة النبي ﷺ)', en: 'Sahih Muslim 1218 (Jabir’s description of the Prophet’s ﷺ Hajj)' },
  },
  {
    id: '3-149', level: 3, type: 'order', cat: 'quran',
    q: { ar: 'رتّب هذه السور بحسب ترتيبها في المصحف، من الأول إلى الأخير:', en: 'Put these surahs in their mushaf order, first to last:' },
    items: {
      ar: ['الرعد', 'إبراهيم', 'الحِجر', 'النحل'],
      en: ['Ar-Ra‘d', 'Ibrahim', 'Al-Hijr', 'An-Nahl'],
    },
    explain: {
      ar: 'الرعد 13، وإبراهيم 14، والحِجر 15، والنحل 16. والحِجر هي ديار ثمود قوم صالح عليه السلام، وفي السورة قوله تعالى: ﴿إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ﴾.',
      en: 'Ar-Ra‘d is 13, Ibrahim 14, al-Hijr 15 and an-Nahl 16. Al-Hijr is the land of Thamud, Salih’s people, and the surah contains: “Indeed, it is We who sent down the Reminder, and indeed We will guard it.”',
    },
    source: { ar: 'ترتيب المصحف العثماني؛ سورة الحجر، الآية 9', en: 'The order of the Uthmani mushaf; Quran 15:9' },
  },
  {
    id: '3-150', level: 3, type: 'order', cat: 'prophets',
    q: { ar: 'رتّب هؤلاء الأنبياء بحسب زمن بعثتهم، من الأقدم إلى الأحدث:', en: 'Put these prophets in the order they were sent, earliest first:' },
    items: {
      ar: ['نوح عليه السلام', 'هود عليه السلام', 'صالح عليه السلام', 'شعيب عليه السلام'],
      en: ['Nuh (Noah)', 'Hud', 'Salih', 'Shu‘ayb'],
    },
    explain: {
      ar: 'قال هود لعاد: ﴿جَعَلَكُمْ خُلَفَاءَ مِن بَعْدِ قَوْمِ نُوحٍ﴾، وقال صالح لثمود: ﴿جَعَلَكُمْ خُلَفَاءَ مِن بَعْدِ عَادٍ﴾، وحذّر شعيب قومه أن يصيبهم ﴿مِّثْلُ مَا أَصَابَ قَوْمَ نُوحٍ أَوْ قَوْمَ هُودٍ أَوْ قَوْمَ صَالِحٍ﴾.',
      en: 'Hud told ‘Ad: “He made you successors after the people of Nuh.” Salih told Thamud: “He made you successors after ‘Ad.” Shu‘ayb warned his people of “what struck the people of Nuh, or the people of Hud, or the people of Salih.”',
    },
    source: { ar: 'سورة الأعراف، الآيتان 69 و74؛ سورة هود، الآية 89', en: 'Quran 7:69, 7:74; Quran 11:89' },
  },
);
