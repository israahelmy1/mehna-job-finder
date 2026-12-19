/* ---------- i18n ---------- */
const T = {
  en: {
    brand:"Mehna", navBrowse:"Browse Jobs", navSaved:"Saved Jobs", login:"Log in", register:"Register", logout:"Log out",
    heroEyebrow:"Roles across Egypt, the Gulf and beyond", heroTitle:"Find work that fits the life you want.",
    heroSub:"Verified employers, transparent salaries and a simple application process — in Arabic and English.",
    fKeyword:"Job title or keyword", phKeyword:"e.g. Designer, Accountant", fLocation:"Location", allLoc:"All locations", fMode:"Work mode",
    anyMode:"Any mode", mOnsite:"On-site", mHybrid:"Hybrid", mRemote:"Remote", search:"Search jobs", popular:"Popular:",
    statJobs:"open roles", statCos:"hiring companies", statSalary:"of roles list a salary",
    secFeatured:"Recent openings", viewAll:"View all jobs →", secCats:"Browse by function", secHow:"How it works",
    how1t:"Search with clarity", how1d:"Filter by location, work mode, level and salary to see only what's relevant.",
    how2t:"Review the full picture", how2d:"Read responsibilities, requirements and benefits before you spend time applying.",
    how3t:"Apply in minutes", how3d:"Send your details, CV and a short note in one focused form.",
    coTitle:"Hiring? Reach candidates who read the details.", coText:"Post a role with a clear salary range and get applications from people who actually fit.", coBtn:"Post a job",
    browseTitle:"Browse jobs", filters:"Filters", reset:"Reset", fType:"Job type", anyType:"All types", tFull:"Full-time", tPart:"Part-time", tContract:"Contract",
    fLevel:"Experience level", anyLevel:"All levels", lJunior:"Junior", lMid:"Mid-level", lSenior:"Senior",
    fSalary:"Minimum salary (USD / month)", anySalary:"Any", fPosted:"Date posted", anyDate:"Any time", d24:"Last 24 hours", d7:"Last 7 days", d30:"Last 30 days",
    sortBy:"Sort by", sRecent:"Most recent", sSalary:"Highest salary",
    results:"{n} jobs found", result1:"1 job found", noResT:"No jobs match your filters", noResD:"Try removing a filter or searching a broader keyword.", clear:"Clear filters",
    savedTitle:"Saved jobs", savedSub:"{n} saved", savedEmptyT:"Nothing saved yet", savedEmptyD:"Tap the bookmark on any job to keep it here.",
    details:"View details", save:"Save", saved:"Saved", unsave:"Remove", applyNow:"Apply Now", applied:"You've applied to this role", share:"Share", copied:"Link copied",
    back:"← Back to jobs", salaryNA:"Salary not disclosed", perMonth:"/ month", today:"Today", yesterday:"Yesterday", daysAgo:"{n} days ago",
    overview:"Role overview", resp:"Responsibilities", req:"Requirements", nice:"Nice to have", benefits:"Compensation & benefits", aboutCo:"About the company",
    jobType:"Job type", level:"Level", workMode:"Work mode", posted:"Posted", location:"Location",
    removed:"Removed from saved", added:"Saved to your list", needLogin:"Log in to continue", postJobMsg:"Employer accounts are coming soon.",
    welcomeBack:"Welcome back", loginSub:"Log in to save jobs and track applications.", email:"Email", password:"Password", show:"Show", hide:"Hide",
    remember:"Remember me", demoHint:"Demo account: demo@mehna.app / Demo1234", createAcc:"Create your account", regSub:"Free for job seekers. Takes under a minute.",
    fullName:"Full name", confirmPw:"Confirm password", terms:"I agree to the Terms and Privacy Policy",
    applyTitle:"Apply for this role", phone:"Phone", link:"Portfolio / LinkedIn URL", optional:"(optional)", resume:"Resume / CV",
    upload:"Choose a PDF or Word file (max 5 MB)", cover:"Cover note", cancel:"Cancel", submitApp:"Submit application",
    doneTitle:"Application sent", doneText:"Your application for {job} at {co} is on its way. They will contact you at {email}.", keepBrowsing:"Keep browsing", close:"Close",
    eReq:"This field is required", eEmail:"Enter a valid email address", ePhone:"Enter a valid phone number", eUrl:"Enter a valid URL starting with http(s)://",
    eFile:"Please attach your CV", eFileType:"Only PDF or Word files are allowed", eFileSize:"File must be under 5 MB", ePw:"Use at least 8 characters with a letter and a number",
    ePwMatch:"Passwords do not match", eTerms:"You must accept the terms", eBadLogin:"Incorrect email or password", eExists:"An account with this email already exists", eNote:"Write at least 20 characters",
    welcome:"Welcome, {n}", regDone:"Account created", footer:"Honest listings. Clear salaries.",
    cats:{tech:"Technology",design:"Design",marketing:"Marketing",finance:"Finance",sales:"Sales",support:"Customer support"}, catJobs:"{n} open roles"
  },
  ar: {
    brand:"مهنة", navBrowse:"تصفّح الوظائف", navSaved:"الوظائف المحفوظة", login:"تسجيل الدخول", register:"إنشاء حساب", logout:"تسجيل الخروج",
    heroEyebrow:"وظائف في مصر والخليج وخارجهما", heroTitle:"اعثر على عمل يناسب الحياة التي تريدها.",
    heroSub:"جهات توظيف موثّقة، رواتب واضحة، وخطوات تقديم بسيطة — بالعربية والإنجليزية.",
    fKeyword:"المسمى الوظيفي أو كلمة مفتاحية", phKeyword:"مثال: مصمم، محاسب", fLocation:"الموقع", allLoc:"كل المواقع", fMode:"نمط العمل",
    anyMode:"أي نمط", mOnsite:"من المقر", mHybrid:"هجين", mRemote:"عن بُعد", search:"ابحث عن وظيفة", popular:"الأكثر بحثًا:",
    statJobs:"وظيفة متاحة", statCos:"شركة توظّف", statSalary:"من الوظائف تعلن الراتب",
    secFeatured:"أحدث الوظائف", viewAll:"عرض كل الوظائف ←", secCats:"تصفّح حسب المجال", secHow:"كيف تعمل المنصة",
    how1t:"ابحث بوضوح", how1d:"صفِّ النتائج حسب الموقع ونمط العمل والمستوى والراتب لترى ما يهمّك فقط.",
    how2t:"اطّلع على الصورة كاملة", how2d:"اقرأ المهام والمتطلبات والمزايا قبل أن تقرّر التقديم.",
    how3t:"قدّم في دقائق", how3d:"أرسل بياناتك وسيرتك الذاتية ورسالة قصيرة في نموذج واحد.",
    coTitle:"تبحث عن موظفين؟ تواصل مع مرشحين يقرؤون التفاصيل.", coText:"انشر وظيفتك بنطاق راتب واضح واستقبل طلبات من أشخاص مناسبين فعلًا.", coBtn:"انشر وظيفة",
    browseTitle:"تصفّح الوظائف", filters:"التصفية", reset:"إعادة ضبط", fType:"نوع الوظيفة", anyType:"كل الأنواع", tFull:"دوام كامل", tPart:"دوام جزئي", tContract:"عقد",
    fLevel:"مستوى الخبرة", anyLevel:"كل المستويات", lJunior:"مبتدئ", lMid:"متوسط", lSenior:"خبير",
    fSalary:"الحد الأدنى للراتب (دولار / شهريًا)", anySalary:"أي مبلغ", fPosted:"تاريخ النشر", anyDate:"أي وقت", d24:"آخر 24 ساعة", d7:"آخر 7 أيام", d30:"آخر 30 يومًا",
    sortBy:"ترتيب حسب", sRecent:"الأحدث", sSalary:"الأعلى راتبًا",
    results:"تم العثور على {n} وظيفة", result1:"تم العثور على وظيفة واحدة", noResT:"لا توجد وظائف تطابق بحثك", noResD:"جرّب إزالة أحد الفلاتر أو استخدام كلمة أعم.", clear:"مسح الفلاتر",
    savedTitle:"الوظائف المحفوظة", savedSub:"{n} محفوظة", savedEmptyT:"لا توجد وظائف محفوظة", savedEmptyD:"اضغط على علامة الحفظ في أي وظيفة لتجدها هنا.",
    details:"عرض التفاصيل", save:"حفظ", saved:"محفوظة", unsave:"إزالة", applyNow:"قدّم الآن", applied:"لقد قدّمت على هذه الوظيفة", share:"مشاركة", copied:"تم نسخ الرابط",
    back:"→ العودة إلى الوظائف", salaryNA:"الراتب غير معلن", perMonth:"/ شهريًا", today:"اليوم", yesterday:"أمس", daysAgo:"منذ {n} أيام",
    overview:"نظرة عامة على الدور", resp:"المسؤوليات", req:"المتطلبات", nice:"يُفضّل توفّره", benefits:"الراتب والمزايا", aboutCo:"عن الشركة",
    jobType:"نوع الوظيفة", level:"المستوى", workMode:"نمط العمل", posted:"تاريخ النشر", location:"الموقع",
    removed:"تمت الإزالة من المحفوظات", added:"تمت الإضافة إلى المحفوظات", needLogin:"سجّل الدخول للمتابعة", postJobMsg:"حسابات أصحاب العمل ستتوفر قريبًا.",
    welcomeBack:"أهلًا بعودتك", loginSub:"سجّل الدخول لحفظ الوظائف ومتابعة طلباتك.", email:"البريد الإلكتروني", password:"كلمة المرور", show:"إظهار", hide:"إخفاء",
    remember:"تذكّرني", demoHint:"حساب تجريبي: demo@mehna.app / Demo1234", createAcc:"أنشئ حسابك", regSub:"مجاني للباحثين عن عمل ولا يستغرق أكثر من دقيقة.",
    fullName:"الاسم الكامل", confirmPw:"تأكيد كلمة المرور", terms:"أوافق على الشروط وسياسة الخصوصية",
    applyTitle:"التقديم على هذه الوظيفة", phone:"رقم الهاتف", link:"رابط الأعمال / لينكدإن", optional:"(اختياري)", resume:"السيرة الذاتية",
    upload:"اختر ملف PDF أو Word (بحد أقصى 5 ميغابايت)", cover:"رسالة تعريفية", cancel:"إلغاء", submitApp:"إرسال الطلب",
    doneTitle:"تم إرسال طلبك", doneText:"طلبك على وظيفة {job} لدى {co} في الطريق. سيتواصلون معك عبر {email}.", keepBrowsing:"متابعة التصفح", close:"إغلاق",
    eReq:"هذا الحقل مطلوب", eEmail:"أدخل بريدًا إلكترونيًا صحيحًا", ePhone:"أدخل رقم هاتف صحيحًا", eUrl:"أدخل رابطًا صحيحًا يبدأ بـ http(s)://",
    eFile:"يرجى إرفاق سيرتك الذاتية", eFileType:"يُسمح بملفات PDF أو Word فقط", eFileSize:"يجب أن يقل حجم الملف عن 5 ميغابايت", ePw:"استخدم 8 أحرف على الأقل تشمل حرفًا ورقمًا",
    ePwMatch:"كلمتا المرور غير متطابقتين", eTerms:"يجب الموافقة على الشروط", eBadLogin:"البريد الإلكتروني أو كلمة المرور غير صحيحة", eExists:"يوجد حساب بهذا البريد بالفعل", eNote:"اكتب 20 حرفًا على الأقل",
    welcome:"مرحبًا، {n}", regDone:"تم إنشاء الحساب", footer:"إعلانات صادقة. رواتب واضحة.",
    cats:{tech:"التكنولوجيا",design:"التصميم",marketing:"التسويق",finance:"المالية",sales:"المبيعات",support:"خدمة العملاء"}, catJobs:"{n} وظيفة متاحة"
  }
};
const LV = {en:{junior:"Junior",mid:"Mid-level",senior:"Senior"}, ar:{junior:"مبتدئ",mid:"متوسط",senior:"خبير"}};

