// More Level 1 questions (ages 5–8): aqeedah, worship, fiqh, adab. Same format as questions.js.
QUESTIONS.push(
  // ---------- Level 1 multiple choice ----------

  {
    id: '1-151', level: 1, type: 'mcq', cat: 'aqeedah',
    q: { ar: 'مِمَّ خلق الله الجنّ؟', en: 'What did Allah create the jinn from?' },
    options: { ar: ['النار', 'النور', 'الطين', 'الريح'], en: ['Fire', 'Light', 'Clay', 'Wind'] },
    answer: 0,
    explain: {
      ar: 'قال الله تعالى: ﴿وَخَلَقَ ٱلْجَآنَّ مِن مَّارِجٍ مِّن نَّارٍ﴾. أما الملائكة فخُلقوا من نور، وآدم من طين.',
      en: 'Allah says He created the jinn from a smokeless flame of fire. The angels were made from light, and Adam from clay.',
    },
    source: { ar: 'سورة الرحمن، الآية 15', en: 'Quran 55:15' },
  },
  {
    id: '1-152', level: 1, type: 'mcq', cat: 'aqeedah',
    q: { ar: 'في كم يومًا خلق الله السماوات والأرض؟', en: 'In how many days did Allah create the heavens and the earth?' },
    options: { ar: ['ستة أيام', 'سبعة أيام', 'يوم واحد', 'ثلاثة أيام'], en: ['Six days', 'Seven days', 'One day', 'Three days'] },
    answer: 0,
    explain: {
      ar: 'قال الله تعالى: ﴿إِنَّ رَبَّكُمُ ٱللَّهُ ٱلَّذِى خَلَقَ ٱلسَّمَـٰوَٰتِ وَٱلْأَرْضَ فِى سِتَّةِ أَيَّامٍ﴾، وهو سبحانه على كل شيء قدير.',
      en: 'Allah says He created the heavens and the earth in six days. He is able to do all things.',
    },
    source: { ar: 'سورة الأعراف، الآية 54', en: 'Quran 7:54' },
  },
  {
    id: '1-153', level: 1, type: 'mcq', cat: 'aqeedah',
    q: { ar: 'ما معنى «لا إله إلا الله»؟', en: 'What does “La ilaha illa Allah” mean?' },
    options: {
      ar: ['لا أحد يستحق العبادة إلا الله', 'الله أكبر من كل شيء', 'ننزّه الله عن كل نقص', 'الشكر والحمد كله لله'],
      en: ['No one deserves to be worshipped except Allah', 'Allah is greater than everything', 'Allah is far above any fault', 'All praise and thanks are for Allah'],
    },
    answer: 0,
    explain: {
      ar: 'هذه أعظم كلمة، وهي بداية الشهادتين: أن نعبد الله وحده ولا نعبد معه أحدًا.',
      en: 'This is the greatest phrase and the start of the Shahadah: we worship Allah alone and no one else.',
    },
    source: { ar: 'سورة محمد، الآية 19', en: 'Quran 47:19' },
  },
  {
    id: '1-154', level: 1, type: 'mcq', cat: 'aqeedah',
    q: { ar: 'أيٌّ من هذه اسمٌ من أسماء الله الحسنى؟', en: 'Which of these is one of Allah’s beautiful names?' },
    options: { ar: ['الرحمن', 'الأمين', 'الصدّيق', 'الفاروق'], en: ['Ar-Rahman (the Most Merciful)', 'Al-Amin', 'As-Siddiq', 'Al-Faruq'] },
    answer: 0,
    explain: {
      ar: 'الرحمن من أسماء الله الحسنى. أما «الأمين» فلقب النبي ﷺ، و«الصدّيق» لقب أبي بكر، و«الفاروق» لقب عمر رضي الله عنهما.',
      en: 'Ar-Rahman is one of Allah’s names. “Al-Amin” was a title of the Prophet ﷺ, “As-Siddiq” of Abu Bakr, and “Al-Faruq” of Umar.',
    },
    source: { ar: 'سورة الفاتحة، الآية 3؛ سورة الحشر، الآية 22', en: 'Quran 1:3; 59:22' },
  },
  {
    id: '1-155', level: 1, type: 'mcq', cat: 'aqeedah',
    q: { ar: 'ما أعظم ذنب على الإطلاق؟', en: 'What is the very biggest sin of all?' },
    options: {
      ar: ['الشرك: أن نعبد مع الله غيره', 'الكذب', 'أخذ لعبة غيرنا', 'رفع الصوت'],
      en: ['Shirk: worshipping someone else along with Allah', 'Telling a lie', 'Taking someone else’s toy', 'Shouting'],
    },
    answer: 0,
    explain: {
      ar: 'سُئل النبي ﷺ: أيّ الذنب أعظم؟ فقال: «أن تجعل لله نِدًّا وهو خلقك». فنعبد الله وحده لأنه هو الذي خلقنا.',
      en: 'The Prophet ﷺ was asked which sin is the greatest. He said: “That you set up a partner with Allah, when He created you.” So we worship Allah alone, because He made us.',
    },
    source: { ar: 'صحيح البخاري 4477، صحيح مسلم 86', en: 'Sahih al-Bukhari 4477; Sahih Muslim 86' },
  },
  {
    id: '1-156', level: 1, type: 'mcq', cat: 'worship',
    q: { ar: 'ما اسم باب الجنة الذي يدخل منه الصائمون؟', en: 'What is the name of the gate of Jannah that the people who fast go through?' },
    options: { ar: ['الريّان', 'الفردوس', 'الكوثر', 'السلام'], en: ['Ar-Rayyan', 'Al-Firdaws', 'Al-Kawthar', 'As-Salam'] },
    answer: 0,
    explain: {
      ar: 'قال النبي ﷺ: «إن في الجنة بابًا يقال له الريّان، يدخل منه الصائمون يوم القيامة، لا يدخل منه أحد غيرهم».',
      en: 'The Prophet ﷺ said Jannah has a gate called ar-Rayyan. On the Day of Judgement, only the people who fasted will enter through it.',
    },
    source: { ar: 'صحيح البخاري 1896، صحيح مسلم 1152', en: 'Sahih al-Bukhari 1896; Sahih Muslim 1152' },
  },
  {
    id: '1-157', level: 1, type: 'mcq', cat: 'worship',
    q: { ar: 'ماذا نقول بعد أن ننتهي من قراءة الفاتحة في الصلاة؟', en: 'What do we say after we finish reciting Al-Fatihah in the prayer?' },
    options: { ar: ['آمين', 'الله أكبر', 'الحمد لله', 'بسم الله'], en: ['Ameen', 'Allahu Akbar', 'Alhamdulillah', 'Bismillah'] },
    answer: 0,
    explain: {
      ar: 'قال النبي ﷺ: «إذا قال الإمام: ﴿غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ﴾ فقولوا: آمين». ومعنى آمين: اللهم استجب.',
      en: 'The Prophet ﷺ said: when the imam says “ghayril-maghdubi ‘alayhim wa lad-dallin”, say “Ameen”. Ameen means “O Allah, answer our dua.”',
    },
    source: { ar: 'صحيح البخاري، كتاب الأذان؛ صحيح مسلم، كتاب الصلاة', en: 'Sahih al-Bukhari, Book of the Adhan; Sahih Muslim, Book of Prayer' },
  },
  {
    id: '1-158', level: 1, type: 'mcq', cat: 'worship',
    q: { ar: 'ما اسم الصلاة التي يصليها الناس في المسجد ليالي رمضان بعد العشاء؟', en: 'What is the prayer people pray in the masjid on the nights of Ramadan, after Isha?' },
    options: { ar: ['التراويح', 'الضحى', 'صلاة العيد', 'الجمعة'], en: ['Tarawih', 'Duha', 'The Eid prayer', 'Jumu‘ah'] },
    answer: 0,
    explain: {
      ar: 'قال النبي ﷺ: «من قام رمضان إيمانًا واحتسابًا غُفر له ما تقدّم من ذنبه»، والتراويح من قيام رمضان.',
      en: 'The Prophet ﷺ said: “Whoever prays at night in Ramadan with faith, hoping for reward, his past sins are forgiven.” Tarawih is part of this night prayer.',
    },
    source: { ar: 'صحيح البخاري 2009، صحيح مسلم 759', en: 'Sahih al-Bukhari 2009; Sahih Muslim 759' },
  },
  {
    id: '1-159', level: 1, type: 'mcq', cat: 'worship',
    q: { ar: 'ماذا كان النبي ﷺ يأكل قبل أن يخرج إلى صلاة عيد الفطر؟', en: 'What did the Prophet ﷺ eat before going out to the Eid al-Fitr prayer?' },
    options: {
      ar: ['تمرات', 'خبزًا وعسلًا', 'لحمًا', 'لم يكن يأكل شيئًا'],
      en: ['A few dates', 'Bread and honey', 'Meat', 'Nothing at all'],
    },
    answer: 0,
    explain: {
      ar: 'كان النبي ﷺ لا يخرج يوم عيد الفطر حتى يأكل تمرات، ويأكلهن وترًا (عددًا فرديًا).',
      en: 'On the day of Eid al-Fitr, the Prophet ﷺ would not go out until he had eaten some dates, and he ate an odd number of them.',
    },
    source: { ar: 'صحيح البخاري 953', en: 'Sahih al-Bukhari 953' },
  },
  {
    id: '1-160', level: 1, type: 'mcq', cat: 'worship',
    q: { ar: 'ماذا نفعل عندما نسمع المؤذن يؤذّن؟', en: 'What should we do when we hear the mu’adhin calling the adhan?' },
    options: {
      ar: ['نقول مثل ما يقول', 'نكمل اللعب بصوت عالٍ', 'نغطي آذاننا', 'نقول: آمين بعد كل جملة'],
      en: ['Repeat what he says', 'Keep playing loudly', 'Cover our ears', 'Say “Ameen” after every phrase'],
    },
    answer: 0,
    explain: {
      ar: 'قال النبي ﷺ: «إذا سمعتم النداء فقولوا مثل ما يقول المؤذن». وعند «حيّ على الصلاة» و«حيّ على الفلاح» نقول: لا حول ولا قوة إلا بالله.',
      en: 'The Prophet ﷺ said: “When you hear the call, say what the mu’adhin says.” At “Hayya ‘ala as-salah” and “Hayya ‘ala al-falah” we say “La hawla wa la quwwata illa billah”.',
    },
    source: { ar: 'صحيح البخاري 611، صحيح مسلم 383 و385', en: 'Sahih al-Bukhari 611; Sahih Muslim 383, 385' },
  },
  {
    id: '1-161', level: 1, type: 'mcq', cat: 'fiqh',
    q: { ar: 'ماذا يقول الإمام وهو يرفع رأسه من الركوع؟', en: 'What does the imam say as he rises up from ruku (bowing)?' },
    options: {
      ar: ['سمع الله لمن حمده', 'سبحان ربي العظيم', 'سبحان ربي الأعلى', 'السلام عليكم ورحمة الله'],
      en: ['Sami‘allahu liman hamidah', 'Subhana Rabbiyal-‘Adhim', 'Subhana Rabbiyal-A‘la', 'As-salamu ‘alaykum wa rahmatullah'],
    },
    answer: 0,
    explain: {
      ar: 'كان النبي ﷺ يقول: «سمع الله لمن حمده» حين يرفع من الركوع، ثم يقول وهو قائم: «ربنا ولك الحمد». وهذا من واجبات الصلاة عند الحنابلة.',
      en: 'The Prophet ﷺ said “Sami‘allahu liman hamidah” (Allah hears whoever praises Him) while rising from ruku, then said “Rabbana wa lakal-hamd” once standing. In the Hanbali school these are obligatory parts (wajibat) of the prayer.',
    },
    source: {
      ar: 'صحيح البخاري، كتاب الأذان؛ صحيح مسلم، كتاب الصلاة؛ الروض المربع، كتاب الصلاة (واجبات الصلاة)',
      en: 'Sahih al-Bukhari, Book of the Adhan; Sahih Muslim, Book of Prayer; ar-Rawd al-Murbi‘, Book of Prayer (wajibat of prayer)',
    },
  },
  {
    id: '1-162', level: 1, type: 'mcq', cat: 'fiqh',
    q: { ar: 'على كم عضوًا نسجد في الصلاة؟', en: 'On how many parts of the body do we make sujud in the prayer?' },
    options: { ar: ['سبعة', 'خمسة', 'ثلاثة', 'عشرة'], en: ['Seven', 'Five', 'Three', 'Ten'] },
    answer: 0,
    explain: {
      ar: 'قال النبي ﷺ: «أُمرتُ أن أسجد على سبعة أعظم»: الجبهة مع الأنف، واليدين، والركبتين، وأطراف القدمين.',
      en: 'The Prophet ﷺ said he was commanded to prostrate on seven parts: the forehead with the nose, both hands, both knees, and the toes of both feet.',
    },
    source: { ar: 'صحيح البخاري 812، صحيح مسلم 490', en: 'Sahih al-Bukhari 812; Sahih Muslim 490' },
  },
  {
    id: '1-163', level: 1, type: 'mcq', cat: 'fiqh',
    q: { ar: 'أيٌّ من هذه الأشياء ينقض الوضوء؟', en: 'Which of these breaks our wudu?' },
    options: {
      ar: ['قضاء الحاجة في الخلاء (الحمّام)', 'شرب الماء', 'الابتسام', 'تمشيط الشعر'],
      en: ['Using the toilet', 'Drinking water', 'Smiling', 'Combing our hair'],
    },
    answer: 0,
    explain: {
      ar: 'إذا قضينا حاجتنا في الخلاء انتقض وضوؤنا، فنتوضأ من جديد قبل الصلاة. والنوم العميق ينقض الوضوء أيضًا.',
      en: 'When we use the toilet, our wudu is broken, so we make wudu again before praying. Deep sleep breaks wudu too.',
    },
    source: {
      ar: 'سورة المائدة، الآية 6؛ زاد المستقنع، كتاب الطهارة (باب نواقض الوضوء)',
      en: 'Quran 5:6; Zad al-Mustaqni‘, Book of Purification (chapter on what breaks wudu)',
    },
  },
  {
    id: '1-164', level: 1, type: 'mcq', cat: 'fiqh',
    q: { ar: 'إذا كان المسلم مريضًا ولا يستطيع أن يصلي واقفًا، فماذا يفعل؟', en: 'If a Muslim is sick and cannot stand up to pray, what should he do?' },
    options: {
      ar: ['يصلي جالسًا', 'يترك الصلاة', 'ينتظر حتى يُشفى ثم يصلي', 'يصلي في الليل فقط'],
      en: ['Pray sitting down', 'Skip the prayer', 'Wait until he is better, then pray', 'Only pray at night'],
    },
    answer: 0,
    explain: {
      ar: 'قال النبي ﷺ لرجل مريض: «صلِّ قائمًا، فإن لم تستطع فقاعدًا، فإن لم تستطع فعلى جنب». فديننا دين يُسر.',
      en: 'The Prophet ﷺ told a sick man: “Pray standing; if you cannot, then sitting; and if you cannot, then lying on your side.” Our religion is easy.',
    },
    source: { ar: 'صحيح البخاري 1117', en: 'Sahih al-Bukhari 1117' },
  },
  {
    id: '1-165', level: 1, type: 'mcq', cat: 'fiqh',
    q: { ar: 'كم ركعة في صلاة الجمعة؟', en: 'How many rak‘ahs is the Jumu‘ah prayer?' },
    options: { ar: ['ركعتان', 'أربع ركعات', 'ثلاث ركعات', 'ست ركعات'], en: ['Two', 'Four', 'Three', 'Six'] },
    answer: 0,
    explain: {
      ar: 'صلاة الجمعة ركعتان يجهر فيهما الإمام بالقراءة، وقبلها خطبتان يستمع إليهما المصلّون.',
      en: 'Jumu‘ah is two rak‘ahs with the imam reciting out loud. Before it, the imam gives two khutbahs (talks) that everyone listens to.',
    },
    source: {
      ar: 'إجماع العلماء؛ الروض المربع، كتاب الصلاة (باب صلاة الجمعة)',
      en: 'Scholarly consensus (ijma‘); ar-Rawd al-Murbi‘, Book of Prayer (chapter on Jumu‘ah)',
    },
  },
  {
    id: '1-166', level: 1, type: 'mcq', cat: 'adab',
    q: { ar: 'ماذا نقول لمن صنع لنا معروفًا أو ساعدنا؟', en: 'What do we say to someone who does something kind for us or helps us?' },
    options: {
      ar: ['جزاك الله خيرًا', 'إنا لله وإنا إليه راجعون', 'أستغفر الله', 'بسم الله'],
      en: ['Jazak Allahu khayran', 'Inna lillahi wa inna ilayhi raji‘un', 'Astaghfirullah', 'Bismillah'],
    },
    answer: 0,
    explain: {
      ar: 'قال النبي ﷺ: «من صُنع إليه معروف فقال لفاعله: جزاك الله خيرًا، فقد أبلغ في الثناء». ومعناها: أسأل الله أن يكافئك بالخير.',
      en: 'The Prophet ﷺ said that whoever is done a favour and says “Jazak Allahu khayran” (may Allah reward you with good) has thanked the person in the best way.',
    },
    source: { ar: 'جامع الترمذي، أبواب البر والصلة', en: 'Jami‘ at-Tirmidhi, Book of Righteousness and Maintaining Ties' },
  },
  {
    id: '1-167', level: 1, type: 'mcq', cat: 'adab',
    q: { ar: 'ما الكلمة الصغيرة التي نهانا الله في القرآن أن نقولها لوالدينا؟', en: 'In the Quran, what small word does Allah tell us never to say to our parents?' },
    options: { ar: ['أُفّ', 'لا', 'انتظر', 'بعدين'], en: ['“Uff” (a sound of being fed up)', '“No”', '“Wait”', '“Later”'] },
    answer: 0,
    explain: {
      ar: 'قال الله تعالى: ﴿فَلَا تَقُل لَّهُمَآ أُفٍّ وَلَا تَنْهَرْهُمَا وَقُل لَّهُمَا قَوْلًا كَرِيمًا﴾، فحتى كلمة «أُفّ» الصغيرة لا نقولها لهما.',
      en: 'Allah says: “Do not say ‘uff’ to them, nor shout at them, but speak to them with kind words.” Not even a tiny “uff”!',
    },
    source: { ar: 'سورة الإسراء، الآية 23', en: 'Quran 17:23' },
  },
  {
    id: '1-168', level: 1, type: 'mcq', cat: 'adab',
    q: { ar: 'ماذا نقول إذا رأينا شيئًا جميلًا أعجبنا؟', en: 'What do we say when we see something nice that we like?' },
    options: {
      ar: ['ما شاء الله', 'أستغفر الله', 'إنا لله وإنا إليه راجعون', 'آمين'],
      en: ['Ma sha’ Allah', 'Astaghfirullah', 'Inna lillahi wa inna ilayhi raji‘un', 'Ameen'],
    },
    answer: 0,
    explain: {
      ar: 'قال الله تعالى: ﴿وَلَوْلَآ إِذْ دَخَلْتَ جَنَّتَكَ قُلْتَ مَا شَآءَ ٱللَّهُ لَا قُوَّةَ إِلَّا بِٱللَّهِ﴾، فنتذكر أن كل نعمة من الله.',
      en: 'Allah teaches us to say “Ma sha’ Allah, la quwwata illa billah” (what Allah wills; there is no power except with Allah), remembering that every blessing comes from Him.',
    },
    source: { ar: 'سورة الكهف، الآية 39', en: 'Quran 18:39' },
  },
  {
    id: '1-169', level: 1, type: 'mcq', cat: 'adab',
    q: { ar: 'ماذا نقول إذا أصابتنا مصيبة أو فقدنا شيئًا نحبه؟', en: 'What do we say when something sad happens or we lose something we love?' },
    options: {
      ar: ['إنا لله وإنا إليه راجعون', 'ما شاء الله', 'الله أكبر', 'جزاك الله خيرًا'],
      en: ['Inna lillahi wa inna ilayhi raji‘un', 'Ma sha’ Allah', 'Allahu Akbar', 'Jazak Allahu khayran'],
    },
    answer: 0,
    explain: {
      ar: 'معناها: نحن مِلكٌ لله، وإليه نرجع. وقد وعد الله الصابرين الذين يقولونها بالرحمة والهداية.',
      en: 'It means “We belong to Allah, and to Him we return.” Allah promises mercy and guidance to the patient people who say it.',
    },
    source: { ar: 'سورة البقرة، الآيات 155–157', en: 'Quran 2:155–157' },
  },
  {
    id: '1-170', level: 1, type: 'mcq', cat: 'adab',
    q: { ar: 'إذا سقطت منا لقمة على الأرض، فماذا علّمنا النبي ﷺ أن نفعل؟', en: 'If a bite of food falls on the floor, what did the Prophet ﷺ teach us to do?' },
    options: {
      ar: ['نُزيل عنها الأذى ونأكلها ولا نتركها للشيطان', 'نرميها في سلة المهملات', 'نتركها للنمل', 'نركلها بعيدًا'],
      en: ['Clean off any dirt and eat it, and not leave it for Shaytan', 'Throw it in the bin', 'Leave it for the ants', 'Kick it away'],
    },
    answer: 0,
    explain: {
      ar: 'قال النبي ﷺ: «إذا سقطت لقمة أحدكم فليُمِط عنها الأذى وليأكلها، ولا يدعها للشيطان».',
      en: 'The Prophet ﷺ said: “If one of you drops a bite of food, let him remove any dirt from it and eat it, and not leave it for Shaytan.”',
    },
    source: { ar: 'صحيح مسلم، كتاب الأشربة', en: 'Sahih Muslim, Book of Drinks' },
  },
  {
    id: '1-171', level: 1, type: 'mcq', cat: 'adab',
    q: { ar: 'ماذا نقول قبل أن ننام؟', en: 'What do we say before we go to sleep?' },
    options: {
      ar: ['باسمك اللهم أموت وأحيا', 'الحمد لله الذي أحيانا بعدما أماتنا', 'ربنا ولك الحمد', 'سبحان ربي العظيم'],
      en: ['Bismika Allahumma amutu wa ahya', 'Alhamdu lillahil-ladhi ahyana ba‘da ma amatana', 'Rabbana wa lakal-hamd', 'Subhana Rabbiyal-‘Adhim'],
    },
    answer: 0,
    explain: {
      ar: 'كان النبي ﷺ إذا أوى إلى فراشه قال: «باسمك اللهم أموت وأحيا»، فالنوم يشبه الموت الصغير، والاستيقاظ يشبه الحياة من جديد.',
      en: 'At bedtime the Prophet ﷺ said “Bismika Allahumma amutu wa ahya” (In Your name, O Allah, I die and I live). Sleep is like a small death, and waking up is like coming back to life.',
    },
    source: { ar: 'صحيح البخاري 6312', en: 'Sahih al-Bukhari 6312' },
  },
  {
    id: '1-172', level: 1, type: 'mcq', cat: 'adab',
    q: { ar: 'ماذا نقول إذا غضبنا؟', en: 'What do we say when we get angry?' },
    options: {
      ar: ['أعوذ بالله من الشيطان الرجيم', 'الحمد لله', 'ما شاء الله', 'آمين'],
      en: ['A‘udhu billahi minash-shaytanir-rajim', 'Alhamdulillah', 'Ma sha’ Allah', 'Ameen'],
    },
    answer: 0,
    explain: {
      ar: 'رأى النبي ﷺ رجلًا غاضبًا جدًا فقال: لو قال «أعوذ بالله من الشيطان الرجيم» لذهب عنه ما يجد من الغضب.',
      en: 'The Prophet ﷺ saw a very angry man and said that if he said “I seek refuge with Allah from Shaytan, the accursed”, his anger would go away.',
    },
    source: { ar: 'صحيح البخاري، كتاب الأدب؛ صحيح مسلم، كتاب البر والصلة والآداب', en: 'Sahih al-Bukhari, Book of Manners; Sahih Muslim, Book of Righteousness, Ties and Manners' },
  },
  {
    id: '1-173', level: 1, type: 'mcq', cat: 'adab',
    q: { ar: 'ماذا نقول عندما نركب السيارة أو الدابّة؟', en: 'What do we say when we ride in a car or on an animal?' },
    options: {
      ar: ['سبحان الذي سخّر لنا هذا وما كنا له مُقرنين', 'اللهم افتح لي أبواب رحمتك', 'باسمك اللهم أموت وأحيا', 'غفرانك'],
      en: ['Subhanal-ladhi sakhkhara lana hadha wa ma kunna lahu muqrinin', 'Allahumma-ftah li abwaba rahmatik', 'Bismika Allahumma amutu wa ahya', 'Ghufranak'],
    },
    answer: 0,
    explain: {
      ar: 'علّمنا الله أن نقول إذا ركبنا: ﴿سُبْحَـٰنَ ٱلَّذِى سَخَّرَ لَنَا هَـٰذَا وَمَا كُنَّا لَهُۥ مُقْرِنِينَ﴾، أي: لولا الله ما استطعنا أن نركبه.',
      en: 'Allah teaches us to say when we ride: “Glory be to the One who made this serve us, for we could never have done it ourselves.”',
    },
    source: { ar: 'سورة الزخرف، الآية 13؛ صحيح مسلم، كتاب الحج (دعاء السفر)', en: 'Quran 43:13; Sahih Muslim, Book of Hajj (dua for travelling)' },
  },
  {
    id: '1-174', level: 1, type: 'mcq', cat: 'adab',
    q: { ar: 'ماذا كان النبي ﷺ يقول إذا رأى المطر؟', en: 'What did the Prophet ﷺ say when he saw rain?' },
    options: {
      ar: ['اللهم صيّبًا نافعًا', 'إنا لله وإنا إليه راجعون', 'سبحان ربي العظيم', 'أستغفر الله'],
      en: ['Allahumma sayyiban nafi‘a', 'Inna lillahi wa inna ilayhi raji‘un', 'Subhana Rabbiyal-‘Adhim', 'Astaghfirullah'],
    },
    answer: 0,
    explain: {
      ar: 'كان النبي ﷺ إذا رأى المطر قال: «اللهم صيّبًا نافعًا»، أي: اجعله يا رب مطرًا نافعًا. فالمطر رحمة من الله.',
      en: 'When the Prophet ﷺ saw rain he said “Allahumma sayyiban nafi‘a” (O Allah, make it a helpful rain). Rain is a mercy from Allah.',
    },
    source: { ar: 'صحيح البخاري، كتاب الاستسقاء', en: 'Sahih al-Bukhari, Book of Asking for Rain' },
  },

  // ---------- Level 1 true / false ----------

  {
    id: '1-175', level: 1, type: 'tf', cat: 'aqeedah',
    q: { ar: 'الله تعالى ينام كما ننام نحن.', en: 'Allah sleeps, just like we do.' },
    answer: false,
    explain: {
      ar: 'الله لا ينام أبدًا ولا يتعب، قال تعالى: ﴿لَا تَأْخُذُهُۥ سِنَةٌ وَلَا نَوْمٌ﴾، فهو يحفظنا ليلًا ونهارًا.',
      en: 'Allah never sleeps and never gets tired. Allah says: “Neither drowsiness nor sleep overtakes Him.” He looks after us day and night.',
    },
    source: { ar: 'سورة البقرة، الآية 255 (آية الكرسي)', en: 'Quran 2:255 (Ayat al-Kursi)' },
  },
  {
    id: '1-176', level: 1, type: 'tf', cat: 'aqeedah',
    q: { ar: 'الملائكة يعصون الله أحيانًا.', en: 'The angels sometimes disobey Allah.' },
    answer: false,
    explain: {
      ar: 'الملائكة لا يعصون الله أبدًا، قال تعالى: ﴿لَّا يَعْصُونَ ٱللَّهَ مَآ أَمَرَهُمْ وَيَفْعَلُونَ مَا يُؤْمَرُونَ﴾.',
      en: 'The angels never disobey Allah. Allah says: “They do not disobey Allah in what He commands them, and they do what they are told.”',
    },
    source: { ar: 'سورة التحريم، الآية 6', en: 'Quran 66:6' },
  },
  {
    id: '1-177', level: 1, type: 'tf', cat: 'aqeedah',
    q: { ar: 'لا يسمع الله دعاءنا إلا إذا رفعنا أصواتنا.', en: 'Allah only hears our dua if we say it out loud.' },
    answer: false,
    explain: {
      ar: 'الله قريب يسمع الدعاء ولو كان همسًا، قال تعالى: ﴿وَإِذَا سَأَلَكَ عِبَادِى عَنِّى فَإِنِّى قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ ٱلدَّاعِ إِذَا دَعَانِ﴾.',
      en: 'Allah is near and hears our dua even when we whisper it. Allah says: “When My servants ask about Me, I am near. I answer the call of the one who calls on Me.”',
    },
    source: { ar: 'سورة البقرة، الآية 186؛ سورة طه، الآية 7', en: 'Quran 2:186; 20:7' },
  },
  {
    id: '1-178', level: 1, type: 'tf', cat: 'aqeedah',
    q: { ar: 'جعل الله لكل إنسان ملائكة يحفظونه بأمره.', en: 'Allah has given every person angels who guard him by Allah’s command.' },
    answer: true,
    explain: {
      ar: 'قال الله تعالى: ﴿لَهُۥ مُعَقِّبَـٰتٌ مِّنۢ بَيْنِ يَدَيْهِ وَمِنْ خَلْفِهِۦ يَحْفَظُونَهُۥ مِنْ أَمْرِ ٱللَّهِ﴾، فملائكة تتعاقب على حفظنا من أمامنا ومن خلفنا.',
      en: 'Allah says each person has angels taking turns in front of him and behind him, guarding him by Allah’s command.',
    },
    source: { ar: 'سورة الرعد، الآية 11', en: 'Quran 13:11' },
  },
  {
    id: '1-179', level: 1, type: 'tf', cat: 'worship',
    q: { ar: 'صلاة الفجر أربع ركعات.', en: 'The Fajr prayer has four rak‘ahs.' },
    answer: false,
    explain: {
      ar: 'صلاة الفجر ركعتان فقط، وهي أقصر الصلوات الخمس. أما الظهر والعصر والعشاء فكل واحدة منها أربع ركعات.',
      en: 'Fajr is only two rak‘ahs — the shortest of the five prayers. Dhuhr, Asr and Isha are the ones with four.',
    },
    source: { ar: 'إجماع العلماء؛ الروض المربع، كتاب الصلاة', en: 'Scholarly consensus (ijma‘); ar-Rawd al-Murbi‘, Book of Prayer' },
  },
  {
    id: '1-180', level: 1, type: 'tf', cat: 'worship',
    q: { ar: 'يصوم المسلمون يوم عيد الفطر أيضًا.', en: 'Muslims fast on the day of Eid al-Fitr too.' },
    answer: false,
    explain: {
      ar: 'نهى النبي ﷺ عن صيام يوم عيد الفطر ويوم عيد الأضحى، فالعيد يوم فرح وأكل وشكر لله.',
      en: 'The Prophet ﷺ forbade fasting on the day of Eid al-Fitr and the day of Eid al-Adha. Eid is a day to be happy, eat and thank Allah.',
    },
    source: { ar: 'صحيح البخاري، كتاب الصوم؛ صحيح مسلم، كتاب الصيام', en: 'Sahih al-Bukhari, Book of Fasting; Sahih Muslim, Book of Fasting' },
  },
  {
    id: '1-181', level: 1, type: 'tf', cat: 'worship',
    q: { ar: 'يجب على المسلم القادر أن يحجّ كل سنة.', en: 'A Muslim who is able must do Hajj every single year.' },
    answer: false,
    explain: {
      ar: 'الحج واجب مرة واحدة في العمر على من استطاع. سُئل النبي ﷺ: أكلَّ عام؟ فقال: «لو قلتُ نعم لوجبت، ولما استطعتم».',
      en: 'Hajj is a duty only once in a lifetime for those who are able. When asked “Every year?”, the Prophet ﷺ said that if he said yes, it would become a duty and people would not manage it.',
    },
    source: { ar: 'سورة آل عمران، الآية 97؛ صحيح مسلم 1337', en: 'Quran 3:97; Sahih Muslim 1337' },
  },
  {
    id: '1-182', level: 1, type: 'tf', cat: 'worship',
    q: { ar: 'الصدقة تُنقص مال صاحبها.', en: 'Giving charity (sadaqah) makes a person’s wealth less.' },
    answer: false,
    explain: {
      ar: 'قال النبي ﷺ: «ما نقصت صدقةٌ من مال»، بل يبارك الله في مال المتصدّق ويعوّضه خيرًا.',
      en: 'The Prophet ﷺ said: “Charity never decreases wealth.” Allah puts blessing in the giver’s money and replaces it with good.',
    },
    source: { ar: 'صحيح مسلم 2588', en: 'Sahih Muslim 2588' },
  },
  {
    id: '1-183', level: 1, type: 'tf', cat: 'worship',
    q: { ar: 'من قرأ حرفًا من القرآن فله عشر حسنات.', en: 'For every letter of the Quran we read, we get ten good deeds.' },
    answer: true,
    explain: {
      ar: 'قال النبي ﷺ: «من قرأ حرفًا من كتاب الله فله به حسنة، والحسنة بعشر أمثالها، لا أقول: الم حرف، ولكن ألفٌ حرف، ولامٌ حرف، وميمٌ حرف».',
      en: 'The Prophet ﷺ said each letter brings a good deed, multiplied ten times. “Alif Lam Mim” is not one letter: Alif is a letter, Lam is a letter and Mim is a letter.',
    },
    source: { ar: 'جامع الترمذي 2910', en: 'Jami‘ at-Tirmidhi 2910' },
  },
  {
    id: '1-184', level: 1, type: 'tf', cat: 'fiqh',
    q: { ar: 'يجب أن نتوضأ وضوءًا جديدًا لكل صلاة، حتى لو لم ينتقض وضوؤنا.', en: 'We must make a new wudu for every prayer, even if our wudu has not broken.' },
    answer: false,
    explain: {
      ar: 'إذا لم ينتقض الوضوء صلّينا به ما شئنا من الصلوات، وقد صلّى النبي ﷺ يوم فتح مكة عدة صلوات بوضوء واحد. وتجديد الوضوء سنة وليس واجبًا.',
      en: 'If our wudu has not broken, we can pray as many prayers as we like with it. On the day Makkah was opened, the Prophet ﷺ prayed several prayers with one wudu. Making a fresh wudu is Sunnah, not a must.',
    },
    source: {
      ar: 'صحيح مسلم، كتاب الطهارة؛ الروض المربع، كتاب الطهارة',
      en: 'Sahih Muslim, Book of Purification; ar-Rawd al-Murbi‘, Book of Purification',
    },
  },
  {
    id: '1-185', level: 1, type: 'tf', cat: 'fiqh',
    q: { ar: 'في التيمم نمسح الوجه والقدمين بالتراب.', en: 'In tayammum, we wipe our face and our feet with earth.' },
    answer: false,
    explain: {
      ar: 'في التيمم نمسح الوجه والكفّين فقط، قال الله تعالى: ﴿فَٱمْسَحُوا۟ بِوُجُوهِكُمْ وَأَيْدِيكُم مِّنْهُ﴾.',
      en: 'In tayammum we wipe only the face and the hands. Allah says: “Wipe your faces and your hands with it.”',
    },
    source: {
      ar: 'سورة المائدة، الآية 6؛ زاد المستقنع، كتاب الطهارة (باب التيمم)',
      en: 'Quran 5:6; Zad al-Mustaqni‘, Book of Purification (chapter on tayammum)',
    },
  },
  {
    id: '1-186', level: 1, type: 'tf', cat: 'fiqh',
    q: { ar: 'يجب أن تكون ثيابنا والمكان الذي نصلي فيه طاهرَين.', en: 'Our clothes and the place where we pray must be clean (tahir).' },
    answer: true,
    explain: {
      ar: 'قال الله تعالى: ﴿وَثِيَابَكَ فَطَهِّرْ﴾، والبعد عن النجاسة في البدن والثوب والمكان شرطٌ من شروط الصلاة.',
      en: 'Allah says: “And purify your clothes.” Being free of filth on our body, clothes and place of prayer is a condition of the prayer.',
    },
    source: {
      ar: 'سورة المدثر، الآية 4؛ زاد المستقنع، كتاب الصلاة (باب شروط الصلاة)',
      en: 'Quran 74:4; Zad al-Mustaqni‘, Book of Prayer (chapter on the conditions of prayer)',
    },
  },
  {
    id: '1-187', level: 1, type: 'tf', cat: 'fiqh',
    q: { ar: 'لصلاة العيد أذانٌ وإقامة مثل صلاة الجمعة.', en: 'The Eid prayer has an adhan and iqamah, just like Jumu‘ah.' },
    answer: false,
    explain: {
      ar: 'صلّى النبي ﷺ العيدين بلا أذان ولا إقامة. وصلاة العيد ركعتان، والخطبة تكون بعد الصلاة.',
      en: 'The Prophet ﷺ prayed the Eid prayers with no adhan and no iqamah. The Eid prayer is two rak‘ahs, and the khutbah comes after it.',
    },
    source: {
      ar: 'صحيح مسلم، كتاب صلاة العيدين؛ الروض المربع، باب صلاة العيدين',
      en: 'Sahih Muslim, Book of the Two Eid Prayers; ar-Rawd al-Murbi‘, chapter on the Eid prayer',
    },
  },
  {
    id: '1-188', level: 1, type: 'tf', cat: 'fiqh',
    q: { ar: 'من السنة أن نستعمل السواك قبل الصلاة.', en: 'It is Sunnah to use the siwak (tooth stick) before the prayer.' },
    answer: true,
    explain: {
      ar: 'قال النبي ﷺ: «لولا أن أشقّ على أمتي لأمرتهم بالسواك مع كل صلاة». فالسواك ينظّف الفم ويُرضي الله.',
      en: 'The Prophet ﷺ said: “If it were not too hard for my Ummah, I would have ordered them to use the siwak before every prayer.” Siwak cleans the mouth and pleases Allah.',
    },
    source: { ar: 'صحيح البخاري 887، صحيح مسلم 252', en: 'Sahih al-Bukhari 887; Sahih Muslim 252' },
  },
  {
    id: '1-189', level: 1, type: 'tf', cat: 'adab',
    q: { ar: 'لم يكن النبي ﷺ يعيب طعامًا قط.', en: 'The Prophet ﷺ never said bad things about food.' },
    answer: true,
    explain: {
      ar: 'قال أبو هريرة رضي الله عنه: ما عاب النبي ﷺ طعامًا قط، إن اشتهاه أكله، وإلا تركه.',
      en: 'Abu Hurayrah said the Prophet ﷺ never criticised any food. If he liked it he ate it, and if not, he just left it.',
    },
    source: { ar: 'صحيح البخاري 5409، صحيح مسلم 2064', en: 'Sahih al-Bukhari 5409; Sahih Muslim 2064' },
  },
  {
    id: '1-190', level: 1, type: 'tf', cat: 'adab',
    q: { ar: 'زيارة المريض من حقوق المسلم على أخيه المسلم.', en: 'Visiting a sick Muslim is one of the rights a Muslim has over another.' },
    answer: true,
    explain: {
      ar: 'قال النبي ﷺ: «حقّ المسلم على المسلم خمس: ردّ السلام، وعيادة المريض، واتّباع الجنائز، وإجابة الدعوة، وتشميت العاطس».',
      en: 'The Prophet ﷺ said a Muslim has five rights over another: returning his salam, visiting him when sick, following his funeral, accepting his invitation, and replying when he sneezes.',
    },
    source: { ar: 'صحيح البخاري 1240، صحيح مسلم 2162', en: 'Sahih al-Bukhari 1240; Sahih Muslim 2162' },
  },
  {
    id: '1-191', level: 1, type: 'tf', cat: 'adab',
    q: { ar: 'لا بأس بالكذب إذا كان مزاحًا لإضحاك الناس.', en: 'It is okay to lie if it is just a joke to make people laugh.' },
    answer: false,
    explain: {
      ar: 'قال النبي ﷺ: «ويلٌ للذي يحدّث فيكذب ليُضحك به القوم، ويلٌ له، ويلٌ له». وكان ﷺ يمزح ولا يقول إلا حقًّا.',
      en: 'The Prophet ﷺ warned against the one who lies to make people laugh. He ﷺ himself joked, but only ever said what was true.',
    },
    source: { ar: 'سنن أبي داود، كتاب الأدب؛ جامع الترمذي', en: 'Sunan Abi Dawud, Book of Manners; Jami‘ at-Tirmidhi' },
  },
  {
    id: '1-192', level: 1, type: 'tf', cat: 'adab',
    q: { ar: 'من السنة أن نبدأ بالرِّجل اليمنى عندما نلبس الحذاء.', en: 'When putting on shoes, the Sunnah is to start with the right foot.' },
    answer: true,
    explain: {
      ar: 'قال النبي ﷺ: «إذا انتعل أحدكم فليبدأ باليمين، وإذا نزع فليبدأ بالشمال».',
      en: 'The Prophet ﷺ said: “When one of you puts on his shoes, let him start with the right, and when he takes them off, let him start with the left.”',
    },
    source: { ar: 'صحيح البخاري، كتاب اللباس؛ صحيح مسلم، كتاب اللباس والزينة', en: 'Sahih al-Bukhari, Book of Dress; Sahih Muslim, Book of Clothing and Adornment' },
  },

  // ---------- Level 1 who am I? ----------

  {
    id: '1-193', level: 1, type: 'who', cat: 'aqeedah',
    clues: {
      ar: [
        'جئتُ مرةً في صورة رجل شديد بياض الثياب، شديد سواد الشعر، وسألتُ النبيَّ ﷺ عن الإسلام والإيمان والإحسان.',
        'كنتُ ألقى النبيَّ ﷺ في كل ليلة من رمضان فأدارسه القرآن.',
        'أنا الملَك الذي نزل بالقرآن من عند الله على النبي محمد ﷺ.',
      ],
      en: [
        'Once I came looking like a man with very white clothes and very black hair, and asked the Prophet ﷺ about Islam, iman and ihsan.',
        'Every night of Ramadan I met the Prophet ﷺ and went over the Quran with him.',
        'I am the angel who brought the Quran down from Allah to Prophet Muhammad ﷺ.',
      ],
    },
    options: { ar: ['جبريل', 'ميكائيل', 'إسرافيل', 'مالك'], en: ['Jibril (Gabriel)', 'Mika’il (Michael)', 'Israfil', 'Malik'] },
    answer: 0,
    explain: {
      ar: 'سمّى الله جبريلَ ﴿ٱلرُّوحُ ٱلْأَمِينُ﴾، لأنه أمين على وحي الله الذي يبلّغه للأنبياء.',
      en: 'Allah calls Jibril “ar-Ruh al-Amin” (the Trustworthy Spirit), because he faithfully delivers Allah’s revelation to the prophets.',
    },
    source: {
      ar: 'صحيح مسلم 8؛ صحيح البخاري 6؛ سورة الشعراء، الآيتان 193–194',
      en: 'Sahih Muslim 8; Sahih al-Bukhari 6; Quran 26:193–194',
    },
  },
  {
    id: '1-194', level: 1, type: 'who', cat: 'aqeedah',
    clues: {
      ar: [
        'يوم أُحد رآني سعد بن أبي وقاص أنا وجبريل في ثياب بيض، عن يمين النبي ﷺ وعن شماله.',
        'كان النبي ﷺ يفتتح صلاته في الليل بدعاء فيه اسمي مع جبريل وإسرافيل.',
        'ذكر الله اسمي في سورة البقرة بعد اسم جبريل مباشرة.',
      ],
      en: [
        'On the day of Uhud, Sa‘d ibn Abi Waqqas saw me and Jibril in white clothes, on the right and left of the Prophet ﷺ.',
        'The Prophet ﷺ began his night prayer with a dua that mentions my name, together with Jibril and Israfil.',
        'Allah mentions my name in Surah Al-Baqarah, right after Jibril’s name.',
      ],
    },
    options: { ar: ['ميكائيل', 'جبريل', 'إسرافيل', 'مالك'], en: ['Mika’il (Michael)', 'Jibril (Gabriel)', 'Israfil', 'Malik'] },
    answer: 0,
    explain: {
      ar: 'ميكائيل من الملائكة العظام، وكان النبي ﷺ يقول في دعائه: «اللهم ربَّ جبرائيل وميكائيل وإسرافيل».',
      en: 'Mika’il is one of the great angels. The Prophet ﷺ used to say in his dua: “O Allah, Lord of Jibril, Mika’il and Israfil…”',
    },
    source: {
      ar: 'سورة البقرة، الآية 98؛ صحيح مسلم 770؛ صحيح مسلم، كتاب الفضائل (حديث سعد يوم أحد)',
      en: 'Quran 2:98; Sahih Muslim 770; Sahih Muslim, Book of Virtues (Sa‘d at Uhud)',
    },
  },

  // ---------- Level 1 put in order ----------

  {
    id: '1-195', level: 1, type: 'order', cat: 'aqeedah',
    q: {
      ar: 'رتّب أول أربعة من أركان الإيمان كما جاءت في القرآن والحديث، من الأول إلى الرابع.',
      en: 'Put the first four pillars of iman in order, as they come in the Quran and hadith — from first to fourth.',
    },
    items: {
      ar: ['الإيمان بالله', 'الإيمان بالملائكة', 'الإيمان بالكتب', 'الإيمان بالرسل'],
      en: ['Believing in Allah', 'Believing in the angels', 'Believing in the books', 'Believing in the messengers'],
    },
    explain: {
      ar: 'قال النبي ﷺ لجبريل: الإيمان «أن تؤمن بالله، وملائكته، وكتبه، ورسله، واليوم الآخر، وتؤمن بالقدر خيره وشره». فأركان الإيمان ستة.',
      en: 'The Prophet ﷺ told Jibril that iman is to believe in Allah, His angels, His books, His messengers, the Last Day, and qadar (Allah’s decree), the good and the bad. That makes six pillars.',
    },
    source: { ar: 'سورة البقرة، الآية 285؛ صحيح مسلم 8', en: 'Quran 2:285; Sahih Muslim 8' },
  },
  {
    id: '1-196', level: 1, type: 'order', cat: 'worship',
    q: {
      ar: 'رتّب هذه الصلوات حسب وقتها في اليوم، من بعد الظهيرة إلى الليل.',
      en: 'Put these prayers in the order we pray them, from just after midday until night.',
    },
    items: { ar: ['الظهر', 'العصر', 'المغرب', 'العشاء'], en: ['Dhuhr', 'Asr', 'Maghrib', 'Isha'] },
    explain: {
      ar: 'يبدأ يومنا بالفجر، ثم الظهر بعد زوال الشمس، ثم العصر، ثم المغرب بعد غروبها، ثم العشاء في الليل.',
      en: 'Our day starts with Fajr, then Dhuhr just after midday, then Asr in the afternoon, Maghrib after sunset, and Isha at night.',
    },
    source: {
      ar: 'صحيح مسلم، كتاب المساجد ومواضع الصلاة (باب أوقات الصلوات الخمس)',
      en: 'Sahih Muslim, Book of Mosques and Places of Prayer (times of the five prayers)',
    },
  },
  {
    id: '1-197', level: 1, type: 'order', cat: 'worship',
    q: { ar: 'رتّب أول أربع جمل في الأذان، من الأولى إلى الرابعة.', en: 'Put the first four phrases of the adhan in order, from first to fourth.' },
    items: {
      ar: ['الله أكبر', 'أشهد أن لا إله إلا الله', 'أشهد أن محمدًا رسول الله', 'حيّ على الصلاة'],
      en: ['Allahu Akbar', 'Ash-hadu an la ilaha illa Allah', 'Ash-hadu anna Muhammadan rasulullah', 'Hayya ‘ala as-salah'],
    },
    explain: {
      ar: 'يبدأ الأذان بالتكبير، ثم الشهادتين، ثم «حيّ على الصلاة»، ثم «حيّ على الفلاح»، ويُختم بـ«لا إله إلا الله».',
      en: 'The adhan starts with “Allahu Akbar”, then the two testimonies, then “Come to prayer”, then “Come to success”, and ends with “La ilaha illa Allah”.',
    },
    source: {
      ar: 'سنن أبي داود، كتاب الصلاة (حديث عبد الله بن زيد في الأذان)',
      en: 'Sunan Abi Dawud, Book of Prayer (hadith of ‘Abdullah ibn Zayd on the adhan)',
    },
  },
  {
    id: '1-198', level: 1, type: 'order', cat: 'fiqh',
    q: { ar: 'رتّب فروض الوضوء، من أول عضو إلى آخر عضو.', en: 'Put the main parts of wudu in order, from first to last.' },
    items: {
      ar: ['غسل الوجه', 'غسل اليدين إلى المرفقين', 'مسح الرأس', 'غسل القدمين إلى الكعبين'],
      en: ['Wash the face', 'Wash the arms up to the elbows', 'Wipe over the head', 'Wash the feet up to the ankles'],
    },
    explain: {
      ar: 'هذا الترتيب جاء في آية الوضوء، والمحافظة عليه فرضٌ عند الحنابلة. ومن السنة أن نغسل الكفّين قبل ذلك كله.',
      en: 'This is the order in the verse of wudu, and in the Hanbali school keeping this order is obligatory. It is Sunnah to wash our hands before all of this.',
    },
    source: {
      ar: 'سورة المائدة، الآية 6؛ الروض المربع، كتاب الطهارة (باب فروض الوضوء وصفته)',
      en: 'Quran 5:6; ar-Rawd al-Murbi‘, Book of Purification (chapter on the obligatory acts of wudu)',
    },
  },
  {
    id: '1-199', level: 1, type: 'order', cat: 'fiqh',
    q: {
      ar: 'رتّب أفعال الركعة الأولى من الصلاة كما نفعلها، من البداية.',
      en: 'Put these actions of the first rak‘ah of the prayer in the order we do them, starting from the beginning.',
    },
    items: {
      ar: ['التكبير: الله أكبر', 'قراءة الفاتحة', 'الركوع', 'السجود'],
      en: ['Say “Allahu Akbar” (takbir)', 'Recite Al-Fatihah', 'Ruku (bowing)', 'Sujud (prostration)'],
    },
    explain: {
      ar: 'علّم النبي ﷺ رجلًا الصلاة فقال: «إذا قمتَ إلى الصلاة فكبّر، ثم اقرأ ما تيسّر معك من القرآن، ثم اركع حتى تطمئن راكعًا… ثم اسجد حتى تطمئن ساجدًا».',
      en: 'The Prophet ﷺ taught a man to pray: “When you stand to pray, say takbir, then recite what you can of the Quran, then bow until you are calm in ruku… then prostrate until you are calm in sujud.”',
    },
    source: {
      ar: 'صحيح البخاري 757، صحيح مسلم 397؛ الروض المربع، كتاب الصلاة (باب أركان الصلاة)',
      en: 'Sahih al-Bukhari 757; Sahih Muslim 397; ar-Rawd al-Murbi‘, Book of Prayer (pillars of the prayer)',
    },
  },
  {
    id: '1-200', level: 1, type: 'order', cat: 'adab',
    q: { ar: 'رتّب سنن النوم كما علّمنا النبي ﷺ، من قبل النوم إلى الاستيقاظ.', en: 'Put the Sunnah bedtime steps in order, from getting ready for bed to waking up.' },
    items: {
      ar: ['نتوضأ', 'نضطجع على الجنب الأيمن', 'نقول: باسمك اللهم أموت وأحيا', 'نستيقظ ونقول: الحمد لله الذي أحيانا'],
      en: ['Make wudu', 'Lie down on the right side', 'Say: “Bismika Allahumma amutu wa ahya”', 'Wake up and say: “Alhamdu lillahil-ladhi ahyana”'],
    },
    explain: {
      ar: 'قال النبي ﷺ: «إذا أتيتَ مضجعك فتوضأ وضوءك للصلاة، ثم اضطجع على شقّك الأيمن»، ثم نذكر الله حتى ننام، ونحمده إذا استيقظنا.',
      en: 'The Prophet ﷺ said: “When you go to bed, make wudu as for prayer, then lie on your right side.” Then we remember Allah until we fall asleep, and praise Him when we wake up.',
    },
    source: { ar: 'صحيح البخاري 247، صحيح مسلم 2710؛ صحيح البخاري 6312', en: 'Sahih al-Bukhari 247; Sahih Muslim 2710; Sahih al-Bukhari 6312' },
  },
);
