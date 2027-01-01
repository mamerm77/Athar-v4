/* ATHAR i'rab screen/pane; reads shared names through window.__AX like chunk-*.js */
with(window.__AX){
/* ATHAR i'rab — MASAQ v5 (CC BY 4.0, DOI 10.17632/9yvrzxktmr.5).
   Roles/cases/markers are MASAQ's. Dependency arcs are NOT in MASAQ: they are
   inferred by the declared rules in irArcs() and always drawn dashed + labelled
   as inferred. Display words come from ATHAR's own ayah text when counts align. */
(function(){
'use strict';
const DICT={"Morph_Tag": ["", "ABBREV", "ADJ_COMP", "ADJ_INTENS", "ADJ_QUALIT", "ADV", "ANNUL_PART", "CASE_DEF_ACC", "CASE_DEF_GEN", "CASE_DEF_NOM", "CASE_INDEF_(ACC_GEN)", "CASE_INDEF_ACC", "CASE_INDEF_GEN", "CASE_INDEF_NOM", "CERT_PART", "CONDITION_PART", "CONJ", "CURRENCY", "CV", "CVSUFF_SUBJ:2MP", "CVSUFF_SUBJ:2MS", "CV_PREF", "DEM_PRON", "DEM_PRON_F", "DEM_PRON_FS", "DEM_PRON_MP", "DEM_PRON_MS", "DET", "EMPHATIC_NUN", "EXCEPT_NOUN", "EXCEPT_PART", "FOREIGN", "FUTURE_PART", "FUTUR_PART", "FUT_PART", "GERUND", "GERUND_INSTANT", "GERUND_MEEM", "GERUND_PROFESSION", "GERUND_STATE", "IMPERF_PREF", "INF_ANNUL_PART", "INF_SUBJUNC_PART", "INTERROG", "INTERROG_PART", "INTERROG_PRON", "IV", "IV1P", "IV1S", "IV2MP", "IV3FS", "IV3MP", "IV3MS", "IVSUFF_DO:3MS", "IVSUFF_SUBJ:MP_MOOD:I", "IVSUFF_SUBJ:MP_MOOD:SJ", "IV_PASS", "JUSSIVE_PART", "KAAFA_MAKFOUFA", "NEG_PART", "NOON_V5", "NOUN", "NOUN_ABSTRACT", "NOUN_ACTIVE_PART", "NOUN_CONCRETE", "NOUN_DIMINUTIVE", "NOUN_FIVE", "NOUN_INSTRUMENT", "NOUN_NUM", "NOUN_PASSIVE_PART", "NOUN_PROP", "NOUN_PROP_FOREIGN", "NOUN_RELATIVE", "NOUN_TIME_PLACE", "NOUN_VERB_LIKE", "NSUFF_FEM_DU_ACC", "NSUFF_FEM_DU_GEN", "NSUFF_FEM_DU_NOM", "NSUFF_FEM_PL", "NSUFF_FEM_SG", "NSUFF_MASC_DU_ACC", "NSUFF_MASC_DU_GEN", "NSUFF_MASC_DU_GEN_POSS", "NSUFF_MASC_DU_NOM", "NSUFF_MASC_PL_ACC", "NSUFF_MASC_PL_GEN", "NSUFF_MASC_PL_NOM", "OBJ_PRON", "OTHER", "PART", "POSS_PRON", "POSS_PRON_1P", "POSS_PRON_1S", "POSS_PRON_2MS", "POSS_PRON_3D", "POSS_PRON_3FS", "POSS_PRON_3MP", "POSS_PRON_3MS", "PREFIX", "PREP", "PRON", "PRON_1P", "PRON_1S", "PRON_2MP", "PRON_2MS", "PRON_3D", "PRON_3FP", "PRON_3FS", "PRON_3MP", "PRON_3MS", "PROTECT_NUN", "PV", "PVSUFF_DO:3FS", "PVSUFF_DO:3MP", "PVSUFF_DO:3MS", "PVSUFF_SUBJ:1P", "PVSUFF_SUBJ:1S", "PVSUFF_SUBJ:2MP", "PVSUFF_SUBJ:3FS", "PVSUFF_SUBJ:3MP", "PVSUFF_SUBJ:3MS", "PV_PASS", "RELATIVE_YA", "REL_ADV", "REL_PRON", "SUBJUNC_PART", "SUBJ_PRON", "SUFF", "SUFF_FEM_TA", "UNINFLECTED_VERB", "VOC_PART", "YES_NO_RESP_PART"], "Syntactic_Role": ["", "ACC_SPECIF", "ACRON", "ADJ", "ADV_PLCE", "ADV_TIME", "AGNT", "ANNUL_PART", "APPOS", "CERT_PART", "CIRCUM", "COGN", "COMIT", "COMPL", "CONJ", "CONJ_N", "CV", "CV_COP", "EXCP", "EXPLET", "GEN_CONS", "INTENCIF", "INTERJ_CV", "INTERJ_IV", "INTERJ_PV", "IV", "IV_COP", "IV_PASS", "NEG", "NEG_CAT", "NEG_MAA", "NEG_PROH", "NON_INFLECT", "NOUN_CONS", "NUM_COMP", "OBJ", "PART_CONDITION", "PART_COP_PRED", "PART_EXCEPT", "PART_INHIB", "PART_INTERROG", "PART_JUSSIVE", "PART_PREV", "PASS_SUBJ", "PRED", "PREP", "PREP_OBJ", "PURP", "SUBJ", "SUBJUNC_PART", "SUBJ_COP_PART", "SUBJ_COP_V", "SUBJ_DELA", "SUBJ_NEG_CAT", "SUBOR_ANN_CONJ", "SUBOR_CONJ", "SUBS_COG_ACC", "VOC", "VOC_PART", "V_COP_PRED"], "Case_Mood": ["", "ACCUSATIVE", "GENITIVE", "INVARIABLE", "JUSSIVE", "NOMINATIVE"], "Case_Mood_Marker": ["", "ALIF", "DEL_NUN", "DEL_VOWEL", "DHAMMA", "FATHA", "FATHA_DIPTOTE", "IMP_DHAMMA", "IMP_FATHA", "IMP_KASRA", "KASRA", "NUN", "SUKUN", "WAW", "YAA"], "Phrase": ["", "COND_SNT", "DER_GERND_CLS", "NOM_SNT", "NON_GOV_REL_CLS", "NON_GOV_SNT", "PHRASE", "VERB_SNT"], "Phrasal_Function": ["", "ADJ", "AGNT", "APPOS", "CIRCUM", "NEG_CAT_PRED", "PART_COP_PRED", "PASS_SUBJ", "PRED", "V_COP_PRED"], "Invariable_Declinable": ["", "COND_NOUN", "DECLN", "DEF_ART", "DEM_NOUN", "DISJ_INV_PRON", "DISJ_PRON", "INTROG_NOUN", "INVAR", "INV_NUM_COMP", "JONT_PRON", "PART_PREV", "REL_PRON"]};
const TAG=DICT.Morph_Tag, ROLE=DICT.Syntactic_Role, CASE=DICT.Case_Mood, MARK=DICT.Case_Mood_Marker,
      PHR=DICT.Phrase, PFN=DICT.Phrasal_Function, INV=DICT.Invariable_Declinable;
const SRC_LINE='MASAQ — Sawalha, Yagi, Alshargi, Hammo & Alshdaifat, University of Jordan (Mendeley Data v5, DOI 10.17632/9yvrzxktmr.5), CC BY 4.0';
/* role -> [arabic, english, explanation ar, explanation en] (ATHAR's own words) */
const ROLES={
SUBJ:['مبتدأ','subject (mubtada)','الاسم الذي تبدأ به الجملة الاسمية ويُخبر عنه.','The noun a nominal sentence starts with; something is said about it.'],
PRED:['خبر','predicate (khabar)','ما يُخبر به عن المبتدأ ويتمّم المعنى.','What is said about the subject, completing the meaning.'],
AGNT:['فاعل','doer (fa‘il)','من قام بالفعل أو اتّصف به.','Whoever does the verb or is described by it.'],
PASS_SUBJ:['نائب فاعل','deputy doer','ما يقوم مقام الفاعل بعد حذف الفاعل وبناء الفعل للمجهول.','Stands in for the doer when the verb is passive.'],
OBJ:['مفعول به','object','من وقع عليه فعل الفاعل.','Whoever/whatever the action falls upon.'],
GEN_CONS:['مضاف إليه','genitive annexed noun','اسم مجرور يُنسب إليه ما قبله (المضاف).','A genitive noun that the preceding noun (mudaf) is annexed to.'],
PREP:['حرف جر','preposition','حرف يجرّ الاسم بعده ويربطه بما قبله.','A particle that puts the next noun in the genitive and links it back.'],
PREP_OBJ:['اسم مجرور','noun after preposition','الاسم المجرور بحرف الجر قبله.','The noun made genitive by the preposition before it.'],
ADJ:['نعت','adjective / qualifier','تابع يصف ما قبله ويطابقه في الإعراب.','A follower that describes the noun before it and matches its case.'],
APPOS:['بدل','substitute (badal)','تابع يُقصد بالحكم بعد ما قبله.','A follower intended by the ruling after what precedes it.'],
CONJ:['حرف عطف','conjunction','حرف يعطف ما بعده على ما قبله.','Joins what follows to what precedes.'],
CONJ_N:['معطوف','conjoined noun','اسم معطوف على ما قبله بحرف عطف.','A noun conjoined to an earlier one.'],
NON_INFLECT:['لا محل له من الإعراب','no place in i‘rab','كلمة لا تُعرب بموقع، كحروف النفي والاستفهام في مواضعها.','A word with no grammatical position, e.g. some negation/question particles.'],
IV:['فعل مضارع','present verb','فعل يدل على حدث في الحال أو الاستقبال.','A verb for present/future action.'],
IV_PASS:['فعل مضارع مبني للمجهول','passive present verb','فعل مضارع حُذف فاعله.','A present verb whose doer is omitted.'],
CV:['فعل أمر','imperative verb','فعل يطلب به حدوث شيء.','A verb of command/request.'],
ANNUL_PART:['حرف ناسخ','abrogating particle','حرف يدخل على الجملة الاسمية فينصب المبتدأ ويرفع الخبر، كإنّ وأنّ.','Enters a nominal sentence, making its subject accusative (e.g. inna).'],
SUBJ_COP_PART:['اسم الحرف الناسخ','subject of inna-type particle','المبتدأ بعد دخول إنّ أو إحدى أخواتها.','The subject after inna or its sisters.'],
PART_COP_PRED:['خبر الحرف الناسخ','predicate of inna-type particle','الخبر بعد دخول إنّ أو إحدى أخواتها.','The predicate after inna or its sisters.'],
SUBJ_COP_V:['اسم الفعل الناسخ','subject of kana-type verb','المبتدأ بعد دخول كان أو إحدى أخواتها.','The subject after kana or its sisters.'],
V_COP_PRED:['خبر الفعل الناسخ','predicate of kana-type verb','الخبر بعد دخول كان أو إحدى أخواتها.','The predicate after kana or its sisters.'],
IV_COP:['فعل ناسخ','kana-type verb','فعل يدخل على الجملة الاسمية فيرفع المبتدأ وينصب الخبر.','A verb entering a nominal sentence (kana family).'],
CV_COP:['فعل أمر ناسخ','imperative kana-type verb','صيغة أمر من فعل ناسخ.','Imperative of a kana-type verb.'],
ADV_TIME:['ظرف زمان','time adverbial','اسم يدل على زمن وقوع الفعل، منصوب غالباً.','Tells when the action happens; usually accusative.'],
ADV_PLCE:['ظرف مكان','place adverbial','اسم يدل على مكان وقوع الفعل، منصوب غالباً.','Tells where the action happens; usually accusative.'],
CIRCUM:['حال','circumstantial (hal)','اسم منصوب يبيّن هيئة صاحبه وقت الفعل.','Accusative noun showing the state of its owner during the action.'],
COGN:['مفعول مطلق','cognate accusative','مصدر منصوب من لفظ الفعل يؤكّده أو يبيّن نوعه أو عدده.','A verbal noun in the accusative confirming or specifying the verb.'],
VOC:['منادى','vocative','الاسم المنادى بعد حرف النداء.','The one called after a vocative particle.'],
VOC_PART:['حرف نداء','vocative particle','حرف يُنادى به، كيا.','A particle of calling, e.g. ya.'],
PART_CONDITION:['أداة شرط','conditional particle','أداة تربط الشرط بجوابه.','Links a condition to its result.'],
PART_JUSSIVE:['حرف جزم','jussive particle','حرف يجزم الفعل المضارع بعده.','Puts the following present verb in the jussive.'],
PART_INTERROG:['حرف استفهام','question particle','حرف يُسأل به.','A particle of questioning.'],
PART_EXCEPT:['أداة استثناء','exception particle','أداة تُخرج ما بعدها من حكم ما قبلها، كإلّا.','Excludes what follows from the earlier ruling, e.g. illa.'],
EXCP:['مستثنى','excepted noun','الاسم المُخرج من حكم ما قبله بأداة استثناء.','The noun excluded by an exception particle.'],
SUBJ_DELA:['مبتدأ مؤخر','delayed subject','مبتدأ تأخّر عن خبره.','A subject placed after its predicate.'],
SUBOR_CONJ:['حرف مصدري ونصب','subjunctive particle','حرف ينصب المضارع ويؤوّل معه بمصدر، كأنْ.','Makes the verb subjunctive and forms a verbal noun with it, e.g. an.'],
SUBOR_ANN_CONJ:['حرف مصدري','masdar particle','حرف يؤوّل مع الفعل بعده بمصدر.','Forms a verbal noun with the following verb.'],
CERT_PART:['حرف تحقيق','particle of certainty','حرف يفيد تحقيق وقوع الفعل، كقد مع الماضي.','Confirms the action happened, e.g. qad with the past.'],
ACC_SPECIF:['تمييز','specification (tamyiz)','اسم منصوب يزيل إبهام ما قبله.','Accusative noun removing ambiguity.'],
COMPL:['حرف مصدري زائد / صلة','completive particle','حرف يتمّم التركيب ولا محل له من الإعراب.','Completes the construction; no i‘rab position.'],
EXPLET:['حرف زائد','extra particle','حرف زائد للتوكيد لا محل له من الإعراب.','An added particle for emphasis; no i‘rab position.'],
NEG_CAT:['لا النافية للجنس','la of absolute negation','لا التي تنفي جنس اسمها كلّه.','La negating the whole genus of its noun.'],
SUBJ_NEG_CAT:['اسم لا النافية للجنس','noun of la of absolute negation','اسم لا النافية للجنس، مبني على الفتح غالباً.','The noun of absolute-negation la, usually built on fatha.'],
NEG_MAA:['ما النافية','negating ma','ما النافية العاملة عمل ليس أو المهملة.','Negating ma (working like laysa or not).'],
NEG:['حرف نفي','negation particle','حرف ينفي ما بعده.','Negates what follows.'],
SUBJUNC_PART:['حرف نصب','subjunctive particle','حرف ينصب الفعل المضارع بعده.','Puts the following verb in the subjunctive.'],
INTENCIF:['توكيد','emphasis','تابع يؤكّد ما قبله.','A follower emphasising what precedes.'],
PURP:['مفعول لأجله','purpose accusative','مصدر منصوب يبيّن سبب وقوع الفعل.','Accusative verbal noun giving the reason for the action.'],
ACRON:['حروف مقطعة','disjoined letters','حروف في أوائل بعض السور، لا محل لها من الإعراب عند كثير من المعربين.','Letters opening some surahs; no i‘rab position per many grammarians.'],
SUBS_COG_ACC:['نائب عن المفعول المطلق','substitute cognate accusative','ما ينوب عن المصدر في النصب.','Stands in for the cognate accusative.'],
COMIT:['مفعول معه','comitative accusative','اسم منصوب بعد واو بمعنى مع.','Accusative after waw meaning “with”.'],
INTERJ_CV:['اسم فعل أمر','imperative verbal noun','لفظ يقوم مقام فعل الأمر في المعنى والعمل.','A word doing the work of an imperative verb.'],
INTERJ_PV:['اسم فعل ماضٍ','past verbal noun','لفظ يقوم مقام الفعل الماضي.','A word doing the work of a past verb.'],
INTERJ_IV:['اسم فعل مضارع','present verbal noun','لفظ يقوم مقام الفعل المضارع.','A word doing the work of a present verb.'],
NOUN_CONS:['مضاف','mudaf (annexing noun)','اسم أُضيف إلى ما بعده.','A noun annexed to what follows.'],
PART_PREV:['حرف تنبيه / استفتاح','alerting particle','حرف يُفتتح به الكلام للتنبيه، كألا.','Opens speech to alert the listener, e.g. ala.'],
PART_INHIB:['حرف ردع','rebuke particle','حرف يفيد الردع والزجر، ككلّا.','A particle of rebuke, e.g. kalla.'],
NEG_PROH:['لا الناهية','prohibitive la','لا التي تنهى عن الفعل وتجزم المضارع.','La of prohibition; jussive-making.'],
NUM_COMP:['عدد مركب','compound number','جزء من عدد مركب مبني على فتح الجزأين.','Part of a compound number built on fatha.']};
const CASES={NOMINATIVE:['مرفوع','nominative','وعلامة رفعه'],GENITIVE:['مجرور','genitive','وعلامة جرّه'],
ACCUSATIVE:['منصوب','accusative','وعلامة نصبه'],JUSSIVE:['مجزوم','jussive','وعلامة جزمه'],
INVARIABLE:['','invariable (built)','مبني على']};
const MARKS={DHAMMA:['الضمة','damma'],FATHA:['الفتحة','fatha'],KASRA:['الكسرة','kasra'],SUKUN:['السكون','sukun'],
YAA:['الياء','ya'],WAW:['الواو','waw'],ALIF:['الألف','alif'],NUN:['ثبوت النون','retained nun'],
DEL_NUN:['حذف النون','deleted nun'],DEL_VOWEL:['حذف حرف العلة','deleted weak letter'],
IMP_DHAMMA:['الضمة المقدرة','estimated damma'],IMP_FATHA:['الفتحة المقدرة','estimated fatha'],
IMP_KASRA:['الكسرة المقدرة','estimated kasra'],FATHA_DIPTOTE:['الفتحة نيابة عن الكسرة','fatha in place of kasra (diptote)']};
const PHRASES={PHRASE:['شبه الجملة','the prepositional phrase'],VERB_SNT:['الجملة الفعلية','the verbal sentence'],
NOM_SNT:['الجملة الاسمية','the nominal sentence'],COND_SNT:['جملة الشرط','the conditional sentence'],
NON_GOV_REL_CLS:['جملة الصلة','the relative clause'],DER_GERND_CLS:['جملة المصدر','the masdar clause'],
NON_GOV_SNT:['الجملة','the sentence']};
const PFNS={PRED:['في محل رفع خبر','in place of a nominative predicate'],PART_COP_PRED:['في محل رفع خبر الحرف الناسخ','in place of the predicate of the inna-particle'],
V_COP_PRED:['في محل نصب خبر الفعل الناسخ','in place of the accusative predicate of the kana-verb'],
PASS_SUBJ:['في محل رفع نائب فاعل','in place of a deputy doer'],NEG_CAT_PRED:['في محل رفع خبر لا النافية للجنس','in place of the predicate of absolute-negation la'],
CIRCUM:['في محل نصب حال','in place of an accusative hal'],APPOS:['في محل بدل','in place of a badal'],
AGNT:['في محل رفع فاعل','in place of a doer'],ADJ:['في محل نعت','in place of an adjective']};
const TAGS={NOUN_CONCRETE:['اسم','noun'],NOUN_ABSTRACT:['اسم','noun'],NOUN_PROP:['اسم علم','proper noun'],
NOUN_PROP_FOREIGN:['اسم علم أعجمي','foreign proper noun'],GERUND:['مصدر','verbal noun'],GERUND_MEEM:['مصدر ميمي','mimi masdar'],
NOUN_ACTIVE_PART:['اسم فاعل','active participle'],NOUN_PASSIVE_PART:['اسم مفعول','passive participle'],
ADJ_QUALIT:['صفة مشبهة','resembling adjective'],ADJ_COMP:['اسم تفضيل','elative'],ADJ_INTENS:['صيغة مبالغة','intensive form'],
NOUN_NUM:['عدد','number'],NOUN_FIVE:['اسم من الأسماء الخمسة','one of the five nouns'],NOUN_TIME_PLACE:['اسم زمان/مكان','noun of time/place'],
NOUN_INSTRUMENT:['اسم آلة','noun of instrument'],NOUN_DIMINUTIVE:['اسم مصغّر','diminutive'],NOUN_RELATIVE:['اسم موصول','relative noun'],
NOUN:['اسم','noun'],ADV:['ظرف','adverb'],PRON:['ضمير منفصل','separate pronoun'],REL_PRON:['اسم موصول','relative pronoun'],
DEM_PRON:['اسم إشارة','demonstrative'],INTERROG_PRON:['اسم استفهام','question noun'],INTERROG:['أداة استفهام','question word'],
PREP:['حرف جر','preposition'],CONJ:['حرف عطف','conjunction'],DET:['أل التعريف','definite article'],
PV:['فعل ماضٍ','past verb'],PV_PASS:['فعل ماضٍ مبني للمجهول','passive past verb'],IV:['فعل مضارع','present verb'],
IV_PASS:['فعل مضارع مبني للمجهول','passive present verb'],CV:['فعل أمر','imperative verb'],UNINFLECTED_VERB:['فعل جامد','frozen verb'],
NEG_PART:['حرف نفي','negation particle'],ANNUL_PART:['حرف ناسخ','inna-type particle'],SUBJUNC_PART:['حرف نصب','subjunctive particle'],
JUSSIVE_PART:['حرف جزم','jussive particle'],CONDITION_PART:['أداة شرط','conditional'],EXCEPT_PART:['أداة استثناء','exception particle'],
VOC_PART:['حرف نداء','vocative particle'],CERT_PART:['حرف تحقيق','certainty particle'],INTERROG_PART:['حرف استفهام','question particle'],
FUTURE_PART:['حرف استقبال','future particle'],FUT_PART:['حرف استقبال','future particle'],FUTUR_PART:['حرف استقبال','future particle'],
INF_ANNUL_PART:['حرف ناسخ مكفوف','restrained inna-particle'],KAAFA_MAKFOUFA:['كافة مكفوفة','restraining kaffa'],
SUBJ_PRON:['ضمير متصل (فاعل)','attached subject pronoun'],OBJ_PRON:['ضمير متصل (مفعول)','attached object pronoun'],
POSS_PRON:['ضمير متصل (مضاف إليه)','attached possessive pronoun'],OTHER:['أداة','particle'],FOREIGN:['أعجمي','foreign word'],ABBREV:['حروف مقطعة','disjoined letters']};
const INVS={INVAR:['مبني','invariable'],DECLN:['معرب','declinable'],JONT_PRON:['ضمير متصل','attached pronoun'],
DISJ_INV_PRON:['ضمير منفصل مبني','separate invariable pronoun'],DISJ_PRON:['ضمير منفصل','separate pronoun'],
REL_PRON:['اسم موصول مبني','invariable relative'],DEM_NOUN:['اسم إشارة مبني','invariable demonstrative'],
COND_NOUN:['اسم شرط مبني','invariable conditional noun'],INTROG_NOUN:['اسم استفهام مبني','invariable question noun'],
DEF_ART:['أل التعريف','definite article'],PART_PREV:['حرف تنبيه','alerting particle'],INV_NUM_COMP:['عدد مركب مبني','invariable compound number']};
const ar=()=>S.lang==='ar';
const roleName=r=>{const x=ROLES[r];return x?(ar()?x[0]:x[0]+' · '+x[1]):r;};
const tagName=t=>{const x=TAGS[t]||(/^(PRON|POSS_PRON)_/.test(t)?['ضمير','pronoun']:/^DEM_PRON/.test(t)?['اسم إشارة','demonstrative']:/^PVSUFF|^IVSUFF|^CVSUFF/.test(t)?['ضمير متصل','attached pronoun']:/^NSUFF|^SUFF|^CASE_/.test(t)?['لاحقة صرفية','suffix']:/PREF$/.test(t)?['حرف مضارعة/سابقة','prefix']:null);
  return x?(ar()?x[0]:x[0]+' · '+x[1]):t;};
function segObj(a){return{text:a[0],tag:TAG[a[1]]||'',role:ROLE[a[2]]||'',construct:!!a[3],kase:CASE[a[4]]||'',mark:MARK[a[5]]||'',phrase:PHR[a[6]]||'',pfn:PFN[a[7]]||'',inv:INV[a[8]]||''};}
function posOf(segs){
  if(segs.some(x=>/^(PV|IV|CV)/.test(x.tag)&&!/SUFF|PREF/.test(x.tag)))return'verb';
  if(segs.some(x=>/^(NOUN|GERUND|ADJ|PRON|REL_PRON|DEM|ADV|INTERROG_PRON)/.test(x.tag)))return'noun';
  return'particle';}
function mainRole(segs){
  const roles=segs.map(x=>x.role).filter(Boolean);
  if(!roles.length)return'';
  if(roles.includes('PREP')&&roles.includes('PREP_OBJ'))return'PREP_OBJ2';
  const stem=segs.find(x=>x.role&&/^(NOUN|GERUND|ADJ|PRON|REL|DEM|ADV|PV|IV|CV|INTERROG)/.test(x.tag)&&!/SUFF/.test(x.tag));
  if(stem)return stem.role;
  const skip=new Set(['CONJ','NON_INFLECT','PREP']);
  return roles.find(r=>!skip.has(r))||roles[0];}
const mainRoleName=r=>r==='PREP_OBJ2'?(ar()?'جار ومجرور':'جار ومجرور · prepositional phrase'):roleName(r);
function segSentence(seg,wordForm){
  const parts=[];
  if(seg.role)parts.push(roleName(seg.role));
  else if(seg.tag)parts.push(tagName(seg.tag));
  if(seg.kase&&CASES[seg.kase]){
    const c=CASES[seg.kase], m=MARKS[seg.mark];
    if(ar())parts.push((c[0]?c[0]+' ':'')+(m?c[2]+' '+m[0]:''));
    else parts.push(c[1]+(m?', marker: '+m[1]:''));
  }else if(seg.inv&&seg.inv!=='DEF_ART'&&INVS[seg.inv])parts.push(ar()?INVS[seg.inv][0]:INVS[seg.inv][0]+' · '+INVS[seg.inv][1]);
  if(seg.construct)parts.push(ar()?'وهو مضاف':'and it is mudaf (annexing)');
  if(seg.phrase&&seg.pfn&&PHRASES[seg.phrase]&&PFNS[seg.pfn])
    parts.push((ar()?PHRASES[seg.phrase][0]+' '+PFNS[seg.pfn][0]:PHRASES[seg.phrase][1]+' '+PFNS[seg.pfn][1]));
  return parts.join(ar()?'، ':'; ');}
/* Declared inference rules for arcs (MASAQ has no head links). Each arc:
   [fromWordIdx, toWordIdx, labelAr, labelEn] — always rendered dashed. */
function irArcs(words){
  const arcs=[], W=words.map(w=>w?{segs:w.segs,role:w.main,pos:w.pos}:null);
  const has=(i,r)=>W[i]&&W[i].segs.some(x=>x.role===r);
  const prevVerb=i=>{for(let j=i-1;j>=0;j--)if(W[j]&&W[j].pos==='verb')return j;return-1;};
  const prevContent=i=>{for(let j=i-1;j>=0;j--)if(W[j]&&W[j].pos!=='particle')return j;return-1;};
  words.forEach((w,i)=>{
    if(!w)return;
    if(has(i,'GEN_CONS')){for(let j=i-1;j>=0;j--){if(W[j]&&W[j].segs.some(x=>x.construct)){arcs.push([i,j,'مضاف إليه','annexed to']);break;}}}
    if(has(i,'PREP_OBJ')&&!has(i,'PREP')){for(let j=i-1;j>=0;j--){if(has(j,'PREP')){arcs.push([i,j,'مجرور بـ','governed by']);break;}}}
    if(has(i,'ADJ')){const j=prevContent(i);if(j>=0)arcs.push([i,j,'نعت','qualifies']);}
    if(has(i,'APPOS')){const j=prevContent(i);if(j>=0)arcs.push([i,j,'بدل','substitute of']);}
    if(has(i,'AGNT')||has(i,'PASS_SUBJ')){const j=prevVerb(i);if(j>=0)arcs.push([i,j,has(i,'AGNT')?'فاعل':'نائب فاعل','doer of']);}
    if(has(i,'OBJ')&&w.pos!=='verb'){const j=prevVerb(i);if(j>=0)arcs.push([i,j,'مفعول به','object of']);}
    if(has(i,'CIRCUM')||has(i,'COGN')||has(i,'PURP')||has(i,'ADV_TIME')||has(i,'ADV_PLCE')){
      const j=prevVerb(i);if(j>=0)arcs.push([i,j,roleName(w.main).split(' · ')[0],'attached to verb']);}
    if(has(i,'VOC')){for(let j=i-1;j>=0;j--){if(has(j,'VOC_PART')){arcs.push([i,j,'منادى','called by']);break;}}}
    if(has(i,'PRED')){for(let j=i-1;j>=0;j--){if(has(j,'SUBJ')||has(j,'SUBJ_DELA')){arcs.push([i,j,'خبر','predicate of']);break;}}}
    if(has(i,'CONJ_N')){const j=prevContent(i);if(j>=0)arcs.push([i,j,'معطوف','conjoined to']);}
  });
  return arcs;}
const CACHE='athar-irab-download-v1', IR={};
async function irLoad(s){
  if(IR[s])return IR[s];
  const url='irab/'+s+'.json';
  try{const c=await caches.open(CACHE);const hit=await c.match(url);if(hit)return IR[s]=await hit.json();}catch(e){}
  const r=await fetch(url);if(!r.ok)throw new Error(r.status);
  return IR[s]=await r.json();}
async function irCachedCount(){
  try{const c=await caches.open(CACHE);return (await c.keys()).filter(r=>/\/irab\/\d+\.json$/.test(r.url)).length;}catch(e){return 0;}}
window.irabDownloadAll=async(onp,signal)=>{
  const c=await caches.open(CACHE);let done=0;
  for(let s=1;s<=114;s++){
    if(signal&&signal.aborted)throw Object.assign(new Error('cancelled'),{name:'AbortError'});
    const url='irab/'+s+'.json';
    if(!(await c.match(url))){const r=await fetch(url,{signal});if(!r.ok)throw new Error(r.status);await c.put(url,r.clone());IR[s]=await r.json();}
    done++;onp&&onp(done,114);}
  return done;};
window.irabDeleteAll=async()=>{try{await caches.delete(CACHE);}catch(e){}};
const POSC={noun:'color-mix(in srgb,#1fae9d 62%,var(--ink))',verb:'color-mix(in srgb,#d8588a 62%,var(--ink))',particle:'color-mix(in srgb,#cf8f2c 66%,var(--ink))'};
window.irabPane=async function(box,s,v){
  const key=box.dataset.k, live=()=>box.isConnected&&box.dataset.k===key;
  let data;try{data=await irLoad(s);}catch(e){
    if(live())box.innerHTML='<p class="note">'+esc(L('تعذّر تحميل بيانات الإعراب. اتصل بالإنترنت مرة واحدة أو نزّل حزمة الإعراب.','Could not load i‘rab data. Connect once, or download the i‘rab pack.'))+'</p><button type="button" class="chip" data-ir-re style="min-height:44px">'+esc(T('retry'))+'</button>';
    const b=live()&&box.querySelector('[data-ir-re]');if(b)b.onclick=()=>window.irabPane(box,s,v);return;}
  if(!live())return;
  const raw=data[String(v)]||[];
  const atharWords=(D&&D[s-1]&&D[s-1][4][v-1])?D[s-1][4][v-1][0].split(' ').filter(Boolean):[];
  const aligned=raw.length===atharWords.length;
  const words=raw.map((w,i)=>{
    if(!w)return null;
    const segs=w[2].map(segObj);
    return{form:aligned?atharWords[i]:w[0],masaqForm:w[0],gloss:w[1],segs,main:mainRole(segs),pos:posOf(segs)};});
  const arcs=irArcs(words);
  const GROUP=18, groups=Math.max(1,Math.ceil(words.length/GROUP));
  let sel=words.findIndex(Boolean), grp=0, roots=null;
  try{const W=await qul('wbw/'+s+'.json');if(W&&W[v]&&W[v].length===atharWords.length)roots=W[v].map(x=>x[3]||'');}catch(e){}
  if(!live())return;
  const srcNote='<p class="note" data-ir-src style="margin-top:12px;line-height:1.7">'+
    esc(L('الإعراب والصرف من MASAQ (جامعة الأردن) بترخيص CC BY 4.0 مع ذكر المصدر؛ أُعيد تقطيعه سورةً سورة. الأقواس المتقطعة علاقات مستنتجة بقواعد معلنة في أثر طيّب، وليست من المصدر. أداة دراسة، وبعض الأوجه تختلف بين المعربين.',
          'I‘rab and morphology from MASAQ (University of Jordan), CC BY 4.0 with attribution; re-split by surah. Dashed arcs are relations inferred by Athar Tayyib’s declared rules, not from the source. A study aid; grammarians differ on some analyses.'))+
    (L('a','e')==='a'?'':'<br><span dir="ltr" style="font-size:12px">'+esc(SRC_LINE)+' · https://creativecommons.org/licenses/by/4.0</span>')+'</p>';
  function wordCard(i){
    const w=words[i];if(!w)return '<p class="note">'+esc(L('لا إعراب متاح من المصدر لهذه الكلمة.','No i‘rab available from the source for this word.'))+'</p>';
    const rows=w.segs.map(seg=>{
      const label=seg.text||w.form;
      return '<div style="display:flex;gap:8px;padding:7px 0;border-bottom:1px solid var(--line,#e3eae6)"><b class="ar" dir="rtl" style="font-size:19px;min-width:64px">'+esc(label)+'</b><span style="flex:1;line-height:1.75">'+esc(segSentence(seg,w.form))+
        (seg.tag&&seg.role?' <span class="note">('+esc(tagName(seg.tag))+')</span>':'')+'</span></div>';}).join('');
    const phraseSeg=w.segs.find(x=>x.phrase&&x.pfn);
    return '<div data-ir-card><div style="display:flex;gap:8px;align-items:baseline;flex-wrap:wrap"><b class="ar" dir="rtl" style="font-size:26px;color:'+POSC[w.pos]+'">'+esc(w.form)+'</b>'+
      '<b>'+esc(mainRoleName(w.main))+'</b>'+(w.gloss&&ENT()?'<span class="note" dir="ltr">'+esc(w.gloss)+'</span>':'')+
      (roots&&roots[i]?'<span class="chip" style="min-height:28px">'+esc(L('الجذر','Root'))+': '+esc(roots[i])+'</span>':'')+'</div>'+rows+
      (phraseSeg?'<p class="note" data-ir-phrase style="margin-top:8px">'+esc(L('إعراب الجمل: ','Sentence i‘rab: '))+esc((ar()?PHRASES[phraseSeg.phrase][0]+' '+PFNS[phraseSeg.pfn][0]:PHRASES[phraseSeg.phrase][1]+' '+PFNS[phraseSeg.pfn][1]))+'</p>':'')+
      (ROLES[w.main]?'<p class="note" style="margin-top:8px;line-height:1.7"><b>'+esc(roleName(w.main))+':</b> '+esc(ar()?ROLES[w.main][2]:ROLES[w.main][3])+'</p>':'')+'</div>';}
  function paint(){
    const start=grp*GROUP, slice=words.slice(start,start+GROUP);
    const diagram='<div data-ir-diagram style="position:relative;background:var(--card);border:1px solid var(--line,#dfe9e4);border-radius:18px;padding:64px 6px 10px;overflow:hidden">'+
      '<svg data-ir-svg style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none" aria-hidden="true"></svg>'+
      '<div dir="rtl" style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;position:relative">'+
      slice.map((w,k)=>{const i=start+k;
        if(!w)return '<div style="min-width:64px;text-align:center;padding:6px 2px"><div class="ar" style="font-size:22px">'+esc(atharWords[i]||'—')+'</div><div class="note" style="font-size:12px">'+esc(L('لا إعراب من المصدر','no source i‘rab'))+'</div></div>';
        return '<button type="button" data-ir-w="'+i+'" aria-pressed="'+(sel===i)+'" style="min-width:64px;max-width:128px;text-align:center;padding:6px 4px;border-radius:14px;border:2px solid '+(sel===i?'#d9a441':'transparent')+';background:'+(sel===i?'color-mix(in srgb,var(--accent) 18%,transparent)':'transparent')+';cursor:pointer">'+
        '<span class="ar" dir="rtl" style="display:block;font-size:24px;line-height:1.7;color:'+POSC[w.pos]+'">'+esc(w.form)+'</span>'+
        '<span style="display:block;font-size:13px;font-weight:700;line-height:1.5">'+esc(mainRoleName(w.main))+'</span>'+
        '<span class="note" style="display:block;font-size:12px">'+esc(ar()?(w.pos==='noun'?'اسم':w.pos==='verb'?'فعل':'حرف'):(w.pos==='noun'?'noun':w.pos==='verb'?'verb':'particle'))+'</span></button>';}).join('')+
      '</div><div class="note" style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:10px;font-size:13px">'+
      '<span style="color:'+POSC.noun+'">● '+esc(L('اسم','noun'))+'</span><span style="color:'+POSC.verb+'">● '+esc(L('فعل','verb'))+'</span><span style="color:'+POSC.particle+'">● '+esc(L('حرف','particle'))+'</span>'+
      '<span>┄ '+esc(L('علاقة مستنتجة بقاعدة معلنة','inferred relation (declared rule)'))+'</span></div></div>';
    const groupNav=groups>1?'<div class="row" style="gap:6px;flex-wrap:wrap;margin:8px 0" data-ir-groups>'+
      Array.from({length:groups},(_,g)=>'<button type="button" class="chip'+(g===grp?' on':'')+'" data-ir-grp="'+g+'" style="min-height:44px">'+esc(L('كلمات','Words'))+' '+num(g*GROUP+1)+'–'+num(Math.min(words.length,(g+1)*GROUP))+'</button>').join('')+'</div>':'';
    const list='<div data-ir-list style="margin-top:12px">'+words.map((w,i)=>
      '<button type="button" data-ir-w="'+i+'" style="display:flex;gap:10px;width:100%;text-align:start;padding:9px 4px;border-bottom:1px solid var(--line,#e3eae6);background:'+(sel===i?'color-mix(in srgb,var(--accent) 14%,transparent)':'transparent')+';cursor:pointer;min-height:48px;align-items:center">'+
      '<span class="note" style="min-width:26px">'+num(i+1)+'</span><b class="ar" dir="rtl" style="font-size:20px;min-width:84px;color:'+(w?POSC[w.pos]:'inherit')+'">'+esc(w?w.form:(atharWords[i]||'—'))+'</b>'+
      '<span style="flex:1;line-height:1.7">'+esc(w?w.segs.filter(x=>x.role).map(x=>segSentence(x,w.form)).join(ar()?'؛ ':'; ')||mainRoleName(w.main):L('لا إعراب متاح من المصدر','No i‘rab available from the source'))+'</span></button>').join('')+'</div>';
    const terms=Object.entries(ROLES).map(([k,x])=>'<div style="padding:6px 0;border-bottom:1px solid var(--line,#e3eae6)"><b>'+esc(ar()?x[0]:x[0]+' · '+x[1])+'</b><div class="note" style="line-height:1.7">'+esc(ar()?x[2]:x[3])+'</div></div>').join('');
    box.innerHTML='<div data-ir-pane><p class="note" style="margin:0 0 8px;line-height:1.7">'+
      esc(UH(L('إعراب كل كلمة في الآية من MASAQ. اضغط أي كلمة لعرض إعرابها الكامل وعلامته.','I‘rab of every word in the ayah from MASAQ. Tap any word for its full analysis and case marker.')))+
      (aligned?'':' '+esc(L('عدد كلمات المصدر يختلف عن نص المصحف هنا (دمج/فصل)، فتُعرض كلمات المصدر كما هي.','The source merges/splits a word here, so its own word forms are shown.')))+'</p>'+
      groupNav+diagram+
      '<div class="card" style="margin-top:12px;padding:12px" data-ir-cardwrap>'+wordCard(sel)+'</div>'+
      '<div class="eyebrow" style="margin:14px 4px 4px">'+esc(L('إعراب الآية كلمةً كلمة','Ayah i‘rab, word by word'))+'</div>'+list+
      '<details style="margin-top:12px"><summary style="min-height:44px;cursor:pointer;font-weight:700">'+esc(L('شرح المصطلحات وقواعد الأقواس','Terms and arc rules'))+'</summary>'+
      '<p class="note" style="line-height:1.8">'+esc(L('الأقواس المتقطعة مستنتجة بقواعد معلنة: المضاف إليه يتصل بالمضاف قبله، والمجرور بحرف الجر، والنعت والبدل والمعطوف بما قبلها، والفاعل والمفعول والحال والظرف بأقرب فعل قبلها، والخبر بالمبتدأ، والمنادى بحرف النداء. ما لا تنطبق عليه قاعدة لا يُرسم له قوس.',
      'Dashed arcs are inferred by declared rules: annexed noun to its mudaf, genitive to its preposition, adjective/badal/conjoined to what precedes, doer/object/hal/adverbial to the nearest preceding verb, predicate to subject, vocative to its particle. No rule, no arc.'))+'</p>'+terms+'</details>'+
      '<div class="card" style="margin-top:12px;padding:12px" data-ir-pack><b>'+esc(L('حزمة الإعراب دون اتصال','Offline i‘rab pack'))+'</b>'+
      '<p class="note" style="margin:6px 0;line-height:1.7" data-ir-pack-state>'+esc(L('جارٍ التحقق…','Checking…'))+'</p>'+
      '<div class="row" style="gap:6px;flex-wrap:wrap"><button type="button" class="btn sm" data-ir-dl style="min-height:44px">'+esc(L('تنزيل إعراب القرآن كاملاً (مجاناً)','Download full Qur’an i‘rab (free)'))+'</button>'+
      '<button type="button" class="chip" data-ir-del style="min-height:44px">'+esc(L('حذف الحزمة','Delete pack'))+'</button></div></div>'+
      srcNote+'</div>';
    drawArcs();
    box.querySelectorAll('[data-ir-w]').forEach(b=>b.onclick=()=>{sel=+b.dataset.irW;grp=Math.floor(sel/GROUP);paint();
      const cw=box.querySelector('[data-ir-cardwrap]');if(cw)cw.scrollIntoView({block:'nearest',behavior:'smooth'});});
    box.querySelectorAll('[data-ir-grp]').forEach(b=>b.onclick=()=>{grp=+b.dataset.irGrp;paint();});
    const state=box.querySelector('[data-ir-pack-state]');
    irCachedCount().then(n=>{if(state&&state.isConnected)state.textContent=
      n>=114?L('الحزمة كاملة على هذا الجهاز (١١٤ سورة) وتعمل دون اتصال.','Full pack on this device (114 surahs); works offline.'):
      n>0?L('منزّل جزئياً: '+num(n)+' من ١١٤ سورة. التنزيل يكمل من حيث توقف.','Partially downloaded: '+num(n)+' of 114 surahs. Download resumes where it stopped.'):
      L('غير منزّلة. تُحمّل كل سورة عند فتحها؛ التنزيل الكامل نحو ١٫٣ م.ب مضغوطة.','Not downloaded. Each surah loads on open; the full pack is about 1.3 MB compressed.');});
    const dl=box.querySelector('[data-ir-dl]');
    if(dl)dl.onclick=async()=>{dl.disabled=true;const ac=new AbortController();dl.textContent=L('جارٍ التنزيل… اضغط للإلغاء','Downloading… tap to cancel');
      dl.onclick=()=>ac.abort();
      try{await window.irabDownloadAll((d,t)=>{if(state)state.textContent=L('جارٍ التنزيل ','Downloading ')+num(d)+'/'+num(t);},ac.signal);
        toast(L('اكتمل تنزيل حزمة الإعراب','I‘rab pack downloaded'));}
      catch(e){toast(e&&e.name==='AbortError'?L('أُلغي التنزيل؛ يكمل من حيث توقف','Download cancelled; it resumes where it stopped'):L('تعذّر إكمال التنزيل','Download failed'));}
      if(live())paint();};
    const del=box.querySelector('[data-ir-del]');
    if(del)del.onclick=async()=>{await window.irabDeleteAll();toast(L('حُذفت حزمة الإعراب','I‘rab pack deleted'));if(live())paint();};
  }
  function drawArcs(){
    const wrap=box.querySelector('[data-ir-diagram]'),svg=box.querySelector('[data-ir-svg]');
    if(!wrap||!svg)return;
    requestAnimationFrame(()=>{
      if(!wrap.isConnected)return;
      const wr=wrap.getBoundingClientRect(),start=grp*GROUP;
      const centers={};
      wrap.querySelectorAll('[data-ir-w]').forEach(b=>{const r=b.getBoundingClientRect();
        centers[+b.dataset.irW]=[r.left-wr.left+r.width/2,r.top-wr.top];});
      const inGroup=arcs.filter(([a,b])=>a>=start&&a<start+GROUP&&b>=start&&b<start+GROUP&&centers[a]&&centers[b]);
      svg.setAttribute('viewBox','0 0 '+wr.width+' '+wr.height);
      svg.innerHTML=inGroup.map(([a,b,la,le],k)=>{
        const [x1,y1]=centers[a],[x2,y2]=centers[b];
        const top=Math.min(y1,y2),h=Math.min(56,18+Math.abs(x2-x1)/6+(k%3)*7),apex=Math.max(12,top-h);
        const col=POSC[words[a].pos];
        return '<path d="M'+x1+','+y1+' Q'+((x1+x2)/2)+','+(apex-(top-apex))+' '+x2+','+y2+'" fill="none" stroke="'+col+'" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.85"/>'+
        '<circle cx="'+x2+'" cy="'+y2+'" r="2.6" fill="'+col+'"/>'+
        '<text x="'+((x1+x2)/2)+'" y="'+Math.max(11,apex-3)+'" text-anchor="middle" font-size="11" font-weight="700" fill="'+col+'">'+esc(ar()?la:la)+'</text>';}).join('');
      wrap.dataset.irArcs=inGroup.length;});
  }
  let rzT;const onRz=()=>{if(!box.isConnected){removeEventListener('resize',onRz);return;}clearTimeout(rzT);rzT=setTimeout(drawArcs,150);};
  addEventListener('resize',onRz);
  paint();
};
if(typeof SCREENS!=='undefined'){
  SCREENS.irab=async(el,p={})=>{
    const s=Math.min(114,Math.max(1,+p.s||1)),v=Math.max(1,+p.v||1);
    await ensureQuran().catch(()=>{});
    const su=D&&D[s-1],max=su?su[4].length:1,vv=Math.min(v,max);
    el.innerHTML='<div class="scr" style="padding-bottom:110px">'+title(L('الإعراب','I‘rab'),L('إعراب كل آية بمخطط','Every ayah parsed, with a diagram'))+
      '<div class="card" style="padding:14px"><div class="between" style="gap:8px;flex-wrap:wrap"><b>'+esc(su?(rtl()?su[0]:su[1]):'')+' '+num(s)+':'+num(vv)+'</b>'+
      '<span class="row" style="gap:6px"><button type="button" class="chip" data-ir-prev style="min-height:44px" '+(vv<=1?'disabled':'')+'>'+esc(L('السابقة','Previous'))+'</button>'+
      '<button type="button" class="chip" data-ir-next style="min-height:44px" '+(vv>=max?'disabled':'')+'>'+esc(L('التالية','Next'))+'</button></span></div>'+
      (su?'<p class="ayah" dir="rtl" style="font-size:24px;line-height:2;margin:10px 0">'+esc(su[4][vv-1][0])+'</p>':'')+
      '<div data-ir-screen></div></div></div>';
    const pane=el.querySelector('[data-ir-screen]');pane.dataset.k='ir,'+s+','+vv;
    window.irabPane(pane,s,vv);
    const pv=el.querySelector('[data-ir-prev]'),nx=el.querySelector('[data-ir-next]');
    if(pv)pv.onclick=()=>go('irab',{s,v:vv-1});if(nx)nx.onclick=()=>go('irab',{s,v:vv+1});
  };
}
})();

}
