// More Level 1 questions (ages 5–8): Quran, prophets, seerah, companions, places. Same format as questions.js.
QUESTIONS.push(
  // ---------- Level 1 multiple choice ----------

  {
    id: '1-101', level: 1, type: 'mcq', cat: 'quran',
    q: { ar: 'ما «الكوثر» الذي أعطاه الله للنبي ﷺ؟', en: 'What is “al-Kawthar” that Allah gave to the Prophet ﷺ?' },
    options: { ar: ['نهر في الجنة', 'جبل في مكة', 'بئر في المدينة', 'شجرة في الصحراء'], en: ['A river in Jannah', 'A mountain in Makkah', 'A well in Madinah', 'A tree in the desert'] },
    answer: 0,
    explain: {
      ar: 'قال النبي ﷺ عن الكوثر: «فإنه نهر وعدنيه ربي عز وجل، عليه خير كثير».',
      en: 'The Prophet ﷺ said about al-Kawthar: “It is a river my Lord has promised me, and it has much goodness.”',
    },
    source: { ar: 'صحيح مسلم 400؛ سورة الكوثر، الآية 1', en: 'Sahih Muslim 400; Quran 108:1' },
  },
  {
    id: '1-102', level: 1, type: 'mcq', cat: 'quran',
    q: { ar: 'في أي شهر بدأ نزول القرآن؟', en: 'In which month did the Quran begin to come down?' },
    options: { ar: ['رمضان', 'محرم', 'شعبان', 'ذو الحجة'], en: ['Ramadan', 'Muharram', 'Sha‘ban', 'Dhul-Hijjah'] },
    answer: 0,
    explain: {
      ar: 'قال الله تعالى: ﴿شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ﴾، ولهذا كان رمضان شهرًا عظيمًا.',
      en: 'Allah says: “The month of Ramadan, in which the Quran was revealed.” That is one reason Ramadan is so special.',
    },
    source: { ar: 'سورة البقرة، الآية 185', en: 'Quran 2:185' },
  },
  {
    id: '1-103', level: 1, type: 'mcq', cat: 'quran',
    q: { ar: 'في أي سورة نستعيذ بالله ﴿وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ﴾ (من شر الحاسد)؟', en: 'In which surah do we ask Allah to protect us “from the evil of an envier when he envies”?' },
    options: { ar: ['الفلق', 'الناس', 'الإخلاص', 'الكافرون'], en: ['Al-Falaq', 'An-Nas', 'Al-Ikhlas', 'Al-Kafirun'] },
    answer: 0,
    explain: {
      ar: 'هذه آخر آية في سورة الفلق، وفيها نطلب من الله أن يحمينا من شر الحسد.',
      en: 'This is the last verse of Surah Al-Falaq. In it we ask Allah to keep us safe from the harm of envy (jealousy).',
    },
    source: { ar: 'سورة الفلق، الآية 5', en: 'Quran 113:5' },
  },
  {
    id: '1-104', level: 1, type: 'mcq', cat: 'quran',
    q: { ar: 'يُقسَم المصحف إلى أجزاء متساوية. كم جزءًا فيه؟', en: 'The Mushaf is divided into equal parts called juz’. How many are there?' },
    options: { ar: ['30', '10', '40', '114'], en: ['30', '10', '40', '114'] },
    answer: 0,
    explain: {
      ar: 'في المصحف ثلاثون جزءًا، ولذلك يقرأ كثير من المسلمين جزءًا كل يوم في رمضان ليختموا القرآن في شهر.',
      en: 'The Mushaf has thirty juz’. That is why many Muslims read one juz’ a day in Ramadan, to finish the whole Quran in a month.',
    },
    source: { ar: 'تقسيم المصحف الشريف إلى ثلاثين جزءًا', en: 'The standard division of the Mushaf into thirty ajza’' },
  },
  {
    id: '1-105', level: 1, type: 'mcq', cat: 'prophets',
    q: { ar: 'ما الكتاب الذي أنزله الله على موسى عليه السلام؟', en: 'Which book did Allah give to Prophet Musa (Moses)?' },
    options: { ar: ['التوراة', 'الإنجيل', 'الزبور', 'القرآن'], en: ['The Tawrah (Torah)', 'The Injil (Gospel)', 'The Zabur (Psalms)', 'The Quran'] },
    answer: 0,
    explain: {
      ar: 'أنزل الله التوراة على موسى عليه السلام، وقال عنها: ﴿فِيهَا هُدًى وَنُورٌ﴾.',
      en: 'Allah gave the Tawrah to Musa, and said about it: “In it was guidance and light.”',
    },
    source: { ar: 'سورة البقرة، الآية 53؛ سورة المائدة، الآية 44', en: 'Quran 2:53; 5:44' },
  },
  {
    id: '1-106', level: 1, type: 'mcq', cat: 'prophets',
    q: { ar: 'ذكر القرآن أن اسم أبيه «آزر». مَن هذا النبي؟', en: 'The Quran tells us his father’s name was Azar. Which prophet is he?' },
    options: { ar: ['إبراهيم', 'نوح', 'موسى', 'يوسف'], en: ['Ibrahim (Abraham)', 'Nuh (Noah)', 'Musa (Moses)', 'Yusuf (Joseph)'] },
    answer: 0,
    explain: {
      ar: 'قال الله تعالى: ﴿وَإِذْ قَالَ إِبْرَاهِيمُ لِأَبِيهِ آزَرَ﴾، وكان إبراهيم عليه السلام يدعو أباه برفق إلى عبادة الله وترك الأصنام.',
      en: 'Allah says: “And when Ibrahim said to his father Azar…” Ibrahim gently called his father to worship Allah and leave the idols.',
    },
    source: { ar: 'سورة الأنعام، الآية 74', en: 'Quran 6:74' },
  },
  {
    id: '1-107', level: 1, type: 'mcq', cat: 'prophets',
    q: { ar: 'أمر الله نبيًّا أن يضرب حجرًا، فخرجت منه اثنتا عشرة عينًا من الماء لقومه. مَن هو؟', en: 'Allah told a prophet to strike a rock, and twelve springs of water gushed out for his people. Who was he?' },
    options: { ar: ['موسى', 'عيسى', 'صالح', 'إبراهيم'], en: ['Musa (Moses)', 'Isa (Jesus)', 'Salih', 'Ibrahim (Abraham)'] },
    answer: 0,
    explain: {
      ar: 'ضرب موسى عليه السلام الحجر بعصاه، فانفجرت اثنتا عشرة عينًا، لكل قبيلة من بني إسرائيل عين تشرب منها.',
      en: 'Musa struck the rock with his staff and twelve springs gushed out, one for each tribe of the Children of Israel.',
    },
    source: { ar: 'سورة البقرة، الآية 60', en: 'Quran 2:60' },
  },
  {
    id: '1-108', level: 1, type: 'mcq', cat: 'seerah',
    q: { ar: 'في أي يوم من أيام الأسبوع وُلد النبي ﷺ؟', en: 'On which day of the week was the Prophet ﷺ born?' },
    options: { ar: ['الاثنين', 'الجمعة', 'الخميس', 'الأحد'], en: ['Monday', 'Friday', 'Thursday', 'Sunday'] },
    answer: 0,
    explain: {
      ar: 'سُئل النبي ﷺ عن صوم يوم الاثنين فقال: «ذاك يوم وُلدت فيه، ويوم بُعثت أو أُنزل عليّ فيه».',
      en: 'The Prophet ﷺ was asked about fasting on Monday, and he said: “That is the day I was born, and the day I was sent as a prophet.”',
    },
    source: { ar: 'صحيح مسلم 1162', en: 'Sahih Muslim 1162' },
  },
  {
    id: '1-109', level: 1, type: 'mcq', cat: 'seerah',
    q: { ar: 'من أي قبيلة كان النبي ﷺ؟', en: 'Which tribe did the Prophet ﷺ come from?' },
    options: { ar: ['قريش', 'بنو سعد', 'الأوس', 'الخزرج'], en: ['Quraysh', 'Banu Sa‘d', 'Al-Aws', 'Al-Khazraj'] },
    answer: 0,
    explain: {
      ar: 'قال النبي ﷺ: «إن الله اصطفى كنانة من ولد إسماعيل، واصطفى قريشًا من كنانة، واصطفى من قريش بني هاشم، واصطفاني من بني هاشم».',
      en: 'The Prophet ﷺ said that Allah chose Quraysh, then chose Banu Hashim from Quraysh, and then chose him from Banu Hashim.',
    },
    source: { ar: 'صحيح مسلم 2276', en: 'Sahih Muslim 2276' },
  },
  {
    id: '1-110', level: 1, type: 'mcq', cat: 'seerah',
    q: { ar: 'كم بنتًا كان للنبي ﷺ؟', en: 'How many daughters did the Prophet ﷺ have?' },
    options: { ar: ['أربع', 'اثنتان', 'ثلاث', 'سبع'], en: ['Four', 'Two', 'Three', 'Seven'] },
    answer: 0,
    explain: {
      ar: 'بنات النبي ﷺ أربع: زينب، ورقية، وأم كلثوم، وفاطمة رضي الله عنهن، وأمّهن خديجة رضي الله عنها.',
      en: 'The Prophet ﷺ had four daughters: Zaynab, Ruqayyah, Umm Kulthum and Fatimah. Their mother was Khadijah.',
    },
    source: { ar: 'السيرة النبوية لابن هشام؛ البداية والنهاية لابن كثير', en: 'Ibn Hisham, as-Sirah an-Nabawiyyah; Ibn Kathir, al-Bidaya wan-Nihaya' },
  },
  {
    id: '1-111', level: 1, type: 'mcq', cat: 'seerah',
    q: { ar: 'كم سنة عاش النبي ﷺ في المدينة بعد الهجرة؟', en: 'How many years did the Prophet ﷺ live in Madinah after the Hijrah?' },
    options: { ar: ['عشر سنين', 'ثلاث سنين', 'ثلاث وعشرون سنة', 'أربعون سنة'], en: ['Ten years', 'Three years', 'Twenty-three years', 'Forty years'] },
    answer: 0,
    explain: {
      ar: 'بقي النبي ﷺ في مكة بعد البعثة ثلاث عشرة سنة، ثم هاجر وعاش في المدينة عشر سنين.',
      en: 'After he became a prophet, he stayed in Makkah for thirteen years. Then he made Hijrah and lived in Madinah for ten years.',
    },
    source: { ar: 'صحيح البخاري، كتاب مناقب الأنصار (حديث ابن عباس)', en: 'Sahih al-Bukhari, Book of the Merits of the Ansar (hadith of Ibn Abbas)' },
  },
  {
    id: '1-112', level: 1, type: 'mcq', cat: 'companions',
    q: { ar: 'ماذا نسمّي مَن لقي النبي ﷺ مؤمنًا به ومات على الإسلام؟', en: 'What do we call someone who met the Prophet ﷺ, believed in him, and died as a Muslim?' },
    options: { ar: ['صحابي', 'تابعي', 'نبي', 'ملَك'], en: ['A Sahabi (Companion)', 'A Tabi‘i (Follower)', 'A prophet', 'An angel'] },
    answer: 0,
    explain: {
      ar: 'الصحابة هم الذين رأوا النبي ﷺ وآمنوا به، أما الذين لقوا الصحابة بعدهم فيُسمَّون التابعين.',
      en: 'The Sahabah are the people who met the Prophet ﷺ and believed in him. The people who met the Sahabah after them are called the Tabi‘un.',
    },
    source: { ar: 'الإصابة في تمييز الصحابة لابن حجر (المقدمة)', en: 'Ibn Hajar, al-Isabah fi Tamyiz as-Sahabah (introduction)' },
  },
  {
    id: '1-113', level: 1, type: 'mcq', cat: 'companions',
    q: { ar: 'ما اسما سبطَي النبي ﷺ اللذين قال عنهما إنهما سيدا شباب أهل الجنة؟', en: 'What were the names of the Prophet’s ﷺ two grandsons, whom he called the leaders of the youth of Jannah?' },
    options: { ar: ['الحسن والحسين', 'علي وجعفر', 'زيد وأسامة', 'عبد الله وعبيد الله'], en: ['Al-Hasan and al-Husayn', 'Ali and Ja‘far', 'Zayd and Usamah', 'Abdullah and Ubaydullah'] },
    answer: 0,
    explain: {
      ar: 'قال النبي ﷺ: «الحسن والحسين سيدا شباب أهل الجنة»، وهما ابنا فاطمة وعلي رضي الله عنهم.',
      en: 'The Prophet ﷺ said: “Al-Hasan and al-Husayn are the leaders of the youth of Jannah.” They were the sons of Fatimah and Ali.',
    },
    source: { ar: 'جامع الترمذي، كتاب المناقب (مناقب الحسن والحسين)', en: 'Jami‘ at-Tirmidhi, Book of Virtues (virtues of al-Hasan and al-Husayn)' },
  },
  {
    id: '1-114', level: 1, type: 'mcq', cat: 'companions',
    q: { ar: 'ماذا سُمّي المسلمون من أهل المدينة الذين استقبلوا النبي ﷺ ونصروه؟', en: 'What were the Muslims of Madinah, who welcomed and helped the Prophet ﷺ, called?' },
    options: { ar: ['الأنصار', 'المهاجرون', 'الحواريون', 'قريش'], en: ['Al-Ansar (the Helpers)', 'Al-Muhajirun (the Emigrants)', 'Al-Hawariyyun (the Disciples)', 'Quraysh'] },
    answer: 0,
    explain: {
      ar: 'الأنصار يعني «الناصرين». أما الذين هاجروا من مكة فهم المهاجرون، وقد شاركهم الأنصار في بيوتهم وأموالهم.',
      en: 'Ansar means “helpers”. The Muslims who moved from Makkah were the Muhajirun, and the Ansar shared their homes and wealth with them.',
    },
    source: { ar: 'سورة التوبة، الآية 100؛ سورة الحشر، الآية 9', en: 'Quran 9:100; 59:9' },
  },
  {
    id: '1-115', level: 1, type: 'mcq', cat: 'companions',
    q: { ar: 'أي صحابي قال له النبي ﷺ: «لقد أوتيتَ مزمارًا من مزامير آل داود» لجمال صوته بالقرآن؟', en: 'Which companion did the Prophet ﷺ praise for his beautiful Quran recitation, saying he had been given a voice like the family of Dawud?' },
    options: { ar: ['أبو موسى الأشعري', 'أبو هريرة', 'أنس بن مالك', 'أبو ذر الغفاري'], en: ['Abu Musa al-Ash‘ari', 'Abu Hurayrah', 'Anas ibn Malik', 'Abu Dharr al-Ghifari'] },
    answer: 0,
    explain: {
      ar: 'سمع النبي ﷺ أبا موسى رضي الله عنه يقرأ القرآن بصوت جميل، فمدحه بذلك. وكان داود عليه السلام معروفًا بحسن صوته.',
      en: 'The Prophet ﷺ heard Abu Musa reciting the Quran with a beautiful voice and praised him. Prophet Dawud was known for his beautiful voice.',
    },
    source: { ar: 'صحيح البخاري 5048، صحيح مسلم 793', en: 'Sahih al-Bukhari 5048; Sahih Muslim 793' },
  },
  {
    id: '1-116', level: 1, type: 'mcq', cat: 'places',
    q: { ar: 'ما اسم القماش الأسود الذي يغطّي الكعبة؟', en: 'What is the black cloth that covers the Kaaba called?' },
    options: { ar: ['الكسوة', 'الإحرام', 'السجادة', 'المحراب'], en: ['The Kiswah', 'The Ihram', 'The prayer mat', 'The Mihrab'] },
    answer: 0,
    explain: {
      ar: 'كسوة الكعبة قماش أسود مكتوب عليه آيات من القرآن بخيوط ذهبية، وتُبدَّل بكسوة جديدة كل سنة.',
      en: 'The Kiswah is a black cloth with Quran verses stitched on it in gold thread. It is replaced with a new one every year.',
    },
    source: { ar: 'صحيح البخاري، كتاب الحج (حديث عائشة في اليوم الذي تُستر فيه الكعبة)؛ أخبار مكة للأزرقي', en: 'Sahih al-Bukhari, Book of Hajj (hadith of Aishah about the day the Kaaba was covered); al-Azraqi, Akhbar Makkah' },
  },
  {
    id: '1-117', level: 1, type: 'mcq', cat: 'places',
    q: { ar: 'مكان في المسجد النبوي بين بيت النبي ﷺ ومنبره، أخبر أنه قطعة من الجنة. ما اسمه؟', en: 'There is a place in the Prophet’s Mosque, between his house and his minbar, that he said is a piece of Jannah. What is it called?' },
    options: { ar: ['الروضة الشريفة', 'الحطيم', 'المحراب', 'الصُّفّة'], en: ['Ar-Rawdah', 'Al-Hatim', 'The Mihrab', 'As-Suffah'] },
    answer: 0,
    explain: {
      ar: 'قال النبي ﷺ: «ما بين بيتي ومنبري روضة من رياض الجنة»، ولذلك يحب الزوار أن يصلّوا فيها.',
      en: 'The Prophet ﷺ said: “What is between my house and my minbar is a garden from the gardens of Jannah.” That is why visitors love to pray there.',
    },
    source: { ar: 'صحيح البخاري 1196، صحيح مسلم 1391', en: 'Sahih al-Bukhari 1196; Sahih Muslim 1391' },
  },
  {
    id: '1-118', level: 1, type: 'mcq', cat: 'places',
    q: { ar: 'أخبر النبي ﷺ أن الله سمّى المدينة باسم جميل. ما هو؟', en: 'The Prophet ﷺ told us that Allah gave Madinah a beautiful name. What is it?' },
    options: { ar: ['طابة', 'بكّة', 'أم القرى', 'القدس'], en: ['Tabah', 'Bakkah', 'Umm al-Qura', 'Al-Quds'] },
    answer: 0,
    explain: {
      ar: 'قال النبي ﷺ: «إن الله تعالى سمّى المدينة طابة»، ومعناها الطيبة. أما بكة وأم القرى فمن أسماء مكة.',
      en: 'The Prophet ﷺ said: “Allah has named Madinah Tabah,” which means good and pure. Bakkah and Umm al-Qura are names of Makkah.',
    },
    source: { ar: 'صحيح مسلم 1385', en: 'Sahih Muslim 1385' },
  },
  {
    id: '1-119', level: 1, type: 'mcq', cat: 'places',
    q: { ar: 'ما اسم الحجر المبارك الموجود في أحد أركان الكعبة؟', en: 'What is the blessed stone set in one corner of the Kaaba called?' },
    options: { ar: ['الحجر الأسود', 'مقام إبراهيم', 'الحطيم', 'الملتزم'], en: ['Al-Hajar al-Aswad (the Black Stone)', 'Maqam Ibrahim (the Station of Ibrahim)', 'Al-Hatim', 'Al-Multazam'] },
    answer: 0,
    explain: {
      ar: 'قبّل عمر رضي الله عنه الحجر الأسود وقال: إني أعلم أنك حجر لا تضر ولا تنفع، ولولا أني رأيت النبي ﷺ يقبّلك ما قبّلتك.',
      en: 'Umar kissed the Black Stone and said: “I know you are only a stone that cannot harm or help. If I had not seen the Prophet ﷺ kiss you, I would not have kissed you.”',
    },
    source: { ar: 'صحيح البخاري 1597، صحيح مسلم 1270', en: 'Sahih al-Bukhari 1597; Sahih Muslim 1270' },
  },
  {
    id: '1-120', level: 1, type: 'mcq', cat: 'places',
    q: { ar: 'في أي مكان يرمي الحجاج الجمرات بالحصى الصغيرة؟', en: 'In which place do pilgrims throw small pebbles at the Jamarat during Hajj?' },
    options: { ar: ['منى', 'بدر', 'قباء', 'الطائف'], en: ['Mina', 'Badr', 'Quba', 'Ta’if'] },
    answer: 0,
    explain: {
      ar: 'منى وادٍ قريب من مكة، ورمى النبي ﷺ جمرة العقبة بسبع حصيات يوم العيد، يكبّر مع كل حصاة.',
      en: 'Mina is a valley near Makkah. On the day of Eid the Prophet ﷺ threw seven pebbles at Jamrat al-‘Aqabah, saying “Allahu Akbar” with each one.',
    },
    source: { ar: 'صحيح مسلم 1218 (حديث جابر في صفة حجة النبي ﷺ)', en: 'Sahih Muslim 1218 (hadith of Jabir describing the Prophet’s ﷺ Hajj)' },
  },

  // ---------- Level 1 true / false ----------

  {
    id: '1-121', level: 1, type: 'tf', cat: 'quran',
    q: { ar: 'أمرنا الله أن نقرأ القرآن بأسرع ما نستطيع.', en: 'Allah tells us to read the Quran as fast as we can.' },
    answer: false,
    explain: {
      ar: 'قال الله تعالى: ﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾، أي اقرأه بتمهّل وتأنٍّ وصوت حسن.',
      en: 'Allah says: “And recite the Quran with tartil,” which means slowly, carefully and beautifully.',
    },
    source: { ar: 'سورة المزمل، الآية 4', en: 'Quran 73:4' },
  },
  {
    id: '1-122', level: 1, type: 'tf', cat: 'quran',
    q: { ar: 'كل سور القرآن تبدأ بـ«الحمد لله».', en: 'Every surah of the Quran begins with “Alhamdulillah”.' },
    answer: false,
    explain: {
      ar: 'خمس سور فقط تبدأ بـ«الحمد لله»: الفاتحة والأنعام والكهف وسبأ وفاطر.',
      en: 'Only five surahs begin with “Alhamdulillah”: Al-Fatihah, Al-An‘am, Al-Kahf, Saba’ and Fatir.',
    },
    source: { ar: 'المصحف الشريف: الفاتحة 2، الأنعام 1، الكهف 1، سبأ 1، فاطر 1', en: 'The Mushaf: Quran 1:2, 6:1, 18:1, 34:1, 35:1' },
  },
  {
    id: '1-123', level: 1, type: 'tf', cat: 'quran',
    q: {
      ar: 'كان النبي ﷺ قبل النوم يقرأ الإخلاص والفلق والناس، وينفث في كفّيه، ويمسح بهما جسده.',
      en: 'Before sleeping, the Prophet ﷺ used to recite Al-Ikhlas, Al-Falaq and An-Nas, blow lightly into his hands, and wipe them over his body.',
    },
    answer: true,
    explain: {
      ar: 'كان النبي ﷺ يفعل ذلك كل ليلة ثلاث مرات، يبدأ برأسه ووجهه وما أقبل من جسده.',
      en: 'The Prophet ﷺ did this every night, three times, starting with his head, his face and the front of his body.',
    },
    source: { ar: 'صحيح البخاري، كتاب فضائل القرآن (باب فضل المعوذات)', en: 'Sahih al-Bukhari, Book of the Virtues of the Quran (virtue of the Mu‘awwidhat)' },
  },
  {
    id: '1-124', level: 1, type: 'tf', cat: 'prophets',
    q: { ar: 'عيسى عليه السلام هو ابن النبي زكريا عليه السلام.', en: 'Prophet Isa (Jesus) was the son of Prophet Zakariyya.' },
    answer: false,
    explain: {
      ar: 'ابن زكريا هو يحيى عليه السلام. أما عيسى عليه السلام فخلقه الله من غير أب، وأمه مريم.',
      en: 'Zakariyya’s son was Yahya (John). Allah created Isa without a father, and his mother was Maryam.',
    },
    source: { ar: 'سورة مريم، الآية 7؛ سورة آل عمران، الآيتان 47 و59', en: 'Quran 19:7; 3:47, 3:59' },
  },
  {
    id: '1-125', level: 1, type: 'tf', cat: 'prophets',
    q: { ar: 'النبي هارون عليه السلام هو الذي صنع العجل لبني إسرائيل.', en: 'Prophet Harun (Aaron) was the one who made the golden calf for the Children of Israel.' },
    answer: false,
    explain: {
      ar: 'الذي صنع العجل هو السامري. أما هارون عليه السلام فنهاهم وقال: ﴿يَا قَوْمِ إِنَّمَا فُتِنتُم بِهِ ۖ وَإِنَّ رَبَّكُمُ الرَّحْمَٰنُ فَاتَّبِعُونِي﴾.',
      en: 'The calf was made by as-Samiri. Harun told the people: “My people, you are only being tested by it. Your Lord is the Most Merciful, so follow me.”',
    },
    source: { ar: 'سورة طه، الآيات 85–90', en: 'Quran 20:85–90' },
  },
  {
    id: '1-126', level: 1, type: 'tf', cat: 'prophets',
    q: { ar: 'دعا إبراهيم عليه السلام ربه أن يجعل مكة بلدًا آمنًا.', en: 'Prophet Ibrahim asked Allah to make Makkah a safe land.' },
    answer: true,
    explain: {
      ar: 'قال إبراهيم عليه السلام: ﴿رَبِّ اجْعَلْ هَٰذَا الْبَلَدَ آمِنًا﴾، فاستجاب الله دعاءه.',
      en: 'Ibrahim prayed: “My Lord, make this city safe,” and Allah answered his prayer.',
    },
    source: { ar: 'سورة إبراهيم، الآية 35؛ سورة البقرة، الآية 126', en: 'Quran 14:35; 2:126' },
  },
  {
    id: '1-127', level: 1, type: 'tf', cat: 'seerah',
    q: { ar: 'كان النبي ﷺ يقرأ ويكتب.', en: 'The Prophet ﷺ could read and write.' },
    answer: false,
    explain: {
      ar: 'كان النبي ﷺ أُمّيًّا لا يقرأ ولا يكتب، قال تعالى: ﴿وَمَا كُنتَ تَتْلُو مِن قَبْلِهِ مِن كِتَابٍ وَلَا تَخُطُّهُ بِيَمِينِكَ﴾، وهذا من أدلة أن القرآن من عند الله.',
      en: 'The Prophet ﷺ was “ummi”: he did not read or write. Allah says he did not read any book before, nor write one with his hand. This is one sign that the Quran is from Allah.',
    },
    source: { ar: 'سورة العنكبوت، الآية 48؛ سورة الأعراف، الآية 157', en: 'Quran 29:48; 7:157' },
  },
  {
    id: '1-128', level: 1, type: 'tf', cat: 'seerah',
    q: { ar: 'لما آذى أهلُ الطائف النبيَّ ﷺ دعا الله أن يهلكهم.', en: 'When the people of Ta’if hurt the Prophet ﷺ, he asked Allah to destroy them.' },
    answer: false,
    explain: {
      ar: 'جاءه ملَك الجبال يعرض أن يهلكهم، فقال النبي ﷺ: «بل أرجو أن يُخرج الله من أصلابهم من يعبد الله وحده لا يشرك به شيئًا».',
      en: 'The angel of the mountains offered to destroy them, but the Prophet ﷺ said: “No, I hope that Allah will bring from their children people who worship Allah alone.”',
    },
    source: { ar: 'صحيح البخاري 3231، صحيح مسلم 1795', en: 'Sahih al-Bukhari 3231; Sahih Muslim 1795' },
  },
  {
    id: '1-129', level: 1, type: 'tf', cat: 'seerah',
    q: { ar: 'كان النبي ﷺ يساعد أهله في أعمال البيت.', en: 'The Prophet ﷺ used to help his family with the housework.' },
    answer: true,
    explain: {
      ar: 'سُئلت عائشة رضي الله عنها: ما كان النبي ﷺ يصنع في بيته؟ فقالت: كان يكون في خدمة أهله، فإذا حضرت الصلاة خرج إلى الصلاة.',
      en: 'Aishah was asked what the Prophet ﷺ did at home. She said he used to help his family, and when it was time to pray he went out to the prayer.',
    },
    source: { ar: 'صحيح البخاري 676', en: 'Sahih al-Bukhari 676' },
  },
  {
    id: '1-130', level: 1, type: 'tf', cat: 'companions',
    q: { ar: 'بلال بن رباح رضي الله عنه أصله من بلاد فارس.', en: 'Bilal ibn Rabah originally came from Persia.' },
    answer: false,
    explain: {
      ar: 'بلال رضي الله عنه أصله من الحبشة في أفريقيا. أما الصحابي الذي جاء من فارس فهو سلمان الفارسي.',
      en: 'Bilal’s family came from Abyssinia (al-Habashah) in Africa. The companion who came from Persia was Salman al-Farisi.',
    },
    source: { ar: 'سير أعلام النبلاء للذهبي (ترجمة بلال)؛ الإصابة لابن حجر', en: 'Adh-Dhahabi, Siyar A‘lam an-Nubala’ (biography of Bilal); Ibn Hajar, al-Isabah' },
  },
  {
    id: '1-131', level: 1, type: 'tf', cat: 'companions',
    q: { ar: 'تصدّق أبو بكر الصديق رضي الله عنه مرةً بكل ماله في سبيل الله.', en: 'Abu Bakr as-Siddiq once gave all of his wealth in charity for the sake of Allah.' },
    answer: true,
    explain: {
      ar: 'سأله النبي ﷺ: «ما أبقيت لأهلك؟» فقال: أبقيت لهم الله ورسوله.',
      en: 'The Prophet ﷺ asked him: “What have you left for your family?” He said: “I have left them Allah and His Messenger.”',
    },
    source: { ar: 'سنن أبي داود، كتاب الزكاة؛ جامع الترمذي، كتاب المناقب (حديث عمر)', en: 'Sunan Abi Dawud, Book of Zakah; Jami‘ at-Tirmidhi, Book of Virtues (hadith of Umar)' },
  },
  {
    id: '1-132', level: 1, type: 'tf', cat: 'places',
    q: { ar: 'جبل أُحد يقع في مكة.', en: 'Mount Uhud is in Makkah.' },
    answer: false,
    explain: {
      ar: 'جبل أحد جبل كبير شمال المدينة، وعنده وقعت غزوة أحد.',
      en: 'Uhud is a big mountain just north of Madinah. The Battle of Uhud took place beside it.',
    },
    source: { ar: 'السيرة النبوية لابن هشام (غزوة أحد)؛ صحيح البخاري، كتاب المغازي (غزوة أحد)', en: 'Ibn Hisham, as-Sirah an-Nabawiyyah (Battle of Uhud); Sahih al-Bukhari, Book of Military Expeditions (Battle of Uhud)' },
  },
  {
    id: '1-133', level: 1, type: 'tf', cat: 'places',
    q: { ar: 'سمّى الله مكةَ في القرآن «أمّ القرى».', en: 'In the Quran, Allah calls Makkah “Umm al-Qura” (the Mother of Towns).' },
    answer: true,
    explain: {
      ar: 'قال الله تعالى: ﴿وَلِتُنذِرَ أُمَّ الْقُرَىٰ وَمَنْ حَوْلَهَا﴾، وأم القرى هي مكة.',
      en: 'Allah says: “So that you may warn the Mother of Towns and those around it.” The Mother of Towns is Makkah.',
    },
    source: { ar: 'سورة الأنعام، الآية 92؛ سورة الشورى، الآية 7', en: 'Quran 6:92; 42:7' },
  },
  {
    id: '1-134', level: 1, type: 'tf', cat: 'places',
    q: { ar: 'مسجد قباء يقع في مكة.', en: 'Masjid Quba is in Makkah.' },
    answer: false,
    explain: {
      ar: 'مسجد قباء في طرف المدينة، وهو أول مسجد بناه النبي ﷺ لما وصل في الهجرة.',
      en: 'Masjid Quba is on the edge of Madinah. It was the first masjid the Prophet ﷺ built when he arrived on the Hijrah.',
    },
    source: { ar: 'السيرة النبوية لابن هشام؛ صحيح البخاري، كتاب فضل الصلاة في مسجد مكة والمدينة (باب مسجد قباء)', en: 'Ibn Hisham, as-Sirah an-Nabawiyyah; Sahih al-Bukhari, Book of Prayer in the Mosques of Makkah and Madinah (Masjid Quba’)' },
  },

  // ---------- Level 1 who am I ----------

  {
    id: '1-135', level: 1, type: 'who', cat: 'prophets',
    clues: {
      ar: ['قبل أن أولد نذرتني أمي لخدمة الله وعبادته.', 'قالت لي الملائكة إن الله اختارني وطهّرني.', 'أنا أم النبي عيسى عليه السلام، وفي القرآن سورة باسمي.'],
      en: ['Before I was born, my mother promised me to Allah’s service.', 'The angels told me that Allah had chosen me and made me pure.', 'I am the mother of Prophet Isa (Jesus), and a surah of the Quran is named after me.'],
    },
    options: { ar: ['مريم', 'آسية', 'هاجر', 'خديجة'], en: ['Maryam (Mary)', 'Asiyah', 'Hajar', 'Khadijah'] },
    answer: 0,
    explain: {
      ar: 'قالت امرأة عمران: ﴿رَبِّ إِنِّي نَذَرْتُ لَكَ مَا فِي بَطْنِي مُحَرَّرًا﴾، فوُلدت مريم عليها السلام وتقبّلها الله بقبول حسن.',
      en: 'The wife of ‘Imran said: “My Lord, I have promised to You what is in my womb, for Your service.” Maryam was born, and Allah accepted her in the best way.',
    },
    source: { ar: 'سورة آل عمران، الآيات 35–37 و42', en: 'Quran 3:35–37, 3:42' },
  },
  {
    id: '1-136', level: 1, type: 'who', cat: 'prophets',
    clues: {
      ar: ['بشّر الله أبي بي نبيًّا من الصالحين.', 'لما بشّرت الملائكة أمي سارة بي تعجّبت لأنها كانت كبيرة في السن.', 'أبي إبراهيم، وابني يعقوب.'],
      en: ['Allah gave my father the good news of me: a prophet from among the righteous.', 'When the angels gave my mother Sarah the good news of me, she was amazed because she was old.', 'My father is Ibrahim, and my son is Ya‘qub.'],
    },
    options: { ar: ['إسحاق', 'إسماعيل', 'يوسف', 'يحيى'], en: ['Ishaq (Isaac)', 'Isma‘il (Ishmael)', 'Yusuf (Joseph)', 'Yahya (John)'] },
    answer: 0,
    explain: {
      ar: 'قال الله تعالى: ﴿فَبَشَّرْنَاهَا بِإِسْحَاقَ وَمِن وَرَاءِ إِسْحَاقَ يَعْقُوبَ﴾.',
      en: 'Allah says: “We gave her the good news of Ishaq, and after Ishaq, Ya‘qub.”',
    },
    source: { ar: 'سورة الصافات، الآية 112؛ سورة هود، الآيتان 71–72', en: 'Quran 37:112; 11:71–72' },
  },
  {
    id: '1-137', level: 1, type: 'who', cat: 'seerah',
    clues: {
      ar: ['حين بُني مسجد النبي ﷺ كان الناس يحملون لبنة لبنة، وكنت أحمل لبنتين لبنتين.', 'كنت أنا وأبي وأمي من أوائل المسلمين في مكة، وأوذينا كثيرًا بسبب إيماننا.', 'أبي ياسر وأمي سمية.'],
      en: ['When the Prophet’s ﷺ mosque was being built, people carried one brick at a time, but I carried two at a time.', 'My father, my mother and I were among the first Muslims in Makkah, and we were hurt badly because of our faith.', 'My father is Yasir and my mother is Sumayyah.'],
    },
    options: { ar: ['عمار بن ياسر', 'بلال بن رباح', 'زيد بن حارثة', 'سلمان الفارسي'], en: ['Ammar ibn Yasir', 'Bilal ibn Rabah', 'Zayd ibn Harithah', 'Salman al-Farisi'] },
    answer: 0,
    explain: {
      ar: 'صبر عمار وأهله على الأذى في مكة، وكان من المهاجرين الذين بنوا المسجد النبوي مع النبي ﷺ.',
      en: 'Ammar and his family stayed patient when they were hurt in Makkah, and he was one of the Muhajirun who built the Prophet’s Mosque with him ﷺ.',
    },
    source: { ar: 'صحيح البخاري 447؛ السيرة النبوية لابن هشام', en: 'Sahih al-Bukhari 447; Ibn Hisham, as-Sirah an-Nabawiyyah' },
  },
  {
    id: '1-138', level: 1, type: 'who', cat: 'companions',
    clues: {
      ar: ['قال النبي ﷺ إني قطعة منه.', 'علّمني النبي ﷺ أنا وزوجي أن نسبّح ونحمد ونكبّر قبل النوم.', 'أنا بنت النبي ﷺ وخديجة، وزوجي علي بن أبي طالب.'],
      en: ['The Prophet ﷺ said that I am a part of him.', 'The Prophet ﷺ taught me and my husband to say SubhanAllah, Alhamdulillah and Allahu Akbar before we sleep.', 'I am the daughter of the Prophet ﷺ and Khadijah, and my husband is Ali ibn Abi Talib.'],
    },
    options: { ar: ['فاطمة', 'زينب', 'رقية', 'عائشة'], en: ['Fatimah', 'Zaynab', 'Ruqayyah', 'Aishah'] },
    answer: 0,
    explain: {
      ar: 'طلبت فاطمة رضي الله عنها خادمًا، فعلّمها النبي ﷺ أن تقول قبل النوم: سبحان الله 33، والحمد لله 33، والله أكبر 34، وقال: هو خير لكما من خادم.',
      en: 'Fatimah asked for a servant to help her. The Prophet ﷺ taught her to say before sleeping SubhanAllah 33 times, Alhamdulillah 33 times and Allahu Akbar 34 times, and said it was better for them than a servant.',
    },
    source: { ar: 'صحيح البخاري وصحيح مسلم (حديث علي في التسبيح عند النوم)؛ صحيح البخاري، كتاب فضائل الصحابة (مناقب فاطمة)', en: 'Sahih al-Bukhari and Sahih Muslim (hadith of Ali on the bedtime tasbih); Sahih al-Bukhari, Book of the Virtues of the Companions (virtues of Fatimah)' },
  },
  {
    id: '1-139', level: 1, type: 'who', cat: 'companions',
    clues: {
      ar: ['دعا لي النبي ﷺ: «اللهم أيّده بروح القدس».', 'كنت أردّ على أعداء الإسلام بالشعر، دفاعًا عن النبي ﷺ.', 'اسمي حسّان، وأنا شاعر رسول الله ﷺ.'],
      en: ['The Prophet ﷺ prayed for me: “O Allah, support him with the Holy Spirit (Jibril).”', 'I answered the enemies of Islam with my poems, defending the Prophet ﷺ.', 'My name is Hassan, and I was the poet of the Messenger of Allah ﷺ.'],
    },
    options: { ar: ['حسان بن ثابت', 'كعب بن مالك', 'أنس بن مالك', 'بلال بن رباح'], en: ['Hassan ibn Thabit', 'Ka‘b ibn Malik', 'Anas ibn Malik', 'Bilal ibn Rabah'] },
    answer: 0,
    explain: {
      ar: 'كان حسان بن ثابت رضي الله عنه من الأنصار، واستعمل موهبته في الشعر لنصرة الإسلام.',
      en: 'Hassan ibn Thabit was one of the Ansar, and he used his gift for poetry to support Islam.',
    },
    source: { ar: 'صحيح البخاري، كتاب الصلاة (باب الشعر في المسجد)؛ صحيح مسلم، كتاب فضائل الصحابة (فضائل حسان)', en: 'Sahih al-Bukhari, Book of Prayer (poetry in the mosque); Sahih Muslim, Book of the Virtues of the Companions (virtues of Hassan)' },
  },
  {
    id: '1-140', level: 1, type: 'who', cat: 'companions',
    clues: {
      ar: ['جعلني النبي ﷺ قائدًا لجيش وأنا شاب صغير.', 'كان النبي ﷺ يُجلسني على إحدى فخذيه والحسنَ على الأخرى، ثم يضمّنا ويدعو لنا بالرحمة.', 'أبي زيد بن حارثة.'],
      en: ['The Prophet ﷺ made me the leader of an army while I was still a young man.', 'The Prophet ﷺ used to sit me on one of his knees and al-Hasan on the other, hug us, and ask Allah to have mercy on us.', 'My father is Zayd ibn Harithah.'],
    },
    options: { ar: ['أسامة بن زيد', 'أنس بن مالك', 'عبد الله بن عمر', 'زيد بن ثابت'], en: ['Usamah ibn Zayd', 'Anas ibn Malik', 'Abdullah ibn Umar', 'Zayd ibn Thabit'] },
    answer: 0,
    explain: {
      ar: 'كان أسامة رضي الله عنه من أحب الناس إلى النبي ﷺ، ولما تكلّم بعض الناس في قيادته قال النبي ﷺ إنه أهل لها.',
      en: 'Usamah was one of the people the Prophet ﷺ loved most. When some people questioned him leading the army, the Prophet ﷺ said he was worthy of it.',
    },
    source: { ar: 'صحيح البخاري، كتاب الأدب (باب وضع الصبي على الفخذ)؛ صحيح البخاري، كتاب فضائل الصحابة (مناقب أسامة)', en: 'Sahih al-Bukhari, Book of Manners (placing a child on the lap); Sahih al-Bukhari, Book of the Virtues of the Companions (virtues of Usamah)' },
  },
  {
    id: '1-141', level: 1, type: 'who', cat: 'companions',
    clues: {
      ar: ['كان كثير من الصحابة يأتونني ليتعلموا حديث النبي ﷺ والفقه.', 'سُئل النبي ﷺ: من أحب الناس إليك؟ فذكر اسمي.', 'أنا من أمهات المؤمنين، وأبي أبو بكر الصديق.'],
      en: ['Many companions came to me to learn the Prophet’s ﷺ hadith and fiqh.', 'When the Prophet ﷺ was asked who he loved most among people, he said my name.', 'I am a Mother of the Believers, and my father is Abu Bakr as-Siddiq.'],
    },
    options: { ar: ['عائشة', 'خديجة', 'حفصة', 'فاطمة'], en: ['Aishah', 'Khadijah', 'Hafsah', 'Fatimah'] },
    answer: 0,
    explain: {
      ar: 'روت عائشة رضي الله عنها أحاديث كثيرة، وعلّمت الصحابة ومن جاء بعدهم.',
      en: 'Aishah narrated a great many hadith and taught the companions and the people who came after them.',
    },
    source: { ar: 'صحيح البخاري وصحيح مسلم، كتاب فضائل الصحابة (حديث عمرو بن العاص)؛ سير أعلام النبلاء للذهبي', en: 'Sahih al-Bukhari and Sahih Muslim, Book of the Virtues of the Companions (hadith of Amr ibn al-As); adh-Dhahabi, Siyar A‘lam an-Nubala’' },
  },
  {
    id: '1-142', level: 1, type: 'who', cat: 'companions',
    clues: {
      ar: ['في عام القحط طلب مني عمر أن أدعو الله بالمطر، فسقاهم الله.', 'كان صوتي عاليًا جدًا، فأمرني النبي ﷺ يوم حنين أن أنادي الصحابة ليرجعوا.', 'أنا عمّ النبي ﷺ، وابني عبد الله بن عباس.'],
      en: ['In a year of drought, Umar asked me to pray to Allah for rain, and Allah sent rain.', 'My voice was very loud, so on the day of Hunayn the Prophet ﷺ told me to call the companions back.', 'I am the Prophet’s ﷺ uncle, and my son is Abdullah ibn Abbas.'],
    },
    options: { ar: ['العباس بن عبد المطلب', 'حمزة بن عبد المطلب', 'أبو طالب', 'علي بن أبي طالب'], en: ['Al-Abbas ibn Abd al-Muttalib', 'Hamzah ibn Abd al-Muttalib', 'Abu Talib', 'Ali ibn Abi Talib'] },
    answer: 0,
    explain: {
      ar: 'قال عمر رضي الله عنه في دعاء الاستسقاء: «اللهم إنا نتوسل إليك بعم نبينا فاسقنا»، فنزل المطر.',
      en: 'When praying for rain, Umar said: “O Allah, we come to You through the dua of our Prophet’s uncle, so send us rain,” and the rain came.',
    },
    source: { ar: 'صحيح البخاري 1010؛ صحيح مسلم 1775', en: 'Sahih al-Bukhari 1010; Sahih Muslim 1775' },
  },
  {
    id: '1-143', level: 1, type: 'who', cat: 'companions',
    clues: {
      ar: ['قال النبي ﷺ: «نِعم الرجل عبد الله لو كان يصلي من الليل»، فصرت لا أنام من الليل إلا قليلًا.', 'يوم أحد أردت أن أقاتل، فردّني النبي ﷺ لأني كنت صغيرًا.', 'أبي عمر بن الخطاب.'],
      en: ['The Prophet ﷺ said: “What a good man Abdullah is, if only he prayed at night,” so after that I slept only a little at night.', 'At Uhud I wanted to fight, but the Prophet ﷺ sent me back because I was too young.', 'My father is Umar ibn al-Khattab.'],
    },
    options: { ar: ['عبد الله بن عمر', 'عبد الله بن عباس', 'عبد الله بن مسعود', 'أسامة بن زيد'], en: ['Abdullah ibn Umar', 'Abdullah ibn Abbas', 'Abdullah ibn Mas‘ud', 'Usamah ibn Zayd'] },
    answer: 0,
    explain: {
      ar: 'كان عبد الله بن عمر رضي الله عنهما شديد الحرص على اتباع سنة النبي ﷺ في كل شيء.',
      en: 'Abdullah ibn Umar was very keen to follow the Sunnah of the Prophet ﷺ in everything.',
    },
    source: { ar: 'صحيح البخاري، كتاب التهجد (فضل قيام الليل)؛ صحيح البخاري، كتاب الشهادات (بلوغ الصبيان)', en: 'Sahih al-Bukhari, Book of Night Prayer (virtue of praying at night); Sahih al-Bukhari, Book of Witnesses (the age of boys)' },
  },
  {
    id: '1-144', level: 1, type: 'who', cat: 'companions',
    clues: {
      ar: ['يوم أحد وقفت أمام النبي ﷺ أحميه، وكنت راميًا قويًا.', 'لما نزلت ﴿لَن تَنَالُوا الْبِرَّ حَتَّىٰ تُنفِقُوا مِمَّا تُحِبُّونَ﴾ تصدّقت بأحب بستان إليّ، بَيرُحاء.', 'زوجتي أم سليم، أم أنس بن مالك.'],
      en: ['At Uhud I stood in front of the Prophet ﷺ to protect him, and I was a strong archer.', 'When the verse “You will not reach righteousness until you spend from what you love” came down, I gave away my favourite garden, Bayruha’, in charity.', 'My wife was Umm Sulaym, the mother of Anas ibn Malik.'],
    },
    options: { ar: ['أبو طلحة الأنصاري', 'أبو أيوب الأنصاري', 'أبو هريرة', 'أبو بكر الصديق'], en: ['Abu Talhah al-Ansari', 'Abu Ayyub al-Ansari', 'Abu Hurayrah', 'Abu Bakr as-Siddiq'] },
    answer: 0,
    explain: {
      ar: 'كان أبو طلحة رضي الله عنه من أكثر الأنصار مالًا، فلما سمع الآية تصدّق بأحب أمواله إليه.',
      en: 'Abu Talhah was one of the richest of the Ansar. When he heard the verse, he gave away the thing he loved most.',
    },
    source: { ar: 'سورة آل عمران، الآية 92؛ صحيح البخاري 1461، صحيح مسلم 998؛ صحيح البخاري، كتاب المغازي (غزوة أحد)', en: 'Quran 3:92; Sahih al-Bukhari 1461; Sahih Muslim 998; Sahih al-Bukhari, Book of Military Expeditions (Battle of Uhud)' },
  },

  // ---------- Level 1 put in order ----------

  {
    id: '1-145', level: 1, type: 'order', cat: 'quran',
    q: { ar: 'رتّب هذه السور كما تأتي في المصحف، من الأولى إلى الأخيرة.', en: 'Put these surahs in the order they come in the Mushaf, first to last.' },
    items: { ar: ['الفاتحة', 'البقرة', 'آل عمران', 'النساء'], en: ['Al-Fatihah', 'Al-Baqarah', 'Al ‘Imran', 'An-Nisa’'] },
    explain: {
      ar: 'الفاتحة هي السورة الأولى، ثم البقرة الثانية، ثم آل عمران الثالثة، ثم النساء الرابعة.',
      en: 'Al-Fatihah is surah 1, Al-Baqarah is surah 2, Al ‘Imran is surah 3 and An-Nisa’ is surah 4.',
    },
    source: { ar: 'ترتيب سور المصحف الشريف', en: 'The order of surahs in the Mushaf' },
  },
  {
    id: '1-146', level: 1, type: 'order', cat: 'quran',
    q: { ar: 'رتّب هذه السور من آخر المصحف كما تأتي فيه، من الأولى إلى الأخيرة.', en: 'These surahs are at the end of the Mushaf. Put them in order, first to last.' },
    items: { ar: ['المسد', 'الإخلاص', 'الفلق', 'الناس'], en: ['Al-Masad', 'Al-Ikhlas', 'Al-Falaq', 'An-Nas'] },
    explain: {
      ar: 'المسد رقمها 111، والإخلاص 112، والفلق 113، والناس 114 وهي آخر سورة.',
      en: 'Al-Masad is surah 111, Al-Ikhlas is 112, Al-Falaq is 113, and An-Nas is 114, the very last surah.',
    },
    source: { ar: 'ترتيب سور المصحف الشريف', en: 'The order of surahs in the Mushaf' },
  },
  {
    id: '1-147', level: 1, type: 'order', cat: 'prophets',
    q: { ar: 'رتّب هؤلاء الأنبياء حسب زمانهم، من الأقدم إلى الأحدث.', en: 'Put these prophets in the order they lived, from the earliest to the latest.' },
    items: { ar: ['آدم', 'نوح', 'إبراهيم', 'موسى'], en: ['Adam', 'Nuh (Noah)', 'Ibrahim (Abraham)', 'Musa (Moses)'] },
    explain: {
      ar: 'في حديث الشفاعة يذهب الناس يوم القيامة إلى آدم، ثم نوح، ثم إبراهيم، ثم موسى، ثم عيسى، ثم إلى نبينا محمد ﷺ.',
      en: 'In the hadith of intercession, people on the Day of Judgement go to Adam, then Nuh, then Ibrahim, then Musa, then Isa, and finally to our Prophet Muhammad ﷺ.',
    },
    source: { ar: 'صحيح البخاري 4712، صحيح مسلم 194', en: 'Sahih al-Bukhari 4712; Sahih Muslim 194' },
  },
  {
    id: '1-148', level: 1, type: 'order', cat: 'prophets',
    q: { ar: 'رتّب قصة نوح عليه السلام، من البداية إلى النهاية.', en: 'Put the story of Prophet Nuh (Noah) in order, from beginning to end.' },
    items: {
      ar: ['يدعو قومه إلى الله', 'يبني السفينة', 'يأتي الطوفان', 'ينزل من السفينة بسلام'],
      en: ['He calls his people to Allah', 'He builds the ark', 'The great flood comes', 'He comes down from the ark in peace'],
    },
    explain: {
      ar: 'دعا نوح قومه زمنًا طويلًا، ثم أمره الله ببناء السفينة، ثم جاء الطوفان، ثم قيل له: ﴿اهْبِطْ بِسَلَامٍ مِّنَّا﴾.',
      en: 'Nuh called his people for a long time, then Allah told him to build the ark, then the flood came, and then he was told: “Go down in peace from Us.”',
    },
    source: { ar: 'سورة هود، الآيات 25–48', en: 'Quran 11:25–48' },
  },
  {
    id: '1-149', level: 1, type: 'order', cat: 'seerah',
    q: { ar: 'رتّب هذه الأحداث من حياة النبي ﷺ، من الأول إلى الأخير.', en: 'Put these events in the Prophet’s ﷺ life in order, first to last.' },
    items: {
      ar: ['وُلد في مكة', 'نزل عليه الوحي في غار حراء', 'هاجر إلى المدينة', 'فتح مكة'],
      en: ['He is born in Makkah', 'The revelation comes in the Cave of Hira', 'He makes Hijrah to Madinah', 'He conquers Makkah'],
    },
    explain: {
      ar: 'وُلد النبي ﷺ في مكة، ونزل عليه الوحي وعمره أربعون، ثم هاجر إلى المدينة بعد ثلاث عشرة سنة، ثم فتح مكة في السنة الثامنة للهجرة.',
      en: 'The Prophet ﷺ was born in Makkah, received the revelation at forty, made Hijrah to Madinah thirteen years later, and then conquered Makkah in the 8th year after the Hijrah.',
    },
    source: { ar: 'السيرة النبوية لابن هشام؛ الرحيق المختوم', en: 'Ibn Hisham, as-Sirah an-Nabawiyyah; ar-Raheeq al-Makhtum' },
  },
  {
    id: '1-150', level: 1, type: 'order', cat: 'seerah',
    q: { ar: 'رتّب هذه الغزوات من الأولى إلى الأخيرة.', en: 'Put these battles in order, from the first to the last.' },
    items: {
      ar: ['غزوة بدر', 'غزوة أحد', 'غزوة الخندق', 'فتح مكة'],
      en: ['The Battle of Badr', 'The Battle of Uhud', 'The Battle of the Trench (al-Khandaq)', 'The conquest of Makkah'],
    },
    explain: {
      ar: 'كانت بدر في السنة الثانية للهجرة، وأحد في الثالثة، والخندق في الخامسة، وفتح مكة في الثامنة.',
      en: 'Badr was in the 2nd year after the Hijrah, Uhud in the 3rd, the Trench in the 5th, and the conquest of Makkah in the 8th.',
    },
    source: { ar: 'السيرة النبوية لابن هشام؛ الرحيق المختوم', en: 'Ibn Hisham, as-Sirah an-Nabawiyyah; ar-Raheeq al-Makhtum' },
  },
);
