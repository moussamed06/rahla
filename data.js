// Everything the site says. Text is always [English, French, Arabic].
window.RAHLA = {
stops: [
  {"id":"nouakchott","name":["Nouakchott","Nouakchott","نواكشوط"],"line":["Fishing port and painted boats","Port de pêche et pirogues peintes","ميناء الصيد والقوارب الملونة"],"at":[12.5,71.72]},
  {"id":"trarza","name":["Trarza","Trarza","الترارزة"],"more":["boutilimit","trarza2"],"line":["Senegal River, Diawling wetlands and the scholars' town of Boutilimit","Fleuve Sénégal, zones humides du Diawling et Boutilimit, ville de savants","نهر السنغال ومستنقعات جاولينغ وبوتلميت مدينة العلم"],"at":[13.56,83.43]},
  {"id":"brakna","name":["Brakna","Brakna","البراكنة"],"line":["Lake Aleg and herding country","Lac d'Aleg et terres d'élevage","بحيرة ألاك ومراعي الماشية"],"at":[27.88,79.48]},
  {"id":"gorgol","name":["Gorgol","Gorgol","كوركول"],"line":["Kaédi and river farming","Kaédi et cultures du fleuve","كيهيدي وزراعة ضفاف النهر"],"at":[31.06,86.12]},
  {"id":"guidimaka","name":["Guidimaka","Guidimakha","كيديماغا"],"line":["The green south","Le Sud verdoyant","الجنوب الأخضر"],"at":[41.06,93.58]},
  {"id":"assaba","name":["Assaba","Assaba","لعصابة"],"line":["Kiffa's glass beads","Les perles de verre de Kiffa","خرز كيفه الزجاجي"],"at":[46.97,82.69]},
  {"id":"gharbi","name":["Hodh El Gharbi","Hodh El Gharbi","الحوض الغربي"],"line":["Sandstone around Aioun","Les grès d'Aïoun","صخور لعيون الرملية"],"at":[60.53,82.39]},
  {"id":"chargui","name":["Hodh Ech Chargui","Hodh Ech Chargui","الحوض الشرقي"],"line":["Oualata's painted houses","Les maisons peintes de Oualata","بيوت ولاته المزخرفة"],"at":[80.08,77.61]},
  {"id":"tagant","name":["Tagant","Tagant","تكانت"],"line":["Tichitt and the plateau","Tichitt et le plateau","تيشيت والهضبة"],"at":[61.36,69.1]},
  {"id":"adrar","name":["Adrar","Adrar","أدرار"],"line":["Chinguetti","Chinguetti","شنقيط"],"at":[39.7,54.03]},
  {"id":"tiris","name":["Tiris Zemmour","Tiris Zemmour","تيرس زمور"],"line":["Zouérat, where the ore train starts","Zouérat, départ du train minéralier","ازويرات، منطلق قطار الحديد"],"at":[38.86,37.09]},
  {"id":"dakhlet","name":["Dakhlet Nouadhibou","Dakhlet Nouadhibou","داخلت نواذيبو"],"line":["Where the train meets the Atlantic","Là où le train rejoint l'Atlantique","حيث يلتقي القطار بالأطلسي"],"at":[4.24,50.6]},
  {"id":"inchiri","name":["Inchiri","Inchiri","إينشيري"],"line":["Akjoujt and the open desert","Akjoujt et le grand désert","أكجوجت والصحراء المفتوحة"],"at":[24.32,59.33]}
],
// history cards, oldest first
cards: [
  {"stop":8,"when":["About 2000 BC","Vers 2000 av. J.-C.","نحو 2000 ق.م"],"photo":"tagant2","src":"Comptes Rendus Geoscience","url":"https://comptes-rendus.academie-sciences.fr/geoscience/articles/en/10.1016/j.crte.2009.04.005/","q":["How old are the first stone villages here?","Quel âge ont les premiers villages de pierre ?","كم عمر أولى القرى الحجرية هنا؟"],"a":["About 4,000 years. Herders who also grew millet built stone settlements along the Tichitt cliffs, long before the town in this photo.","Environ 4 000 ans. Des éleveurs qui cultivaient aussi le mil ont bâti en pierre le long des falaises de Tichitt, bien avant la ville de cette photo.","نحو 4000 سنة. بنى رعاة كانوا يزرعون الدخن أيضا قرى من الحجر على طول جروف تيشيت، قبل المدينة الظاهرة في الصورة بزمن طويل."]},
  {"stop":12,"when":["First millennium BC","Ier millénaire av. J.-C.","الألف الأول ق.م"],"photo":"inchiri2","src":"CUPRUM project, HAL","url":"https://halshs.archives-ouvertes.fr/halshs-02014784v1/file/CUPRUM-MCM-2018_FINAL.pdf","q":["When did people first mine copper near Akjoujt?","Quand a-t-on commencé à extraire le cuivre près d'Akjoujt ?","متى بدأ استخراج النحاس قرب أكجوجت؟"],"a":["In the first millennium BC, perhaps earlier. The old mine is called the Grotte aux Chauves-souris, the cave of bats.","Au premier millénaire av. J.-C., peut-être avant. La mine ancienne s'appelle la Grotte aux Chauves-souris.","في الألف الأول قبل الميلاد، وربما قبل ذلك. ويعرف المنجم القديم باسم مغارة الخفافيش."]},
  {"stop":8,"when":["About 500 BC","Vers 500 av. J.-C.","نحو 500 ق.م"],"photo":"tagant","src":"Comptes Rendus Geoscience","url":"https://comptes-rendus.academie-sciences.fr/geoscience/articles/en/10.1016/j.crte.2009.04.005/","q":["Why were the cliff villages abandoned?","Pourquoi les villages des falaises ont-ils été abandonnés ?","لماذا هجرت قرى الجروف؟"],"a":["The rain failed. A severe dry spell in the middle of the first millennium BC ended their way of farming. The mosque in the photo is far more recent.","La pluie a manqué. Une forte sécheresse, au milieu du premier millénaire av. J.-C., a mis fin à leur agriculture. La mosquée de la photo est bien plus récente.","انقطع المطر. أنهى جفاف شديد في منتصف الألف الأول قبل الميلاد نمط زراعتهم. أما المسجد في الصورة فأحدث بكثير."]},
  {"stop":6,"when":["About 977","Vers 977","نحو 977"],"photo":"gharbi2","src":"Wikipedia: Aoudaghost","url":"https://en.wikipedia.org/wiki/Aoudaghost","q":["How far was Aoudaghost from the city of Ghana?","À quelle distance Aoudaghost était-elle de la ville de Ghana ?","كم كانت المسافة بين أودغست ومدينة غانة؟"],"a":["Ten days for a lightly loaded caravan, according to the traveller Ibn Hawqal.","Dix jours pour une caravane peu chargée, selon le voyageur Ibn Hawqal.","عشرة أيام لقافلة خفيفة الحمل، كما ذكر الرحالة ابن حوقل."]},
  {"stop":7,"when":["11th century","XIe siècle","القرن الحادي عشر"],"photo":"chargui2","src":"Wikipedia: Koumbi Saleh","url":"https://en.wikipedia.org/wiki/Koumbi_Saleh","q":["Was the capital of the Ghana Empire in this region?","La capitale de l'empire du Ghana était-elle dans cette région ?","هل كانت عاصمة إمبراطورية غانة في هذه الولاية؟"],"a":["Possibly. The ruins of Koumbi Saleh were long taken for it, but no inscription proves it and scholars still disagree. The photo shows Oualata.","Peut-être. On l'a longtemps reconnue dans les ruines de Koumbi Saleh, mais aucune inscription ne le prouve et les spécialistes en débattent. La photo montre Oualata.","ربما. عدت أطلال كومبي صالح عاصمة لها زمنا طويلا، لكن لا نقش يثبت ذلك وما زال الباحثون مختلفين. الصورة لولاته."]},
  {"stop":6,"when":["1054","1054","1054"],"photo":"gharbi","src":"Wikipedia: Aoudaghost","url":"https://en.wikipedia.org/wiki/Aoudaghost","q":["Who captured Aoudaghost in 1054?","Qui a pris Aoudaghost en 1054 ?","من استولى على أودغست سنة 1054؟"],"a":["The Almoravids. The town's ruins are thought to be at Tegdaoust, which French archaeologists dug between 1960 and 1976.","Les Almoravides. Ses ruines seraient à Tegdaoust, fouillé par des archéologues français de 1960 à 1976.","المرابطون. ويرجح أن أطلالها في تكداوست، حيث نقب علماء آثار فرنسيون بين 1960 و1976."]},
  {"stop":9,"when":["From the 13th century","Dès le XIIIe siècle","منذ القرن الثالث عشر"],"photo":"adrar","src":"Wikipedia: Chinguetti","url":"https://en.wikipedia.org/wiki/Chinguetti","q":["Why was this country called Bilad Shinqit?","Pourquoi appelait-on ce pays Bilad Chinguit ?","لماذا سميت هذه البلاد بلاد شنقيط؟"],"a":["It means the land of Chinguetti. Pilgrims gathered here on the way to Mecca, and the town's name came to stand for the whole country.","Cela veut dire le pays de Chinguetti. Les pèlerins s'y rassemblaient avant La Mecque, et le nom de la ville a fini par désigner tout le pays.","نسبة إلى مدينة شنقيط. كان الحجاج يجتمعون فيها في طريقهم إلى مكة، حتى صار اسمها يطلق على البلاد كلها."]},
  {"stop":7,"when":["1352","1352","1352"],"photo":"chargui","src":"Wikipedia: Oualata","url":"https://en.wikipedia.org/wiki/Oualata","q":["Which famous traveller stayed in Oualata in 1352?","Quel grand voyageur a séjourné à Oualata en 1352 ?","أي رحالة شهير أقام في ولاته سنة 1352؟"],"a":["Ibn Battuta. He stayed about fifty days, and was struck by how respected and independent the women were.","Ibn Battuta. Il y est resté une cinquantaine de jours et a été frappé par le respect et l'indépendance dont jouissaient les femmes.","ابن بطوطة. أقام فيها نحو خمسين يوما، وأدهشه ما تحظى به النساء من احترام واستقلال."]},
  {"stop":4,"when":["Before colonial rule","Avant la colonisation","قبل الاستعمار"],"photo":"guidimaka","src":"Wikipedia: Guidimakha","url":"https://en.wikipedia.org/wiki/Guidimakha","q":["Where does the name Guidimaka come from?","D'où vient le nom Guidimakha ?","من أين جاء اسم كيديماغا؟"],"a":["From Guidimakha, a Soninke confederacy that stretched across today's southern Mauritania and western Mali.","Du Guidimakha, une confédération soninkée à cheval sur le sud de la Mauritanie et l'ouest du Mali actuels.","من كيديماغا، وهي اتحاد سوننكي امتد بين جنوب موريتانيا وغرب مالي الحاليين."]},
  {"stop":11,"when":["1445","1445","1445"],"photo":"dakhlet2","src":"Wikipedia: Arguin","url":"https://en.wikipedia.org/wiki/Arguin","q":["What did Portugal set up on Arguin island in 1445?","Qu'a installé le Portugal sur l'île d'Arguin en 1445 ?","ماذا أقامت البرتغال في جزيرة أرغين سنة 1445؟"],"a":["A trading post, which dealt in gum arabic and in enslaved people. This view of the later fort was painted around 1665.","Un comptoir où l'on achetait de la gomme arabique et des personnes réduites en esclavage. Cette vue du fort date d'environ 1665.","مركزا تجاريا للصمغ العربي وللاتجار بالمستعبدين. رسمت هذه اللوحة للحصن نحو سنة 1665."]},
  {"stop":9,"when":["1487","1487","1487"],"photo":"adrar3","src":"Colonial Voyage","url":"https://www.colonialvoyage.com/?p=534","q":["What did the Portuguese open at Ouadane in 1487?","Qu'ont ouvert les Portugais à Ouadane en 1487 ?","ماذا افتتح البرتغاليون في وادان سنة 1487؟"],"a":["A trading house, deep inland and far from their base on the coast at Arguin.","Une maison de commerce, loin dans les terres et loin de leur base côtière d'Arguin.","دارا للتجارة في عمق الصحراء، بعيدا عن قاعدتهم الساحلية في أرغين."]},
  {"stop":11,"when":["1630s","Années 1630","ثلاثينيات القرن 17"],"photo":"dakhlet","src":"Wikipedia: Arguin","url":"https://en.wikipedia.org/wiki/Arguin","q":["Who took Arguin from the Portuguese?","Qui a pris Arguin aux Portugais ?","من انتزع أرغين من البرتغاليين؟"],"a":["The Dutch, in the 1630s. The photo is today's fishing harbour at Nouadhibou, further north.","Les Néerlandais, dans les années 1630. La photo montre le port de pêche actuel de Nouadhibou, plus au nord.","الهولنديون في ثلاثينيات القرن السابع عشر. والصورة لميناء الصيد الحالي في نواذيبو إلى الشمال."]},
  {"stop":2,"when":["17th to 19th century","Du XVIIe au XIXe siècle","من القرن 17 إلى 19"],"photo":"brakna","src":"Wikipedia: Emirate of Trarza","url":"https://en.wikipedia.org/wiki/Emirate_of_Trarza","q":["Who ruled the north bank of the Senegal River?","Qui dominait la rive nord du fleuve Sénégal ?","من حكم الضفة الشمالية لنهر السنغال؟"],"a":["Three emirates: Brakna, Trarza and Tagant. Their names live on as regions today.","Trois émirats : le Brakna, le Trarza et le Tagant. Leurs noms sont restés ceux de régions actuelles.","ثلاث إمارات: البراكنة والترارزة وتكانت. وما زالت أسماؤها أسماء ولايات اليوم."]},
  {"stop":1,"when":["18th century","XVIIIe siècle","القرن الثامن عشر"],"photo":"trarza","src":"Wikipedia: Emirate of Trarza","url":"https://en.wikipedia.org/wiki/Emirate_of_Trarza","q":["What did European traders want from Trarza?","Que cherchaient les marchands européens au Trarza ?","ماذا كان يريد التجار الأوروبيون من الترارزة؟"],"a":["Gum arabic, the dried sap of acacia trees, used in making cloth. The emirs taxed the trade.","La gomme arabique, sève séchée de l'acacia, utile à la fabrication des tissus. Les émirs taxaient ce commerce.","الصمغ العربي، وهو عصارة شجر الطلح المجففة، ويستعمل في صناعة النسيج. وكان الأمراء يفرضون الضرائب على تجارته."]},
  {"stop":1,"when":["1825","1825","1825"],"photo":"trarza","src":"Wikipedia: Franco-Trarzan War","url":"https://en.wikipedia.org/wiki/Franco-Trarzan_War_of_1825","q":["How did a marriage plan help start a war?","Comment un projet de mariage a-t-il mené à la guerre ?","كيف أسهم مشروع زواج في إشعال حرب؟"],"a":["Emir Muhammad al-Habib planned to marry Njembot Mbodj, heiress of Waalo across the river. France saw a threat to its hold there and went to war.","L'émir Muhammad al-Habib voulait épouser Njembot Mbodj, héritière du Waalo, sur l'autre rive. La France y a vu une menace et est entrée en guerre.","أراد الأمير محمد الحبيب الزواج من جمبت امبودج، وريثة مملكة والو على الضفة الأخرى. رأت فرنسا في ذلك تهديدا لنفوذها فدخلت الحرب."]},
  {"stop":1,"when":["1830s","Années 1830","ثلاثينيات القرن 19"],"photo":"trarza2","src":"Sidiyya Baba, AODL","url":"https://aodl.org/islamicmodernity/sidiyyababa/essays/178-673-6/","q":["Who made Boutilimit a home of books?","Qui a fait de Boutilimit une ville de livres ?","من جعل بوتلميت دارا للكتب؟"],"a":["Sidiyya al-Kabir, a scholar who had studied near Timbuktu and made Boutilimit his base. In the 1830s he began collecting manuscripts in Morocco. They became the core of his family's great library.","Sidiyya al-Kabir, un savant formé près de Tombouctou, qui fit de Boutilimit sa base. Dans les années 1830, il commença à réunir des manuscrits au Maroc. Ils formèrent le cœur de la grande bibliothèque familiale.","الشيخ سيديا الكبير، وهو عالم درس قرب تمبكتو واتخذ بوتلميت مقرا له. بدأ في ثلاثينيات القرن 19 يجمع المخطوطات في المغرب، فصارت نواة مكتبة أسرته الكبيرة."]},
  {"stop":8,"when":["May 1905","Mai 1905","مايو 1905"],"photo":"tagant3","src":"Wikipedia: Colonial Mauritania","url":"https://en.wikipedia.org/wiki/Colonial_Mauritania","q":["Who was killed at Tidjikja in 1905?","Qui a été tué à Tidjikja en 1905 ?","من قتل في تجكجة سنة 1905؟"],"a":["Xavier Coppolani, who was leading the French conquest. He died before his column could set out for Adrar. This colonial building still stands in ruins there.","Xavier Coppolani, qui dirigeait la conquête française. Il est mort avant le départ de sa colonne pour l'Adrar. Ce bâtiment colonial y est encore, en ruine.","كزافييه كوبولاني، قائد التوسع الفرنسي. قتل قبل أن تنطلق حملته نحو أدرار. وما زالت أطلال هذا المبنى الاستعماري قائمة هناك."]},
  {"stop":1,"when":["1924","1924","1924"],"photo":"boutilimit","src":"BlackPast","url":"https://www.blackpast.org/global-african-history/people-global-african-history/moktar-ould-daddah-1924-2003/","q":["Which president was born in Boutilimit?","Quel président est né à Boutilimit ?","أي رئيس ولد في بوتلميت؟"],"a":["Moktar Ould Daddah, born there on 25 December 1924. He became the first president of independent Mauritania.","Moktar Ould Daddah, né le 25 décembre 1924. Il devint le premier président de la Mauritanie indépendante.","المختار ولد داداه، المولود فيها يوم 25 ديسمبر 1924. وصار أول رئيس لموريتانيا المستقلة."]},
  {"stop":4,"when":["1930s","Années 1930","ثلاثينيات القرن 20"],"photo":null,"src":"GRDR atlas","url":"https://grdr.org/documents/ATLAS%20SPAP%20(materiels%20pour%20mise%20en%20page)/12_PDF%20HD/ATLAS%20OK/PDF%20OK/Atlas_074.pdf","q":["How did Guidimaka become linked to Marseille?","Comment le Guidimakha s'est-il lié à Marseille ?","كيف ارتبطت كيديماغا بمرسيليا؟"],"a":["People from the region began settling there in the 1930s, starting a lasting tie with France.","Des habitants de la région s'y sont installés à partir des années 1930, créant un lien durable avec la France.","بدأ أبناء المنطقة يستقرون هناك منذ ثلاثينيات القرن العشرين، فنشأت صلة دائمة بفرنسا."]},
  {"stop":5,"when":["1949","1949","1949"],"photo":"assaba","src":"Wikipedia: Kiffa beads","url":"https://en.wikipedia.org/wiki/Kiffa_beads","q":["What are Kiffa beads made of?","De quoi sont faites les perles de Kiffa ?","مم يصنع خرز كيفه؟"],"a":["Crushed glass, fused over an open fire, often in a sardine tin. Raymond Mauny was the first to describe them, in 1949.","De verre pilé, fondu sur un feu ouvert, souvent dans une boîte de sardines. Raymond Mauny les a décrites le premier, en 1949.","من زجاج مسحوق يصهر على نار مكشوفة، وغالبا في علبة سردين. وكان ريمون موني أول من وصفه سنة 1949."]},
  {"stop":0,"when":["1958","1958","1958"],"photo":"nouakchott","src":"Wikipedia: Nouakchott","url":"https://en.wikipedia.org/wiki/Nouakchott","q":["Why did Mauritania build a new capital?","Pourquoi la Mauritanie a-t-elle bâti une nouvelle capitale ?","لماذا بنت موريتانيا عاصمة جديدة؟"],"a":["It had none. The colony was run from Saint-Louis, in Senegal. Moktar Ould Daddah and his advisers chose this stretch of coast, and building began in 1958.","Elle n'en avait pas : la colonie était administrée depuis Saint-Louis, au Sénégal. Moktar Ould Daddah et ses conseillers ont choisi ce littoral, et le chantier a commencé en 1958.","لم تكن لها عاصمة، إذ كانت المستعمرة تدار من سان لويس في السنغال. اختار المختار ولد داداه ومستشاروه هذا الساحل، وبدأ البناء سنة 1958."]},
  {"stop":2,"when":["May 1958","Mai 1958","مايو 1958"],"photo":"brakna2","src":"US Library of Congress","url":"https://countrystudies.us/mauritania/15.htm","q":["What was decided at Aleg in May 1958?","Qu'a-t-on décidé à Aleg en mai 1958 ?","ماذا تقرر في ألاك في مايو 1958؟"],"a":["Rival political groups merged into one party, the Mauritanian Regroupment Party. Independence followed two and a half years later.","Des partis rivaux ont fusionné en un seul, le Parti du regroupement mauritanien. L'indépendance a suivi deux ans et demi plus tard.","اندمجت أحزاب متنافسة في حزب واحد هو حزب التجمع الموريتاني. وجاء الاستقلال بعد ذلك بسنتين ونصف."]},
  {"stop":0,"when":["28 November 1960","28 novembre 1960","28 نوفمبر 1960"],"photo":"nouakchott2","src":"Wikipedia: Nouakchott","url":"https://en.wikipedia.org/wiki/Nouakchott","q":["What happened on 28 November 1960?","Que s'est-il passé le 28 novembre 1960 ?","ماذا حدث يوم 28 نوفمبر 1960؟"],"a":["Mauritania became independent, with its new capital only just built. The city had been planned for about 15,000 people.","La Mauritanie est devenue indépendante, avec une capitale à peine construite, prévue pour environ 15 000 habitants.","نالت موريتانيا استقلالها، وعاصمتها الجديدة لم يكد بناؤها يكتمل، وقد خططت لنحو 15 ألف نسمة."]},
  {"stop":10,"when":["1963","1963","1963"],"photo":"tiris2","src":"Wikipedia: Mauritania Railway","url":"https://en.wikipedia.org/wiki/Mauritania_Railway","q":["What reached Zouérat in 1963?","Qu'est-ce qui a relié Zouérat à la mer en 1963 ?","ما الذي ربط ازويرات بالبحر سنة 1963؟"],"a":["The railway. It runs about 700 km to Nouadhibou, and was built to carry iron ore to the sea.","Le chemin de fer. Long d'environ 700 km jusqu'à Nouadhibou, il a été construit pour porter le minerai de fer à la mer.","السكة الحديدية. تمتد نحو 700 كم إلى نواذيبو، وبنيت لنقل خام الحديد إلى البحر."]},
  {"stop":10,"when":["1974","1974","1974"],"photo":"tiris","src":"Wikipedia: Zouérat","url":"https://en.wikipedia.org/wiki/Zou%C3%A9rat","q":["Who owned the iron mines before 1974?","À qui appartenaient les mines de fer avant 1974 ?","من كان يملك مناجم الحديد قبل 1974؟"],"a":["Miferma, a company controlled mostly by European interests. Mauritania nationalised it in 1974.","À la Miferma, contrôlée surtout par des intérêts européens. La Mauritanie l'a nationalisée en 1974.","شركة ميفرما التي كانت تسيطر عليها مصالح أوروبية في الغالب. أممتها موريتانيا سنة 1974."]},
  {"stop":3,"when":["Late 1980s","Fin des années 1980","أواخر الثمانينيات"],"photo":"gorgol2","src":"Aramco World","url":"https://archive.aramcoworld.com/issue/200304/the.beauty.that.heals.htm","q":["How did Kaédi's builders learn to make domes?","Comment les maçons de Kaédi ont-ils appris à bâtir des coupoles ?","كيف تعلم بناؤو كيهيدي تشييد القباب؟"],"a":["By trying. Architects and local workers spent two years testing shapes on the site before building the hospital's extension.","En essayant. Architectes et ouvriers locaux ont testé des formes sur place pendant deux ans avant de bâtir l'extension de l'hôpital.","بالتجربة. أمضى المعماريون والعمال المحليون سنتين في اختبار الأشكال في الموقع قبل بناء توسعة المستشفى."]},
  {"stop":5,"when":["Early 1990s","Début des années 1990","مطلع التسعينيات"],"photo":null,"src":"Wikipedia: Kiffa beads","url":"https://en.wikipedia.org/wiki/Kiffa_beads","q":["Did the craft of Kiffa beads die out?","L'art des perles de Kiffa a-t-il disparu ?","هل اندثرت حرفة خرز كيفه؟"],"a":["Almost. From the early 1990s, groups of women began making them again with much the same methods.","Presque. Au début des années 1990, des groupes de femmes ont recommencé à en fabriquer, avec à peu près les mêmes méthodes.","كادت. ومنذ مطلع التسعينيات عادت مجموعات من النساء إلى صنعه بالطرق نفسها تقريبا."]},
  {"stop":12,"when":["1992","1992","1992"],"photo":"inchiri","src":"Wikipedia: Akjoujt","url":"https://en.wikipedia.org/wiki/Akjoujt","q":["What did Akjoujt's old copper mine become in 1992?","Qu'est devenue l'ancienne mine de cuivre d'Akjoujt en 1992 ?","إلام تحول منجم النحاس القديم في أكجوجت سنة 1992؟"],"a":["A gold mine. The photo shows the dunes of Inchiri.","Une mine d'or. La photo montre les dunes de l'Inchiri.","إلى منجم ذهب. والصورة لكثبان إينشيري."]},
  {"stop":3,"when":["1995","1995","1995"],"photo":"gorgol","src":"Archnet","url":"https://archnet.org/sites/243","q":["Which hospital won an international architecture prize?","Quel hôpital a reçu un prix international d'architecture ?","أي مستشفى نال جائزة معمارية دولية؟"],"a":["Kaédi's. Its domes of hand-fired local brick were designed to stay naturally cool. It received the Aga Khan Award in 1995.","Celui de Kaédi. Ses coupoles en brique locale cuite à la main ont été conçues pour rester fraîches naturellement. Il a reçu le prix Aga Khan en 1995.","مستشفى كيهيدي. صممت قبابه من الآجر المحلي المشوي يدويا لتبقى باردة طبيعيا، ونال جائزة الآغا خان سنة 1995."]},
  {"stop":9,"when":["Today","Aujourd'hui","اليوم"],"photo":"adrar2","src":"Al Jazeera","url":"https://www.aljazeera.com/features/2026/4/27/the-man-guarding-mauritanias-rare-islamic-texts","q":["What do some Chinguetti families still guard?","Que gardent encore certaines familles de Chinguetti ?","ماذا تحفظ بعض أسر شنقيط حتى اليوم؟"],"a":["Libraries of manuscripts handed down from one generation to the next. One family looks after about 1,400 of them.","Des bibliothèques de manuscrits transmises de génération en génération. Une seule famille en garde environ 1 400.","مكتبات مخطوطات تتوارثها جيلا بعد جيل. وتحفظ أسرة واحدة نحو 1400 مخطوط."]}
],
// buttons, headings and page titles
ui: {
  title: ["Rahla","Rahla","راحلة"],
  desc: ["A journey around Mauritania in photographs, with its history in flash cards.","Un voyage autour de la Mauritanie en photographies, avec son histoire en cartes à retourner.","رحلة حول موريتانيا بالصور، وتاريخها في بطاقات تعليمية."],
  alt: ["A camel caravan crossing orange dunes near Chinguetti","Une caravane de chameaux dans les dunes orange près de Chinguetti","قافلة جمال تعبر كثبانا برتقالية قرب شنقيط"],
  alt2: ["A camel in Tidjikja wearing a rahla, the traditional wooden saddle","Un chameau à Tidjikja portant une rahla, la selle traditionnelle en bois","جمل في تجكجة عليه راحلة، وهي الرحل الخشبي التقليدي"],
  nh: ["History","Histoire","التاريخ"],
  nm: ["Map","Carte","الخريطة"],
  tag: ["A journey around Mauritania, region by region","Un voyage autour de la Mauritanie, région par région","رحلة حول موريتانيا، ولاية بعد ولاية"],
  go: ["Start with the history","Commencer par l'histoire","ابدأ بالتاريخ"],
  hh: ["History, one node at a time","L'histoire, étape par étape","التاريخ، محطة بعد محطة"],
  hl: ["Pick a date, read the question, then turn the card for the answer.","Choisissez une date, lisez la question, puis retournez la carte.","اختر تاريخا، واقرأ السؤال، ثم اقلب البطاقة لترى الجواب."],
  pv: ["Earlier","Avant","الأقدم"],
  nx: ["Later","Après","الأحدث"],
  show: ["Turn for the answer","Voir la réponse","اقلب لترى الجواب"],
  back: ["Back to the question","Revoir la question","العودة إلى السؤال"],
  src: ["Source","Source","المصدر"],
  photo: ["Photo","Photo","الصورة"],
  mh: ["Thirteen stops around the country","Treize étapes autour du pays","ثلاث عشرة محطة حول البلاد"],
  rh: ["The saddle that named this site","La selle qui a donné son nom au site","الراحلة التي أعطت الموقع اسمه"],
  rl: ["A rahla is the camel saddle, seen here in Tidjikja. In Arabic the word is one letter away from رحلة, \"journey\".","La rahla est la selle de chameau, ici à Tidjikja. En arabe, le mot est à une lettre de رحلة, « voyage ».","الراحلة هي رحل الجمل، وتظهر هنا في تجكجة. ولا يفصلها عن كلمة «رحلة» سوى حرف واحد."],
  by: ["Made by","Réalisé par","من إنجاز"],
  me: ["Moussa Mohamed Sid’Ahmed","Moussa Mohamed Sid’Ahmed","موسى محمد سيد أحمد"],
  alt3: ["Portrait of Moussa Mohamed Sid’Ahmed","Portrait de Moussa Mohamed Sid’Ahmed","صورة موسى محمد سيد أحمد"],
  ch: ["Photographs and sources","Photographies et sources","الصور والمصادر"],
  cl: ["Most photos of Mauritania come from Wikimedia Commons and keep their own licences. Some were cropped. Each history card names its source.","La plupart des photos de la Mauritanie viennent de Wikimedia Commons et gardent leur licence. Certaines ont été recadrées. Chaque carte cite sa source.","معظم صور موريتانيا من ويكيميديا كومنز وتحتفظ برخصها، وقد اقتصت حواف بعضها. وتذكر كل بطاقة مصدرها."],
  gl: ["Visual guidelines","Charte visuelle","الدليل البصري"],
  cs: ["Show all photo credits","Voir tous les crédits","عرض جميع حقوق الصور"]
},
// photographs: author, licence and page on Wikimedia Commons
credits: {
 "hero": {
  "t": "RIM-3-18",
  "by": "Cremedelacreme",
  "lic": "CC BY-SA 4.0",
  "licu": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:RIM-3-18.jpg",
  "w": 1280,
  "h": 853,
  "alt": [
   "A caravan leaving Chinguetti across the dunes, 2018",
   "Une caravane quitte Chinguetti par les dunes, 2018",
   "قافلة تغادر شنقيط عبر الكثبان، 2018"
  ]
 },
 "saddle": {
  "t": "Tidjikja,rahla1",
  "by": "Bertramz",
  "lic": "CC BY-SA 3.0",
  "licu": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Tidjikja,rahla1.jpg",
  "w": 1280,
  "h": 945
 },
 "nouakchott": {
  "t": "Fishermen boat carrying sardines on Nouakchott beach (1623)",
  "by": "Valirian Guillot",
  "lic": "CC BY 2.0",
  "licu": "https://creativecommons.org/licenses/by/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Fishermen_boat_carrying_sardines_on_Nouakchott_beach_(1623).jpg",
  "w": 1500,
  "h": 1000,
  "alt": [
   "Bringing in a sardine boat on Nouakchott beach",
   "Retour de pêche à la sardine sur la plage de Nouakchott",
   "عودة قارب السردين إلى شاطئ نواكشوط"
  ]
 },
 "nouakchott2": {
  "t": "15-Nouakchott-eH-R0058185",
  "by": "Laminesall96",
  "lic": "CC BY-SA 4.0",
  "licu": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:15-Nouakchott-eH-R0058185.jpg",
  "w": 1280,
  "h": 960
 },
 "trarza": {
  "t": "WL-Sénégal-Rosso-Traversée du fleuve Sénégal",
  "by": "WILLAV-FR",
  "lic": "CC BY-SA 4.0",
  "licu": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:WL-S%C3%A9n%C3%A9gal-Rosso-Travers%C3%A9e_du_fleuve_S%C3%A9n%C3%A9gal.jpg",
  "w": 1500,
  "h": 1125,
  "alt": [
   "Crossing the Senegal River at Rosso",
   "Traversée du fleuve Sénégal à Rosso",
   "عبور نهر السنغال عند روصو"
  ]
 },
 "boutilimit": {
  "t": "Boutilimit after rain",
  "by": "Moussa Mohamed Sid’Ahmed",
  "lic": "",
  "licu": "",
  "page": "",
  "w": 1206,
  "h": 807,
  "alt": [
   "A street in Boutilimit after rain",
   "Une rue de Boutilimit après la pluie",
   "شارع في بوتلميت بعد المطر"
  ]
 },
 "trarza2": {
  "t": "Boutilimit,desert-E",
  "by": "Bertramz",
  "lic": "CC BY-SA 3.0",
  "licu": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Boutilimit,desert-E.jpg",
  "w": 1280,
  "h": 857,
  "alt": [
   "Boutilimit and its dunes, seen from the desert edge",
   "Boutilimit et ses dunes, vus depuis le désert",
   "بوتلميت وكثبانها كما تبدو من طرف الصحراء"
  ]
 },
 "brakna": {
  "t": "Aleg, Mauritania (10.3897-zookeys.673.10265) Figure 3",
  "by": "Rafael Márquez, in Sánchez-Vialas et al. 2017",
  "lic": "CC BY 4.0",
  "licu": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Aleg,_Mauritania_(10.3897-zookeys.673.10265)_Figure_3.jpg",
  "w": 1280,
  "h": 654,
  "alt": [
   "Livestock at a seasonal pond near Aleg",
   "Troupeau près d’une mare temporaire à Aleg",
   "ماشية عند بركة موسمية قرب ألاك"
  ]
 },
 "brakna2": {
  "t": "Aleg,main-street",
  "by": "Bertramz",
  "lic": "CC BY-SA 3.0",
  "licu": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Aleg,main-street.jpg",
  "w": 1280,
  "h": 857
 },
 "gorgol": {
  "t": "KaediRegionalHospital2",
  "by": "Alexis Doucet",
  "lic": "CC BY-SA 3.0",
  "licu": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:KaediRegionalHospital2.JPG",
  "w": 1500,
  "h": 1000,
  "alt": [
   "The domes of Kaédi Regional Hospital",
   "Les coupoles de l'hôpital régional de Kaédi",
   "قباب مستشفى كيهيدي الجهوي"
  ]
 },
 "gorgol2": {
  "t": "KaediRegionalHospital1",
  "by": "Alexis Doucet",
  "lic": "CC BY-SA 3.0",
  "licu": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:KaediRegionalHospital1.JPG",
  "w": 1500,
  "h": 1000
 },
 "guidimaka": {
  "t": "Street Selibaby",
  "by": "Alexis Doucet",
  "lic": "CC BY-SA 3.0",
  "licu": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Street_Selibaby.jpg",
  "w": 1500,
  "h": 1000,
  "alt": [
   "A market street in Sélibaby",
   "Une rue commerçante de Sélibaby",
   "شارع تجاري في سيلبابي"
  ]
 },
 "assaba": {
  "t": "ام النور من زاوية الجانب الغربي وإطلالتها على ام هاني",
  "by": "IsmaailAhmedahmed ghadhi",
  "lic": "CC BY-SA 4.0",
  "licu": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:%D8%A7%D9%85_%D8%A7%D9%84%D9%86%D9%88%D8%B1_%D9%85%D9%86_%D8%B2%D8%A7%D9%88%D9%8A%D8%A9_%D8%A7%D9%84%D8%AC%D8%A7%D9%86%D8%A8_%D8%A7%D9%84%D8%BA%D8%B1%D8%A8%D9%8A_%D9%88%D8%A5%D8%B7%D9%84%D8%A7%D9%84%D8%AA%D9%87%D8%A7_%D8%B9%D9%84%D9%89_%D8%A7%D9%85_%D9%87%D8%A7%D9%86%D9%8A.jpg",
  "w": 1500,
  "h": 1000,
  "alt": [
   "Green season at Oum Nour, Assaba",
   "Saison verte à Oum Nour, Assaba",
   "موسم الخضرة في أم النور، لعصابة"
  ]
 },
 "gharbi": {
  "t": "Avant Ayoun",
  "by": "c.hug",
  "lic": "CC BY-SA 2.0",
  "licu": "https://creativecommons.org/licenses/by-sa/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Avant_Ayoun.jpg",
  "w": 1500,
  "h": 1125,
  "alt": [
   "Sandstone cliffs near Aioun",
   "Falaises de grès près d'Aïoun",
   "جروف رملية قرب لعيون"
  ]
 },
 "gharbi2": {
  "t": "Hodh El Gharbi-Col",
  "by": "c.hug",
  "lic": "CC BY-SA 2.0",
  "licu": "https://creativecommons.org/licenses/by-sa/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Hodh_El_Gharbi-Col.jpg",
  "w": 1500,
  "h": 1125
 },
 "chargui": {
  "t": "Oualata Decorative Entrance 1",
  "by": "Kurt Dundy at English Wikipedia",
  "lic": "CC BY 3.0",
  "licu": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Oualata_Decorative_Entrance_1.jpg",
  "w": 1500,
  "h": 1125,
  "alt": [
   "A decorated doorway in Oualata",
   "Une entrée décorée à Oualata",
   "مدخل مزخرف في ولاته"
  ]
 },
 "chargui2": {
  "t": "View of Oualata 3",
  "by": "Kurt Dundy at English Wikipedia",
  "lic": "CC BY 3.0",
  "licu": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:View_of_Oualata_3.jpg",
  "w": 1500,
  "h": 1125
 },
 "tagant": {
  "t": "The Mosque of Tichitt",
  "by": "Wilson McMakin",
  "lic": "CC BY-SA 4.0",
  "licu": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:The_Mosque_of_Tichitt.jpg",
  "w": 1500,
  "h": 1000,
  "alt": [
   "The old mosque of Tichitt",
   "La vieille mosquée de Tichitt",
   "مسجد تيشيت العتيق"
  ]
 },
 "tagant2": {
  "t": "تيشت (منظر علوي 2)",
  "by": "Mohamed Tar",
  "lic": "CC BY-SA 4.0",
  "licu": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:%D8%AA%D9%8A%D8%B4%D8%AA_(%D9%85%D9%86%D8%B8%D8%B1_%D8%B9%D9%84%D9%88%D9%8A_2).jpg",
  "w": 1500,
  "h": 844
 },
 "tagant3": {
  "t": "Tidjikja,colonial1",
  "by": "Bertramz",
  "lic": "CC BY-SA 3.0",
  "licu": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Tidjikja,colonial1.jpg",
  "w": 1280,
  "h": 857
 },
 "adrar": {
  "t": "Chinguetti (panorama)",
  "by": "Виктор Пинчук",
  "lic": "CC BY 4.0",
  "licu": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Chinguetti_(panorama).jpg",
  "w": 1500,
  "h": 900,
  "alt": [
   "The minaret of the old mosque of Chinguetti",
   "Le minaret de la vieille mosquée de Chinguetti",
   "مئذنة مسجد شنقيط العتيق"
  ]
 },
 "adrar2": {
  "t": "A nine-century-old Koran in the Mauritanian library of Chinguetti",
  "by": "Dr. Ondřej Havelka (cestovatel)",
  "lic": "CC BY-SA 4.0",
  "licu": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:A_nine-century-old_Koran_in_the_Mauritanian_library_of_Chinguetti.jpg",
  "w": 1500,
  "h": 834
 },
 "adrar3": {
  "t": "Ouadane 1997 03",
  "by": "LBM1948",
  "lic": "CC BY-SA 4.0",
  "licu": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Ouadane_1997_03.jpg",
  "w": 960,
  "h": 631
 },
 "tiris": {
  "t": "Zouératt vu de la Khédia d'Idjil - Montagne de Fer +915m, point culminant de la Mauritanie",
  "by": "Jérome Ferri",
  "lic": "CC BY-SA 4.0",
  "licu": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Zou%C3%A9ratt_vu_de_la_Kh%C3%A9dia_d%27Idjil_-_Montagne_de_Fer_%2B915m,_point_culminant_de_la_Mauritanie.jpg",
  "w": 1500,
  "h": 1125,
  "alt": [
   "Zouérat seen from the Kedia d'Idjil",
   "Zouérat vue de la Kédia d'Idjil",
   "ازويرات من فوق كدية الجل"
  ]
 },
 "tiris2": {
  "t": "BB 208 in Zouerat im Februar 2025",
  "by": "Matthias-Tf",
  "lic": "CC BY 4.0",
  "licu": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:BB_208_in_Zouerat_im_Februar_2025.jpg",
  "w": 960,
  "h": 641
 },
 "dakhlet": {
  "t": "Nouadhibou,PortArtisanal1",
  "by": "Bertramz",
  "lic": "CC BY-SA 3.0",
  "licu": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Nouadhibou,PortArtisanal1.jpg",
  "w": 1280,
  "h": 857,
  "alt": [
   "The fishing harbour of Nouadhibou",
   "Le port artisanal de Nouadhibou",
   "ميناء الصيد التقليدي في نواذيبو"
  ]
 },
 "dakhlet2": {
  "t": "AMH-6743-NA View of Arguin castle",
  "by": "Johannes Vingboons",
  "lic": "Public domain",
  "licu": "",
  "page": "https://commons.wikimedia.org/wiki/File:AMH-6743-NA_View_of_Arguin_castle.jpg",
  "w": 1500,
  "h": 1089
 },
 "inchiri": {
  "t": "Inchiri 1997 04",
  "by": "LBM1948",
  "lic": "CC BY-SA 4.0",
  "licu": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Inchiri_1997_04.jpg",
  "w": 960,
  "h": 632,
  "alt": [
   "Dunes in Inchiri",
   "Dunes de l'Inchiri",
   "كثبان في إينشيري"
  ]
 },
 "inchiri2": {
  "t": "Akjoujt City",
  "by": "Akjoujtcity",
  "lic": "CC BY-SA 3.0",
  "licu": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Akjoujt_City.JPG",
  "w": 1500,
  "h": 1048
 }
},
// region outlines from Natural Earth, for a 1500 x 1632 view box
regions: ["M1013 50L1452 329L1251 330L1261 417L774 753L593 773L519 745L512 634L504 603L509 587L521 570L566 539L596 533L634 516L635 208L1013 207L1013 50Z","M62 844L59 828L73 775L376 775L389 798L200 798L230 848L150 999L146 1004L148 993L137 1003L140 994L133 1001L131 1010L129 1003L155 963L154 950L146 951L157 937L152 921L158 916L158 908L142 887L133 859L129 859L135 856L127 856L122 848L120 869L105 855L106 848L78 797L66 812L68 824L63 828L65 834L62 844ZM139 960L143 954L140 972L133 986L129 976L134 961L139 960Z","M376 775L521 775L519 745L593 773L774 753L1261 417L1276 557L1092 971L746 973L702 1010L699 1035L673 1021L597 1072L560 1114L495 1060L384 1060L392 802L376 775Z","M305 1347L301 1343L303 1341L339 1321L373 1292L414 1230L439 1206L560 1114L582 1148L574 1243L601 1270L597 1275L583 1281L578 1288L554 1297L544 1309L543 1325L531 1350L510 1355L505 1362L502 1375L451 1390L447 1403L441 1406L442 1402L439 1402L429 1411L422 1401L413 1397L412 1384L378 1354L371 1354L370 1347L363 1344L353 1348L305 1347Z","M301 1343L296 1342L290 1348L283 1344L285 1352L281 1354L248 1358L243 1354L236 1361L226 1361L219 1366L194 1362L176 1365L167 1357L151 1361L144 1369L138 1396L130 1401L120 1448L121 1392L129 1365L130 1347L143 1310L162 1271L176 1222L178 1195L207 1195L207 1134L175 1134L158 1060L495 1060L560 1114L439 1206L414 1230L373 1292L339 1321L301 1343Z","M447 1412L441 1407L449 1400L451 1390L502 1375L505 1362L510 1355L531 1350L543 1320L545 1325L542 1343L548 1347L553 1358L550 1369L562 1366L588 1371L588 1400L601 1394L607 1396L611 1410L625 1412L635 1419L636 1432L609 1439L584 1467L580 1478L560 1506L552 1531L548 1529L547 1521L535 1516L542 1512L532 1502L527 1485L513 1487L510 1474L496 1471L497 1460L490 1453L487 1433L473 1413L466 1413L468 1406L447 1412Z","M558 1535L552 1531L560 1506L580 1478L584 1467L609 1439L636 1432L644 1437L655 1436L660 1428L658 1418L693 1429L676 1458L670 1481L667 1481L657 1511L652 1541L658 1543L657 1559L650 1566L628 1579L621 1573L608 1575L585 1558L581 1545L566 1534L558 1535Z","M1276 557L1361 1361L1392 1387L1374 1487L977 1486L982 1481L981 1442L970 1417L992 1386L989 1377L1058 1300L1023 1260L960 1269L1276 557Z","M977 1486L938 1486L940 1467L937 1462L926 1475L929 1493L901 1494L882 1502L856 1502L827 1494L797 1495L788 1432L775 1419L777 1402L769 1395L768 1388L772 1373L765 1368L776 1363L784 1352L768 1350L763 1337L751 1326L752 1291L749 1284L752 1260L739 1223L741 1215L826 1240L895 1235L960 1269L1023 1260L1058 1300L989 1377L992 1386L970 1417L981 1442L982 1481L977 1486Z","M760 1534L749 1518L716 1492L701 1471L690 1468L691 1472L680 1481L670 1481L676 1458L693 1429L658 1418L660 1428L655 1436L644 1437L636 1432L635 1419L625 1412L611 1410L607 1396L601 1394L588 1400L588 1371L562 1366L550 1369L553 1358L541 1340L545 1325L543 1312L554 1297L578 1288L583 1281L597 1275L601 1270L612 1280L647 1293L664 1286L685 1288L690 1282L692 1243L697 1241L696 1236L692 1235L702 1230L703 1226L682 1187L684 1183L688 1181L688 1175L694 1176L695 1172L713 1174L726 1170L731 1162L728 1159L735 1152L753 1144L739 1223L752 1260L749 1284L752 1291L750 1323L763 1337L768 1350L784 1352L776 1363L765 1368L772 1373L768 1388L769 1395L777 1402L775 1419L788 1432L797 1495L780 1495L779 1505L770 1512L760 1534Z","M158 1060L150 1044L140 1033L129 1028L121 1013L135 1012L150 999L230 848L200 798L389 798L384 1060L158 1060Z","M178 1195L175 1134L207 1134L207 1195L178 1195Z","M699 1035L702 1010L746 973L1092 971L960 1269L895 1235L826 1240L741 1215L753 1144L735 1152L728 1159L731 1162L726 1170L713 1174L695 1172L694 1176L688 1175L688 1181L684 1183L682 1187L703 1226L702 1230L692 1235L696 1236L697 1241L692 1243L690 1282L685 1288L664 1286L647 1293L612 1280L574 1243L582 1148L560 1114L597 1072L673 1021L699 1035Z"]
};