/* ---------- Data: [en, ar] pairs ---------- */
const JOBS = [
 {id:1,title:["Senior Frontend Engineer","مهندس واجهات أمامية أول"],co:["Nile Digital","نايل ديجيتال"],city:"cairo",mode:"hybrid",type:"full",level:"senior",cat:"tech",sal:[60000,85000,"EGP"],usd:[1200,1700],days:1,color:"#166534",
  tags:["React","TypeScript","Accessibility"],
  about:["Join the product engineering team behind a payments dashboard used by 4,000 Egyptian merchants. You will own the interface layer and mentor two mid-level engineers.","انضم إلى فريق هندسة المنتج المسؤول عن لوحة مدفوعات يستخدمها 4,000 تاجر في مصر. ستتولى مسؤولية طبقة الواجهة وتوجّه مهندسَين من المستوى المتوسط."],
  resp:[["Design and ship accessible, performant React interfaces","Review pull requests and guide technical decisions","Work with designers on a shared component library"],["تصميم وإطلاق واجهات React سهلة الوصول وسريعة الأداء","مراجعة طلبات الدمج وتوجيه القرارات التقنية","التعاون مع المصممين على مكتبة مكوّنات مشتركة"]],
  req:[["5+ years building production web applications","Strong TypeScript and React fundamentals","Experience with testing and CI pipelines"],["خبرة 5 سنوات أو أكثر في بناء تطبيقات ويب إنتاجية","إتقان TypeScript وأساسيات React","خبرة في الاختبارات وخطوط التكامل المستمر"]],
  nice:[["Arabic/RTL interface experience","Experience in fintech"],["خبرة في واجهات العربية واتجاه RTL","خبرة في التقنية المالية"]],
  ben:[["Private health insurance","Two remote days per week","Annual learning budget"],["تأمين صحي خاص","يومان عمل عن بُعد أسبوعيًا","ميزانية سنوية للتعلّم"]],
  coInfo:["A 90-person software company building payment tools for small businesses, founded in 2016.","شركة برمجيات من 90 موظفًا تبني أدوات دفع للأعمال الصغيرة، تأسست عام 2016."]},
 {id:2,title:["Product Designer","مصمم منتجات"],co:["Tamkeen Labs","مختبرات تمكين"],city:"riyadh",mode:"remote",type:"full",level:"mid",cat:"design",sal:[14000,19000,"SAR"],usd:[3700,5100],days:2,color:"#1E3A5F",
  tags:["Figma","User research","Design systems"],
  about:["Shape the onboarding and learning experience of an education platform serving 300,000 learners across the Gulf.","شارك في تشكيل تجربة التسجيل والتعلّم في منصة تعليمية يستفيد منها 300,000 متعلّم في الخليج."],
  resp:[["Lead end-to-end design for new learner flows","Run usability sessions in Arabic and English","Maintain the design system with engineering"],["قيادة التصميم الكامل لمسارات المتعلّمين الجديدة","إجراء جلسات اختبار استخدام بالعربية والإنجليزية","صيانة نظام التصميم بالتعاون مع الهندسة"]],
  req:[["3+ years of product design experience","A portfolio with shipped work","Comfortable with bilingual layouts"],["خبرة 3 سنوات أو أكثر في تصميم المنتجات","معرض أعمال يتضمن مشاريع منفّذة","إلمام بالتصاميم ثنائية اللغة"]],
  nice:[["Motion design skills","Experience in edtech"],["مهارات في تصميم الحركة","خبرة في التقنية التعليمية"]],
  ben:[["Fully remote within GCC time zones","Home-office allowance","30 days annual leave"],["عمل عن بُعد بالكامل ضمن توقيت الخليج","بدل مكتب منزلي","30 يوم إجازة سنوية"]],
  coInfo:["An education technology company based in Riyadh with a team of 60.","شركة تقنية تعليمية مقرها الرياض ويعمل بها 60 موظفًا."]},
 {id:3,title:["Digital Marketing Specialist","أخصائي تسويق رقمي"],co:["Al Noor Retail","النور للتجزئة"],city:"dubai",mode:"onsite",type:"full",level:"mid",cat:"marketing",sal:[11000,15000,"AED"],usd:[3000,4100],days:3,color:"#B45309",
  tags:["SEO","Paid media","Analytics"],
  about:["Plan and run performance campaigns for a home-goods retailer with 14 stores and a growing online channel.","خطّط ونفّذ حملات الأداء لشركة تجزئة مستلزمات منزلية لديها 14 فرعًا وقناة إلكترونية متنامية."],
  resp:[["Manage monthly paid-media budgets","Report on conversion and customer acquisition cost","Coordinate content with the in-house studio"],["إدارة ميزانيات الإعلانات المدفوعة شهريًا","إعداد تقارير التحويل وتكلفة اكتساب العميل","التنسيق مع استوديو المحتوى الداخلي"]],
  req:[["3+ years in performance marketing","Hands-on with Google Ads and Meta Ads","Good analytical and reporting skills"],["خبرة 3 سنوات في تسويق الأداء","خبرة عملية في إعلانات جوجل وميتا","مهارات جيدة في التحليل وإعداد التقارير"]],
  nice:[["Arabic copywriting ability","CRM tool experience"],["قدرة على الكتابة الإعلانية بالعربية","خبرة في أدوات إدارة العملاء"]],
  ben:[["Housing allowance","Staff discount","Annual flight ticket"],["بدل سكن","خصم للموظفين","تذكرة طيران سنوية"]],
  coInfo:["A family-owned retailer operating since 1998 across the UAE.","شركة تجزئة عائلية تعمل في الإمارات منذ عام 1998."]},
 {id:4,title:["Financial Analyst","محلل مالي"],co:["Delta Capital","دلتا كابيتال"],city:"cairo",mode:"onsite",type:"full",level:"junior",cat:"finance",sal:[28000,38000,"EGP"],usd:[570,770],days:5,color:"#0F5C5C",
  tags:["Excel","Financial modelling","Reporting"],
  about:["Support the investment team with models, market research and monthly portfolio reports at a mid-sized asset manager.","ادعم فريق الاستثمار بالنماذج المالية وأبحاث السوق وتقارير المحافظ الشهرية في شركة إدارة أصول متوسطة الحجم."],
  resp:[["Build and update valuation models","Prepare monthly portfolio performance reports","Summarise sector research for the committee"],["بناء نماذج التقييم وتحديثها","إعداد تقارير أداء المحافظ شهريًا","تلخيص أبحاث القطاعات للجنة الاستثمار"]],
  req:[["Bachelor's degree in finance or accounting","Advanced Excel skills","0–2 years of experience"],["بكالوريوس في المالية أو المحاسبة","مهارة متقدمة في إكسل","خبرة من 0 إلى 2 سنة"]],
  nice:[["CFA Level 1 progress","Power BI knowledge"],["اجتياز المستوى الأول من CFA","معرفة بـ Power BI"]],
  ben:[["Structured training plan","Medical insurance","Performance bonus"],["خطة تدريب منظمة","تأمين طبي","مكافأة أداء"]],
  coInfo:["An asset manager overseeing regional equity and fixed-income funds.","شركة لإدارة الأصول تشرف على صناديق أسهم ودخل ثابت إقليمية."]},
 {id:5,title:[".NET Backend Developer","مطوّر خلفية .NET"],co:["Masar Systems","مسار للنظم"],city:"alexandria",mode:"remote",type:"contract",level:"mid",cat:"tech",sal:[2500,3500,"USD"],usd:[2500,3500],days:4,color:"#4B5563",
  tags:["C#","ASP.NET Core","SQL Server"],
  about:["Six-month contract to build APIs for a logistics platform, with a strong chance of extension.","عقد لمدة ستة أشهر لبناء واجهات برمجية لمنصة لوجستية مع احتمال كبير للتمديد."],
  resp:[["Develop REST APIs with ASP.NET Core","Design SQL Server schemas and queries","Write unit and integration tests"],["تطوير واجهات REST باستخدام ASP.NET Core","تصميم قواعد بيانات SQL Server والاستعلامات","كتابة اختبارات الوحدة والتكامل"]],
  req:[["3+ years of C# and .NET experience","Solid understanding of relational databases","Clear written communication in English"],["خبرة 3 سنوات في C# و.NET","فهم قوي لقواعد البيانات العلائقية","تواصل كتابي واضح بالإنجليزية"]],
  nice:[["Azure experience","Docker familiarity"],["خبرة في Azure","إلمام بـ Docker"]],
  ben:[["Monthly invoicing in USD","Flexible hours","Extension option after six months"],["فوترة شهرية بالدولار","ساعات عمل مرنة","إمكانية التمديد بعد ستة أشهر"]],
  coInfo:["An Alexandria-based software house delivering logistics systems for regional carriers.","شركة برمجيات في الإسكندرية تنفّذ أنظمة لوجستية لشركات نقل إقليمية."]},
 {id:6,title:["Bilingual Customer Support Agent","مسؤول دعم عملاء ثنائي اللغة"],co:["Bayt Care","بيت كير"],city:"amman",mode:"hybrid",type:"part",level:"junior",cat:"support",sal:[600,900,"USD"],usd:[600,900],days:7,color:"#9A3412",
  tags:["Arabic & English","Live chat","CRM"],
  about:["Answer customer questions by chat and email for a home-services marketplace. 25 hours per week with flexible shifts.","أجب عن أسئلة العملاء عبر الدردشة والبريد لسوق خدمات منزلية. 25 ساعة أسبوعيًا بورديات مرنة."],
  resp:[["Resolve tickets within agreed response times","Escalate complex cases with clear notes","Share recurring issues with the product team"],["حل التذاكر ضمن أوقات الاستجابة المتفق عليها","تصعيد الحالات المعقدة بملاحظات واضحة","إبلاغ فريق المنتج بالمشكلات المتكررة"]],
  req:[["Fluent Arabic and good English","Patient, clear communicator","Basic computer skills"],["إتقان العربية وإنجليزية جيدة","تواصل صبور وواضح","مهارات حاسوب أساسية"]],
  nice:[["Previous support experience","Knowledge of a third language"],["خبرة سابقة في الدعم","معرفة لغة ثالثة"]],
  ben:[["Paid training","Shift flexibility","Pro-rated paid leave"],["تدريب مدفوع","مرونة في الورديات","إجازات مدفوعة بالتناسب"]],
  coInfo:["A home-services marketplace connecting households with vetted technicians in Jordan.","سوق خدمات منزلية يربط الأسر بفنيين معتمدين في الأردن."]},
 {id:7,title:["Senior Account Executive","مدير حسابات مبيعات أول"],co:["Khaleej Cloud","سحابة الخليج"],city:"riyadh",mode:"onsite",type:"full",level:"senior",cat:"sales",sal:[16000,24000,"SAR"],usd:[4300,6400],days:9,color:"#1E3A5F",
  tags:["B2B SaaS","Enterprise sales","Negotiation"],
  about:["Own the sales cycle for mid-market and enterprise clients adopting cloud hosting and security services.","تولَّ دورة المبيعات لعملاء الشركات المتوسطة والكبيرة الذين يعتمدون خدمات الاستضافة السحابية والأمن."],
  resp:[["Build and manage a pipeline of 25+ accounts","Run demos and technical discovery with solution engineers","Negotiate contracts and renewals"],["بناء وإدارة قائمة من 25 حسابًا أو أكثر","إجراء العروض والاستكشاف التقني مع مهندسي الحلول","التفاوض على العقود والتجديدات"]],
  req:[["6+ years in B2B technology sales","Track record against quota","Fluent Arabic and English"],["خبرة 6 سنوات في مبيعات التقنية للشركات","سجل مثبت في تحقيق المستهدفات","إتقان العربية والإنجليزية"]],
  nice:[["Existing government-sector relationships","Cloud certification"],["علاقات قائمة في القطاع الحكومي","شهادة في الحوسبة السحابية"]],
  ben:[["Base salary plus uncapped commission","Car allowance","Family medical cover"],["راتب أساسي مع عمولة مفتوحة","بدل سيارة","تأمين طبي للعائلة"]],
  coInfo:["A regional cloud provider with data centres in Riyadh and Dammam.","مزوّد خدمات سحابية إقليمي لديه مراكز بيانات في الرياض والدمام."]},
 {id:8,title:["Data Analyst","محلل بيانات"],co:["Orbit Logistics","أوربت للخدمات اللوجستية"],city:"cairo",mode:"hybrid",type:"full",level:"mid",cat:"tech",sal:null,usd:null,days:12,color:"#0F5C5C",
  tags:["SQL","Power BI","Python"],
  about:["Turn delivery and warehouse data into decisions for operations managers. Salary is discussed after the first interview.","حوّل بيانات التوصيل والمستودعات إلى قرارات لمديري العمليات. يُناقش الراتب بعد المقابلة الأولى."],
  resp:[["Build dashboards for on-time delivery and cost per parcel","Automate weekly reports with SQL and Python","Investigate anomalies with the operations team"],["بناء لوحات لمتابعة التسليم في الموعد وتكلفة الطرد","أتمتة التقارير الأسبوعية بـ SQL وPython","فحص الحالات الشاذة مع فريق العمليات"]],
  req:[["2+ years in a data analyst role","Strong SQL","Experience with a BI tool"],["خبرة سنتين في تحليل البيانات","إتقان SQL","خبرة في إحدى أدوات ذكاء الأعمال"]],
  nice:[["Python for data analysis","Supply-chain background"],["بايثون لتحليل البيانات","خلفية في سلاسل الإمداد"]],
  ben:[["Medical insurance","Transportation allowance","Learning stipend"],["تأمين طبي","بدل مواصلات","دعم للتعلّم"]],
  coInfo:["A last-mile delivery company handling 40,000 parcels a day in Greater Cairo.","شركة توصيل للميل الأخير تتعامل مع 40,000 طرد يوميًا في القاهرة الكبرى."]}
];
const CITIES = {cairo:["Cairo","القاهرة"],alexandria:["Alexandria","الإسكندرية"],riyadh:["Riyadh","الرياض"],dubai:["Dubai","دبي"],amman:["Amman","عمّان"]};
const MODE_KEY = {onsite:"mOnsite",hybrid:"mHybrid",remote:"mRemote"}, TYPE_KEY = {full:"tFull",part:"tPart",contract:"tContract"};
const POPULAR = [["Developer","مطوّر"],["Designer","مصمم"],["Accountant","محاسب"],["Marketing","تسويق"],["Remote","عن بُعد"]];

