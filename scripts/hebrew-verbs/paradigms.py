"""Explicit lexical principal parts; inflections are grouped by Biblical verb family.
References: Gesenius §§44–75; unfoldingWord Hebrew Grammar stem paradigms.
No modern-Hebrew-only conjugator is used.
"""
# Strong's | root | imperfect 3ms | imperative 2ms | infinitive with lamed | English base | past | participle
DATA = '''3947|לקח|יִקַּח|קַח|לָקַחַת|take|took|taking
7760|שׂים|יָשִׂים|שִׂים|לָשׂוּם|put|put|putting
935|בוא|יָבוֹא|בּוֹא|לָבוֹא|come|came|coming
1980|הלך|יֵלֵךְ|לֵךְ|לָלֶכֶת|go|went|going
6213|עשׂה|יַעֲשֶׂה|עֲשֵׂה|לַעֲשׂוֹת|do / make|did / made|doing / making
559|אמר|יֹאמַר|אֱמֹר|לֵאמֹר|say|said|saying
8085|שׁמע|יִשְׁמַע|שְׁמַע|לִשְׁמֹעַ|hear / obey|heard / obeyed|hearing / obeying
1961|היה|יִהְיֶה|הֱיֵה|לִהְיוֹת|be / come to pass|was / came to pass|being / coming to pass
5414|נתן|יִתֵּן|תֵּן|לָתֵת|give|gave|giving
1288|ברך|יְבָרֵךְ|בָּרֵךְ|לְבָרֵךְ|bless|blessed|blessing
1696|דבר|יְדַבֵּר|דַּבֵּר|לְדַבֵּר|speak|spoke|speaking
3427|ישׁב|יֵשֵׁב|שֵׁב|לָשֶׁבֶת|sit down|sat down|sitting down
6965|קום|יָקוּם|קוּם|לָקוּם|stand up / arise|stood up / arose|standing up / arising
7200|ראה|יִרְאֶה|רְאֵה|לִרְאוֹת|see|saw|seeing
7121|קרא|יִקְרָא|קְרָא|לִקְרֹא|call|called|calling
4886|משׁח|יִמְשַׁח|מְשַׁח|לִמְשֹׁחַ|anoint|anointed|anointing
7489|רעע|יֵרַע|רַע|לָרֹעַ|do evil|did evil|doing evil
1129|בנה|יִבְנֶה|בְּנֵה|לִבְנוֹת|build|built|building
1254|ברא|יִבְרָא|בְּרָא|לִבְרֹא|create|created|creating
7673|שׁבת|יִשְׁבֹּת|שְׁבֹת|לִשְׁבֹּת|rest|rested|resting
3318|יצא|יֵצֵא|צֵא|לָצֵאת|go out|went out|going out
5375|נשׂא|יִשָּׂא|שָׂא|לָשֵׂאת|lift|lifted|lifting
7971|שׁלח|יִשְׁלַח|שְׁלַח|לִשְׁלֹחַ|stretch / send forth|stretched / sent forth|stretching / sending forth
398|אכל|יֹאכַל|אֱכֹל|לֶאֱכֹל|eat|ate|eating
8354|שׁתה|יִשְׁתֶּה|שְׁתֵה|לִשְׁתּוֹת|drink|drank|drinking
7725|שׁוב|יָשׁוּב|שׁוּב|לָשׁוּב|return|returned|returning
3372|ירא|יִירָא|יְרָא|לְיִרְאָה|fear|feared|fearing
5927|עלה|יַעֲלֶה|עֲלֵה|לַעֲלוֹת|go up / ascend|went up / ascended|going up / ascending
3381|ירד|יֵרֵד|רֵד|לָרֶדֶת|go down / descend|went down / descended|going down / descending
7901|שׁכב|יִשְׁכַּב|שְׁכַב|לִשְׁכַּב|lie down|lay down|lying down
2029|הרה|תַּהֲרֶה|הֲרֵה|לַהֲרוֹת|conceive / become pregnant|conceived / became pregnant|conceiving / becoming pregnant
5674|עבר|יַעֲבֹר|עֲבֹר|לַעֲבֹר|cross / pass over|crossed / passed over|crossing / passing over
5221|נכה|יַכֶּה|הַכֵּה|לְהַכּוֹת|strike / hit|struck / hit|striking / hitting
5307|נפל|יִפֹּל|נְפֹל|לִנְפֹּל|fall|fell|falling
7323|רוץ|יָרוּץ|רוּץ|לָרוּץ|run|ran|running
7812|שׁחה|יִשְׁתַּחֲוֶה|הִשְׁתַּחֲוֵה|לְהִשְׁתַּחֲוֹת|bow down / prostrate oneself|bowed down / prostrated oneself|bowing down / prostrating oneself
5401|נשׁק|יִשַּׁק|נְשַׁק|לִנְשֹׁק|kiss|kissed|kissing
5127|נוס|יָנוּס|נוּס|לָנוּס|flee|fled|fleeing
7291|רדף|יִרְדֹּף|רְדֹף|לִרְדֹּף|pursue / chase|pursued / chased|pursuing / chasing
7049|קלע|יִקְלַע|קְלַע|לִקְלֹעַ|sling / hurl|slung / hurled|slinging / hurling
3772|כרת|יִכְרֹת|כְּרֹת|לִכְרֹת|cut / cut off|cut / cut off|cutting / cutting off
2142|זכר|יִזְכֹּר|זְכֹר|לִזְכֹּר|remember|remembered|remembering
4191|מות|יָמוּת|מוּת|לָמוּת|die|died|dying
2026|הרג|יַהֲרֹג|הֲרֹג|לַהֲרֹג|kill|killed|killing
6817|צעק|יִצְעַק|צְעַק|לִצְעֹק|cry out|cried out|crying out
1058|בכה|יִבְכֶּה|בְּכֵה|לִבְכּוֹת|weep / cry|wept / cried|weeping / crying
2421|חיה|יִחְיֶה|חְיֵה|לִחְיוֹת|live|lived|living
5975|עמד|יַעֲמֹד|עֲמֹד|לַעֲמֹד|stand / stand still|stood / stood still|standing / standing still
3205|ילד|יֵלֵד|לֵד|לָלֶדֶת|bear / give birth|bore / gave birth|bearing / giving birth
3045|ידע|יֵדַע|דַּע|לָדַעַת|know|knew|knowing
8104|שׁמר|יִשְׁמֹר|שְׁמֹר|לִשְׁמֹר|guard / keep / watch|guarded / kept / watched|guarding / keeping / watching
5046|נגד|יַגִּיד|הַגֵּד|לְהַגִּיד|tell / report / declare|told / reported / declared|telling / reporting / declaring
1431|גדל|יִגְדַּל|גְּדַל|לִגְדֹּל|grow / become great|grew / became great|growing / becoming great
4427|מלך|יִמְלֹךְ|מְלֹךְ|לִמְלֹךְ|reign / rule as king|reigned / ruled as king|reigning / ruling as king
2076|זבח|יִזְבַּח|זְבַח|לִזְבֹּחַ|sacrifice|sacrificed|sacrificing
5647|עבד|יַעֲבֹד|עֲבֹד|לַעֲבֹד|work / serve|worked / served|working / serving
7592|שׁאל|יִשְׁאַל|שְׁאַל|לִשְׁאֹל|ask / request|asked / requested|asking / requesting
6030|ענה|יַעֲנֶה|עֲנֵה|לַעֲנוֹת|answer / respond|answered / responded|answering / responding
3190|יטב|יִיטַב|יְטַב|לִיטֹב|be good / go well|was good / went well|being good / going well
7650|שׁבע|יִשָּׁבַע|הִשָּׁבַע|לְהִשָּׁבַע|swear / take an oath|swore / took an oath|swearing / taking an oath
8628|תקע|יִתְקַע|תְּקַע|לִתְקֹעַ|blow (a horn) / thrust|blew (a horn) / thrust|blowing (a horn) / thrusting
6680|צוה|יְצַוֶּה|צַוֵּה|לְצַוּוֹת|command|commanded|commanding
4135|מול|יָמוּל|מוּל|לָמוּל|circumcise|circumcised|circumcising
2505|חלק|יְחַלֵּק|חַלֵּק|לְחַלֵּק|divide / distribute|divided / distributed|dividing / distributing
4390|מלא|יִמְלָא|מְלָא|לִמְלֹא|fill / be full|filled / was full|filling / being full
7235|רבה|יִרְבֶּה|רְבֵה|לִרְבּוֹת|multiply / increase|multiplied / increased|multiplying / increasing
6509|פרה|יִפְרֶה|פְּרֵה|לִפְרוֹת|be fruitful / bear fruit|was fruitful / bore fruit|being fruitful / bearing fruit
6711|צחק|יִצְחַק|צְחַק|לִצְחֹק|laugh|laughed|laughing
157|אהב|יֶאֱהַב|אֱהַב|לֶאֱהֹב|love|loved|loving
8130|שׂנא|יִשְׂנָא|שְׂנָא|לִשְׂנֹא|hate|hated|hating
6679|צוד|יָצוּד|צוּד|לָצוּד|hunt|hunted|hunting
7167|קרע|יִקְרַע|קְרַע|לִקְרֹעַ|tear|tore|tearing
7126|קרב|יִקְרַב|קְרַב|לִקְרֹב|approach / draw near|approached / drew near|approaching / drawing near
5066|נגשׁ|יִגַּשׁ|גַּשׁ|לָגֶשֶׁת|approach / come near|approached / came near|approaching / coming near
8248|שׁקה|יַשְׁקֶה|הַשְׁקֵה|לְהַשְׁקוֹת|give water / cause to drink|gave water / caused to drink|giving water / causing to drink
6605|פתח|יִפְתַּח|פְּתַח|לִפְתֹּחַ|open|opened|opening
2232|זרע|יִזְרַע|זְרַע|לִזְרֹעַ|sow / plant|sowed / planted|sowing / planting
2734|חרה|יֶחֱרֶה|חֲרֵה|לַחֲרוֹת|become angry / burn with anger|became angry / burned with anger|becoming angry / burning with anger
3254|יסף|יֹסִיף|יְסֹף|לִסְפֹּת|add / continue|added / continued|adding / continuing
6912|קבר|יִקְבֹּר|קְבֹר|לִקְבֹּר|bury|buried|burying
7392|רכב|יִרְכַּב|רְכַב|לִרְכֹּב|ride|rode|riding
7579|שׁאב|יִשְׁאַב|שְׁאַב|לִשְׁאֹב|draw water|drew water|drawing water
2388|חזק|יֶחֱזַק|חֲזַק|לַחֲזֹק|be strong / become strong|was strong / became strong|being strong / becoming strong
2470|חלה|יֶחֱלֶה|חֲלֵה|לַחֲלוֹת|become sick|became sick|becoming sick
1540|גלה|יִגְלֶה|גְּלֵה|לִגְלוֹת|go into exile / be exiled|went into exile / was exiled|going into exile / being exiled
7925|שׁכם|יַשְׁכִּים|הַשְׁכֵּם|לְהַשְׁכִּים|rise early|rose early|rising early
1245|בקשׁ|יְבַקֵּשׁ|בַּקֵּשׁ|לְבַקֵּשׁ|seek / request|sought / requested|seeking / requesting
4672|מצא|יִמְצָא|מְצָא|לִמְצֹא|find|found|finding
7462|רעה|יִרְעֶה|רְעֵה|לִרְעוֹת|pasture / shepherd|pastured / shepherded|pasturing / shepherding
1272|ברח|יִבְרַח|בְּרַח|לִבְרֹחַ|flee / escape|fled / escaped|fleeing / escaping
6475|פצה|יִפְצֶה|פְּצֵה|לִפְצוֹת|open (his mouth)|opened (his mouth)|opening (his mouth)
8199|שׁפט|יִשְׁפֹּט|שְׁפֹט|לִשְׁפֹּט|judge|judged|judging
4910|משׁל|יִמְשֹׁל|מְשֹׁל|לִמְשֹׁל|rule / govern|ruled / governed|ruling / governing
3462|ישׁן|יִישַׁן|יְשַׁן|לִישֹׁן|sleep|slept|sleeping
3201|יכל|יוּכַל|—|—|be able|was able|being able
2583|חנה|יַחֲנֶה|חֲנֵה|לַחֲנוֹת|camp|camped|camping
6491|פקח|יִפְקַח|פְּקַח|לִפְקֹחַ|open (his eyes)|opened (his eyes)|opening (his eyes)
7891|שׁיר|יָשִׁיר|שִׁיר|לָשִׁיר|sing|sang|singing
7043|קלל|יְקַלֵּל|קַלֵּל|לְקַלֵּל|curse|cursed|cursing
6684|צום|יָצוּם|צוּם|לָצוּם|fast|fasted|fasting
7364|רחץ|יִרְחַץ|רְחַץ|לִרְחֹץ|wash / bathe|washed / bathed|washing / bathing
2398|חטא|יֶחֱטָא|חֲטָא|לַחֲטֹא|sin|sinned|sinning
7993|שׁלך|יַשְׁלִיךְ|הַשְׁלֵךְ|לְהַשְׁלִיךְ|throw / cast|threw / cast|throwing / casting
7665|שׁבר|יִשְׁבֹּר|שְׁבֹר|לִשְׁבֹּר|break / shatter|broke / shattered|breaking / shattering
3423|ירשׁ|יִירַשׁ|רֵשׁ|לָרֶשֶׁת|inherit / possess|inherited / possessed|inheriting / possessing
5619|סקל|יִסְקֹל|סְקֹל|לִסְקֹל|stone|stoned|stoning
3789|כתב|יִכְתֹּב|כְּתֹב|לִכְתֹּב|write|wrote|writing'''
PRINCIPALS = {}
for line in DATA.splitlines():
    strong, root, future, imperative, infinitive, english, past, participle = line.split('|')
    PRINCIPALS[int(strong)] = dict(root=root,future=future,imperative=imperative,infinitive=infinitive,english=english,past=past,participle=participle)
