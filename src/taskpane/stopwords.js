/**
 * stopwords.js
 * ------------
 * Stopword list for the Patent Reference Scanner add-in.
 *
 * Words in this list are excluded when the "Filter common words" option
 * is active during scanning.  The list is structured in named sections
 * so it is easy to review, extend, or trim.
 *
 * The file exposes a single array: STOPWORDS_LIST
 * The taskpane UI lets users edit a copy of this list at runtime;
 * edits override this default and are saved to localStorage.
 *
 * Sources / references
 * ────────────────────
 *  • USPTO Manual of Patent Examining Procedure (MPEP) claim language
 *  • EPO Guidelines for Examination — claim drafting conventions
 *  • General English function words (stop-word research standard lists)
 *  • German function words (for DE/AT/CH filers)
 */

const STOPWORDS_LIST = [

  /* ══════════════════════════════════════════════════════════════
     SECTION 1 — PATENT / LEGAL CLAIM LANGUAGE  (USPTO / EPO)
     Words that frequently appear in claim preambles, transition
     phrases, and boilerplate but are not themselves features.
  ══════════════════════════════════════════════════════════════ */

  // Claim preamble & transition words
  'comprising','comprises','comprised',
  'consisting','consists','consisted',
  'including','includes','included',
  'containing','contains','contained',
  'characterized','characterised',
  'wherein','whereby','whereas',
  'wherein','therein','thereon','thereof','thereto','therefor',
  'thereby','therefore','therewith','therefrom','thereover','thereunder',
  'herein','hereof','hereto','hereafter','hereinafter','hereinbefore',
  'aforementioned','aforesaid','abovementioned',
  'described','recited','claimed','defined','disclosed','illustrated',

  // Numeric / ordinal boilerplate
  'first','second','third','fourth','fifth',
  'sixth','seventh','eighth','ninth','tenth',
  'one','two','three','four','five',
  'six','seven','eight','nine','ten',
  'least','most','plurality','single','multiple','several','various',
  'primary','secondary','tertiary',
  'prior','subsequent','successive','preceding','following',

  // Positional/relational terms used as boilerplate (not as feature names)
  'upper','lower','inner','outer','front','rear','back',
  'left','right','top','bottom','side','end','middle','central',
  'proximal','distal','lateral','medial','longitudinal','transverse',

  // Generic structural terms that precede a real feature noun
  'said','respective','corresponding','associated','adjacent','opposite',
  'connected','coupled','attached','mounted','disposed','positioned',
  'configured','adapted','arranged','formed','provided','supported',
  'fixed','secured','engaged','aligned','oriented',

  // Claim type / document section labels
  'claim','claims','independent','dependent','method','apparatus',
  'system','device','assembly','arrangement','structure','component',
  'element','member','portion','part','section','region','area','zone',
  'means','step','steps','process','procedure',

  // Measurement / degree qualifiers
  'substantially','generally','essentially','approximately','about',
  'at least','at most','no more','no less','between','within','outside',
  'greater','less','larger','smaller','wider','narrower','longer','shorter',
  'higher','lower','more','fewer','equal','equivalent','similar',

  // Legal/procedural boilerplate
  'according','pursuant','respect','regard','relation','reference',
  'particular','especially','specifically','preferably','optionally',
  'alternatively','additionally','furthermore','moreover','however',
  'example','embodiment','embodiments','implementation','aspect','aspects',
  'invention','inventive','novel','improved','improvement',
  'application','patent','specification','drawing','drawings','figure',
  'fig','figs','shown','depicted','illustrated','indicated',

  /* ══════════════════════════════════════════════════════════════
     SECTION 2 — GENERAL ENGLISH FUNCTION WORDS
  ══════════════════════════════════════════════════════════════ */

  // Articles
  'a','an','the',

  // Conjunctions
  'and','or','nor','but','so','yet','for','both','either','neither',
  'whether','while','although','though','unless','until','since',
  'because','if','when','where','after','before','once','as',

  // Prepositions
  'at','by','in','of','on','to','up','into','onto','upon',
  'with','from','via','per','over','under','out','off',
  'through','throughout','across','along','around','among',
  'against','beside','besides','beyond','despite','except',
  'inside','outside','toward','towards','without','above','below',
  'beneath','between','during','near','off','past','since','than',
  'till','upon','within',

  // Auxiliary / copula verbs
  'is','it','its','be','am','are','was','were','been',
  'do','did','does','done',
  'have','has','had',
  'will','would','shall','should',
  'may','might','can','could','must','need','dare',

  // Negation & determiners
  'not','no','none','nothing','neither',
  'this','that','these','those','such','same','own',

  // Pronouns
  'i','me','my','myself',
  'you','your','yourself','yourselves',
  'he','him','his','himself',
  'she','her','hers','herself',
  'it','its','itself',
  'we','us','our','ours','ourselves',
  'they','them','their','theirs','themselves',
  'who','whom','whose','which','what',

  // Relative / interrogative
  'when','where','how','why','whether',

  // Quantifiers / adverbs
  'all','each','every','any','some','few','many','much','enough',
  'other','another','others','else',
  'just','also','very','too','only','even','still','already',
  'again','often','always','never','sometimes','usually','generally',
  'here','there','now','then','soon','later','finally',
  'further','forth','hence','thus','therefore','accordingly',
  'indeed','instead','rather','quite','almost','nearly',
  'already','yet','still','else','together','apart',

  /* ══════════════════════════════════════════════════════════════
     SECTION 3 — GERMAN FUNCTION WORDS
     (relevant for DE/AT/CH patent filers and bilingual documents)
  ══════════════════════════════════════════════════════════════ */

  // Articles & determiners
  'der','die','das','ein','eine','einer','eines','einem','einen',
  'kein','keine','keiner','keines','keinem','keinen',
  'dieser','diese','dieses','diesem','diesen',
  'jeder','jede','jedes','jedem','jeden',
  'jener','jene','jenes',

  // Conjunctions & subjunctions
  'und','oder','aber','denn','sondern','jedoch',
  'ob','als','wenn','weil','da','damit','dass',
  'obwohl','während','bevor','nachdem','sobald',
  'falls','sofern','soweit','indem','wobei','weshalb',

  // Prepositions
  'mit','von','zu','an','auf','in','im','am','aus','bei',
  'nach','seit','vor','über','unter','neben','zwischen',
  'durch','für','gegen','ohne','um','bis','entlang',
  'hinter','gegenüber','innerhalb','außerhalb','anstatt',
  'trotz','wegen','während','laut','gemäß','bezüglich',

  // Pronouns
  'ich','du','er','sie','es','wir','ihr',
  'mich','dich','ihn','uns','euch',
  'mir','dir','ihm','ihnen',
  'mein','dein','sein','unser','euer','ihr',
  'sich','man','wer','was',

  // Auxiliary / modal verbs
  'ist','sind','war','waren','sei','seien',
  'hat','haben','hatte','hatten','habe','hätte','hätten',
  'wird','werden','wurde','wurden','würde','würden',
  'kann','können','konnte','konnten','könnte','könnten',
  'soll','sollen','sollte','sollten',
  'muss','müssen','musste','mussten','müsste','müssten',
  'darf','dürfen','durfte','durften',
  'mag','mögen','mochte','mochten',

  // Adverbs / particles
  'nicht','auch','noch','nur','schon','sehr','mehr','weniger',
  'alle','viele','andere','solche','weitere','welche',
  'hier','dort','nun','dann','jetzt','bald','danach','davor',
  'dabei','dazu','doch','so','wie','wo','woher','wohin',
  'daher','darum','dafür','dagegen','damit','davon','daran',
  'deshalb','deswegen','somit','folglich','jedoch','allerdings',
  'zwar','dennoch','trotzdem','außerdem','ferner','zunächst',
  'schließlich','insbesondere','beispielsweise','vorzugsweise'

];

/* ─────────────────────────────────────────────────────────────
   Export — works as a browser <script src=""> global AND as a
   Node.js / bundler CommonJS module.
───────────────────────────────────────────────────────────── */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = STOPWORDS_LIST;
} else {
  window.STOPWORDS_LIST = STOPWORDS_LIST;
}
