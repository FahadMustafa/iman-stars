// Extra Level 3 questions (adults). Same format as questions.js.
QUESTIONS.push(
  {
    id: '3-45', level: 3, type: 'mcq', cat: 'fiqh',
    q: { ar: 'ما أقل عدد من الإبل تجب فيه الزكاة، وما الواجب فيه؟', en: 'What is the smallest number of camels on which zakat is due, and what is paid?' },
    options: {
      ar: ['خمس من الإبل، وفيها شاة', 'عشر من الإبل، وفيها بعير', 'ثلاثون من الإبل، وفيها بنت مخاض', 'أربعون من الإبل، وفيها شاة'],
      en: ['5 camels: one sheep', '10 camels: one camel', '30 camels: a one-year-old she-camel', '40 camels: one sheep'],
    },
    answer: 0,
    explain: {
      ar: 'في كتاب أبي بكر رضي الله عنه في الصدقات: فيما دون خمس وعشرين من الإبل في كل خمسٍ شاة، فإذا بلغت خمسًا وعشرين ففيها بنت مخاض.',
      en: 'In Abu Bakr’s letter on zakat: below 25 camels, one sheep is due for every five; at 25 camels a one-year-old she-camel (bint makhad) is due.',
    },
    source: { ar: 'صحيح البخاري 1454؛ زاد المستقنع، باب زكاة بهيمة الأنعام', en: 'Sahih al-Bukhari 1454; Zad al-Mustaqni‘, chapter on the zakat of livestock' },
  },
  {
    id: '3-46', level: 3, type: 'mcq', cat: 'fiqh',
    q: { ar: 'أيّ هذه ليس ركنًا من أركان الحج عند الحنابلة؟', en: 'In the Hanbali madhab, which of these is NOT a pillar (rukn) of Hajj?' },
    options: {
      ar: ['المبيت بمزدلفة', 'الوقوف بعرفة', 'طواف الإفاضة', 'السعي بين الصفا والمروة'],
      en: ['Staying the night at Muzdalifah', 'Standing at Arafah', 'Tawaf al-Ifadah', 'Sa‘i between Safa and Marwah'],
    },
    answer: 0,
    explain: {
      ar: 'أركان الحج عند الحنابلة أربعة: الإحرام، والوقوف بعرفة، وطواف الإفاضة، والسعي. أما المبيت بمزدلفة فواجب، من تركه جبره بدم وصح حجه.',
      en: 'The Hanbali pillars of Hajj are four: ihram, standing at Arafah, Tawaf al-Ifadah and sa‘i. Staying at Muzdalifah is wajib: missing it is made up with a sacrifice, and the Hajj is still valid.',
    },
    source: { ar: 'زاد المستقنع، باب أركان الحج وواجباته', en: 'Zad al-Mustaqni‘, chapter on the pillars and obligations of Hajj' },
  },
  {
    id: '3-47', level: 3, type: 'mcq', cat: 'fiqh',
    q: { ar: 'كم عدد واجبات الحج عند الحنابلة؟', en: 'In the Hanbali madhab, how many obligatory acts (wajibat) does Hajj have?' },
    options: { ar: ['سبعة', 'أربعة', 'خمسة', 'تسعة'], en: ['Seven', 'Four', 'Five', 'Nine'] },
    answer: 0,
    explain: {
      ar: 'الإحرام من الميقات، والوقوف بعرفة إلى الليل لمن وقف نهارًا، والمبيت بمزدلفة إلى ما بعد نصف الليل، والمبيت بمنى ليالي التشريق، والرمي مرتبًا، والحلق أو التقصير، وطواف الوداع.',
      en: 'Ihram from the miqat; staying at Arafah until nightfall if you arrive by day; staying at Muzdalifah until after midnight; nights at Mina in the days of tashriq; stoning in order; shaving or trimming; and the farewell tawaf.',
    },
    source: { ar: 'زاد المستقنع، باب أركان الحج وواجباته', en: 'Zad al-Mustaqni‘, chapter on the pillars and obligations of Hajj' },
  },
  {
    id: '3-48', level: 3, type: 'mcq', cat: 'fiqh',
    q: { ar: 'ما أقل عدد تصح به صلاة الجمعة في المذهب الحنبلي؟', en: 'In the Hanbali madhab, what is the minimum number of people for Jumu‘ah to be valid?' },
    options: {
      ar: ['أربعون ممن تجب عليهم', 'ثلاثة', 'اثنا عشر رجلًا', 'سبعة'],
      en: ['Forty of those obliged to attend', 'Three', 'Twelve men', 'Seven'],
    },
    answer: 0,
    explain: {
      ar: 'من شروط صحة الجمعة في المذهب حضور أربعين من أهل وجوبها بالإمام، وعن الإمام أحمد رواية أنها تنعقد بثلاثة، واختارها ابن تيمية.',
      en: 'The madhab’s position is that forty people who are obliged to attend Jumu‘ah, including the imam, must be present. Another narration from Imam Ahmad says three are enough, and Ibn Taymiyyah preferred it.',
    },
    source: { ar: 'زاد المستقنع، باب صلاة الجمعة؛ الروض المربع', en: 'Zad al-Mustaqni‘, chapter on the Friday prayer; ar-Rawd al-Murbi‘' },
  },
  {
    id: '3-49', level: 3, type: 'mcq', cat: 'fiqh',
    q: {
      ar: 'عند الحنابلة: من نسي التشهد الأول فقام، ثم تذكّر بعد أن شرع في قراءة الركعة الثالثة، فماذا يفعل؟',
      en: 'In the Hanbali madhab: you forget the first tashahhud, stand up, and only remember after you have started reciting in the third rak‘ah. What do you do?',
    },
    options: {
      ar: ['يمضي في صلاته ويسجد للسهو', 'يرجع إلى التشهد ثم يسجد للسهو', 'تبطل صلاته فيعيدها', 'يمضي ولا سجود عليه'],
      en: ['Carry on and do sujud as-sahw', 'Go back to the tashahhud, then do sujud as-sahw', 'The prayer is invalid and must be repeated', 'Carry on with no sujud as-sahw'],
    },
    answer: 0,
    explain: {
      ar: 'يحرم الرجوع بعد الشروع في القراءة، ويسجد للسهو. وقد قام النبي ﷺ من الركعتين في الظهر ولم يجلس، فسجد سجدتين قبل السلام.',
      en: 'Going back is forbidden once you have started reciting; you do sujud as-sahw instead. The Prophet ﷺ once stood up after two rak‘ahs of Dhuhr without sitting, and prostrated twice before the salam.',
    },
    source: { ar: 'صحيح البخاري 829؛ زاد المستقنع، باب سجود السهو', en: 'Sahih al-Bukhari 829; Zad al-Mustaqni‘, chapter on the prostration of forgetfulness' },
  },
  {
    id: '3-50', level: 3, type: 'mcq', cat: 'fiqh',
    q: {
      ar: 'من جامع في نهار رمضان، ولم يجد رقبة يعتقها، ولم يستطع صيام شهرين متتابعين، فكم مسكينًا يُطعم؟',
      en: 'Someone had intercourse during a day of Ramadan. He cannot free a slave or fast two consecutive months. How many poor people must he feed?',
    },
    options: { ar: ['ستين مسكينًا', 'ثلاثين مسكينًا', 'عشرة مساكين', 'مئة مسكين'], en: ['Sixty', 'Thirty', 'Ten', 'One hundred'] },
    answer: 0,
    explain: {
      ar: 'كفارة الجماع في نهار رمضان على الترتيب: عتق رقبة، فإن لم يجد فصيام شهرين متتابعين، فإن لم يستطع فإطعام ستين مسكينًا.',
      en: 'The expiation is in this order: free a slave; if not possible, fast two consecutive months; if not possible, feed sixty poor people.',
    },
    source: { ar: 'صحيح البخاري 1936، صحيح مسلم 1111؛ زاد المستقنع، كتاب الصيام', en: 'Sahih al-Bukhari 1936; Sahih Muslim 1111; Zad al-Mustaqni‘, Book of Fasting' },
  },
  {
    id: '3-51', level: 3, type: 'mcq', cat: 'fiqh',
    q: { ar: 'ما نصاب الذهب الذي تجب فيه الزكاة؟', en: 'What is the nisab (minimum amount) of gold on which zakat is due?' },
    options: { ar: ['عشرون مثقالًا', 'خمسة أوسق', 'مئتا مثقال', 'عشرة مثاقيل'], en: ['20 mithqals', '5 awsuq', '200 mithqals', '10 mithqals'] },
    answer: 0,
    explain: {
      ar: 'تجب الزكاة في الذهب إذا بلغ عشرين مثقالًا (نحو 85 غرامًا) وحال عليه الحول، والواجب ربع العشر.',
      en: 'Zakat is due on gold once it reaches 20 mithqals (about 85 grams) and a full lunar year passes; the amount due is a quarter of a tenth.',
    },
    source: { ar: 'زاد المستقنع، باب زكاة الذهب والفضة', en: 'Zad al-Mustaqni‘, chapter on the zakat of gold and silver' },
  },
  {
    id: '3-52', level: 3, type: 'mcq', cat: 'places',
    q: { ar: 'ما الميقات الذي وقّته النبي ﷺ لأهل المدينة؟', en: 'Which miqat did the Prophet ﷺ set for the people of Madinah?' },
    options: { ar: ['ذو الحليفة', 'الجحفة', 'قرن المنازل', 'يلملم'], en: ['Dhul-Hulayfah', 'Al-Juhfah', 'Qarn al-Manazil', 'Yalamlam'] },
    answer: 0,
    explain: {
      ar: 'وقّت النبي ﷺ لأهل المدينة ذا الحليفة، ولأهل الشام الجحفة، ولأهل نجد قرن المنازل، ولأهل اليمن يلملم.',
      en: 'The Prophet ﷺ set Dhul-Hulayfah for Madinah, al-Juhfah for Sham, Qarn al-Manazil for Najd and Yalamlam for Yemen.',
    },
    source: { ar: 'صحيح البخاري 1524', en: 'Sahih al-Bukhari 1524' },
  },
  {
    id: '3-53', level: 3, type: 'mcq', cat: 'quran',
    q: { ar: 'ما آخر سورة نزلت من القرآن كاملةً، كما قال ابن عباس رضي الله عنهما؟', en: 'According to Ibn Abbas, which was the last surah to be revealed complete, all at once?' },
    options: { ar: ['النصر', 'المائدة', 'التوبة', 'الكوثر'], en: ['An-Nasr', 'Al-Ma’idah', 'At-Tawbah', 'Al-Kawthar'] },
    answer: 0,
    explain: {
      ar: 'سأل ابن عباس عبيدَ الله بن عبد الله: أتعلم آخر سورة نزلت من القرآن جميعًا؟ قال: نعم، ﴿إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ﴾، قال: صدقت.',
      en: 'Ibn Abbas asked his student which was the last surah revealed all together. He answered “When the help of Allah and the victory come” (An-Nasr), and Ibn Abbas said he was right.',
    },
    source: { ar: 'صحيح مسلم 3024', en: 'Sahih Muslim 3024' },
  },
  {
    id: '3-54', level: 3, type: 'mcq', cat: 'aqeedah',
    q: { ar: 'كم شرطًا يجب أن تتحقق في الحديث حتى يكون صحيحًا عند المحدّثين؟', en: 'How many conditions must a hadith meet for the hadith scholars to grade it sahih (authentic)?' },
    options: { ar: ['خمسة', 'ثلاثة', 'أربعة', 'سبعة'], en: ['Five', 'Three', 'Four', 'Seven'] },
    answer: 0,
    explain: {
      ar: 'الصحيح: ما اتصل سنده بنقل العدل تامّ الضبط عن مثله إلى منتهاه، من غير شذوذ ولا علّة. فإن خفّ ضبط الراوي مع بقية الشروط فهو الحسن.',
      en: 'A sahih hadith has a connected chain, upright narrators, narrators with full precision, no contradiction of stronger narrators (shudhudh), and no hidden defect (‘illah). If the precision is slightly lighter but the rest holds, it is hasan.',
    },
    source: { ar: 'مقدمة ابن الصلاح، النوع الأول؛ نخبة الفكر (ابن حجر)', en: 'Muqaddimat Ibn as-Salah, first category; Nukhbat al-Fikar (Ibn Hajar)' },
  },
  {
    id: '3-55', level: 3, type: 'mcq', cat: 'quran',
    q: { ar: 'أيّ هذه السور مدنية؟', en: 'Which of these surahs is Madani (revealed after the Hijrah)?' },
    options: { ar: ['الحجرات', 'الملك', 'يس', 'الكهف'], en: ['Al-Hujurat', 'Al-Mulk', 'Ya-Sin', 'Al-Kahf'] },
    answer: 0,
    explain: {
      ar: 'سورة الحجرات مدنية، وفيها آداب المجتمع المسلم مع النبي ﷺ ومع بعضهم، أما الملك ويس والكهف فمكية تركّز على التوحيد والبعث.',
      en: 'Al-Hujurat is Madani and teaches the manners of the Muslim community with the Prophet ﷺ and with each other. Al-Mulk, Ya-Sin and Al-Kahf are Makki, focusing on tawhid and the resurrection.',
    },
    source: { ar: 'مصحف المدينة النبوية (بيانات السور)؛ سورة الحجرات (49)', en: 'Mushaf al-Madinah (surah headings); Surah Al-Hujurat (49)' },
  },
  {
    id: '3-56', level: 3, type: 'mcq', cat: 'quran',
    q: { ar: 'قرأ ابن مسعود رضي الله عنه على النبي ﷺ، فقال له: «حسبك الآن» وعيناه تذرفان. أيّ سورة كان يقرأ؟', en: 'Ibn Mas‘ud recited to the Prophet ﷺ, who said “Enough for now” with tears in his eyes. Which surah was he reciting?' },
    options: { ar: ['النساء', 'البقرة', 'آل عمران', 'الأنعام'], en: ['An-Nisa’', 'Al-Baqarah', 'Aal Imran', 'Al-An‘am'] },
    answer: 0,
    explain: {
      ar: 'بلغ ابن مسعود قوله تعالى: ﴿فَكَيْفَ إِذَا جِئْنَا مِن كُلِّ أُمَّةٍ بِشَهِيدٍ وَجِئْنَا بِكَ عَلَىٰ هَٰؤُلَاءِ شَهِيدًا﴾، فقال له النبي ﷺ: «حسبك الآن».',
      en: 'He reached the verse “How will it be when We bring from every nation a witness, and bring you as a witness against these?”, and the Prophet ﷺ said: “Enough for now.”',
    },
    source: { ar: 'صحيح البخاري 5050؛ سورة النساء، الآية 41', en: 'Sahih al-Bukhari 5050; Quran 4:41' },
  },
  {
    id: '3-57', level: 3, type: 'mcq', cat: 'prophets',
    q: { ar: 'أيّ نبي أنذر قومه بالأحقاف؟', en: 'Which prophet warned his people at al-Ahqaf (the sand dunes)?' },
    options: { ar: ['هود عليه السلام', 'صالح عليه السلام', 'شعيب عليه السلام', 'لوط عليه السلام'], en: ['Hud', 'Salih', 'Shu‘ayb', 'Lut (Lot)'] },
    answer: 0,
    explain: {
      ar: 'قال الله تعالى: ﴿وَاذْكُرْ أَخَا عَادٍ إِذْ أَنذَرَ قَوْمَهُ بِالْأَحْقَافِ﴾، وأخو عاد هو هود عليه السلام، وبه سُمّيت سورة الأحقاف.',
      en: 'Allah says: “Mention the brother of ‘Ad, when he warned his people at al-Ahqaf.” The brother of ‘Ad is Hud, and Surah al-Ahqaf takes its name from this verse.',
    },
    source: { ar: 'سورة الأحقاف، الآية 21', en: 'Quran 46:21' },
  },
  {
    id: '3-58', level: 3, type: 'mcq', cat: 'seerah',
    q: { ar: 'متى وقعت غزوة بدر الكبرى؟', en: 'When did the Battle of Badr take place?' },
    options: {
      ar: ['رمضان، سنة 2 هـ', 'شوال، سنة 3 هـ', 'رجب، سنة 1 هـ', 'ذو القعدة، سنة 6 هـ'],
      en: ['Ramadan, 2 AH', 'Shawwal, 3 AH', 'Rajab, 1 AH', 'Dhul-Qa‘dah, 6 AH'],
    },
    answer: 0,
    explain: {
      ar: 'وقعت بدر في السابع عشر من رمضان سنة 2 هـ، وسمّاها الله «يوم الفرقان» لأنه فرّق فيه بين الحق والباطل.',
      en: 'Badr was on 17 Ramadan, 2 AH. Allah called it “the Day of the Criterion” (Yawm al-Furqan), because on it truth was separated from falsehood.',
    },
    source: { ar: 'الرحيق المختوم، غزوة بدر الكبرى؛ سورة الأنفال، الآية 41', en: 'Ar-Raheeq Al-Makhtum, the Battle of Badr; Quran 8:41' },
  },
  {
    id: '3-59', level: 3, type: 'mcq', cat: 'seerah',
    q: { ar: 'أيّ قبيلة من اليهود نقضت عهدها مع المسلمين أثناء غزوة الأحزاب؟', en: 'Which Jewish tribe broke its treaty with the Muslims during the Battle of al-Ahzab (the Trench)?' },
    options: { ar: ['بنو قريظة', 'بنو قينقاع', 'بنو النضير', 'يهود خيبر'], en: ['Banu Qurayzah', 'Banu Qaynuqa‘', 'Banu an-Nadir', 'The Jews of Khaybar'] },
    answer: 0,
    explain: {
      ar: 'نقض بنو قريظة العهد والمسلمون محاصَرون، فلما انصرف الأحزاب سار إليهم النبي ﷺ، وأنزل الله فيهم: ﴿وَأَنزَلَ الَّذِينَ ظَاهَرُوهُم مِّنْ أَهْلِ الْكِتَابِ مِن صَيَاصِيهِمْ﴾.',
      en: 'Banu Qurayzah broke the treaty while Madinah was besieged. When the Confederates left, the Prophet ﷺ marched to them, and Allah revealed that He brought down from their fortresses the People of the Book who had backed the enemy.',
    },
    source: { ar: 'سورة الأحزاب، الآية 26؛ الرحيق المختوم، غزوة الأحزاب وغزوة بني قريظة', en: 'Quran 33:26; Ar-Raheeq Al-Makhtum, the Battles of al-Ahzab and Banu Qurayzah' },
  },
  {
    id: '3-60', level: 3, type: 'mcq', cat: 'seerah',
    q: { ar: 'من الذي كتب صلح الحديبية مع النبي ﷺ نيابةً عن قريش؟', en: 'Who concluded the Treaty of Hudaybiyyah with the Prophet ﷺ on behalf of Quraysh?' },
    options: { ar: ['سهيل بن عمرو', 'أبو سفيان بن حرب', 'عروة بن مسعود الثقفي', 'خالد بن الوليد'], en: ['Suhayl ibn Amr', 'Abu Sufyan ibn Harb', 'Urwah ibn Mas‘ud ath-Thaqafi', 'Khalid ibn al-Walid'] },
    answer: 0,
    explain: {
      ar: 'لما جاء سهيل بن عمرو قال النبي ﷺ: «لقد سَهُل لكم من أمركم»، واعترض سهيل على كتابة «بسم الله الرحمن الرحيم» و«محمد رسول الله».',
      en: 'When Suhayl ibn Amr arrived, the Prophet ﷺ said: “Your matter has now become easy (sahula).” Suhayl objected to writing “Bismillah ar-Rahman ar-Rahim” and “Muhammad, the Messenger of Allah”.',
    },
    source: { ar: 'صحيح البخاري 2731', en: 'Sahih al-Bukhari 2731' },
  },
  {
    id: '3-61', level: 3, type: 'mcq', cat: 'seerah',
    q: { ar: 'كم كان عدد الصحابة يوم الحديبية، حين بايعوا بيعة الرضوان تحت الشجرة؟', en: 'How many Companions were at Hudaybiyyah, when they gave the Pledge of Ridwan under the tree?' },
    options: { ar: ['ألفًا وأربعمئة', 'ثلاثمئة وبضعة عشر', 'سبعمئة', 'ثلاثة آلاف'], en: ['About 1,400', 'About 313', 'About 700', 'About 3,000'] },
    answer: 0,
    explain: {
      ar: 'قال جابر رضي الله عنه: قال لنا النبي ﷺ يوم الحديبية: «أنتم خير أهل الأرض»، وكنا ألفًا وأربعمئة.',
      en: 'Jabir said: on the day of Hudaybiyyah the Prophet ﷺ told us, “You are the best people on earth,” and we were 1,400.',
    },
    source: { ar: 'صحيح البخاري 4154؛ سورة الفتح، الآية 18', en: 'Sahih al-Bukhari 4154; Quran 48:18' },
  },
  {
    id: '3-62', level: 3, type: 'mcq', cat: 'seerah',
    q: { ar: 'كم كان عدد الأنصار في بيعة العقبة الأولى؟', en: 'How many men from Madinah took part in the First Pledge of al-Aqabah?' },
    options: {
      ar: ['اثنا عشر رجلًا', 'ثلاثة وسبعون رجلًا وامرأتان', 'ستة رجال', 'أربعون رجلًا'],
      en: ['Twelve men', 'Seventy-three men and two women', 'Six men', 'Forty men'],
    },
    answer: 0,
    explain: {
      ar: 'بايع اثنا عشر رجلًا في موسم السنة الثانية عشرة من البعثة، وأرسل النبي ﷺ معهم مصعب بن عمير يعلّمهم، وفي العام التالي بايع ثلاثة وسبعون رجلًا وامرأتان.',
      en: 'Twelve men pledged in the 12th year of prophethood, and the Prophet ﷺ sent Mus‘ab ibn ‘Umayr back with them as a teacher. The next year, 73 men and 2 women gave the Second Pledge.',
    },
    source: { ar: 'الرحيق المختوم، بيعة العقبة الأولى؛ سيرة ابن هشام', en: 'Ar-Raheeq Al-Makhtum, the First Pledge of al-Aqabah; Sirat Ibn Hisham' },
  },
  {
    id: '3-63', level: 3, type: 'mcq', cat: 'seerah',
    q: { ar: 'في أي سنة كان «عام الوفود» الذي أقبلت فيه وفود العرب على النبي ﷺ؟', en: 'In which year was the “Year of Delegations”, when Arab tribes sent delegations to the Prophet ﷺ?' },
    options: { ar: ['سنة 9 هـ', 'سنة 5 هـ', 'سنة 7 هـ', 'سنة 11 هـ'], en: ['9 AH', '5 AH', '7 AH', '11 AH'] },
    answer: 0,
    explain: {
      ar: 'بعد فتح مكة وغزوة تبوك تتابعت وفود القبائل لتعلن إسلامها، فدخل الناس في دين الله أفواجًا.',
      en: 'After the conquest of Makkah and the expedition of Tabuk, tribe after tribe sent delegations to accept Islam, and people entered the religion of Allah in crowds.',
    },
    source: { ar: 'الرحيق المختوم، الوفود؛ سيرة ابن هشام', en: 'Ar-Raheeq Al-Makhtum, chapter on the delegations; Sirat Ibn Hisham' },
  },
  {
    id: '3-64', level: 3, type: 'mcq', cat: 'fiqh',
    q: { ar: 'إلى متى يمتد الوقت المختار لصلاة العشاء في المذهب الحنبلي؟', en: 'In the Hanbali madhab, until when does the preferred (mukhtar) time of Isha last?' },
    options: {
      ar: ['إلى ثلث الليل', 'إلى نصف الليل', 'إلى طلوع الفجر الثاني', 'إلى مغيب الشفق الأحمر'],
      en: ['Until a third of the night has passed', 'Until midnight', 'Until true dawn', 'Until the red twilight disappears'],
    },
    answer: 0,
    explain: {
      ar: 'يمتد وقت العشاء المختار إلى ثلث الليل، وما بعده إلى طلوع الفجر الثاني وقت ضرورة، يحرم تأخيرها إليه بلا عذر.',
      en: 'The preferred time of Isha lasts until a third of the night. From then until true dawn is the time of necessity, and delaying the prayer into it without an excuse is forbidden.',
    },
    source: { ar: 'الروض المربع شرح زاد المستقنع، باب مواقيت الصلاة', en: 'Ar-Rawd al-Murbi‘ (commentary on Zad al-Mustaqni‘), chapter on prayer times' },
  },
  {
    id: '3-65', level: 3, type: 'mcq', cat: 'companions',
    q: { ar: 'في حروب الردة زمن أبي بكر رضي الله عنه، أيّ مدّعي النبوة قُتل في معركة اليمامة؟', en: 'In the Riddah wars under Abu Bakr, which false claimant to prophethood was killed at the Battle of al-Yamamah?' },
    options: { ar: ['مسيلمة الكذاب', 'طليحة بن خويلد الأسدي', 'الأسود العنسي', 'سجاح'], en: ['Musaylimah the Liar', 'Tulayhah ibn Khuwaylid al-Asadi', 'Al-Aswad al-‘Ansi', 'Sajah'] },
    answer: 0,
    explain: {
      ar: 'رماه وحشيّ بن حرب بحربته، وهي التي قتل بها حمزة يوم أحد، وضربه رجل من الأنصار بالسيف، فقال وحشي: لعلي أكافئ به حمزة.',
      en: 'Wahshi ibn Harb, who had killed Hamzah at Uhud, struck him with his spear and a man of the Ansar finished him with a sword. Wahshi said he hoped this would make up for killing Hamzah.',
    },
    source: { ar: 'صحيح البخاري 4072؛ البداية والنهاية (ابن كثير)، مقتل مسيلمة الكذاب', en: 'Sahih al-Bukhari 4072; al-Bidayah wan-Nihayah (Ibn Kathir), the killing of Musaylimah the Liar' },
  },
  {
    id: '3-66', level: 3, type: 'mcq', cat: 'companions',
    q: { ar: 'مَن أول أمهات المؤمنين وفاةً بعد النبي ﷺ؟', en: 'Which Mother of the Believers was the first to die after the Prophet ﷺ?' },
    options: { ar: ['زينب بنت جحش', 'سودة بنت زمعة', 'عائشة بنت أبي بكر', 'حفصة بنت عمر'], en: ['Zaynab bint Jahsh', 'Sawdah bint Zam‘ah', 'Aisha bint Abi Bakr', 'Hafsah bint Umar'] },
    answer: 0,
    explain: {
      ar: 'قال النبي ﷺ لزوجاته: «أسرعكنّ لحاقًا بي أطولكنّ يدًا»، فكانت زينب، لأنها كانت تعمل بيدها وتتصدق.',
      en: 'The Prophet ﷺ told his wives that the first to join him would be “the one with the longest hand”. It was Zaynab, because she worked with her hands and gave in charity.',
    },
    source: { ar: 'صحيح مسلم 2452', en: 'Sahih Muslim 2452' },
  },
  {
    id: '3-67', level: 3, type: 'mcq', cat: 'companions',
    q: { ar: 'أيّ أمهات المؤمنين كانت تُلقّب «أم المساكين» لكثرة إطعامها الفقراء؟', en: 'Which Mother of the Believers was known as “Umm al-Masakin” (mother of the poor) for feeding the needy?' },
    options: { ar: ['زينب بنت خزيمة', 'صفية بنت حيي', 'جويرية بنت الحارث', 'ميمونة بنت الحارث'], en: ['Zaynab bint Khuzaymah', 'Safiyyah bint Huyayy', 'Juwayriyah bint al-Harith', 'Maymunah bint al-Harith'] },
    answer: 0,
    explain: {
      ar: 'توفيت زينب بنت خزيمة بعد زواجها من النبي ﷺ بأشهر قليلة، فهي وخديجة رضي الله عنهما الزوجتان اللتان توفيتا في حياته.',
      en: 'Zaynab bint Khuzaymah died only a few months after marrying the Prophet ﷺ. She and Khadijah are the two wives who died during his lifetime.',
    },
    source: { ar: 'سير أعلام النبلاء (الذهبي)، ترجمة زينب بنت خزيمة؛ الرحيق المختوم، البيت النبوي', en: 'Siyar A‘lam an-Nubala’ (adh-Dhahabi), biography of Zaynab bint Khuzaymah; Ar-Raheeq Al-Makhtum, the Prophet’s household' },
  },
  {
    id: '3-68', level: 3, type: 'mcq', cat: 'companions',
    q: { ar: 'من قائد جيش المسلمين في معركة القادسية؟', en: 'Who commanded the Muslim army at the Battle of al-Qadisiyyah?' },
    options: { ar: ['سعد بن أبي وقاص', 'خالد بن الوليد', 'أبو عبيدة بن الجراح', 'عمرو بن العاص'], en: ['Sa‘d ibn Abi Waqqas', 'Khalid ibn al-Walid', 'Abu Ubaydah ibn al-Jarrah', 'Amr ibn al-As'] },
    answer: 0,
    explain: {
      ar: 'في خلافة عمر رضي الله عنه هزم المسلمون بقيادة سعد بن أبي وقاص جيشَ الفرس في القادسية، ثم فُتحت المدائن عاصمتهم.',
      en: 'In Umar’s caliphate, the Muslims under Sa‘d ibn Abi Waqqas defeated the Persian army at al-Qadisiyyah, and then took their capital, al-Mada’in.',
    },
    source: { ar: 'البداية والنهاية (ابن كثير)، وقعة القادسية', en: 'Al-Bidayah wan-Nihayah (Ibn Kathir), the Battle of al-Qadisiyyah' },
  },
  {
    id: '3-69', level: 3, type: 'mcq', cat: 'aqeedah',
    q: { ar: 'من مؤلف كتابَي «المغني» و«عمدة الفقه» في الفقه الحنبلي؟', en: 'Who wrote “al-Mughni” and “‘Umdat al-Fiqh” in Hanbali fiqh?' },
    options: { ar: ['موفق الدين ابن قدامة المقدسي', 'شيخ الإسلام ابن تيمية', 'ابن رجب الحنبلي', 'منصور البهوتي'], en: ['Muwaffaq ad-Din Ibn Qudamah al-Maqdisi', 'Shaykh al-Islam Ibn Taymiyyah', 'Ibn Rajab al-Hanbali', 'Mansur al-Buhuti'] },
    answer: 0,
    explain: {
      ar: 'المغني شرح لمختصر الخرقي، وهو من أوسع كتب الفقه المقارن، وتوفي ابن قدامة بدمشق سنة 620 هـ.',
      en: 'Al-Mughni is a commentary on Mukhtasar al-Khiraqi and one of the largest works of comparative fiqh. Ibn Qudamah died in Damascus in 620 AH.',
    },
    source: { ar: 'سير أعلام النبلاء (الذهبي)، ترجمة ابن قدامة', en: 'Siyar A‘lam an-Nubala’ (adh-Dhahabi), biography of Ibn Qudamah' },
  },
  {
    id: '3-70', level: 3, type: 'mcq', cat: 'aqeedah',
    q: { ar: 'أيّ هؤلاء الأئمة وُلد في السنة التي توفي فيها الإمام أبو حنيفة (150 هـ)؟', en: 'Which of these imams was born in the year Imam Abu Hanifah died (150 AH)?' },
    options: { ar: ['الشافعي', 'مالك بن أنس', 'أحمد بن حنبل', 'البخاري'], en: ['Ash-Shafi‘i', 'Malik ibn Anas', 'Ahmad ibn Hanbal', 'Al-Bukhari'] },
    answer: 0,
    explain: {
      ar: 'وُلد الإمام الشافعي بغزة سنة 150 هـ، وتتلمذ على الإمام مالك، وتتلمذ عليه الإمام أحمد.',
      en: 'Imam ash-Shafi‘i was born in Gaza in 150 AH. He studied under Imam Malik, and Imam Ahmad studied under him.',
    },
    source: { ar: 'سير أعلام النبلاء (الذهبي)، ترجمة الشافعي', en: 'Siyar A‘lam an-Nubala’ (adh-Dhahabi), biography of ash-Shafi‘i' },
  },
  {
    id: '3-71', level: 3, type: 'mcq', cat: 'fiqh',
    q: { ar: 'ماذا يقول المصلي بعد التكبيرة الثانية في صلاة الجنازة عند الحنابلة؟', en: 'In the Hanbali madhab, what is said after the second takbir of the funeral prayer?' },
    options: {
      ar: ['الصلاة على النبي ﷺ كما في التشهد', 'سورة الفاتحة', 'الدعاء للميت', 'دعاء الاستفتاح'],
      en: ['Salah upon the Prophet ﷺ, as in the tashahhud', 'Surah al-Fatihah', 'Du‘a for the deceased', 'The opening du‘a (istiftah)'],
    },
    answer: 0,
    explain: {
      ar: 'يقرأ الفاتحة سرًّا بعد الأولى بلا استفتاح، ويصلي على النبي ﷺ بعد الثانية كالصلاة في التشهد الأخير، ويدعو للميت بعد الثالثة، ويقف بعد الرابعة قليلًا ثم يسلّم.',
      en: 'After the first takbir you recite al-Fatihah silently with no opening du‘a; after the second, send salah on the Prophet ﷺ as in the final tashahhud; after the third, make du‘a for the deceased; after the fourth, pause briefly and then give the salam.',
    },
    source: { ar: 'زاد المستقنع والروض المربع، كتاب الجنائز', en: 'Zad al-Mustaqni‘ and ar-Rawd al-Murbi‘, Book of Funerals' },
  },
  {
    id: '3-72', level: 3, type: 'mcq', cat: 'aqeedah',
    q: { ar: 'أيّ هذه ليس من «السبع الموبقات» المذكورة في الحديث؟', en: 'Which of these is NOT one of the “seven destructive sins” named in the hadith?' },
    options: { ar: ['الكذب', 'السحر', 'أكل الربا', 'التولي يوم الزحف'], en: ['Lying', 'Sorcery', 'Consuming riba (usury)', 'Fleeing from the battlefield'] },
    answer: 0,
    explain: {
      ar: 'السبع الموبقات: الشرك بالله، والسحر، وقتل النفس بغير حق، وأكل الربا، وأكل مال اليتيم، والتولي يوم الزحف، وقذف المحصنات. والكذب محرم أيضًا لكنه ليس منها.',
      en: 'The seven are: shirk, sorcery, killing unjustly, consuming riba, consuming an orphan’s wealth, fleeing the battlefield, and slandering chaste women. Lying is also forbidden, but it is not in this list.',
    },
    source: { ar: 'صحيح البخاري 2766، صحيح مسلم 89', en: 'Sahih al-Bukhari 2766; Sahih Muslim 89' },
  },

  // ---------- Level 3 true / false (extra) ----------

  {
    id: '3-73', level: 3, type: 'tf', cat: 'fiqh',
    q: { ar: 'الحجامة تُفطّر الحاجمَ والمحجومَ عند الحنابلة.', en: 'In the Hanbali madhab, cupping (hijamah) breaks the fast of both the one cupping and the one being cupped.' },
    answer: true,
    explain: {
      ar: 'لقول النبي ﷺ: «أفطر الحاجم والمحجوم»، وهذا من مفردات الحنابلة، والجمهور على أنها لا تفطّر.',
      en: 'Based on the hadith “The one who cups and the one cupped have broken their fast”. This is a distinctive Hanbali position; the majority hold it does not break the fast.',
    },
    source: { ar: 'سنن أبي داود 2367 (صحيح)؛ زاد المستقنع، باب ما يفسد الصوم', en: 'Sunan Abi Dawud 2367 (graded sahih); Zad al-Mustaqni‘, chapter on what breaks the fast' },
  },
  {
    id: '3-74', level: 3, type: 'tf', cat: 'fiqh',
    q: { ar: 'تجب الزكاة عند الحنابلة في حليّ الذهب الذي تلبسه المرأة للزينة.', en: 'In the Hanbali madhab, zakat is due on gold jewellery that a woman wears for adornment.' },
    answer: false,
    explain: {
      ar: 'لا زكاة عند الحنابلة في الحليّ المباح المعدّ للاستعمال أو العارية، أما ما أُعدّ للادخار أو التجارة ففيه الزكاة.',
      en: 'Hanbalis hold there is no zakat on permissible jewellery kept for wearing or lending. Jewellery kept as savings or for trade does have zakat.',
    },
    source: { ar: 'زاد المستقنع، باب زكاة الذهب والفضة؛ المغني (ابن قدامة)', en: 'Zad al-Mustaqni‘, chapter on the zakat of gold and silver; al-Mughni (Ibn Qudamah)' },
  },
  {
    id: '3-75', level: 3, type: 'tf', cat: 'fiqh',
    q: { ar: 'السنة في التيمم عند الحنابلة ضربة واحدة على الصعيد يمسح بها الوجه والكفين.', en: 'In the Hanbali madhab, the Sunnah way of tayammum is a single strike on the earth, then wiping the face and hands.' },
    answer: true,
    explain: {
      ar: 'علّم النبي ﷺ عمارًا التيمم، فضرب بكفه ضربة على الأرض، ثم مسح بها ظهر كفيه ووجهه.',
      en: 'The Prophet ﷺ taught ‘Ammar tayammum: he struck the ground once with his palms, then wiped the backs of his hands and his face.',
    },
    source: { ar: 'صحيح البخاري 347، صحيح مسلم 368؛ زاد المستقنع، باب التيمم', en: 'Sahih al-Bukhari 347; Sahih Muslim 368; Zad al-Mustaqni‘, chapter on tayammum' },
  },
  {
    id: '3-76', level: 3, type: 'tf', cat: 'fiqh',
    q: { ar: 'يجب عند الحنابلة تبييت نية صيام الفرض من الليل، لكل يوم نيته.', en: 'In the Hanbali madhab, the intention for an obligatory fast must be made during the night, separately for each day.' },
    answer: true,
    explain: {
      ar: 'يجب تعيين النية من الليل لصوم كل يوم واجب، أما صوم النفل فيصح بنية من النهار إن لم يأت بمفطر.',
      en: 'Each obligatory fast needs its own intention made before dawn. A voluntary fast can be intended during the day, as long as nothing that breaks the fast has been done.',
    },
    source: { ar: 'زاد المستقنع، كتاب الصيام', en: 'Zad al-Mustaqni‘, Book of Fasting' },
  },
  {
    id: '3-77', level: 3, type: 'tf', cat: 'fiqh',
    q: { ar: 'أول نصاب البقر في الزكاة ثلاثون بقرة.', en: 'Zakat on cattle starts at thirty head.' },
    answer: true,
    explain: {
      ar: 'في ثلاثين من البقر تبيع أو تبيعة (ما له سنة)، وفي أربعين مُسنّة (ما لها سنتان)، كما أمر النبي ﷺ معاذًا حين بعثه إلى اليمن.',
      en: 'For 30 cattle a one-year-old calf is due, and for 40 a two-year-old cow, as the Prophet ﷺ instructed Mu‘adh when he sent him to Yemen.',
    },
    source: { ar: 'سنن أبي داود 1576 (صحيح)؛ زاد المستقنع، باب زكاة بهيمة الأنعام', en: 'Sunan Abi Dawud 1576 (graded sahih); Zad al-Mustaqni‘, chapter on the zakat of livestock' },
  },
  {
    id: '3-78', level: 3, type: 'tf', cat: 'fiqh',
    q: { ar: 'تبطل الصلاة عند الحنابلة إذا مرّ كلب أسود بهيم بين المصلي وسترته.', en: 'In the Hanbali madhab, the prayer is invalidated if a jet-black dog passes between the praying person and his sutrah.' },
    answer: true,
    explain: {
      ar: 'لحديث أبي ذر رضي الله عنه وفيه: «الكلب الأسود شيطان». وهذا من مفردات الحنابلة، ولا تبطل الصلاة عندهم بمرور غيره، وإن لم تكن سترة فالمعتبر مروره قريبًا في ثلاثة أذرع.',
      en: 'Based on Abu Dharr’s hadith, which says: “The black dog is a devil.” This is a distinctive Hanbali position; nothing else passing invalidates the prayer. With no sutrah, it counts if the dog passes within three cubits in front of him.',
    },
    source: { ar: 'صحيح مسلم 510؛ الروض المربع، كتاب الصلاة (السترة)؛ الإنصاف (المرداوي)', en: 'Sahih Muslim 510; ar-Rawd al-Murbi‘, Book of Prayer (the sutrah); al-Insaf (al-Mardawi)' },
  },
  {
    id: '3-79', level: 3, type: 'tf', cat: 'seerah',
    q: { ar: 'كان فتح مكة في شهر رمضان سنة 8 هـ.', en: 'The conquest of Makkah was in Ramadan, 8 AH.' },
    answer: true,
    explain: {
      ar: 'خرج النبي ﷺ إلى مكة في رمضان سنة 8 هـ بعد أن نقضت قريش صلح الحديبية بإعانتها بني بكر على خزاعة.',
      en: 'The Prophet ﷺ set out for Makkah in Ramadan, 8 AH, after Quraysh broke the Treaty of Hudaybiyyah by helping Banu Bakr against Khuza‘ah.',
    },
    source: { ar: 'صحيح البخاري 4275؛ الرحيق المختوم، غزوة فتح مكة', en: 'Sahih al-Bukhari 4275; Ar-Raheeq Al-Makhtum, the conquest of Makkah' },
  },
  {
    id: '3-80', level: 3, type: 'tf', cat: 'seerah',
    q: { ar: 'حجّ النبي ﷺ بعد الهجرة ثلاث حجّات.', en: 'The Prophet ﷺ performed Hajj three times after the Hijrah.' },
    answer: false,
    explain: {
      ar: 'قال زيد بن أرقم رضي الله عنه: حجّ النبي ﷺ بعدما هاجر حجة واحدة لم يحج بعدها، وهي حجة الوداع سنة 10 هـ.',
      en: 'Zayd ibn Arqam said the Prophet ﷺ performed only one Hajj after the Hijrah: the Farewell Hajj in 10 AH.',
    },
    source: { ar: 'صحيح البخاري 4404', en: 'Sahih al-Bukhari 4404' },
  },
  {
    id: '3-81', level: 3, type: 'tf', cat: 'companions',
    q: { ar: 'طُعن عمر بن الخطاب رضي الله عنه وهو يصلي بالناس صلاة الفجر.', en: 'Umar ibn al-Khattab was stabbed while leading the people in the Fajr prayer.' },
    answer: true,
    explain: {
      ar: 'طعنه أبو لؤلؤة المجوسي بعد أن كبّر للصلاة، فقدّم عمرُ عبدَ الرحمن بن عوف فأتمّ بالناس صلاة خفيفة، ثم جعل الأمر شورى في ستة من الصحابة.',
      en: 'Abu Lu’lu’ah stabbed him just after he said the opening takbir. Umar put Abd ar-Rahman ibn Awf forward to finish a short prayer, and later left the choice of caliph to a council of six Companions.',
    },
    source: { ar: 'صحيح البخاري 3700؛ البداية والنهاية (ابن كثير)، حوادث سنة 23 هـ', en: 'Sahih al-Bukhari 3700; al-Bidayah wan-Nihayah (Ibn Kathir), events of 23 AH' },
  },
  {
    id: '3-82', level: 3, type: 'tf', cat: 'companions',
    q: { ar: 'قال أبو هريرة إن عبد الله بن عمرو بن العاص كان أكثر حديثًا منه، لأنه كان يكتب ولا يكتب أبو هريرة.', en: 'Abu Hurayrah said that Abdullah ibn Amr ibn al-As had more hadith than him, because Abdullah used to write them down and he did not.' },
    answer: true,
    explain: {
      ar: 'قال أبو هريرة: «ما من أصحاب النبي ﷺ أحد أكثر حديثًا عنه مني، إلا ما كان من عبد الله بن عمرو، فإنه كان يكتب ولا أكتب».',
      en: 'Abu Hurayrah said no Companion narrated more from the Prophet ﷺ than him, except Abdullah ibn Amr, “for he used to write and I did not.” This shows hadith was written down even in the Prophet’s time.',
    },
    source: { ar: 'صحيح البخاري 113', en: 'Sahih al-Bukhari 113' },
  },
  {
    id: '3-83', level: 3, type: 'tf', cat: 'aqeedah',
    q: { ar: 'يعتقد أهل السنة أن الإيمان يزيد بالطاعة وينقص بالمعصية.', en: 'Ahl as-Sunnah believe that iman increases with obedience and decreases with sin.' },
    answer: true,
    explain: {
      ar: 'الإيمان عند أهل السنة قول وعمل يزيد وينقص، وقد قال الله تعالى: ﴿لِيَزْدَادُوا إِيمَانًا مَّعَ إِيمَانِهِمْ﴾.',
      en: 'For Ahl as-Sunnah, iman is belief, speech and action, and it rises and falls. Allah says He sent tranquillity “so that they would increase in faith along with their faith.”',
    },
    source: { ar: 'سورة الفتح، الآية 4؛ صحيح البخاري، كتاب الإيمان', en: 'Quran 48:4; Sahih al-Bukhari, Book of Iman' },
  },
  {
    id: '3-84', level: 3, type: 'tf', cat: 'aqeedah',
    q: { ar: 'يرى المؤمنون ربهم سبحانه في الآخرة.', en: 'The believers will see their Lord in the Hereafter.' },
    answer: true,
    explain: {
      ar: 'قال الله تعالى: ﴿وُجُوهٌ يَوْمَئِذٍ نَّاضِرَةٌ ۝ إِلَىٰ رَبِّهَا نَاظِرَةٌ﴾، وقال النبي ﷺ: «إنكم سترون ربكم كما ترون هذا القمر».',
      en: 'Allah says: “Some faces that Day will be radiant, looking at their Lord.” The Prophet ﷺ said: “You will see your Lord as you see this moon.”',
    },
    source: { ar: 'سورة القيامة، الآيتان 22–23؛ صحيح البخاري 554', en: 'Quran 75:22–23; Sahih al-Bukhari 554' },
  },
  {
    id: '3-85', level: 3, type: 'tf', cat: 'places',
    q: { ar: 'لا تُشدّ الرحال للعبادة إلا إلى ثلاثة مساجد: المسجد الحرام، والمسجد النبوي، والمسجد الأقصى.', en: 'Journeys for worship are made to only three mosques: al-Masjid al-Haram, the Prophet’s Mosque and al-Masjid al-Aqsa.' },
    answer: true,
    explain: {
      ar: 'قال النبي ﷺ: «لا تُشدّ الرحال إلا إلى ثلاثة مساجد: المسجد الحرام، ومسجد الرسول ﷺ، ومسجد الأقصى».',
      en: 'The Prophet ﷺ said: “Do not set out on a journey except to three mosques: al-Masjid al-Haram, the Mosque of the Messenger, and al-Aqsa.”',
    },
    source: { ar: 'صحيح البخاري 1189، صحيح مسلم 1397', en: 'Sahih al-Bukhari 1189; Sahih Muslim 1397' },
  },
  {
    id: '3-86', level: 3, type: 'tf', cat: 'companions',
    q: { ar: 'دامت خلافة أبي بكر الصديق رضي الله عنه أكثر من عشر سنوات.', en: 'Abu Bakr as-Siddiq’s caliphate lasted more than ten years.' },
    answer: false,
    explain: {
      ar: 'دامت خلافته نحو سنتين وثلاثة أشهر، وتوفي في جمادى الآخرة سنة 13 هـ، أما خلافة عمر فدامت نحو عشر سنين ونصف.',
      en: 'His caliphate lasted about two years and three months; he died in Jumada al-Akhirah, 13 AH. It was Umar’s caliphate that lasted about ten and a half years.',
    },
    source: { ar: 'سير أعلام النبلاء (الذهبي)، سيرة الخلفاء الراشدين؛ البداية والنهاية (ابن كثير)، حوادث سنة 13 هـ', en: 'Siyar A‘lam an-Nubala’ (adh-Dhahabi), lives of the Rightly Guided Caliphs; al-Bidayah wan-Nihayah (Ibn Kathir), events of 13 AH' },
  },

  // ---------- Level 3 who am I (extra) ----------

  {
    id: '3-87', level: 3, type: 'who', cat: 'companions',
    clues: {
      ar: ['توفي زوجي خُنيس بن حذافة، وكان ممن شهد بدرًا.', 'عرضني أبي على عثمان ثم على أبي بكر، ثم خطبني النبي ﷺ.', 'حُفظت عندي صحف القرآن التي جُمعت في عهد أبي بكر، وأبي هو الفاروق.'],
      en: ['My husband Khunays ibn Hudhafah, a veteran of Badr, passed away.', 'My father offered my hand to Uthman and then to Abu Bakr, before the Prophet ﷺ proposed to me.', 'The Quran sheets compiled under Abu Bakr were kept with me, and my father is al-Faruq.'],
    },
    options: { ar: ['حفصة بنت عمر', 'عائشة بنت أبي بكر', 'أم سلمة', 'زينب بنت جحش'], en: ['Hafsah bint Umar', 'Aisha bint Abi Bakr', 'Umm Salamah', 'Zaynab bint Jahsh'] },
    answer: 0,
    explain: {
      ar: 'أرسل عثمان رضي الله عنه إلى حفصة يطلب الصحف لينسخ منها المصاحف، ثم ردّها إليها.',
      en: 'Uthman asked Hafsah for the sheets so the official copies of the Mushaf could be made from them, then returned them to her.',
    },
    source: { ar: 'صحيح البخاري 4005، 4987', en: 'Sahih al-Bukhari 4005, 4987' },
  },
  {
    id: '3-88', level: 3, type: 'who', cat: 'companions',
    clues: {
      ar: ['كنت من شعراء الأنصار، وشهدت ليلة العقبة.', 'تخلّفت عن غزوة تبوك بلا عذر، فصدقت النبي ﷺ ولم أعتذر بالكذب.', 'أنا أحد «الثلاثة الذين خُلّفوا»؛ قاطعنا الناس خمسين ليلة حتى تاب الله علينا.'],
      en: ['I was one of the poets of the Ansar, and I was present on the night of al-Aqabah.', 'I stayed behind from Tabuk with no excuse, but I told the Prophet ﷺ the truth instead of making up excuses.', 'I am one of “the three who were left behind”: people stopped speaking to us for fifty nights until Allah accepted our repentance.'],
    },
    options: { ar: ['كعب بن مالك', 'حسان بن ثابت', 'عبد الله بن رواحة', 'معاذ بن جبل'], en: ['Ka‘b ibn Malik', 'Hassan ibn Thabit', 'Abdullah ibn Rawahah', 'Mu‘adh ibn Jabal'] },
    answer: 0,
    explain: {
      ar: 'أنزل الله توبتهم: ﴿وَعَلَى الثَّلَاثَةِ الَّذِينَ خُلِّفُوا﴾، وقال كعب: إن الله إنما نجّاني بالصدق.',
      en: 'Allah revealed their forgiveness in Surah at-Tawbah, and Ka‘b said that Allah saved him only because he told the truth.',
    },
    source: { ar: 'صحيح البخاري 4418؛ سورة التوبة، الآية 118', en: 'Sahih al-Bukhari 4418; Quran 9:118' },
  },
  {
    id: '3-89', level: 3, type: 'who', cat: 'aqeedah',
    clues: {
      ar: ['وُلدت في حرّان سنة 661 هـ، ثم انتقلت أسرتي إلى دمشق هربًا من التتار.', 'حرّضت الناس على قتال التتار، وشهدت معركة شقحب.', 'لُقّبت «شيخ الإسلام»، وتوفيت مسجونًا في قلعة دمشق سنة 728 هـ.'],
      en: ['I was born in Harran in 661 AH, and my family fled the Mongols to Damascus.', 'I urged the people to fight the Mongols, and I was present at the Battle of Shaqhab.', 'I am called “Shaykh al-Islam”, and I died imprisoned in the Citadel of Damascus in 728 AH.'],
    },
    options: { ar: ['ابن تيمية', 'ابن القيم', 'ابن كثير', 'ابن قدامة'], en: ['Ibn Taymiyyah', 'Ibn al-Qayyim', 'Ibn Kathir', 'Ibn Qudamah'] },
    answer: 0,
    explain: {
      ar: 'ذكر تلميذه ابن كثير أن جنازته كانت مشهودة، خرج فيها أهل دمشق في جموع عظيمة.',
      en: 'His student Ibn Kathir records that his funeral was enormous, with huge crowds of the people of Damascus coming out for it.',
    },
    source: { ar: 'البداية والنهاية (ابن كثير)، حوادث سنة 702 هـ وسنة 728 هـ', en: 'Al-Bidayah wan-Nihayah (Ibn Kathir), events of 702 AH and 728 AH' },
  },
  {
    id: '3-90', level: 3, type: 'who', cat: 'aqeedah',
    clues: {
      ar: ['كان أبي قيّمًا على المدرسة الجوزية بدمشق، فاشتهرت بالنسبة إليها.', 'لازمت شيخ الإسلام ابن تيمية، وسُجنت معه في قلعة دمشق.', 'ألّفت «زاد المعاد في هدي خير العباد».'],
      en: ['My father was the caretaker (qayyim) of the Jawziyyah school in Damascus, and I became known by it.', 'I was the close student of Shaykh al-Islam Ibn Taymiyyah, and was imprisoned with him in the Citadel of Damascus.', 'I wrote “Zad al-Ma‘ad”, on the guidance of the best of mankind ﷺ.'],
    },
    options: { ar: ['ابن قيم الجوزية', 'ابن رجب الحنبلي', 'الذهبي', 'ابن الجوزي'], en: ['Ibn Qayyim al-Jawziyyah', 'Ibn Rajab al-Hanbali', 'Adh-Dhahabi', 'Ibn al-Jawzi'] },
    answer: 0,
    explain: {
      ar: 'توفي ابن القيم سنة 751 هـ، ومن كتبه أيضًا «إعلام الموقعين» و«مدارج السالكين».',
      en: 'Ibn al-Qayyim died in 751 AH. His other books include “I‘lam al-Muwaqqi‘in” and “Madarij as-Salikin”. Do not confuse him with Ibn al-Jawzi, an earlier Hanbali scholar of Baghdad.',
    },
    source: { ar: 'البداية والنهاية (ابن كثير)، حوادث سنة 751 هـ', en: 'Al-Bidayah wan-Nihayah (Ibn Kathir), events of 751 AH' },
  },
  {
    id: '3-91', level: 3, type: 'who', cat: 'aqeedah',
    clues: {
      ar: ['وُلدت في بغداد سنة 736 هـ، وعشت في دمشق ودرّست فيها.', 'ألّفت «ذيل طبقات الحنابلة»، وشرحًا لصحيح البخاري سمّيته «فتح الباري».', 'شرحت الأربعين النووية وزدت عليها ثمانية أحاديث في «جامع العلوم والحكم».'],
      en: ['I was born in Baghdad in 736 AH, and lived and taught in Damascus.', 'I wrote a sequel to the biographies of Hanbali scholars, and a commentary on Sahih al-Bukhari called “Fath al-Bari”.', 'I explained an-Nawawi’s Forty Hadith and added eight more in “Jami‘ al-‘Ulum wal-Hikam”.'],
    },
    options: { ar: ['ابن رجب الحنبلي', 'ابن حجر العسقلاني', 'النووي', 'ابن قدامة'], en: ['Ibn Rajab al-Hanbali', 'Ibn Hajar al-‘Asqalani', 'An-Nawawi', 'Ibn Qudamah'] },
    answer: 0,
    explain: {
      ar: 'بلغ بها ابن رجب خمسين حديثًا، وشرحه من أنفع شروح الأربعين. وتوفي بدمشق سنة 795 هـ.',
      en: 'Ibn Rajab brought the collection to fifty hadith, and his commentary is one of the most valued explanations of it. He died in Damascus in 795 AH.',
    },
    source: { ar: 'جامع العلوم والحكم (ابن رجب)، المقدمة؛ الدرر الكامنة (ابن حجر)، ترجمة ابن رجب', en: 'Jami‘ al-‘Ulum wal-Hikam (Ibn Rajab), introduction; ad-Durar al-Kaminah (Ibn Hajar), biography of Ibn Rajab' },
  },
  {
    id: '3-92', level: 3, type: 'who', cat: 'companions',
    clues: {
      ar: ['هاجرت إلى الحبشة مع زوجي الأول، فمات هناك.', 'زوّجني النجاشي من النبي ﷺ، وأمهرني عنه أربعة آلاف.', 'اسمي رملة، وأبي أبو سفيان بن حرب.'],
      en: ['I emigrated to Abyssinia with my first husband, and he died there.', 'The Negus married me to the Prophet ﷺ and paid my dowry of four thousand on his behalf.', 'My name is Ramlah, and my father is Abu Sufyan ibn Harb.'],
    },
    options: { ar: ['أم حبيبة', 'أم سلمة', 'سودة بنت زمعة', 'صفية بنت حيي'], en: ['Umm Habibah', 'Umm Salamah', 'Sawdah bint Zam‘ah', 'Safiyyah bint Huyayy'] },
    answer: 0,
    explain: {
      ar: 'تزوجها النبي ﷺ وهي في الحبشة، ثم بُعث بها إليه مع شرحبيل بن حسنة، وبقيت ثابتة على الإسلام مع أن أباها كان يومئذ على الشرك.',
      en: 'The marriage took place while she was in Abyssinia, and she was then sent to him with Shurahbil ibn Hasanah. She stayed firm in Islam even though her father was still a pagan at the time.',
    },
    source: { ar: 'سنن أبي داود 2107 (صحيح)؛ سير أعلام النبلاء (الذهبي)، ترجمة أم حبيبة', en: 'Sunan Abi Dawud 2107 (graded sahih); Siyar A‘lam an-Nubala’ (adh-Dhahabi), biography of Umm Habibah' },
  },
  {
    id: '3-93', level: 3, type: 'who', cat: 'aqeedah',
    clues: {
      ar: ['توفيت ليلة عيد الفطر سنة 256 هـ في خَرْتَنْك، قرية قرب سمرقند.', 'ما وضعت في كتابي حديثًا إلا اغتسلت قبل ذلك وصليت ركعتين.', 'صنّفت «الصحيح» في ست عشرة سنة، وانتخبته من نحو ستمئة ألف حديث.'],
      en: ['I died on the night of Eid al-Fitr in 256 AH at Khartank, a village near Samarqand.', 'I never put a hadith into my book without first bathing and praying two rak‘ahs.', 'I compiled my “Sahih” over sixteen years, selecting it from about six hundred thousand hadith.'],
    },
    options: { ar: ['الإمام البخاري', 'الإمام مسلم', 'أبو داود السجستاني', 'الترمذي'], en: ['Imam al-Bukhari', 'Imam Muslim', 'Abu Dawud as-Sijistani', 'At-Tirmidhi'] },
    answer: 0,
    explain: {
      ar: 'هو محمد بن إسماعيل البخاري، وُلد ببخارى سنة 194 هـ، وكتابه «الجامع الصحيح» أصحّ كتاب بعد كتاب الله عند أهل العلم.',
      en: 'He is Muhammad ibn Isma‘il al-Bukhari, born in Bukhara in 194 AH. Scholars regard his “al-Jami‘ as-Sahih” as the most authentic book after the Book of Allah.',
    },
    source: { ar: 'سير أعلام النبلاء (الذهبي)، ترجمة البخاري', en: 'Siyar A‘lam an-Nubala’ (adh-Dhahabi), biography of al-Bukhari' },
  },
  {
    id: '3-94', level: 3, type: 'who', cat: 'companions',
    clues: {
      ar: ['وُلدت قبل الهجرة بنحو ثلاث سنين، وأنا ابن عم النبي ﷺ.', 'كان عمر يُدخلني مع أشياخ بدر، وفسّرت لهم سورة النصر بأنها أَجَل النبي ﷺ.', 'دعا لي النبي ﷺ: «اللهم علّمه الكتاب»، ولُقّبت «ترجمان القرآن».'],
      en: ['I was born about three years before the Hijrah, and I am the Prophet’s ﷺ cousin.', 'Umar seated me among the veterans of Badr, and I explained that Surah an-Nasr signalled the Prophet’s ﷺ approaching death.', 'The Prophet ﷺ prayed for me: “O Allah, teach him the Book”, and I am called “the interpreter of the Quran”.'],
    },
    options: { ar: ['عبد الله بن عباس', 'عبد الله بن عمر', 'عبد الله بن مسعود', 'عبد الله بن الزبير'], en: ['Abdullah ibn Abbas', 'Abdullah ibn Umar', 'Abdullah ibn Mas‘ud', 'Abdullah ibn az-Zubayr'] },
    answer: 0,
    explain: {
      ar: 'قال عمر لما فسّر ابن عباس سورة النصر: ما أعلم منها إلا ما تقول، فعرف الصحابة سبب تقديمه مع صغر سنه.',
      en: 'When Ibn Abbas explained Surah an-Nasr, Umar said he knew nothing of it beyond what Ibn Abbas said, showing the elders why the young man sat among them.',
    },
    source: { ar: 'صحيح البخاري 75، 4970؛ سير أعلام النبلاء (الذهبي)، ترجمة ابن عباس', en: 'Sahih al-Bukhari 75, 4970; Siyar A‘lam an-Nubala’ (adh-Dhahabi), biography of Ibn Abbas' },
  },
);