/* ---------- Helpers ---------- */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
let lang = localStorage.getItem("lang") || "en";
const t = (k, v) => { let s = T[lang][k] ?? k; if (v) for (const x in v) s = s.replace("{"+x+"}", v[x]); return s; };
const L = pair => pair[lang === "en" ? 0 : 1];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt = n => new Intl.NumberFormat("en-US").format(n);
const store = {
  get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},
  set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
};
let saved = store.get("saved", []), applied = store.get("applied", []);
let users = store.get("users", [{name:"Demo User",email:"demo@mehna.app",pass:"Demo1234"}]);
let session = store.get("session", null) || (()=>{try{return JSON.parse(sessionStorage.getItem("session"))}catch{return null}})();
const DEF = {kw:"",loc:"",mode:"",type:"",level:"",salary:"0",posted:"0",sort:"recent"};
let F = {...DEF}, currentJob = null, toastTimer;
const byId = id => JOBS.find(j => j.id === +id);

function toast(msg){ const el=$("#toast"); el.textContent=msg; el.classList.add("show"); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove("show"),2400); }
function postedText(d){ return d===0?t("today"):d===1?t("yesterday"):t("daysAgo",{n:d}); }
function salaryText(j){ return j.sal ? `${fmt(j.sal[0])} – ${fmt(j.sal[1])} ${j.sal[2]}` : null; }
function logo(j){ const n=L(j.co).trim().charAt(0); return `<span class="logo" style="background:${j.color}">${esc(n)}</span>`; }

