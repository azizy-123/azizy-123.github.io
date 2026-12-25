window.portfolioData = {
  "cases": [
    [
      "ConstructFlow",
      "AEPG",
      "Go · React · Embeddings",
      "Search & retrieval|البحث في المناقصات",
      "Sales teams needed to find Canadian construction tenders, even when buyers used different terminology.|كيف يعثر المقاول على مناقصة «ترميم الأسطح» إذا كان يبحث عن «إصلاح سقف»؟",
      "I built a keyword baseline in Go, evaluated models for query understanding and embeddings, then combined lexical and semantic rankings. I linked facts to public notices and updated the React workspace.|طوّرت في AEPG محرك بحث بلغة Go يجمع بين مطابقة الكلمات وفهم المعنى. اختبرت أكثر من نموذج، ثم رتّبت النتائج وربطت كل معلومة بإعلانها الأصلي. وشاركت في تطوير واجهة العرض باستخدام React.",
      "An exact tender number still needs an exact match. Semantic retrieval helps when a buyer describes a familiar job in unfamiliar words. Keeping the source visible lets a sales rep check both.|حين يبحث موظف المبيعات برقم المناقصة، يهمّه أن يجدها بعينها. أمّا إذا وصف العمل، فتفيده الإعلانات المشابهة ولو اختلفت ألفاظها. لذلك جمعت الطريقتين وأتحت له مراجعة المصدر.",
      "Public notices|إعلانات المناقصات",
      "Keyword + vector search|بحث بالألفاظ والمعنى",
      "Ranked results with sources|نتائج مع مصادرها",
      "Implemented search|اكتمل تطوير محرك البحث"
    ],
    [
      "DiaCoach AI",
      "Co-founder & CTO|شريك مؤسس ومدير تقني",
      "Python · FastAPI · PostgreSQL · React",
      "Clinical software|متابعة مرضى السكري",
      "A doctor needed a way to follow the glucose readings patients share between appointments without losing the context of each patient’s clinic.|كيف يتابع الطبيب قياسات السكر بين زيارتين، ويحافظ في الوقت نفسه على خصوصية كل مريض؟",
      "I worked with the clinical lead on WhatsApp onboarding, consent and a clinician dashboard. I implemented signed webhooks and role-based access, then deployed a containerized backend to Cloudflare staging.|صمّمت مع الطبيب خطوات انضمام المريض إلى العيادة وموافقته على مشاركة بياناته. يتلقى النظام القراءات عبر واتساب ويعرضها للطبيب المختص. اختبرت صلاحيات الوصول وفصل سجلات العيادات، وشغّلت النظام في بيئة تجريبية على Cloudflare.",
      "Fixed rules flag readings for review. AI helps with language. In a November 2026 CI run, 1,081 backend tests passed with 86% statement coverage. These figures measure software testing, not clinical outcomes.|التنبيه إلى القراءات التي تحتاج إلى مراجعة يخضع لقواعد محددة، والتشخيص للطبيب. في نوفمبر ٢٠٢٦ نجح ١٬٠٨١ اختبارًا برمجيًا شملت ٨٦٪ من أوامر البرنامج. ونسعى إلى تمويل التجربة الميدانية.",
      "WhatsApp|دعوة من العيادة",
      "Consent & clinic access|موافقة المريض",
      "Clinician dashboard|متابعة الطبيب",
      "Staging · pre-pilot|نستعدّ للتجربة الميدانية"
    ],
    [
      "SAMOO",
      "Research collaboration|تعاون بحثي",
      "Python · Agents · Evaluation",
      "Multi-agent research|بحث في تنسيق عمل الوكلاء",
      "Does every step of an Arabic lesson need the most capable model? I’m studying whether choosing a model per task can preserve quality while reducing latency and token use.|هل نحتاج إلى النموذج الأقوى في كل خطوة من خطوات إعداد درس بالعربية؟",
      "I work with a researcher in AI and mathematics on a multi-agent orchestration platform. Our Bakar AI pilot compares a fixed model against adaptive routing across the same lesson workflow.|أعمل مع باحث في الرياضيات والذكاء الاصطناعي على تجربة في منصة «بكّار». نعدّ الدرس مرة بنموذج واحد، ومرة نختار لكل مهمة نموذجًا يناسبها، ثم نقارن النسختين.",
      "The comparison tracks lesson quality, elapsed time and token use together. The experiment is ongoing. I’ll report the trade-offs once the evaluation is complete.|لا يكفي أن تقلّ الكلفة لنحكم على التجربة بالنجاح. نقارن جودة الشرح والوقت المستغرق وعدد وحدات النص التي عالجتها النماذج. وما زالت التجربة جارية.",
      "Lesson brief|فكرة الدرس",
      "Fixed vs adaptive|تجربة الطريقتين",
      "Quality, time, tokens|مقارنة النتائج",
      "Ongoing research|البحث جارٍ"
    ],
    [
      "AEPG Marketplace",
      "AEPG",
      "Claude Code · Plugins · CI",
      "Developer tools|أدوات فرق التطوير",
      "Teams in Canada and Egypt needed a common way to use Claude Code without everyone configuring the same tools by hand.|كان كل مطوّر في مصر وكندا يُعدّ أدواته بنفسه. كيف نتيح للجميع الإضافات نفسها من البداية؟",
      "I built a plugin marketplace combining internal plugins with a catalog of third-party skills. I created the first in-house plugin for Arabic localization and response formatting and helped roll it out by default.|أنشأت دليلًا موحّدًا لإضافات Claude Code تستعين به فرق مصر وكندا. وطوّرت أول إضافة داخلية لضبط التعريب وتنسيق الردود العربية، مع فحوص آلية لكل تحديث.",
      "The catalog included 72 skills at rollout. CI checks validate changes, and I helped colleagues learn the setup through the AEPG Learning Hub.|أتحتُ الإضافة الأساسية للفريق تلقائيًا، وشاركت في تدريب الزملاء على استخدامها. ضمّ الدليل عند إطلاقه ٧٢ مهارة من داخل الشركة وخارجها.",
      "Skill catalog|دليل الإضافات",
      "CI validation|فحوص آلية",
      "Shared installation|إتاحة للفريق",
      "Internal rollout|مُستخدم داخل الشركة"
    ],
    [
      "Bakar AI",
      "Founder & sole developer|المؤسس والمطوّر",
      "Arabic · Learning design · Interactive ML",
      "Learning AI in Arabic|تعليم الأطفال",
      "How can a child see what a classifier learns from examples? I’m building an Arabic learning platform for ages 4 to 16, with four tracks for different stages of learning.|كيف يكتشف الطفل بنفسه أن تغيير أمثلة التدريب قد يغيّر إجابة الحاسوب؟",
      "I own the curriculum, product design, frontend and backend. The first course pairs seven lessons with 36 questions and a simulation in which learners experiment with a classifier.|أبني «بكّار» لتعليم الذكاء الاصطناعي بالعربية للأطفال من ٤ إلى ١٦ عامًا، في أربعة مسارات تراعي أعمارهم. أتولى إعداد المنهج وتصميم التجربة وبرمجة المنصة بالكامل.",
      "The interactive exercise lets a learner change the examples and inspect how the prediction changes. The platform is still in development.|في الدورة الأولى سبعة دروس و٣٦ سؤالًا. يدرّب الطفل نموذجًا على تصنيف الأمثلة، ثم يغيّر بعضها ويلاحظ ما يحدث حين يعرض عليه مثالًا جديدًا.",
      "Examples|اختيار الأمثلة",
      "Train a classifier|تدريب النموذج",
      "Try a new example|اختبار ما تعلّمه",
      "In development|قيد التطوير"
    ],
    [
      "Recruitment Automation",
      "WIZ Holding · Freelance|WIZ Holding · عمل مستقل",
      "LLM · Structured output · Scoring",
      "Recruiting workflow|التوظيف",
      "Recruiters needed to review applications with different formats against a consistent set of criteria.|كيف يقارن مسؤول التوظيف بين طلبات تختلف في صياغتها وترتيب معلوماتها؟",
      "I built a pipeline that uses a language model to extract candidate details into structured records and applies scoring rules for recruiter review.|صمّمت أداة تقرأ طلبات التوظيف وتجمع بياناتها في صيغة موحّدة. وفصلت استخراج البيانات عن حساب الدرجات حتى يستطيع مسؤول التوظيف معرفة كيف حُسبت كل درجة.",
      "Separating extraction from scoring makes it easier to inspect whether an unexpected result came from a missing detail or a scoring rule. The recruiter reviews the output.|إذا بدت الدرجة غير متوقعة، يستطيع المسؤول الرجوع إلى البيانات التي استخرجها النموذج ومعرفة ما إن كان الخلل في قراءة الطلب أم في قاعدة التقييم.",
      "Application|طلبات متنوعة",
      "Structured record|بيانات موحّدة",
      "Recruiter review|مراجعة بشرية",
      "Client project|مشروع مستقل"
    ]
  ],
  "steps": [
    [
      "Discover|فهم الاحتياج",
      "Who needs the result?|مَن يحتاج إلى هذه المعلومة؟",
      "At DiaCoach, the starting point was a conversation with the clinical lead about what happens between appointments. I mapped how a patient joins a clinic and who needs to see each reading.|أبدأ بسؤال المستخدم عمّا يفعله في يومه. سألت طبيب «دياكوتش» مَن يراجع قراءة السكر بعد وصولها، ومتى يحتاج إلى رؤيتها."
    ],
    [
      "Design|تصميم الحل",
      "Draw the boundaries|متى يتدخّل البرنامج؟",
      "I separate steps that need language understanding from decisions that require fixed rules. In my ConstructFlow agent design, the service handles access and approvals before a tool can change a record.|أحدّد ما يمكن إسناده إلى النموذج وما يجب ضبطه برمجيًا. في تصميم وكلاء ConstructFlow، يتحقق النظام من الصلاحيات قبل أن يغيّر أي وكيل سجلًا."
    ],
    [
      "Build|البرمجة",
      "Build a thin slice|مهمة واحدة من البداية إلى النهاية",
      "I define the API contract and one end-to-end user flow. I use Claude Code and Codex for focused implementation tasks, then inspect the changes and run the code myself.|أنفّذ مهمة واحدة من بدايتها إلى نهايتها. أستعين بأدوات مثل Claude Code وCodex في أجزاء محددة، ثم أراجع التعديلات وأختبرها بنفسي."
    ],
    [
      "Evaluate|قياس التحسّن",
      "Compare against a baseline|هل تحسّنت النتائج؟",
      "For tender search I started with keyword retrieval. I compared embedding models and query interpretation before combining rankings. For agent work I also track token use, time and failure cases.|أقارن النتائج قبل التعديل وبعده. في بحث المناقصات، اختبرتُ ما إذا كان البحث بالمعنى يعثر على إعلانات فاتت البحث بالكلمات."
    ],
    [
      "Release|قبل الإطلاق",
      "Check the handoff|ما الذي نختبره قبل التسليم؟",
      "For DiaCoach I deployed a containerized API to staging and tested onboarding and clinic isolation. For AEPG I added validation checks to the plugin catalog before rolling it out.|أختبر الصلاحيات واتصال الأنظمة ببعضها. وفي دليل إضافات AEPG، تمرّ التعديلات بفحوص آلية قبل إتاحتها للفريق."
    ],
    [
      "Improve|بعد الإطلاق",
      "Learn from users|ماذا تعلّمنا من المستخدمين؟",
      "After rollout, I show people how to use the tools and ask where they get stuck. At YAKUN, customer onboarding issues informed how I tested prompts in Saudi Arabic.|أحوّل ملاحظات المستخدمين إلى اختبارات. في «يكون» استندت إلى أسئلة العملاء السعوديين أثناء التسجيل لاختبار ردود المساعد باللهجة المحلية."
    ]
  ],
  "more": [
    [
      "TwoSuns · AEPG",
      "Mapped cement operations from quarry to dispatch and showed the product team how plant data could inform sales decisions.|تتبّعت مراحل إنتاج الأسمنت من المحجر حتى الشحن، وشرحت لفريق المنتج كيف يستفيد فريق المبيعات من بيانات المصنع."
    ],
    [
      "Mini-RAG",
      "Implemented document upload, chunking and retrieval with FastAPI, pgvector and Qdrant in a learning project.|طوّرت ضمن مشروع تعليمي أداة لرفع المستندات وتقسيمها والبحث في نصوصها باستخدام FastAPI وQdrant وpgvector."
    ],
    [
      "Retail Vision",
      "My graduation project used YOLOv8 and ByteTrack to follow shopper movement and Prophet to forecast foot traffic.|في مشروع تخرّجي، تتبّعنا حركة المتسوّقين بالفيديو وتنبّأنا بأعداد الزوّار باستخدام YOLOv8 وByteTrack وProphet.",
      "https://github.com/azizy-123/Retail-customer-computer-vision-system-analyzer-"
    ],
    [
      "Gamify Me",
      "Built an Arabic research prototype with Hexad profiles, pre- and post-tests and data exports for researchers.|طوّرت منصة بحثية تكيّف أنشطة التعلّم مع تفضيلات الطالب، وتقيس تقدّمه باختبارين قبل التعلّم وبعده."
    ],
    [
      "Tuba",
      "Developing an Arabic learning platform that introduces non-native speakers to Islamic culture.|أطوّر منصة لتعليم العربية للناطقين بغيرها وتعريفهم بالثقافة الإسلامية."
    ],
    [
      "Dar",
      "An offline Android app for daily reflection, with reminders in Arabic, English and French.|تطبيق أندرويد يقدّم تذكيرات يومية بالعربية والإنجليزية والفرنسية، ويعمل دون اتصال بالإنترنت."
    ],
    [
      "Wa Zakkir",
      "Built a browser extension for a quiet moment of remembrance while an AI assistant generates a reply.|صمّمت إضافة للمتصفح تذكّر المستخدم بذكر الله في أثناء انتظار ردّ المساعد الذكي."
    ],
    [
      "Mezan",
      "Built a Word add-in that corrects text direction in documents mixing Arabic and English.|طوّرت إضافة لبرنامج Word تضبط اتجاه الكتابة في المستندات التي تجمع بين العربية والإنجليزية."
    ]
  ],
  "certs": [
    [
      "NV",
      "NVIDIA",
      "Building LLM Applications with Prompt Engineering",
      "https://learn.nvidia.com/certificates?id=KcdWXkrGQ86nWGvuBWO68Q"
    ],
    [
      "NTI",
      "NTI × ITIDA",
      "Artificial Intelligence · 120 hours",
      0
    ],
    [
      "HW",
      "Huawei Talent Online",
      "HCIA-AI V3.5 · Course completion",
      1
    ],
    [
      "VU",
      "Vanderbilt University",
      "Prompt Engineering",
      "https://www.coursera.org/account/accomplishments/certificate/UHHMAJC3LH7L"
    ],
    [
      "ALX",
      "ALX",
      "AI Career Essentials",
      "https://savanna.alxafrica.com/certificates/xMfhTmXrG6"
    ],
    [
      "NASA",
      "NASA Space Apps Challenge",
      "Galactic Problem-Solver · Participation",
      21
    ],
    [
      "AWS",
      "AWS Training",
      "Cloud Practitioner Essentials · Final knowledge check",
      20
    ],
    [
      "NV",
      "NVIDIA",
      "AI for All · From Basics to GenAI Practice",
      10
    ],
    [
      "SM",
      "Shabab Mobtakeron",
      "Introduction to Artificial Intelligence and Machine Learning with Quantum Computing Foundations",
      11
    ],
    [
      "ITI",
      "Mahara-Tech · ITI",
      "Python Programming Basics",
      12
    ]
  ],
  "articles": [
    [
      "تقرير مؤشر الذكاء الاصطناعي 2026: إلى أين وصل العالم في سباق الذكاء الاصطناعي؟",
      "https://wasl.news/تقرير-مؤشر-الذكاء-الاصطناعي-2026-إلى-أين-و/",
      "31 AUG 2026"
    ],
    [
      "علامة مائية خفية داخل نصوص \"كلاود\".. قرار أنثروبيك يفتح جدلًا جديدًا حول ملكية المحتوى والخصوصية",
      "https://wasl.news/علامة-مائية-خفية-داخل-نصوص-كلاود-قرار/",
      "21 AUG 2026"
    ],
    [
      "صوم الذكاء الاصطناعي ... نظرة للحفاظ على العقل من التلف",
      "https://wasl.news/صوم-الذكاء-الاصطناعي-نظرة-للحفاظ-على/",
      "25 MAY 2026"
    ],
    [
      "الهوة العظمى: لماذا لا يكفي \"الكود\" لبناء الحضارة؟ (تحديات التطبيق الشامل)",
      "https://wasl.news/الهوة-العظمى-لماذا-لا-يكفي-الكود-لبنا/",
      "20 JAN 2026"
    ]
  ],
  "books": [
    [
      "الذكاء الاصطناعي<br>لأبناء الضاد",
      "#0a594e",
      "Popular science · In preparation|تبسيط العلوم · قيد الإعداد"
    ],
    [
      "على قيد<br>الذكرى",
      "#913f2b",
      "Short stories · Forthcoming|مجموعة قصصية · قيد النشر"
    ],
    [
      "شروخ في<br>جدران الطين",
      "#493228",
      "Short stories · Forthcoming|مجموعة قصصية · قيد النشر"
    ],
    [
      "سِفْر الشوق",
      "#213d51",
      "Letters · Forthcoming|رسائل · قيد النشر"
    ]
  ],
  "about": [
    [
      "EraaSoft",
      "Taught groups of students programming fundamentals and AI. My programming classes covered C++, object-oriented design, linked lists and search algorithms. I also designed a six-session AI course around building an application.|درّستُ أساسيات البرمجة والذكاء الاصطناعي لمجموعات من الطلاب. شملت دروس البرمجة لغة C++ والبرمجة الكائنية والقوائم المترابطة وخوارزميات البحث. وصمّمت دورة من ستة لقاءات يبني فيها الطلاب تطبيقًا بالذكاء الاصطناعي."
    ],
    [
      "AEPG Learning Hub",
      "Helped teams in Egypt and Canada learn Claude Code and share tools across projects.|درّبت زملاء في مصر وكندا على استخدام Claude Code ومشاركة الأدوات التي يحتاجون إليها في مشاريعهم."
    ],
    [
      "YAKUN",
      "Worked with Saudi customers on onboarding and tested Arabic chatbot prompts against real support issues.|ساعدت عملاء في السعودية على بدء استخدام الخدمة، واستعنت بأسئلتهم لتحسين ردود المساعد باللهجة السعودية."
    ],
    [
      "Menoufia University|جامعة المنوفية",
      "B.Sc. in Electronic Engineering, Computer Science and Engineering Department.|بكالوريوس الهندسة الإلكترونية، قسم هندسة وعلوم الحاسبات."
    ]
  ],
  "proof": {
    "0": "assets/nti.jpg",
    "1": "assets/huawei.jpg",
    "10": "assets/nvidia-ai.jpg",
    "11": "assets/shabab.jpg",
    "12": "assets/python.jpg",
    "20": "assets/aws.jpg",
    "21": "assets/nasa.jpg"
  }
};
window.portfolioPhotos = {"face":"assets/face.webp","award":"assets/award.webp?v=3","desk":"assets/desk.webp"};