// More Level 3 questions (adults): aqeedah, worship, fiqh (Hanbali), adab. Same format as questions.js.
QUESTIONS.push(
  // ---------------------------------------------------------------------
  // MCQ
  // ---------------------------------------------------------------------
  {
    id: '3-151', level: 3, type: 'mcq', cat: 'fiqh',
    q: { ar: 'كم عدد نواقض الوضوء كما عدّها متن «دليل الطالب» في الفقه الحنبلي؟', en: 'How many nullifiers of wudu are listed in the Hanbali text “Dalil at-Talib”?' },
    options: { ar: ['ثمانية', 'ستة', 'عشرة', 'خمسة'], en: ['Eight', 'Six', 'Ten', 'Five'] },
    answer: 0,
    explain: {
      ar: 'هي: الخارج من السبيلين، وخروج النجاسة الفاحشة من بقية البدن، وزوال العقل، ومسّ الفرج باليد بلا حائل، ومسّ المرأة بشهوة، وتغسيل الميت، وأكل لحم الإبل، والردة. ومن لطائفها أن الردة تنقض الوضوء كما تُحبط العمل: ﴿لَئِنْ أَشْرَكْتَ لَيَحْبَطَنَّ عَمَلُكَ﴾.',
      en: 'They are: anything leaving the two passages, a large amount of impurity leaving the rest of the body, loss of consciousness, touching the private part with the hand without a barrier, touching a woman with desire, washing a dead body, eating camel meat, and apostasy. Apostasy breaks wudu just as it wipes out deeds: “If you associate partners with Allah, your deeds will surely be nullified.”',
    },
    source: { ar: 'دليل الطالب (مرعي الكرمي)، باب نواقض الوضوء؛ سورة الزمر، الآية 65', en: 'Dalil at-Talib (Mar‘i al-Karmi), chapter on the nullifiers of wudu; Quran 39:65' },
  },
  {
    id: '3-152', level: 3, type: 'mcq', cat: 'fiqh',
    q: { ar: 'متى يبدأ حساب مدة المسح على الخفين في المعتمد عند الحنابلة؟', en: 'In the relied-upon Hanbali position, when does the time limit for wiping over khuffs start?' },
    options: {
      ar: ['من أول حدث بعد لبسهما', 'من وقت لبسهما', 'من أول مسح بعد الحدث', 'من دخول وقت الصلاة التالية'],
      en: ['From the first time wudu breaks after putting them on', 'From the moment you put them on', 'From the first wipe after wudu breaks', 'From the start of the next prayer time'],
    },
    answer: 0,
    explain: {
      ar: 'فمن توضأ لصلاة الفجر ولبس خفيه ثم أحدث الساعة العاشرة، مسح إن كان مقيمًا إلى العاشرة من الغد. وفي رواية أخرى عن الإمام أحمد أن المدة تبدأ من أول مسح، واختارها بعض المحققين.',
      en: 'So if someone makes wudu for Fajr, puts on his khuffs and his wudu breaks at 10 am, a resident may wipe until 10 am the next day. Another narration from Imam Ahmad starts the count from the first wipe, and some later scholars preferred it.',
    },
    source: { ar: 'زاد المستقنع، باب المسح على الخفين؛ صحيح مسلم 276', en: 'Zad al-Mustaqni‘, chapter on wiping over khuffs; Sahih Muslim 276' },
  },
  {
    id: '3-153', level: 3, type: 'mcq', cat: 'fiqh',
    q: { ar: 'ما حكم الصلاة على النبي ﷺ في التشهد الأخير عند الحنابلة؟', en: 'In the Hanbali madhab, what is the ruling on sending salah upon the Prophet ﷺ in the final tashahhud?' },
    options: {
      ar: ['ركن لا تصح الصلاة بدونه', 'واجب يُجبر بسجود السهو', 'سنة مؤكدة', 'مستحب فقط'],
      en: ['A pillar (rukn): the prayer is invalid without it', 'A wajib, made up by sujud as-sahw if forgotten', 'A confirmed sunnah', 'Merely recommended'],
    },
    answer: 0,
    explain: {
      ar: 'عدّها صاحب «زاد المستقنع» من أركان الصلاة الأربعة عشر، لأمر النبي ﷺ: «قولوا: اللهم صلِّ على محمد...». والمجزئ منها عندهم: «اللهم صلِّ على محمد»، وما زاد إلى آخر الصلاة الإبراهيمية فسنة.',
      en: 'The author of Zad al-Mustaqni‘ counts it among the fourteen pillars of prayer, because the Prophet ﷺ commanded: “Say: O Allah, send salah upon Muhammad…”. The minimum is “Allahumma salli ‘ala Muhammad”; the rest of the Ibrahimi salah is sunnah.',
    },
    source: { ar: 'زاد المستقنع والروض المربع، باب صفة الصلاة (أركان الصلاة)؛ صحيح البخاري 3370، صحيح مسلم 406', en: 'Zad al-Mustaqni‘ and ar-Rawd al-Murbi‘, description of the prayer (its pillars); Sahih al-Bukhari 3370; Sahih Muslim 406' },
  },
  {
    id: '3-154', level: 3, type: 'mcq', cat: 'fiqh',
    q: { ar: 'سجود السهو قبل السلام عند الحنابلة، إلا في حالة واحدة يُستحب فيها بعده. ما هي؟', en: 'In the Hanbali madhab, sujud as-sahw is done before the salam, except in one case where it is preferably done after. Which case?' },
    options: {
      ar: ['إذا سلّم قبل إتمام صلاته', 'إذا زاد ركعة', 'إذا نسي التشهد الأول', 'إذا نسي تسبيح الركوع'],
      en: ['When he gave salam before completing the prayer', 'When he added an extra rak‘ah', 'When he forgot the first tashahhud', 'When he forgot the tasbih of ruku‘'],
    },
    answer: 0,
    explain: {
      ar: 'كما في حديث ذي اليدين: سلّم النبي ﷺ من ركعتين، فلما ذُكّر أتمّ صلاته ثم سجد للسهو بعد السلام. وموضع السجود قبل السلام أو بعده على الاستحباب، فلو عكس صحّت صلاته.',
      en: 'As in the hadith of Dhul-Yadayn: the Prophet ﷺ gave salam after two rak‘ahs, completed the prayer when reminded, then prostrated for forgetfulness after the salam. The placement is only a recommendation: doing it the other way still gives a valid prayer.',
    },
    source: { ar: 'زاد المستقنع، باب سجود السهو؛ صحيح البخاري 1229، صحيح مسلم 573', en: 'Zad al-Mustaqni‘, chapter on sujud as-sahw; Sahih al-Bukhari 1229; Sahih Muslim 573' },
  },
  {
    id: '3-155', level: 3, type: 'mcq', cat: 'fiqh',
    q: { ar: 'ما حكم صلاة العيدين في المذهب الحنبلي؟', en: 'In the Hanbali madhab, what is the ruling on the two Eid prayers?' },
    options: {
      ar: ['فرض كفاية', 'فرض عين على كل مكلف', 'سنة مؤكدة', 'مستحبة فقط'],
      en: ['Fard kifayah (a communal obligation)', 'Fard ‘ayn (obligatory on every individual)', 'A confirmed sunnah', 'Merely recommended'],
    },
    answer: 0,
    explain: {
      ar: 'لقوله تعالى: ﴿فَصَلِّ لِرَبِّكَ وَانْحَرْ﴾، ومداومة النبي ﷺ عليها. ومن شدة تأكيدها عندهم أن أهل البلد لو تركوها قاتلهم الإمام.',
      en: 'Based on “So pray to your Lord and sacrifice” and the Prophet’s ﷺ constant practice. It is so emphasised in the madhab that if the people of a town abandon it, the ruler fights them over it.',
    },
    source: { ar: 'زاد المستقنع، باب صلاة العيدين؛ سورة الكوثر، الآية 2', en: 'Zad al-Mustaqni‘, chapter on the Eid prayers; Quran 108:2' },
  },
  {
    id: '3-156', level: 3, type: 'mcq', cat: 'fiqh',
    q: { ar: 'ما أقل مسافة سفر يُشرع فيها قصر الصلاة عند الحنابلة؟', en: 'In the Hanbali madhab, what is the minimum travel distance for shortening the prayer?' },
    options: {
      ar: ['أربعة بُرُد (ستة عشر فرسخًا، نحو ٨٠ كم)', 'مسيرة يوم واحد (نحو ٢٥ كم)', 'مسيرة ثلاثة أيام (أكثر من ١٢٠ كم)', 'لا حد لها، فكل ما يُسمّى سفرًا عرفًا'],
      en: ['Four burud (16 farsakh, about 80 km)', 'One day’s march (about 25 km)', 'Three days’ march (over 120 km)', 'No fixed limit: whatever custom calls travel'],
    },
    answer: 0,
    explain: {
      ar: 'كان ابن عمر وابن عباس رضي الله عنهم يقصران ويفطران في أربعة برد. والقصر عند الحنابلة سنة لا واجب، ويُشترط أن يكون السفر مباحًا، فلا يترخص من سافر لمعصية.',
      en: 'Ibn Umar and Ibn Abbas used to shorten the prayer and break the fast over four burud. For Hanbalis, shortening is sunnah, not obligatory, and the journey must be permissible: someone travelling for a sinful purpose does not get the concession.',
    },
    source: { ar: 'زاد المستقنع، باب صلاة أهل الأعذار؛ صحيح البخاري، كتاب تقصير الصلاة، باب في كم يقصر الصلاة', en: 'Zad al-Mustaqni‘, chapter on the prayer of those with excuses; Sahih al-Bukhari, Book of Shortening the Prayer, chapter “Over what distance is the prayer shortened”' },
  },
  {
    id: '3-157', level: 3, type: 'mcq', cat: 'fiqh',
    q: { ar: 'السنة ذبح العقيقة يوم السابع. فإن فات، فمتى تُستحب عند الحنابلة؟', en: 'The Sunnah is to slaughter the aqiqah on the seventh day. If that is missed, when is it recommended in the Hanbali madhab?' },
    options: {
      ar: ['في اليوم الرابع عشر، فإن فات ففي الحادي والعشرين', 'في اليوم الأربعين', 'في اليوم العاشر، فإن فات ففي العشرين', 'في أي يوم، ولا يُستحب يوم بعينه'],
      en: ['On the 14th day, and if that is missed, the 21st', 'On the 40th day', 'On the 10th day, and if that is missed, the 20th', 'On any day: no day is preferred'],
    },
    answer: 0,
    explain: {
      ar: 'يُذبح عن الغلام شاتان وعن الجارية شاة، لحديث: «كل غلام رهينة بعقيقته، تُذبح عنه يوم سابعه، ويُحلق ويُسمّى». ومن سننها عند الحنابلة ألا يُكسر عظمها، بل تُفصل أعضاؤها.',
      en: 'Two sheep for a boy and one for a girl, based on the hadith: “Every child is held in pledge by his aqiqah, slaughtered for him on his seventh day, and his head is shaved and he is named.” Hanbalis also recommend not breaking its bones, separating the joints instead.',
    },
    source: { ar: 'زاد المستقنع، باب الهدي والأضحية (فصل العقيقة)؛ سنن أبي داود وجامع الترمذي (حديث سمرة، صحيح)', en: 'Zad al-Mustaqni‘, chapter on sacrificial animals (section on aqiqah); Sunan Abi Dawud and Jami‘ at-Tirmidhi (hadith of Samurah, graded sahih)' },
  },
  {
    id: '3-158', level: 3, type: 'mcq', cat: 'fiqh',
    q: { ar: 'ما أقل سنّ للإبل تُجزئ في الأضحية عند الحنابلة؟', en: 'In the Hanbali madhab, what is the minimum age of a camel for the udhiyah (Eid sacrifice)?' },
    options: { ar: ['خمس سنين كاملة', 'سنتان', 'ثلاث سنين', 'سنة واحدة'], en: ['Five full years', 'Two years', 'Three years', 'One year'] },
    answer: 0,
    explain: {
      ar: 'يُجزئ الجذع من الضأن (ستة أشهر)، والثنيّ مما سواه: فثنيّ الإبل ما أتمّ خمس سنين، والبقر سنتين، والمعز سنة. وتُجزئ البدنة أو البقرة عن سبعة.',
      en: 'A six-month-old sheep (jadha‘) is accepted; for other animals a thaniy is needed: a camel of five full years, a cow of two and a goat of one. A camel or a cow can be shared by seven people.',
    },
    source: { ar: 'زاد المستقنع، باب الهدي والأضحية؛ صحيح مسلم 1963، 1318', en: 'Zad al-Mustaqni‘, chapter on sacrificial animals; Sahih Muslim 1963, 1318' },
  },
  {
    id: '3-159', level: 3, type: 'mcq', cat: 'worship',
    q: { ar: 'كم عدد السنن الرواتب المؤكدة مع الفرائض في المذهب الحنبلي؟', en: 'In the Hanbali madhab, how many confirmed sunnah rak‘ahs (rawatib) accompany the obligatory prayers?' },
    options: { ar: ['عشر ركعات', 'اثنتا عشرة ركعة', 'ثماني ركعات', 'أربع عشرة ركعة'], en: ['Ten', 'Twelve', 'Eight', 'Fourteen'] },
    answer: 0,
    explain: {
      ar: 'ركعتان قبل الظهر وركعتان بعدها، وركعتان بعد المغرب، وركعتان بعد العشاء، وركعتان قبل الفجر، لحديث ابن عمر: «حفظت من النبي ﷺ عشر ركعات». وحديث أم حبيبة في الاثنتي عشرة فيه أربع قبل الظهر، وهي مستحبة أيضًا.',
      en: 'Two before and two after Dhuhr, two after Maghrib, two after Isha and two before Fajr, from Ibn Umar: “I memorised ten rak‘ahs from the Prophet ﷺ.” Umm Habibah’s hadith of twelve has four before Dhuhr, which are also recommended.',
    },
    source: { ar: 'زاد المستقنع، باب صلاة التطوع؛ صحيح البخاري 1180؛ صحيح مسلم 728؛ جامع الترمذي، أبواب الصلاة (حديث أم حبيبة)', en: 'Zad al-Mustaqni‘, chapter on voluntary prayer; Sahih al-Bukhari 1180; Sahih Muslim 728; Jami‘ at-Tirmidhi, chapters on prayer (hadith of Umm Habibah)' },
  },
  {
    id: '3-160', level: 3, type: 'mcq', cat: 'worship',
    q: { ar: 'بأي حديث ختم الإمام البخاري صحيحه؟', en: 'With which hadith did Imam al-Bukhari end his Sahih?' },
    options: {
      ar: ['«كلمتان خفيفتان على اللسان، ثقيلتان في الميزان: سبحان الله وبحمده، سبحان الله العظيم»', '«إنما الأعمال بالنيات»', '«من قال سبحان الله وبحمده في يوم مائة مرة حُطّت خطاياه»', '«أحب الكلام إلى الله أربع: سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر»'],
      en: ['“Two words light on the tongue, heavy on the Scale: Subhan Allahi wa bihamdihi, Subhan Allahil-‘Adhim”', '“Actions are only by intentions”', '“Whoever says Subhan Allahi wa bihamdihi a hundred times a day, his sins are wiped away”', '“The most beloved words to Allah are four: Subhan Allah, Alhamdulillah, La ilaha illallah, Allahu Akbar”'],
    },
    answer: 0,
    explain: {
      ar: 'افتتح البخاري صحيحه بحديث النية وختمه بحديث الميزان، فنبّه العلماء إلى أن البداية بإخلاص العمل والنهاية بوزنه يوم القيامة.',
      en: 'Al-Bukhari opened his Sahih with the hadith on intention and closed it with the hadith on the Scale, which scholars saw as a reminder: deeds begin with sincerity and end with being weighed on the Day of Judgement.',
    },
    source: { ar: 'صحيح البخاري 7563، 1؛ فتح الباري (ابن حجر)، كتاب التوحيد', en: 'Sahih al-Bukhari 7563 and 1; Fath al-Bari (Ibn Hajar), Book of Tawhid' },
  },
  {
    id: '3-161', level: 3, type: 'mcq', cat: 'worship',
    q: { ar: 'ماذا سمّى النبي ﷺ دعاء: «اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك...»؟', en: 'What did the Prophet ﷺ call the dua “Allahumma anta Rabbi, la ilaha illa ant, khalaqtani wa ana ‘abduk…”?' },
    options: { ar: ['سيد الاستغفار', 'دعاء الاستفتاح', 'كفارة المجلس', 'دعاء الكرب'], en: ['Sayyid al-Istighfar (the master of seeking forgiveness)', 'The opening dua of prayer', 'The expiation of the gathering', 'The dua of distress'] },
    answer: 0,
    explain: {
      ar: 'قال ﷺ: «من قالها من النهار موقنًا بها فمات من يومه قبل أن يمسي فهو من أهل الجنة، ومن قالها من الليل وهو موقن بها فمات قبل أن يصبح فهو من أهل الجنة».',
      en: 'He ﷺ said that whoever says it during the day with firm belief and dies before evening is among the people of Paradise, and whoever says it at night with firm belief and dies before morning is among the people of Paradise.',
    },
    source: { ar: 'صحيح البخاري 6306', en: 'Sahih al-Bukhari 6306' },
  },
  {
    id: '3-162', level: 3, type: 'mcq', cat: 'worship',
    q: { ar: 'قال النبي ﷺ: «صلاة الأوابين حين ترمض الفِصال». أي صلاة يقصد؟', en: 'The Prophet ﷺ said: “The prayer of the awwabin (those who constantly turn back to Allah) is when the young camels feel the heat.” Which prayer did he mean?' },
    options: { ar: ['صلاة الضحى', 'قيام الليل', 'ست ركعات بعد المغرب', 'سنة العصر'], en: ['The Duha prayer', 'The night prayer (qiyam)', 'Six rak‘ahs after Maghrib', 'The sunnah before Asr'] },
    answer: 0,
    explain: {
      ar: 'أي حين يشتد حرّ الرمل فتحترق أخفاف صغار الإبل، وهو أفضل وقت للضحى. ومن فضلها أن ركعتين منها تُجزئان عن الصدقة الواجبة على كل مفصل من مفاصل الإنسان.',
      en: 'It means when the sand grows hot enough to burn the young camels’ feet: the best time for Duha. Two rak‘ahs of Duha also stand in for the charity owed every day for each joint of the body.',
    },
    source: { ar: 'صحيح مسلم 748، 720', en: 'Sahih Muslim 748, 720' },
  },
  {
    id: '3-163', level: 3, type: 'mcq', cat: 'worship',
    q: { ar: 'من توضأ فأحسن الوضوء ثم قال: «أشهد أن لا إله إلا الله... وأن محمدًا عبده ورسوله»، فما جزاؤه في الحديث؟', en: 'Whoever makes wudu well and then says “Ashhadu an la ilaha illallah… wa anna Muhammadan ‘abduhu wa rasuluh” — what is his reward in the hadith?' },
    options: {
      ar: ['تُفتح له أبواب الجنة الثمانية يدخل من أيها شاء', 'تُقبل صلاته أربعين يومًا', 'يستغفر له سبعون ألف ملك', 'تُغفر له ذنوب سنة ماضية وسنة باقية'],
      en: ['All eight gates of Paradise are opened for him, to enter by whichever he wishes', 'His prayers are accepted for forty days', 'Seventy thousand angels seek forgiveness for him', 'His sins of the past year and the coming year are forgiven'],
    },
    answer: 0,
    explain: {
      ar: 'روى هذا الحديثَ عمرُ بن الخطاب رضي الله عنه، وزاد الترمذي في روايته: «اللهم اجعلني من التوابين واجعلني من المتطهرين».',
      en: 'This hadith is narrated from Umar ibn al-Khattab. At-Tirmidhi’s version adds: “O Allah, make me among those who repent often and make me among those who purify themselves.”',
    },
    source: { ar: 'صحيح مسلم 234؛ جامع الترمذي، أبواب الطهارة', en: 'Sahih Muslim 234; Jami‘ at-Tirmidhi, chapters on purification' },
  },
  {
    id: '3-164', level: 3, type: 'mcq', cat: 'worship',
    q: { ar: 'كم عدد سجدات التلاوة في القرآن عند الحنابلة؟', en: 'In the Hanbali madhab, how many prostrations of recitation (sujud at-tilawah) are there in the Quran?' },
    options: { ar: ['أربع عشرة سجدة', 'خمس عشرة سجدة', 'إحدى عشرة سجدة', 'عشر سجدات'], en: ['Fourteen', 'Fifteen', 'Eleven', 'Ten'] },
    answer: 0,
    explain: {
      ar: 'منها سجدتان في سورة الحج. أما سجدة سورة ص فهي عندهم سجدة شكر لا تلاوة، فيسجدها خارج الصلاة. وقال ابن عباس: «ص ليست من عزائم السجود، وقد رأيت النبي ﷺ يسجد فيها».',
      en: 'Two of them are in Surat al-Hajj. The prostration in Surah Sad is, for Hanbalis, a prostration of thanks rather than of recitation, so it is done outside the prayer. Ibn Abbas said: “Sad is not one of the emphasised prostrations, but I saw the Prophet ﷺ prostrate in it.”',
    },
    source: { ar: 'زاد المستقنع، باب صلاة التطوع (سجود التلاوة)؛ صحيح البخاري، أبواب سجود القرآن', en: 'Zad al-Mustaqni‘, chapter on voluntary prayer (prostration of recitation); Sahih al-Bukhari, chapters on the prostrations of the Quran' },
  },
  {
    id: '3-165', level: 3, type: 'mcq', cat: 'aqeedah',
    q: { ar: 'كم عدد شروط «لا إله إلا الله» كما يعدّها العلماء، ومنهم حافظ الحكمي في منظومته «سلّم الوصول»؟', en: 'How many conditions of “La ilaha illallah” do scholars list, as in Hafiz al-Hakami’s poem “Sullam al-Wusul”?' },
    options: { ar: ['سبعة', 'ثلاثة', 'خمسة', 'عشرة'], en: ['Seven', 'Three', 'Five', 'Ten'] },
    answer: 0,
    explain: {
      ar: 'هي: العلم، واليقين، والقبول، والانقياد، والصدق، والإخلاص، والمحبة. وقيل لوهب بن منبه: أليس لا إله إلا الله مفتاح الجنة؟ قال: بلى، ولكن ليس مفتاح إلا له أسنان.',
      en: 'They are knowledge, certainty, acceptance, submission, truthfulness, sincerity and love. Wahb ibn Munabbih was asked whether La ilaha illallah is the key to Paradise; he said yes, but every key has teeth.',
    },
    source: { ar: 'سلّم الوصول ومعارج القبول (حافظ الحكمي)؛ صحيح البخاري، كتاب الجنائز (قول وهب بن منبه)', en: 'Sullam al-Wusul and Ma‘arij al-Qabul (Hafiz al-Hakami); Sahih al-Bukhari, Book of Funerals (saying of Wahb ibn Munabbih)' },
  },
  {
    id: '3-166', level: 3, type: 'mcq', cat: 'aqeedah',
    q: { ar: 'شبّه ابن القيم القلب في سيره إلى الله بالطائر: الخوف والرجاء جناحاه. فما رأسه؟', en: 'Ibn al-Qayyim compared the heart travelling to Allah to a bird whose two wings are fear and hope. What is its head?' },
    options: { ar: ['المحبة', 'العلم', 'التوكل', 'الصبر'], en: ['Love', 'Knowledge', 'Reliance (tawakkul)', 'Patience'] },
    answer: 0,
    explain: {
      ar: 'قال: فمتى سلم الرأس والجناحان فالطائر جيد الطيران، ومتى قُطع الرأس مات الطائر، ومتى فُقد الجناحان فهو عرضة لكل صائد وكاسر.',
      en: 'He said: when the head and both wings are sound, the bird flies well; when the head is cut off, the bird dies; and when it loses its wings, it is easy prey for every hunter.',
    },
    source: { ar: 'مدارج السالكين (ابن القيم)', en: 'Madarij as-Salikin (Ibn al-Qayyim)' },
  },
  {
    id: '3-167', level: 3, type: 'mcq', cat: 'aqeedah',
    q: { ar: 'أين يقتل عيسى عليه السلام الدجالَ كما في حديث النواس بن سمعان؟', en: 'According to the hadith of an-Nawwas ibn Sam‘an, where will Isa (Jesus) kill the Dajjal?' },
    options: { ar: ['عند باب لُدّ', 'عند المنارة البيضاء شرقي دمشق', 'على أبواب المدينة', 'عند جبل الطور'], en: ['At the gate of Ludd', 'At the white minaret east of Damascus', 'At the gates of Madinah', 'At Mount Sinai'] },
    answer: 0,
    explain: {
      ar: 'ينزل عيسى عند المنارة البيضاء شرقي دمشق، ثم يطلب الدجال حتى يدركه بباب لُدّ فيقتله. ولُدّ بلدة معروفة في فلسطين قرب الرملة.',
      en: 'Isa descends at the white minaret east of Damascus, then pursues the Dajjal until he catches him at the gate of Ludd and kills him. Ludd (Lod) is a town in Palestine near Ramla.',
    },
    source: { ar: 'صحيح مسلم 2937', en: 'Sahih Muslim 2937' },
  },
  {
    id: '3-168', level: 3, type: 'mcq', cat: 'aqeedah',
    q: { ar: 'كم ملكًا يدخل البيت المعمور كل يوم كما أخبر النبي ﷺ في حديث المعراج؟', en: 'How many angels enter al-Bayt al-Ma‘mur every day, as the Prophet ﷺ described in the hadith of the Mi‘raj?' },
    options: { ar: ['سبعون ألفًا لا يعودون إليه', 'ألف ملك يعودون كل يوم', 'ثلاثمائة وستون ملكًا', 'مائة ألف كل ليلة جمعة'], en: ['Seventy thousand, who never return to it', 'One thousand, who return every day', 'Three hundred and sixty', 'One hundred thousand every Friday night'] },
    answer: 0,
    explain: {
      ar: 'البيت المعمور في السماء السابعة، ورأى النبي ﷺ إبراهيم عليه السلام مسندًا ظهره إليه، وقد أقسم الله به: ﴿وَالْبَيْتِ الْمَعْمُورِ﴾.',
      en: 'Al-Bayt al-Ma‘mur is in the seventh heaven, and the Prophet ﷺ saw Ibrahim leaning his back against it. Allah swears by it: “By the much-frequented House.”',
    },
    source: { ar: 'صحيح البخاري 3207؛ صحيح مسلم 162؛ سورة الطور، الآية 4', en: 'Sahih al-Bukhari 3207; Sahih Muslim 162; Quran 52:4' },
  },
  {
    id: '3-169', level: 3, type: 'mcq', cat: 'aqeedah',
    q: { ar: 'سُئل أحد الأئمة عن قوله تعالى: ﴿الرَّحْمَٰنُ عَلَى الْعَرْشِ اسْتَوَىٰ﴾ فقال: «الاستواء معلوم، والكيف مجهول، والإيمان به واجب، والسؤال عنه بدعة». من هو؟', en: 'An imam was asked about “The Most Merciful rose over the Throne” and answered: “The rising is known, the how is unknown, believing in it is obligatory and asking about it is an innovation.” Who was he?' },
    options: { ar: ['مالك بن أنس', 'أحمد بن حنبل', 'محمد بن إدريس الشافعي', 'سفيان الثوري'], en: ['Malik ibn Anas', 'Ahmad ibn Hanbal', 'Muhammad ibn Idris ash-Shafi‘i', 'Sufyan ath-Thawri'] },
    answer: 0,
    explain: {
      ar: 'تصبّب الإمام مالك عرقًا حين سُئل، ثم قال كلمته وأمر بإخراج السائل. وصارت قاعدة لأهل السنة في جميع الصفات: إثبات المعنى وتفويض الكيفية.',
      en: 'Imam Malik broke into a sweat when asked, gave this answer and had the questioner sent out. It became a rule for Ahl as-Sunnah in all of Allah’s attributes: affirm the meaning, and leave the “how” to Allah.',
    },
    source: { ar: 'سورة طه، الآية 5؛ الأسماء والصفات (البيهقي)؛ شرح أصول اعتقاد أهل السنة (اللالكائي)', en: 'Quran 20:5; al-Asma’ was-Sifat (al-Bayhaqi); Sharh Usul I‘tiqad Ahl as-Sunnah (al-Lalaka’i)' },
  },
  {
    id: '3-170', level: 3, type: 'mcq', cat: 'aqeedah',
    q: { ar: 'كتب الله مقادير الخلائق قبل أن يخلق السماوات والأرض بكم سنة؟', en: 'How long before creating the heavens and the earth did Allah write the decrees of all creation?' },
    options: { ar: ['بخمسين ألف سنة', 'بألف سنة', 'بسبعين ألف سنة', 'بمائة ألف سنة'], en: ['Fifty thousand years', 'One thousand years', 'Seventy thousand years', 'One hundred thousand years'] },
    answer: 0,
    explain: {
      ar: 'قال النبي ﷺ: «كتب الله مقادير الخلائق قبل أن يخلق السماوات والأرض بخمسين ألف سنة، وعرشه على الماء». والكتابة إحدى مراتب القدر الأربع.',
      en: 'The Prophet ﷺ said: “Allah wrote the decrees of creation fifty thousand years before He created the heavens and the earth, and His Throne was over the water.” Writing is one of the four levels of belief in qadar.',
    },
    source: { ar: 'صحيح مسلم 2653', en: 'Sahih Muslim 2653' },
  },
  {
    id: '3-171', level: 3, type: 'mcq', cat: 'adab',
    q: { ar: 'في حديث أم كلثوم بنت عقبة، في أي ثلاثة مواضع رُخّص في قول خلاف الواقع؟', en: 'In the hadith of Umm Kulthum bint ‘Uqbah, in which three situations was a concession given for saying something untrue?' },
    options: {
      ar: ['الحرب، والإصلاح بين الناس، وحديث الزوجين أحدهما للآخر', 'الحرب، والتجارة، وحديث الزوجين', 'الإصلاح بين الناس، والمزاح، وحديث الزوجين', 'الحرب، والمزاح، وحفظ المال'],
      en: ['War, reconciling between people, and what spouses say to each other', 'War, trade, and what spouses say to each other', 'Reconciling between people, joking, and what spouses say to each other', 'War, joking, and protecting one’s wealth'],
    },
    answer: 0,
    explain: {
      ar: 'ولم يُرخّص في الكذب للإضحاك، بل قال النبي ﷺ: «ويل للذي يحدّث فيكذب ليُضحك به القوم، ويل له، ويل له».',
      en: 'There is no concession for lying to make people laugh: the Prophet ﷺ said, “Woe to the one who speaks and lies to make people laugh. Woe to him, woe to him.”',
    },
    source: { ar: 'صحيح مسلم 2605؛ سنن أبي داود، كتاب الأدب (حديث بهز بن حكيم)', en: 'Sahih Muslim 2605; Sunan Abi Dawud, Book of Manners (hadith of Bahz ibn Hakim)' },
  },
  {
    id: '3-172', level: 3, type: 'mcq', cat: 'adab',
    q: { ar: 'من مؤلف كتاب «الآداب الشرعية والمنح المرعية»، أحد أوسع كتب الآداب عند الحنابلة؟', en: 'Who wrote “al-Adab ash-Shar‘iyyah wal-Minah al-Mar‘iyyah”, one of the largest Hanbali books on manners?' },
    options: { ar: ['شمس الدين ابن مفلح', 'ابن الجوزي', 'ابن رجب الحنبلي', 'السفاريني'], en: ['Shams ad-Din Ibn Muflih', 'Ibn al-Jawzi', 'Ibn Rajab al-Hanbali', 'As-Saffarini'] },
    answer: 0,
    explain: {
      ar: 'ابن مفلح (ت 763 هـ) تلميذ شيخ الإسلام ابن تيمية، وكتابه «الفروع» من أدق الكتب في نقل المذهب. أما السفاريني فشرح منظومة ابن عبد القوي في الآداب في «غذاء الألباب».',
      en: 'Ibn Muflih (d. 763 AH) was a student of Ibn Taymiyyah, and his “al-Furu‘” is one of the most precise records of the madhab. As-Saffarini wrote a different adab work, “Ghidha’ al-Albab”, a commentary on Ibn ‘Abd al-Qawi’s poem on manners.',
    },
    source: { ar: 'الآداب الشرعية (ابن مفلح)؛ الدرر الكامنة (ابن حجر)، ترجمة ابن مفلح', en: 'Al-Adab ash-Shar‘iyyah (Ibn Muflih); ad-Durar al-Kaminah (Ibn Hajar), biography of Ibn Muflih' },
  },
  {
    id: '3-173', level: 3, type: 'mcq', cat: 'adab',
    q: { ar: 'في أي سورة قوله تعالى: ﴿سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ﴾ الذي يقوله المسافر إذا ركب؟', en: 'Which surah contains “Glory be to the One who has subjected this to us, for we could never have done it ourselves”, said by a traveller when he mounts his ride?' },
    options: { ar: ['الزخرف', 'هود', 'المؤمنون', 'يس'], en: ['Az-Zukhruf', 'Hud', 'Al-Mu’minun', 'Ya-Sin'] },
    answer: 0,
    explain: {
      ar: 'كان النبي ﷺ إذا استوى على بعيره خارجًا إلى سفر كبّر ثلاثًا ثم قال هذه الآية، ثم: «اللهم إنا نسألك في سفرنا هذا البر والتقوى...». أما ﴿بِسْمِ اللَّهِ مَجْرَاهَا وَمُرْسَاهَا﴾ ففي سورة هود.',
      en: 'When the Prophet ﷺ mounted his camel to travel, he said Allahu Akbar three times, recited this verse, then said: “O Allah, we ask You in this journey of ours for righteousness and piety…”. “In the name of Allah is its sailing and its anchoring” is a different verse, in Surah Hud.',
    },
    source: { ar: 'سورة الزخرف، الآية 13؛ صحيح مسلم 1342؛ سورة هود، الآية 41', en: 'Quran 43:13; Sahih Muslim 1342; Quran 11:41' },
  },
  {
    id: '3-174', level: 3, type: 'mcq', cat: 'adab',
    q: { ar: 'ما السنة إذا سمعت صياح الديك؟', en: 'What is the Sunnah when you hear a rooster crow?' },
    options: {
      ar: ['أن تسأل الله من فضله، فإنه رأى ملكًا', 'أن تستعيذ بالله من الشيطان، فإنه رأى شيطانًا', 'أن تكبّر، فإنه يؤذن بالفجر', 'أن تقول: لا حول ولا قوة إلا بالله'],
      en: ['Ask Allah for His bounty, for it has seen an angel', 'Seek refuge in Allah from Shaytan, for it has seen a devil', 'Say Allahu Akbar, for it announces Fajr', 'Say La hawla wa la quwwata illa billah'],
    },
    answer: 0,
    explain: {
      ar: 'قال النبي ﷺ: «إذا سمعتم صياح الديكة فاسألوا الله من فضله فإنها رأت ملكًا، وإذا سمعتم نهيق الحمار فتعوذوا بالله من الشيطان فإنه رأى شيطانًا».',
      en: 'The Prophet ﷺ said: “When you hear roosters crowing, ask Allah for His bounty, for they have seen an angel; and when you hear a donkey braying, seek refuge in Allah from Shaytan, for it has seen a devil.”',
    },
    source: { ar: 'صحيح البخاري 3303؛ صحيح مسلم 2729', en: 'Sahih al-Bukhari 3303; Sahih Muslim 2729' },
  },

  // ---------------------------------------------------------------------
  // TRUE / FALSE
  // ---------------------------------------------------------------------
  {
    id: '3-175', level: 3, type: 'tf', cat: 'fiqh',
    q: { ar: 'عند الحنابلة: يُنقض الوضوء بأي لمس لبشرة امرأة أجنبية، ولو كان بغير شهوة.', en: 'In the Hanbali madhab, any skin contact with a non-mahram woman breaks wudu, even without desire.' },
    answer: false,
    explain: {
      ar: 'المعتمد عند الحنابلة أن مسّ المرأة ينقض إذا كان بشهوة فقط، أما النقض بمجرد اللمس فهو مذهب الشافعية. ومن أدلتهم أن يد عائشة رضي الله عنها وقعت على قدمي النبي ﷺ وهو ساجد فمضى في صلاته.',
      en: 'The relied-upon Hanbali position is that touching a woman breaks wudu only when it is with desire; breaking wudu by mere contact is the Shafi‘i view. Among the evidence: Aisha’s hand fell on the Prophet’s ﷺ feet while he was prostrating, and he carried on with his prayer.',
    },
    source: { ar: 'زاد المستقنع، باب نواقض الوضوء؛ صحيح مسلم 486', en: 'Zad al-Mustaqni‘, chapter on the nullifiers of wudu; Sahih Muslim 486' },
  },
  {
    id: '3-176', level: 3, type: 'tf', cat: 'fiqh',
    q: { ar: 'عند الحنابلة: يصح التيمم بالضرب على حجر أملس نظيف لا غبار عليه.', en: 'In the Hanbali madhab, tayammum is valid by striking a clean, smooth stone with no dust on it.' },
    answer: false,
    explain: {
      ar: 'يشترط الحنابلة أن يكون التيمم بتراب طهور له غبار يعلق باليد، لقوله تعالى: ﴿فَامْسَحُوا بِوُجُوهِكُمْ وَأَيْدِيكُم مِّنْهُ﴾، ولحديث: «وجُعلت تربتها لنا طهورًا». أما التيمم على الحجر والرمل فهو قول المالكية والحنفية.',
      en: 'Hanbalis require pure earth with dust that clings to the hands, citing “wipe your faces and hands with some of it” and the hadith “its soil has been made a means of purification for us.” Tayammum on stone or sand is the Maliki and Hanafi view.',
    },
    source: { ar: 'زاد المستقنع، باب التيمم؛ سورة المائدة، الآية 6؛ صحيح مسلم 522', en: 'Zad al-Mustaqni‘, chapter on tayammum; Quran 5:6; Sahih Muslim 522' },
  },
  {
    id: '3-177', level: 3, type: 'tf', cat: 'fiqh',
    q: { ar: 'عند الحنابلة: قراءة الفاتحة ركن على المأموم حتى في الصلاة الجهرية وهو يسمع قراءة إمامه.', en: 'In the Hanbali madhab, reciting al-Fatihah is a pillar for the follower even in a loud prayer while he hears the imam recite.' },
    answer: false,
    explain: {
      ar: 'الإمام يتحمّل القراءة عن المأموم عند الحنابلة، لقوله تعالى: ﴿وَإِذَا قُرِئَ الْقُرْآنُ فَاسْتَمِعُوا لَهُ وَأَنصِتُوا﴾. ويُستحب له أن يقرأ في سكتات الإمام وفي الصلاة السرية. ووجوبها على المأموم مطلقًا هو مذهب الشافعية.',
      en: 'In the Hanbali madhab the imam carries the recitation for the follower, based on “When the Quran is recited, listen to it and be silent.” The follower is encouraged to recite during the imam’s pauses and in silent prayers. Making it obligatory on the follower in every case is the Shafi‘i view.',
    },
    source: { ar: 'زاد المستقنع، باب صلاة الجماعة؛ سورة الأعراف، الآية 204', en: 'Zad al-Mustaqni‘, chapter on congregational prayer; Quran 7:204' },
  },
  {
    id: '3-178', level: 3, type: 'tf', cat: 'fiqh',
    q: { ar: 'عند الحنابلة: تصح صلاة الجمعة قبل زوال الشمس.', en: 'In the Hanbali madhab, the Jumu‘ah prayer is valid if prayed before the sun passes its zenith (zawal).' },
    answer: true,
    explain: {
      ar: 'أول وقتها عندهم أول وقت صلاة العيد، وفعلها بعد الزوال أفضل. واستدلوا بحديث جابر: كان النبي ﷺ يصلي الجمعة ثم نذهب إلى جمالنا فنريحها حين تزول الشمس. والجمهور على أنها لا تصح قبل الزوال.',
      en: 'For Hanbalis its time begins with the time of the Eid prayer, though praying it after zawal is better. Their evidence includes Jabir’s report that after the Prophet ﷺ prayed Jumu‘ah, they would go and rest their camels when the sun passed its zenith. The majority hold it is invalid before zawal.',
    },
    source: { ar: 'زاد المستقنع، باب صلاة الجمعة؛ صحيح مسلم 858', en: 'Zad al-Mustaqni‘, chapter on Jumu‘ah; Sahih Muslim 858' },
  },
  {
    id: '3-179', level: 3, type: 'tf', cat: 'worship',
    q: { ar: 'عند الحنابلة: من اكتحل وهو صائم فوصل الكحل إلى حلقه فسد صومه.', en: 'In the Hanbali madhab, if a fasting person applies kohl and it reaches his throat, his fast is broken.' },
    answer: true,
    explain: {
      ar: 'نصّ عليه في «زاد المستقنع»: «أو اكتحل بما يصل إلى حلقه»، لأن العين عندهم منفذ إلى الحلق. والحنفية والشافعية يرون أن الكحل لا يفطّر مطلقًا.',
      en: 'Zad al-Mustaqni‘ states it explicitly, since Hanbalis treat the eye as a passage to the throat. The Hanafis and Shafi‘is hold that kohl never breaks the fast.',
    },
    source: { ar: 'زاد المستقنع والروض المربع، باب ما يفسد الصوم ويوجب الكفارة', en: 'Zad al-Mustaqni‘ and ar-Rawd al-Murbi‘, chapter on what breaks the fast' },
  },
  {
    id: '3-180', level: 3, type: 'tf', cat: 'worship',
    q: { ar: 'المختار عند الحنابلة في صلاة التراويح أنها عشرون ركعة.', en: 'The preferred number of rak‘ahs for Tarawih in the Hanbali madhab is twenty.' },
    answer: true,
    explain: {
      ar: 'قال في «زاد المستقنع»: «والتراويح عشرون ركعة»، وهو المختار عند الإمام أحمد، اقتداءً بما جمع عليه عمر رضي الله عنه الناس. ولا حرج عندهم في الزيادة أو النقص.',
      en: 'Zad al-Mustaqni‘ says “Tarawih is twenty rak‘ahs”, the choice of Imam Ahmad, following what Umar gathered the people on. Hanbalis see no harm in praying more or fewer.',
    },
    source: { ar: 'زاد المستقنع، باب صلاة التطوع؛ المغني (ابن قدامة)؛ موطأ مالك، كتاب الصلاة في رمضان', en: 'Zad al-Mustaqni‘, chapter on voluntary prayer; al-Mughni (Ibn Qudamah); Muwatta’ Malik, Book of Prayer in Ramadan' },
  },
  {
    id: '3-181', level: 3, type: 'tf', cat: 'worship',
    q: { ar: 'الصلاة في المسجد النبوي خير من مائة ألف صلاة فيما سواه.', en: 'A prayer in the Prophet’s Mosque is better than one hundred thousand prayers elsewhere.' },
    answer: false,
    explain: {
      ar: 'الصلاة في المسجد النبوي خير من ألف صلاة فيما سواه إلا المسجد الحرام، أما المضاعفة بمائة ألف فهي للصلاة في المسجد الحرام.',
      en: 'A prayer in the Prophet’s Mosque is better than a thousand prayers elsewhere, except al-Masjid al-Haram. The hundred-thousand multiplication is for a prayer in al-Masjid al-Haram.',
    },
    source: { ar: 'صحيح البخاري 1190؛ صحيح مسلم 1394؛ سنن ابن ماجه، كتاب إقامة الصلاة (حديث جابر)', en: 'Sahih al-Bukhari 1190; Sahih Muslim 1394; Sunan Ibn Majah, Book of Establishing the Prayer (hadith of Jabir)' },
  },
  {
    id: '3-182', level: 3, type: 'tf', cat: 'worship',
    q: { ar: 'عند الحنابلة: الأضحية واجبة على كل مسلم مقيم قادر عليها.', en: 'In the Hanbali madhab, the udhiyah (Eid sacrifice) is obligatory on every resident Muslim who can afford it.' },
    answer: false,
    explain: {
      ar: 'الأضحية عند الحنابلة سنة مؤكدة يُكره تركها للقادر، ووجوبها على المقيم الموسر قول الحنفية. ومن تفصيلات المذهب أنه يحرم على من أراد أن يضحي أخذُ شيء من شعره أو ظفره في العشر حتى يذبح.',
      en: 'For Hanbalis the udhiyah is a confirmed sunnah that is disliked to leave if one can afford it; making it obligatory on a well-off resident is the Hanafi view. The madhab also holds it is haram for someone intending to sacrifice to cut his hair or nails in the first ten days until he slaughters.',
    },
    source: { ar: 'زاد المستقنع، باب الهدي والأضحية؛ صحيح مسلم 1977', en: 'Zad al-Mustaqni‘, chapter on sacrificial animals; Sahih Muslim 1977' },
  },
  {
    id: '3-183', level: 3, type: 'tf', cat: 'aqeedah',
    q: { ar: 'ينزل عيسى عليه السلام آخر الزمان عند المنارة البيضاء شرقي بيت المقدس.', en: 'At the end of time, Isa (Jesus) will descend at the white minaret east of Jerusalem.' },
    answer: false,
    explain: {
      ar: 'في حديث النواس بن سمعان أنه ينزل «عند المنارة البيضاء شرقي دمشق»، واضعًا كفّيه على أجنحة ملكين، إذا طأطأ رأسه قطر، وإذا رفعه تحدّر منه مثل الجُمان.',
      en: 'In the hadith of an-Nawwas ibn Sam‘an he descends “at the white minaret east of Damascus”, his hands on the wings of two angels; when he lowers his head, drops fall, and when he raises it, beads like pearls roll down.',
    },
    source: { ar: 'صحيح مسلم 2937', en: 'Sahih Muslim 2937' },
  },
  {
    id: '3-184', level: 3, type: 'tf', cat: 'aqeedah',
    q: { ar: 'أخبر النبي ﷺ أن أخوف ما يخاف على أصحابه «الشرك الأصغر»، وفسّره بالرياء.', en: 'The Prophet ﷺ said that what he feared most for his Companions was “minor shirk”, and explained it as showing off (riya’).' },
    answer: true,
    explain: {
      ar: 'وفي الحديث أن الله يقول لأهل الرياء يوم القيامة: «اذهبوا إلى الذين كنتم تراؤون في الدنيا، فانظروا هل تجدون عندهم جزاء؟».',
      en: 'In the same hadith, Allah will tell the show-offs on the Day of Resurrection: “Go to those you used to show off to in the world, and see whether you find any reward with them.”',
    },
    source: { ar: 'مسند الإمام أحمد (حديث محمود بن لبيد)', en: 'Musnad Ahmad (hadith of Mahmud ibn Labid)' },
  },
  {
    id: '3-185', level: 3, type: 'tf', cat: 'aqeedah',
    q: { ar: 'أخبر القرآن أن عرش الرحمن يحمله يوم القيامة أربعة من الملائكة.', en: 'The Quran says that on the Day of Resurrection the Throne will be carried by four angels.' },
    answer: false,
    explain: {
      ar: 'قال الله تعالى: ﴿وَيَحْمِلُ عَرْشَ رَبِّكَ فَوْقَهُمْ يَوْمَئِذٍ ثَمَانِيَةٌ﴾. وأخبر النبي ﷺ أن ما بين شحمة أذن أحد حملة العرش إلى عاتقه مسيرة سبعمائة عام.',
      en: 'Allah says: “And eight will bear the Throne of your Lord above them that Day.” The Prophet ﷺ said that the distance between the earlobe and shoulder of one of the Throne-bearers is a journey of seven hundred years.',
    },
    source: { ar: 'سورة الحاقة، الآية 17؛ سنن أبي داود، كتاب السنة (حديث جابر، صحيح)', en: 'Quran 69:17; Sunan Abi Dawud, Book of the Sunnah (hadith of Jabir, graded sahih)' },
  },
  {
    id: '3-186', level: 3, type: 'tf', cat: 'adab',
    q: { ar: 'السنة أن يبدأ الجالسُ بالسلام على من يمرّ به.', en: 'The Sunnah is for the person sitting to greet the one walking past him first.' },
    answer: false,
    explain: {
      ar: 'قال النبي ﷺ: «يسلّم الراكب على الماشي، والماشي على القاعد، والقليل على الكثير»، وفي رواية: «يسلّم الصغير على الكبير».',
      en: 'The Prophet ﷺ said: “The rider greets the walker, the walker greets the one sitting, and the smaller group greets the larger.” Another narration adds: “The young greets the old.”',
    },
    source: { ar: 'صحيح البخاري 6232؛ صحيح مسلم 2160', en: 'Sahih al-Bukhari 6232; Sahih Muslim 2160' },
  },
  {
    id: '3-187', level: 3, type: 'tf', cat: 'adab',
    q: { ar: 'إذا قام رجل من مجلسه لحاجة ثم رجع، فمن جلس مكانه في غيابه أحقّ به.', en: 'If someone gets up from his seat in a gathering and then comes back, whoever sat there while he was away has more right to it.' },
    answer: false,
    explain: {
      ar: 'قال النبي ﷺ: «من قام من مجلسه ثم رجع إليه فهو أحقّ به». ونهى ﷺ أن يُقيم الرجلُ الرجلَ من مجلسه ثم يجلس فيه، ولكن: «تفسّحوا وتوسّعوا».',
      en: 'The Prophet ﷺ said: “Whoever gets up from his seat and then returns to it has more right to it.” He also forbade making someone get up from his seat to sit in it, saying instead: “Make room and spread out.”',
    },
    source: { ar: 'صحيح مسلم 2179، 2177', en: 'Sahih Muslim 2179, 2177' },
  },
  {
    id: '3-188', level: 3, type: 'tf', cat: 'adab',
    q: { ar: 'من السنة إذا رأى المسلم رؤيا يكرهها أن يقصّها على من يثق بعلمه ليعبّرها له.', en: 'When a Muslim sees a dream he dislikes, the Sunnah is to tell it to someone knowledgeable he trusts so they can interpret it.' },
    answer: false,
    explain: {
      ar: 'السنة أن ينفث عن يساره ثلاثًا، ويستعيذ بالله من الشيطان ومن شرها ثلاثًا، ويتحوّل عن جنبه، ولا يحدّث بها أحدًا فإنها لا تضره. أما الرؤيا الحسنة فيحدّث بها من يحب.',
      en: 'The Sunnah is to spit lightly to the left three times, seek refuge in Allah from Shaytan and from its evil three times, turn onto the other side, and tell no one, for then it will not harm him. A good dream may be told to someone he loves.',
    },
    source: { ar: 'صحيح مسلم 2261، 2262', en: 'Sahih Muslim 2261, 2262' },
  },
  {
    id: '3-189', level: 3, type: 'tf', cat: 'adab',
    q: { ar: 'إذا ذكرت أخاك في غيبته بشيء يكرهه وهو صادق فيه، فذلك غيبة أيضًا.', en: 'If you mention something about your absent brother that he would dislike, it is still backbiting (ghibah) even if it is true.' },
    answer: true,
    explain: {
      ar: 'قال النبي ﷺ: «إن كان فيه ما تقول فقد اغتبته، وإن لم يكن فيه فقد بهتّه». فالغيبة ذكر الحقيقة المكروهة، والبهتان الكذب عليه.',
      en: 'The Prophet ﷺ said: “If what you say is true of him, you have backbitten him; and if it is not, you have slandered him.” Ghibah is mentioning a disliked truth; buhtan is lying about him.',
    },
    source: { ar: 'صحيح مسلم 2589', en: 'Sahih Muslim 2589' },
  },
  {
    id: '3-190', level: 3, type: 'tf', cat: 'adab',
    q: { ar: 'نهى النبي ﷺ أن يتناجى اثنان دون الثالث، وعلّل ذلك بأنه يُحزنه.', en: 'The Prophet ﷺ forbade two people from talking privately while leaving out a third, giving the reason that it would sadden him.' },
    answer: true,
    explain: {
      ar: 'قال ﷺ: «إذا كنتم ثلاثة فلا يتناجى رجلان دون الآخر حتى تختلطوا بالناس، من أجل أن يُحزنه». فإذا كثر الناس زال المحذور.',
      en: 'He ﷺ said: “If you are three, two should not converse privately apart from the other until you mix with people, because that would sadden him.” Once there are more people around, the concern is gone.',
    },
    source: { ar: 'صحيح البخاري 6290؛ صحيح مسلم 2184', en: 'Sahih al-Bukhari 6290; Sahih Muslim 2184' },
  },
  {
    id: '3-191', level: 3, type: 'tf', cat: 'adab',
    q: { ar: 'أخبر النبي ﷺ أن البركة تنزل في وسط الطعام، فأمر بالأكل من جوانبه.', en: 'The Prophet ﷺ said that blessing (barakah) comes down in the middle of the food, so eat from its sides.' },
    answer: true,
    explain: {
      ar: 'قال ﷺ: «البركة تنزل وسط الطعام، فكلوا من حافتيه ولا تأكلوا من وسطه». ومن آداب الطعام أيضًا لعق الأصابع والصحفة، فإنه لا يدري في أي طعامه البركة.',
      en: 'He ﷺ said: “Blessing comes down in the middle of the food, so eat from its edges and not from its middle.” Licking the fingers and the plate is also Sunnah, since you do not know which part of your food holds the blessing.',
    },
    source: { ar: 'جامع الترمذي وسنن أبي داود، كتاب الأطعمة (حديث ابن عباس، صحيح)؛ صحيح مسلم 2033', en: 'Jami‘ at-Tirmidhi and Sunan Abi Dawud, Book of Foods (hadith of Ibn Abbas, graded sahih); Sahih Muslim 2033' },
  },
  {
    id: '3-192', level: 3, type: 'tf', cat: 'adab',
    q: { ar: 'قال النبي ﷺ: إن أحب الأسماء إلى الله محمد وأحمد.', en: 'The Prophet ﷺ said that the most beloved names to Allah are Muhammad and Ahmad.' },
    answer: false,
    explain: {
      ar: 'قال النبي ﷺ: «إن أحب أسمائكم إلى الله عبد الله وعبد الرحمن»، لأنهما يجمعان العبودية مع اسمين خاصين بالله تعالى. والتسمّي باسم النبي ﷺ مشروع ومحبوب، لكنه ليس المذكور في هذا الحديث.',
      en: 'The Prophet ﷺ said: “The most beloved of your names to Allah are Abdullah and Abdur-Rahman”, since both express servitude to names that belong to Allah alone. Naming after the Prophet ﷺ is good and encouraged, but it is not what this hadith mentions.',
    },
    source: { ar: 'صحيح مسلم 2132', en: 'Sahih Muslim 2132' },
  },

  // ---------------------------------------------------------------------
  // WHO AM I?
  // ---------------------------------------------------------------------
  {
    id: '3-193', level: 3, type: 'who', cat: 'fiqh',
    clues: {
      ar: ['أُنسب إلى بُهوت، قرية في إقليم الغربية بمصر، وتوفيت في القاهرة سنة 1051 هـ.', 'شرحت «الإقناع» للحجاوي في «كشاف القناع»، وشرحت «منتهى الإرادات» أيضًا.', 'شرحي على «زاد المستقنع» واسمه «الروض المربع» يدرسه طلاب الفقه الحنبلي في كل مكان.'],
      en: ['My name comes from Buhut, a village in the Gharbiyyah region of Egypt, and I died in Cairo in 1051 AH.', 'I explained al-Hajjawi’s “al-Iqna‘” in “Kashshaf al-Qina‘”, and I also wrote a commentary on “Muntaha al-Iradat”.', 'My commentary on “Zad al-Mustaqni‘”, called “ar-Rawd al-Murbi‘”, is studied by Hanbali students everywhere.'],
    },
    options: { ar: ['منصور البهوتي', 'موسى الحجاوي', 'مرعي الكرمي', 'ابن النجار الفتوحي'], en: ['Mansur al-Buhuti', 'Musa al-Hajjawi', 'Mar‘i al-Karmi', 'Ibn an-Najjar al-Futuhi'] },
    answer: 0,
    explain: {
      ar: 'كان البهوتي شيخ الحنابلة في مصر في زمانه، وشرح المتنين اللذين يُعتمد عليهما في معرفة المذهب عند المتأخرين: «الإقناع» و«المنتهى»، فصارت شروحه مرجعًا أساسيًا في الفتوى.',
      en: 'Al-Buhuti was the leading Hanbali scholar of Egypt in his time. He explained both texts later Hanbalis rely on to know the madhab, al-Iqna‘ and al-Muntaha, so his commentaries became a main reference for fatwa.',
    },
    source: { ar: 'خلاصة الأثر (المحبي)، ترجمة منصور البهوتي؛ السحب الوابلة (ابن حميد)', en: 'Khulasat al-Athar (al-Muhibbi), biography of Mansur al-Buhuti; as-Suhub al-Wabilah (Ibn Humayd)' },
  },
  {
    id: '3-194', level: 3, type: 'who', cat: 'aqeedah',
    clues: {
      ar: ['رآني سعد بن أبي وقاص يوم أحد مع صاحبي في ثياب بيض نقاتل عن يمين النبي ﷺ وشماله.', 'ذُكر اسمي في سورة البقرة بعد جبريل، في آية تتوعّد من كان عدوًّا لله وملائكته ورسله.', 'أنا من الملائكة الذين ذكرهم النبي ﷺ في دعاء استفتاح قيام الليل، ويذكر العلماء أني موكّل بالقَطر والنبات.'],
      en: ['Sa‘d ibn Abi Waqqas saw me and my companion at Uhud, in white clothes, fighting on the right and left of the Prophet ﷺ.', 'My name is mentioned in Surat al-Baqarah right after Jibril, in a verse warning whoever is an enemy to Allah, His angels and His messengers.', 'The Prophet ﷺ named me in his opening dua for the night prayer, and scholars mention that I am in charge of the rain and the plants.'],
    },
    options: { ar: ['ميكائيل', 'إسرافيل', 'جبريل', 'ملك الموت'], en: ['Mika’il (Michael)', 'Israfil', 'Jibril (Gabriel)', 'The Angel of Death'] },
    answer: 0,
    explain: {
      ar: 'كان النبي ﷺ يستفتح صلاته من الليل بقوله: «اللهم ربَّ جبرائيل وميكائيل وإسرافيل، فاطر السماوات والأرض...»، فذكر الملائكة الثلاثة الموكلين بما فيه الحياة: الوحي والمطر والنفخ في الصور.',
      en: 'The Prophet ﷺ opened his night prayer with: “O Allah, Lord of Jibril, Mika’il and Israfil, Originator of the heavens and the earth…”. Scholars note that the three are linked to life: revelation, rain, and the blowing of the Trumpet that brings the dead back to life.',
    },
    source: { ar: 'صحيح مسلم 2306، 770؛ سورة البقرة، الآية 98', en: 'Sahih Muslim 2306, 770; Quran 2:98' },
  },

  // ---------------------------------------------------------------------
  // ORDER
  // ---------------------------------------------------------------------
  {
    id: '3-195', level: 3, type: 'order', cat: 'worship',
    q: { ar: 'رتّب هذه الأذكار التي تُقال بعد السلام من الصلاة المفروضة كما وردت في السنة، من الأول إلى الأخير.', en: 'Put these adhkar said after the salam of an obligatory prayer in the order given in the Sunnah, from first to last.' },
    items: {
      ar: ['«أستغفر الله» ثلاثًا', '«اللهم أنت السلام ومنك السلام، تباركت يا ذا الجلال والإكرام»', '«سبحان الله» و«الحمد لله» و«الله أكبر» ثلاثًا وثلاثين لكلٍّ منها', '«لا إله إلا الله وحده لا شريك له...» تمام المائة'],
      en: ['“Astaghfirullah” three times', '“Allahumma anta as-Salam wa minka as-salam, tabarakta ya Dhal-Jalali wal-Ikram”', '“Subhan Allah”, “Alhamdulillah” and “Allahu Akbar”, 33 times each', '“La ilaha illallah wahdahu la sharika lah…” to complete the hundred'],
    },
    explain: {
      ar: 'قال ثوبان: كان النبي ﷺ إذا انصرف من صلاته استغفر ثلاثًا وقال: «اللهم أنت السلام...». وأخبر ﷺ أن من سبّح وحمد وكبّر ثلاثًا وثلاثين ثم ختم المائة بالتهليل غُفرت خطاياه وإن كانت مثل زبد البحر.',
      en: 'Thawban said that when the Prophet ﷺ finished his prayer he sought forgiveness three times and said “Allahumma anta as-Salam…”. He ﷺ also said that whoever says the tasbih, tahmid and takbir 33 times each, then completes the hundred with the tahlil, has his sins forgiven even if they are like the foam of the sea.',
    },
    source: { ar: 'صحيح مسلم 591، 597', en: 'Sahih Muslim 591, 597' },
  },
  {
    id: '3-196', level: 3, type: 'order', cat: 'worship',
    q: { ar: 'رتّب أعمال يوم النحر (10 ذي الحجة) كما فعلها النبي ﷺ، من الأول إلى الأخير.', en: 'Put the acts of the Day of Sacrifice (10th Dhul-Hijjah) in the order the Prophet ﷺ did them, from first to last.' },
    items: {
      ar: ['رمي جمرة العقبة', 'نحر الهدي', 'الحلق', 'طواف الإفاضة'],
      en: ['Stoning Jamrat al-‘Aqabah', 'Slaughtering the sacrificial animal', 'Shaving the head', 'Tawaf al-Ifadah'],
    },
    explain: {
      ar: 'هذا هو الترتيب المسنون، ولما سُئل النبي ﷺ يومئذ عمّن قدّم شيئًا منها أو أخّره قال: «افعل ولا حرج».',
      en: 'This is the Sunnah order. When the Prophet ﷺ was asked that day about people who did one of these before or after another, he said: “Do it, there is no harm.”',
    },
    source: { ar: 'صحيح مسلم 1218، 1305؛ صحيح البخاري 83؛ صحيح مسلم 1306', en: 'Sahih Muslim 1218, 1305; Sahih al-Bukhari 83; Sahih Muslim 1306' },
  },
  {
    id: '3-197', level: 3, type: 'order', cat: 'fiqh',
    q: { ar: 'رتّب الأئمة الأربعة بحسب سنة وفاتهم، من الأقدم إلى الأحدث.', en: 'Put the four imams in order of their death, from earliest to latest.' },
    items: {
      ar: ['أبو حنيفة (150 هـ)', 'مالك بن أنس (179 هـ)', 'الشافعي (204 هـ)', 'أحمد بن حنبل (241 هـ)'],
      en: ['Abu Hanifah (150 AH)', 'Malik ibn Anas (179 AH)', 'Ash-Shafi‘i (204 AH)', 'Ahmad ibn Hanbal (241 AH)'],
    },
    explain: {
      ar: 'تتصل سلسلة العلم بينهم: فالشافعي تتلمذ على مالك وقرأ عليه «الموطأ»، وأحمد أخذ عن الشافعي، وأخذ الشافعي عن محمد بن الحسن صاحب أبي حنيفة.',
      en: 'They are linked by a chain of learning: ash-Shafi‘i studied under Malik and read al-Muwatta’ to him, Ahmad learned from ash-Shafi‘i, and ash-Shafi‘i also learned from Muhammad ibn al-Hasan, the student of Abu Hanifah.',
    },
    source: { ar: 'سير أعلام النبلاء (الذهبي)، تراجم الأئمة الأربعة', en: 'Siyar A‘lam an-Nubala’ (adh-Dhahabi), biographies of the four imams' },
  },
  {
    id: '3-198', level: 3, type: 'order', cat: 'fiqh',
    q: { ar: 'رتّب علماء الحنابلة هؤلاء بحسب سنة وفاتهم، من الأقدم إلى الأحدث.', en: 'Put these Hanbali scholars in order of their death, from earliest to latest.' },
    items: {
      ar: ['ابن قدامة المقدسي (620 هـ)', 'ابن تيمية (728 هـ)', 'ابن رجب الحنبلي (795 هـ)', 'موسى الحجاوي (968 هـ)'],
      en: ['Ibn Qudamah al-Maqdisi (620 AH)', 'Ibn Taymiyyah (728 AH)', 'Ibn Rajab al-Hanbali (795 AH)', 'Musa al-Hajjawi (968 AH)'],
    },
    explain: {
      ar: 'ألّف ابن قدامة «المقنع»، ثم جاء الحجاوي بعد قرابة ثلاثة قرون ونصف فاختصره في «زاد المستقنع في اختصار المقنع»، وهو من أشهر متون المذهب اليوم.',
      en: 'Ibn Qudamah wrote “al-Muqni‘”; about three and a half centuries later al-Hajjawi abridged it as “Zad al-Mustaqni‘ fi Ikhtisar al-Muqni‘”, now one of the best-known Hanbali texts.',
    },
    source: { ar: 'ذيل طبقات الحنابلة (ابن رجب)؛ شذرات الذهب (ابن العماد)؛ مقدمة زاد المستقنع', en: 'Dhayl Tabaqat al-Hanabilah (Ibn Rajab); Shadharat adh-Dhahab (Ibn al-‘Imad); introduction to Zad al-Mustaqni‘' },
  },
  {
    id: '3-199', level: 3, type: 'order', cat: 'aqeedah',
    q: { ar: 'رتّب مراتب الإيمان بالقدر كما يذكرها علماء أهل السنة، من الأولى إلى الأخيرة.', en: 'Put the levels of belief in qadar (divine decree) in the order Ahl as-Sunnah scholars list them, from first to last.' },
    items: {
      ar: ['العلم', 'الكتابة', 'المشيئة', 'الخلق'],
      en: ['Knowledge (al-‘ilm)', 'Writing (al-kitabah)', 'Will (al-mashi’ah)', 'Creation (al-khalq)'],
    },
    explain: {
      ar: 'علم الله كل شيء، ثم كتبه في اللوح المحفوظ، فلا يقع شيء إلا بمشيئته، وهو خالق كل شيء. ويجمع الأوليين قوله تعالى: ﴿أَلَمْ تَعْلَمْ أَنَّ اللَّهَ يَعْلَمُ مَا فِي السَّمَاءِ وَالْأَرْضِ ۗ إِنَّ ذَٰلِكَ فِي كِتَابٍ﴾.',
      en: 'Allah knows everything, He wrote it in the Preserved Tablet, nothing happens except by His will, and He is the Creator of all things. The first two come together in: “Do you not know that Allah knows what is in the heaven and the earth? That is all in a Book.”',
    },
    source: { ar: 'سورة الحج، الآية 70؛ شفاء العليل (ابن القيم)', en: 'Quran 22:70; Shifa’ al-‘Alil (Ibn al-Qayyim)' },
  },
  {
    id: '3-200', level: 3, type: 'order', cat: 'aqeedah',
    q: { ar: 'في حديث الشفاعة العظمى يأتي الناسُ آدمَ أولًا. رتّب الأنبياء الذين يأتونهم بعده، من الأول إلى الأخير، قبل أن يأتوا نبينا ﷺ.', en: 'In the hadith of the Great Intercession, people go to Adam first. Put the prophets they go to after him in order, from first to last, before they finally come to our Prophet ﷺ.' },
    items: {
      ar: ['نوح', 'إبراهيم', 'موسى', 'عيسى'],
      en: ['Nuh (Noah)', 'Ibrahim (Abraham)', 'Musa (Moses)', 'Isa (Jesus)'],
    },
    explain: {
      ar: 'كلهم يقول: «نفسي نفسي، اذهبوا إلى غيري»، حتى يأتوا محمدًا ﷺ فيسجد تحت العرش، فيقال: «ارفع رأسك، وسل تُعطه، واشفع تُشفّع». وهذا هو المقام المحمود.',
      en: 'Each one says “Myself, myself — go to someone else”, until they come to Muhammad ﷺ, who prostrates beneath the Throne and is told: “Raise your head; ask and you will be given; intercede and your intercession will be accepted.” This is the Praised Station (al-Maqam al-Mahmud).',
    },
    source: { ar: 'صحيح البخاري 4712؛ صحيح مسلم 194', en: 'Sahih al-Bukhari 4712; Sahih Muslim 194' },
  },
);