/* ---------- Static i18n + language ---------- */
function applyLang(){
  document.documentElement.lang = lang; document.documentElement.dir = lang==="ar"?"rtl":"ltr";
  document.title = lang==="ar" ? "مهنة — البحث عن وظيفة" : "Mehna — Job Finder";
  $$("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  $$("[data-i18n-ph]").forEach(el => el.placeholder = t(el.dataset.i18nPh));
  $("#langBtn").textContent = lang==="ar" ? "AR | EN" : "EN | عربي";
  $("#langBtn").textContent = lang==="ar" ? "EN | عربي" : "EN | عربي";
  $$(".pw-toggle").forEach(b => { const i=$("#"+b.dataset.target); b.textContent = i.type==="password"?t("show"):t("hide"); });
  fillLocations(); renderPills(); renderAuthSlot();
}
function fillLocations(){
  ["#heroLoc","#fLoc"].forEach(sel=>{
    const el=$(sel), cur=el.value;
    el.innerHTML = `<option value="">${t("allLoc")}</option>` + Object.entries(CITIES).map(([k,v])=>`<option value="${k}">${esc(L(v))}</option>`).join("");
    el.value = cur;
  });
}
function renderPills(){
  $("#popularPills").innerHTML = POPULAR.map(p=>`<button class="pill" type="button" data-kw="${esc(p[0])}">${esc(L(p))}</button>`).join("");
}
function renderAuthSlot(){
  const s = $("#authSlot");
  s.innerHTML = session
    ? `<span class="user-chip">${esc(t("welcome",{n:session.name.split(" ")[0]}))}</span><button class="btn btn-ghost" id="logoutBtn">${t("logout")}</button>`
    : `<a class="btn btn-ghost" href="#/auth/login">${t("login")}</a><a class="btn btn-primary" href="#/auth/register">${t("register")}</a>`;
  const lb=$("#logoutBtn"); if(lb) lb.onclick=()=>{ session=null; store.set("session",null); sessionStorage.removeItem("session"); renderAuthSlot(); toast(t("logout")); location.hash="#/"; };
}

/* ---------- Job card ---------- */
function jobCard(j){
  const isSaved = saved.includes(j.id), sal = salaryText(j);
  return `<article class="job-card">
    <div class="jc-top">${logo(j)}
      <div class="jc-title"><h3><a href="#/job/${j.id}">${esc(L(j.title))}</a></h3><p>${esc(L(j.co))}</p></div>
      <button class="icon-btn ${isSaved?"saved":""}" data-save="${j.id}" aria-pressed="${isSaved}" aria-label="${isSaved?t("unsave"):t("save")}">${isSaved?"★":"☆"}</button>
    </div>
    <div class="meta"><span>${esc(L(CITIES[j.city]))} · ${t(MODE_KEY[j.mode])}</span>
      <span class="salary ${sal?"":"na"}">${sal?sal+" "+t("perMonth"):t("salaryNA")}</span></div>
    <div class="tags"><span class="tag green">${t(TYPE_KEY[j.type])}</span><span class="tag">${LV[lang][j.level]}</span>${j.tags.map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div>
    <div class="jc-foot"><small>${postedText(j.days)}</small><a class="btn btn-ghost" href="#/job/${j.id}">${t("details")}</a></div>
  </article>`;
}

/* ---------- Views ---------- */
function renderHome(){
  $("#featuredList").innerHTML = [...JOBS].sort((a,b)=>a.days-b.days).slice(0,6).map(jobCard).join("");
  const cats = Object.keys(T.en.cats);
  $("#catGrid").innerHTML = cats.map(c=>`<button class="cat" data-cat="${c}"><strong>${t("cats")[c]}</strong><span>${t("catJobs",{n:JOBS.filter(j=>j.cat===c).length})}</span></button>`).join("");
  $("#statJobs").textContent = JOBS.length; $("#statCos").textContent = new Set(JOBS.map(j=>j.co[0])).size;
}
function filtered(list = JOBS){
  const kw = F.kw.trim().toLowerCase();
  let r = list.filter(j=>{
    if(kw){ const hay=[...j.title,...j.co,...j.tags,...j.about,L(CITIES[j.city])].join(" ").toLowerCase() + " " + (j.cat==="tech"?"developer مطور":""); if(!hay.includes(kw)) return false; }
    if(F.loc && j.city!==F.loc) return false;
    if(F.mode && j.mode!==F.mode) return false;
    if(F.type){ if(F.type==="remote"||F.type==="hybrid"){ if(j.mode!==F.type) return false; } else if(j.type!==F.type) return false; }
    if(F.level && j.level!==F.level) return false;
    if(+F.salary>0 && !(j.usd && j.usd[1]>=+F.salary)) return false;
    if(+F.posted>0 && j.days>+F.posted) return false;
    return true;
  });
  return r.sort((a,b)=> F.sort==="salary" ? (b.usd?b.usd[1]:-1)-(a.usd?a.usd[1]:-1) : a.days-b.days);
}
function syncFilterInputs(){
  $("#fKw").value=F.kw; $("#fLoc").value=F.loc; $("#fType").value=F.type||F.mode; $("#fLevel").value=F.level;
  $("#fSalary").value=F.salary; $("#fPosted").value=F.posted; $("#fSort").value=F.sort;
}
function renderJobs(){
  const r = filtered();
  $("#resultCount").textContent = r.length===1 ? t("result1") : t("results",{n:r.length});
  $("#jobList").innerHTML = r.length ? r.map(jobCard).join("")
    : `<div class="empty"><h3>${t("noResT")}</h3><p>${t("noResD")}</p><button class="btn btn-ghost" id="clearBtn">${t("clear")}</button></div>`;
  const cb=$("#clearBtn"); if(cb) cb.onclick=()=>{F={...DEF};syncFilterInputs();renderJobs();};
}
function renderDetail(id){
  const j = byId(id); const box = $("#detailBox");
  if(!j){ location.hash="#/jobs"; return; }
  currentJob = j;
  const sal = salaryText(j), isSaved = saved.includes(j.id), hasApplied = applied.includes(j.id);
  const li = arr => `<ul>${L(arr).map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
  box.innerHTML = `<a class="back" href="#/jobs">${t("back")}</a>
  <div class="detail-layout">
    <article class="card detail-main">
      <div class="detail-head">${logo(j)}<div><h1>${esc(L(j.title))}</h1><p>${esc(L(j.co))} · ${esc(L(CITIES[j.city]))}</p></div></div>
      <div class="tags"><span class="tag green">${t(TYPE_KEY[j.type])}</span><span class="tag">${t(MODE_KEY[j.mode])}</span><span class="tag">${LV[lang][j.level]}</span>${j.tags.map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div>
      <h2>${t("overview")}</h2><p>${esc(L(j.about))}</p>
      <h2>${t("resp")}</h2>${li(j.resp)}
      <h2>${t("req")}</h2>${li(j.req)}
      <h2>${t("nice")}</h2>${li(j.nice)}
      <h2>${t("benefits")}</h2>${li(j.ben)}
      <div class="company-box"><h3>${t("aboutCo")} — ${esc(L(j.co))}</h3><p>${esc(L(j.coInfo))}</p></div>
    </article>
    <aside class="card side-card">
      <span class="salary ${sal?"":"na"}">${sal||t("salaryNA")}</span>${sal?`<small class="muted">${t("perMonth")}</small>`:""}
      <dl>
        <div><dt>${t("location")}</dt><dd>${esc(L(CITIES[j.city]))}</dd></div>
        <div><dt>${t("workMode")}</dt><dd>${t(MODE_KEY[j.mode])}</dd></div>
        <div><dt>${t("jobType")}</dt><dd>${t(TYPE_KEY[j.type])}</dd></div>
        <div><dt>${t("level")}</dt><dd>${LV[lang][j.level]}</dd></div>
        <div><dt>${t("posted")}</dt><dd>${postedText(j.days)}</dd></div>
      </dl>
      <div class="side-actions">
        ${hasApplied?`<div class="applied-note">✓ ${t("applied")}</div>`:`<button class="btn btn-primary" id="applyBtn">${t("applyNow")}</button>`}
        <div class="row"><button class="btn btn-ghost" data-save="${j.id}">${isSaved?"★ "+t("saved"):"☆ "+t("save")}</button><button class="btn btn-ghost" id="shareBtn">${t("share")}</button></div>
      </div>
    </aside></div>`;
  const ab=$("#applyBtn"); if(ab) ab.onclick=openApply;
  $("#shareBtn").onclick=async()=>{
    const data={title:L(j.title),text:`${L(j.title)} — ${L(j.co)}`,url:location.href};
    try{ if(navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(location.href); toast(t("copied")); } }
    catch{ try{ await navigator.clipboard.writeText(location.href); toast(t("copied")); }catch{} }
  };
}
function renderSaved(){
  const list = saved.map(byId).filter(Boolean).filter(j=>{ const f=$("#savedFilter").value; return !f || (f==="remote"||f==="hybrid" ? j.mode===f : j.type===f); });
  $("#savedSub").textContent = t("savedSub",{n:saved.length});
  $("#savedList").innerHTML = list.length ? list.map(j=>jobCard(j)+"").join("")
    : `<div class="empty"><h3>${t("savedEmptyT")}</h3><p>${t("savedEmptyD")}</p><a class="btn btn-primary" href="#/jobs">${t("navBrowse")}</a></div>`;
}
function updateSavedCount(){ $("#savedCount").textContent = saved.length; }
function toggleSave(id){
  id=+id; const i=saved.indexOf(id);
  if(i>-1){ saved.splice(i,1); toast(t("removed")); } else { saved.push(id); toast(t("added")); }
  store.set("saved", saved); updateSavedCount(); route();
}

/* ---------- Router ---------- */
function show(name){
  $$(".view").forEach(v=>v.hidden = v.dataset.view!==name);
  $$(".nav-links a").forEach(a=>a.classList.toggle("active", a.dataset.route===name || (name==="detail"&&a.dataset.route==="jobs")));
  $(".nav").classList.remove("open"); $("#burger").setAttribute("aria-expanded","false");
  window.scrollTo(0,0);
}
function route(){
  const [, page, arg] = (location.hash||"#/").split("/");
  const keepScroll = window.scrollY;
  if(page==="jobs"){ show("jobs"); syncFilterInputs(); renderJobs(); }
  else if(page==="job"){ show("detail"); renderDetail(arg); }
  else if(page==="saved"){ show("saved"); renderSaved(); }
  else if(page==="auth"){ show("auth"); setAuthTab(arg==="register"?"register":"login"); }
  else { show("home"); renderHome(); }
  if(keepScroll) window.scrollTo(0,keepScroll);
}

/* ---------- Validation ---------- */
function setErr(input, key){
  const f = input.closest(".field"); const msg = f.querySelector(".err");
  f.classList.toggle("invalid", !!key); msg.textContent = key ? t(key) : "";
  if(key) input.setAttribute("aria-invalid","true"); else input.removeAttribute("aria-invalid");
  return !key;
}
const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const isPhone = v => /^\+?[0-9\s\-()]{8,16}$/.test(v) && v.replace(/\D/g,"").length>=8;
const isUrl = v => { try{ const u=new URL(v); return /^https?:$/.test(u.protocol); }catch{ return false; } };

/* ---------- Apply ---------- */
function openApply(){
  const f=$("#applyForm"); f.reset(); $$("#applyForm .field").forEach(x=>{x.classList.remove("invalid");x.querySelector(".err").textContent="";});
  $("#fileName").textContent=t("upload"); $(".upload").classList.remove("has-file"); $("#noteCount").textContent="0";
  if(session){ $("#aName").value=session.name; $("#aEmail").value=session.email; }
  $("#applyFormView").hidden=false; $("#applyDoneView").hidden=true;
  $("#applyJobName").textContent = `${L(currentJob.title)} · ${L(currentJob.co)}`;
  $("#applyDialog").showModal();
}
function submitApply(e){
  e.preventDefault();
  const name=$("#aName"), email=$("#aEmail"), phone=$("#aPhone"), link=$("#aLink"), file=$("#aFile"), note=$("#aNote");
  const fl = file.files[0];
  const checks = [
    setErr(name, name.value.trim().length<3?"eReq":""),
    setErr(email, !email.value.trim()?"eReq":!isEmail(email.value.trim())?"eEmail":""),
    setErr(phone, !phone.value.trim()?"eReq":!isPhone(phone.value.trim())?"ePhone":""),
    setErr(link, link.value.trim() && !isUrl(link.value.trim())?"eUrl":""),
    setErr(file, !fl?"eFile":!/\.(pdf|docx?)$/i.test(fl.name)?"eFileType":fl.size>5*1024*1024?"eFileSize":""),
    setErr(note, note.value.trim().length<20?"eNote":"")
  ];
  if(checks.includes(false)){ const bad=$("#applyForm .invalid input, #applyForm .invalid textarea"); if(bad) bad.focus(); return; }
  applied.push(currentJob.id); store.set("applied", applied);
  $("#doneText").textContent = t("doneText",{job:L(currentJob.title),co:L(currentJob.co),email:email.value.trim()});
  $("#applyFormView").hidden=true; $("#applyDoneView").hidden=false;
  renderDetail(currentJob.id);
}

/* ---------- Auth ---------- */
function setAuthTab(tab){
  const reg = tab==="register";
  $("#loginForm").hidden = reg; $("#registerForm").hidden = !reg;
  $("#tabLogin").classList.toggle("active", !reg); $("#tabRegister").classList.toggle("active", reg);
  $("#tabLogin").setAttribute("aria-selected", !reg); $("#tabRegister").setAttribute("aria-selected", reg);
}
function startSession(u, remember){
  session = {name:u.name,email:u.email};
  if(remember){ store.set("session", session); } else { sessionStorage.setItem("session", JSON.stringify(session)); store.set("session", null); }
  renderAuthSlot();
}
function submitLogin(e){
  e.preventDefault();
  const em=$("#lEmail"), pw=$("#lPass"), msg=$("#loginMsg"); msg.hidden=true;
  const ok=[setErr(em, !em.value.trim()?"eReq":!isEmail(em.value.trim())?"eEmail":""), setErr(pw, !pw.value?"eReq":"")];
  if(ok.includes(false)) return;
  const u = users.find(x=>x.email.toLowerCase()===em.value.trim().toLowerCase() && x.pass===pw.value);
  if(!u){ msg.textContent=t("eBadLogin"); msg.hidden=false; return; }
  startSession(u, $("#lRemember").checked); toast(t("welcome",{n:u.name.split(" ")[0]})); location.hash="#/jobs";
}
function submitRegister(e){
  e.preventDefault();
  const n=$("#rName"), em=$("#rEmail"), pw=$("#rPass"), pw2=$("#rPass2"), terms=$("#rTerms");
  const exists = isEmail(em.value.trim()) && users.some(x=>x.email.toLowerCase()===em.value.trim().toLowerCase());
  const ok=[
    setErr(n, n.value.trim().length<3?"eReq":""),
    setErr(em, !em.value.trim()?"eReq":!isEmail(em.value.trim())?"eEmail":exists?"eExists":""),
    setErr(pw, !(pw.value.length>=8 && /[A-Za-z\u0600-\u06FF]/.test(pw.value) && /\d/.test(pw.value))?"ePw":""),
    setErr(pw2, pw2.value!==pw.value||!pw2.value?"ePwMatch":"")
  ];
  $("#termsErr").textContent = terms.checked ? "" : t("eTerms");
  if(ok.includes(false) || !terms.checked) return;
  const u={name:n.value.trim(),email:em.value.trim(),pass:pw.value}; users.push(u); store.set("users", users);
  startSession(u, true); toast(t("regDone")); location.hash="#/jobs";
}

/* ---------- Events ---------- */
function bind(){
  $("#langBtn").onclick=()=>{ lang = lang==="en"?"ar":"en"; localStorage.setItem("lang",lang); applyLang(); route(); };
  $("#burger").onclick=()=>{ const n=$(".nav"); const o=n.classList.toggle("open"); $("#burger").setAttribute("aria-expanded",o); };
  window.addEventListener("hashchange", route);

  document.addEventListener("click", e=>{
    const s=e.target.closest("[data-save]"); if(s){ e.preventDefault(); toggleSave(s.dataset.save); return; }
    const p=e.target.closest(".pill"); if(p){ F={...DEF}; const k=p.dataset.kw; if(k==="Remote") F.mode="remote"; else F.kw=k; location.hash="#/jobs"; if(location.hash==="#/jobs") route(); return; }
    const c=e.target.closest("[data-cat]"); if(c){ F={...DEF}; F.kw=T[lang].cats[c.dataset.cat]; F.kw=""; F.catFilter=c.dataset.cat; filterCat(c.dataset.cat); return; }
    const pt=e.target.closest(".pw-toggle"); if(pt){ const i=$("#"+pt.dataset.target); i.type = i.type==="password"?"text":"password"; pt.textContent = i.type==="password"?t("show"):t("hide"); }
  });
  $("#heroSearch").onsubmit=e=>{ e.preventDefault(); F={...DEF, kw:$("#heroKw").value, loc:$("#heroLoc").value, mode:$("#heroMode").value}; delete F.catFilter; location.hash="#/jobs"; if(location.hash==="#/jobs") route(); };
  $("#postJobBtn").onclick=()=>toast(t("postJobMsg"));

  const map={fKw:"kw",fLoc:"loc",fLevel:"level",fSalary:"salary",fPosted:"posted",fSort:"sort"};
  Object.entries(map).forEach(([id,key])=>{ $("#"+id).addEventListener(id==="fKw"?"input":"change",e=>{ F[key]=e.target.value; delete F.catFilter; renderJobs(); }); });
  $("#fType").onchange=e=>{ const v=e.target.value; F.type=v; F.mode=""; renderJobs(); };
  $("#resetFilters").onclick=()=>{ F={...DEF}; syncFilterInputs(); renderJobs(); };
  $("#filterToggle").onclick=()=>$("#filters").classList.toggle("open");
  $("#savedFilter").onchange=renderSaved;

  $("#tabLogin").onclick=()=>location.hash="#/auth/login"; $("#tabRegister").onclick=()=>location.hash="#/auth/register";
  $("#loginForm").onsubmit=submitLogin; $("#registerForm").onsubmit=submitRegister;

  $("#applyForm").onsubmit=submitApply;
  $("#aNote").oninput=e=>$("#noteCount").textContent=e.target.value.length;
  $("#aFile").onchange=e=>{ const f=e.target.files[0]; $("#fileName").textContent=f?f.name:t("upload"); $(".upload").classList.toggle("has-file",!!f); if(f) setErr(e.target,""); };
  ["#applyClose","#applyCancel","#doneClose"].forEach(s=>$(s).onclick=()=>$("#applyDialog").close());
  $("#doneBrowse").onclick=()=>{ $("#applyDialog").close(); location.hash="#/jobs"; };
  $("#applyDialog").addEventListener("click",e=>{ if(e.target===e.currentTarget) e.currentTarget.close(); });
}
/* Category shortcut: filter list by category on the browse page */
function filterCat(cat){
  location.hash="#/jobs";
  const r = JOBS.filter(j=>j.cat===cat);
  setTimeout(()=>{
    $("#resultCount").textContent = r.length===1 ? t("result1") : t("results",{n:r.length});
    $("#jobList").innerHTML = r.map(jobCard).join("");
  },0);
}

/* ---------- Init ---------- */
applyLang(); bind(); updateSavedCount(); route();