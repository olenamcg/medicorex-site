export interface BlogPost {
  slug: string
  title: string
  titleEn?: string
  excerpt: string
  excerptEn?: string
  body: string
  bodyEn?: string
  category: string
  tags: string[]
  publishedAt: string
  readingTime?: number
  photos?: string[]
}

export const blogPosts: BlogPost[] = [
  {
      slug: 'why-ai-diagnostics-fail-at-scale',
      title: 'Why AI Diagnostics Fail at Scale — and What Health Systems Actually Need',
      category: 'MedTech & AI',
      tags: ['AI', 'diagnostics', 'health systems', 'MedTech', 'scale'],
      publishedAt: '2024-09-12',
      excerpt: 'The majority of AI diagnostic tools that succeed in controlled pilots never reach meaningful clinical scale. The failure is rarely technical. It is almost always about how the tool was designed relative to how healthcare actually works.',
      body: `The majority of AI diagnostic tools that succeed in controlled pilots never reach meaningful clinical scale. The failure is rarely technical — the algorithms often work. The failure is almost always about how the tool was designed relative to how healthcare actually works.
  
  Most MedTech founders think about clinical validation as: does the model perform well on the test set? Does it replicate specialist accuracy? These questions matter. But they are not the questions a health system buyer actually asks. A hospital CMO, a national health authority, or an insurance payer asks: how does this integrate into the existing clinical workflow? Who takes liability when the algorithm is wrong? What does it cost per patient, and how does that compare to the current pathway?
  
  AI diagnostics fail at scale for three recurring reasons. First, they are built for accuracy benchmarks rather than workflow integration. A tool that achieves 92% sensitivity on a test dataset but requires a separate login, a 15-minute upload process, and a specialist review step will never be used at volume. Second, they lack a credible implementation chain. Great technology with no local clinical champion, no integration team, and no training protocol does not get deployed — regardless of the evidence base. Third, they are priced and positioned for a market that does not exist in the healthcare system they are targeting. Public health buyers do not pay per-scan fees at consumer SaaS pricing. Institutional procurement works differently.
  
  What health systems actually need from AI tools is narrower and more specific than what founders typically offer. They need a tool that makes an existing role more efficient, not one that requires creating a new role. They need clear liability protocols, CE marking or equivalent regulatory clearance, and a service model that includes local clinical support. They need evidence from a comparable system — ideally in the same country or region — not just a US-based RCT. Founders who understand this build products that get procured. Those who don't keep running pilots that never convert.`,
    },
  {
      slug: 'what-international-donors-get-wrong-about-ukrainian-healthcare',
      title: 'What International Donors Get Wrong About Ukrainian Healthcare',
      category: 'Ukraine',
      tags: ['Ukraine', 'donors', 'health systems', 'international development', 'war'],
      publishedAt: '2024-11-20',
      excerpt: 'Ukraine is not a blank field for healthcare interventions. It is a complex system shaped by twenty years of partial reform, institutional constraints, and now the acute pressures of full-scale war. International donors who treat it as a clean slate consistently underperform.',
      body: `Ukraine is not a blank field for healthcare interventions. It is a complex system shaped by twenty years of partial reform, institutional constraints, informal practices, data gaps, and now the acute pressures of full-scale war. International donors who treat it as a clean slate consistently underperform — not because their intentions are wrong, but because their analytical frameworks were designed for different system types.
  
  The first mistake is treating wartime Ukraine as a purely humanitarian context. Emergency humanitarian response is genuinely needed in certain areas — frontline triage, evacuation chains, trauma surgery. But the majority of Ukrainian healthcare activity is not emergency response. Primary care continues. Chronic disease management continues. Hospital operations continue — under immense pressure, with displaced populations and stretched resources, but they continue. Donors who arrive with a pure humanitarian frame often miss the system-level interventions that would have significantly greater impact.
  
  The second mistake is assuming that data absence means a vacuum. Ukrainian healthcare generates substantial administrative data — NHSU claims data, laboratory networks, pharmacy dispensing records, specialist consultation registers. The data is fragmented, inconsistently coded, and difficult to access for external parties. But it exists. Donors who commission primary data collection from scratch without first attempting to leverage existing secondary data waste resources and time, and often produce findings that conflict with what the system already knows.
  
  The third mistake is under-investing in local institutional relationships. Ukraine has a functioning Ministry of Health, a National Health Service of Ukraine, regional health authorities, and a growing civil society ecosystem in healthcare. These institutions have knowledge, legitimacy, and implementation authority that external organisations cannot substitute. Donor programmes that bypass local institutions — even with good operational reasons — consistently struggle with sustainability. The most effective interventions I have observed are those where international expertise genuinely complements local institutional capacity rather than replacing it.
  
  Ukraine needs internationally connected, analytically rigorous healthcare advisory — not to tell it what to do, but to help it access tools, frameworks, and evidence that its own professionals can adapt and implement. That is a different kind of engagement, and it requires donors and implementing organisations to operate differently.`,
    },
  {
      slug: 'co-payment-and-private-medicine-ukraine',
      title: `Стосовно співоплати в медицині та місця приватної медицини.`,
      titleEn: `On Co-Payment in Medicine and the Role of Private Healthcare.`,
      excerpt: `Ряд приватних провайдерів давно лобіює включення їх в програму медичних гарантій (ПМГ) на умовах співоплати – тобто, з можливістю отримувати дохід за окрему послугу і від держави, і від пацієнта. Свіжий наказ МОЗ залучив окремих представників існуючого в країні приватного сегменту до обговорення ролі приватної медицини в загальній трансформації охорони здоров'я.`,
      excerptEn: `A number of private providers have long been lobbying for inclusion in the Medical Guarantee Programme (MGP) on co-payment terms — that is, with the ability to receive income for individual services from both the state and the patient. A recent Ministry of Health order involved certain representatives of the existing private sector in discussing the role of private medicine in the overall healthcare transformation.`,
      body: `Стосовно співоплати в медицині та місця приватної медицини.
  Ряд приватних провайдерів давно лобіює включення їх в програму медичних гарантій (ПМГ) на умовах співоплати – тобто, з можливістю отримувати дохід за окрему послугу і від держави, і від пацієнта. Свіжий наказ МОЗ залучив окремих представників існуючого в країні приватного сегменту до обговорення ролі приватної медицини в загальній трансформації охорони здоров’я. Можна припустити, що мова піде, передусім, саме про включення приватних стейкхолдерів в ПМГ.
  Основні аргументи:
  1. ресурси приватних закладів, які варто використовувати в системі охорони здоров’я, бо інакше це дискримінація;
  2. пацієнт має отримати право обирати медичний заклад незалежно від форми власності. Послугуючись в тому числі, належними йому гарантіями держави, але, за бажанням, доплатити для кращого сервісу, якості, зручності;
  3. співоплата і так ДОСІ відбувається в державних і комунальних установах тіньовим шляхом – особливо, в хірургічному сегменті.
  Важливий нюанс: публічно та на зовнішню аудиторію можна артикулювати лише пп. 1 та 2, але аж ніяк не п.3. Тому що на сьомому році це свідчитиме про вроджені дефекти фінансування охорони здоров'я і реформи як такої.
  Практично ж виникає дилема: кого до кого прирівняти? Приватників до державників чи, навпаки, державників до приватників?
  До чергового витка реформи зі створенням так званої "спроможної мережі" контрактуватись в НСЗУ могли медзаклади будь-якої форми власності. Але на вторинній ланці (на відміну від первинної) математика одразу не зійшлася. Значна частина тарифів НСЗУ зовсім або майже нецікаві приватним гравцям вторинної-третинної ланок без співоплати послуг пацієнтом. Окрім того, економічно нераціональним є дотримання ряду вимог до контрактування певних пакетів, особливо в частині вимог до кількості посад медпрацівників, відповідно, ФОТ.
  Тепер ще додались бар'єри, викликані переважаючим фінансуванням НСЗУ закладів, що ввійшли в "спроможню мережу". Решта може контрактуватись, але кошти на розвиток з "центру" отримувати не будуть. (upd дякую Анатолий Анчишкин) і логіка роботи мережі сьогодні будується таким чином, щоб хворі з критичними захворюваннями потрапляли саме в заклади спроможної мережі.
  Відповідно, конкуренція на місцях за включення в «спроможну мережу» така, що аж тріски летять. Навіть без приватників…
  Тобто, приватне лобі прагне не лише потрапити в ПМГ, але й суттєво змінити правила гри державної реімбурсації та функціональної структури медичної мережі. Чи вдасться перевернути цю дошку?
  (Далі буде)
   Моі попередні публікації про приватну медицину України під час війни: #Private_Healthcare_AfterWar2022
   Моя стаття на Хвилі в тему - за посиланням в першому коментарі.`,
      bodyEn: `On Co-Payment in Medicine and the Role of Private Healthcare.
  
  A number of private providers have long been lobbying for inclusion in the Medical Guarantee Programme (MGP) on co-payment terms — that is, with the ability to receive income for individual services from both the state and the patient. A recent Ministry of Health order involved certain representatives of the existing private sector in a discussion about the role of private medicine in the overall healthcare transformation. It can be assumed that the conversation will focus primarily on the inclusion of private stakeholders in the MGP.
  
  The main arguments are:
  1. The resources of private institutions, which should be used in the healthcare system — otherwise it is discrimination;
  2. The patient should have the right to choose a medical facility regardless of its ownership type. Using state guarantees allocated to them, but if desired, paying extra for better service, quality, and convenience;
  3. Co-payment is already happening in public and communal institutions through informal channels — especially in the surgical segment.
  
  An important nuance: publicly and for external audiences, only points 1 and 2 can be articulated, but certainly not point 3. Because in the seventh year of reform, this would indicate congenital defects in healthcare financing and in the reform as such.
  
  In practice, a dilemma arises: who should be brought up to whose standard? Private institutions to the public, or public to the private?
  
  Before the next wave of reform that created the so-called "capable network," medical facilities of any ownership type could contract with the NHSU. But at the secondary care level (unlike primary care), the math did not add up immediately. A significant portion of NHSU tariffs are completely or almost unattractive to private players in secondary and tertiary care without patient co-payment. Furthermore, it is economically irrational to comply with a number of requirements for contracting certain packages, especially regarding requirements for the number of medical staff positions and, accordingly, the payroll fund.
  
  Now additional barriers have emerged, caused by the predominant NHSU financing of institutions that have entered the "capable network." The rest can contract, but will not receive development funds from the "center" — and the logic of network operations today is structured so that patients with critical conditions are directed precisely to institutions in the capable network.
  
  Accordingly, competition in local areas for inclusion in the "capable network" is fierce — even without private players.
  
  That is, the private lobby is seeking not only to enter the MGP, but to significantly change the rules of state reimbursement and the functional structure of the medical network. Will this board be overturned?
  
  (To be continued)`,
      category: 'Medical Business',
      tags: ['co-payment', 'private healthcare', 'Ukraine', 'NHSU', 'healthcare reform'],
      publishedAt: '2023-07-20',
      photos: [],
    },
  {
      slug: 'italy-national-screening-diabetes-celiac-children',
      title: `Зрілий та адекватний приклад державних політик в охороні здоров'я`,
      titleEn: `A Mature and Sound Example of Public Health Policy`,
      excerpt: `Італія стала першою країною, яка впроваджує національний скринінг цукрового діабету та целіакії для дітей. Сенат дав "зелене світло", і з 2024 року скринінгу підлягатимуть всі діти від 1 до 17 років.`,
      excerptEn: `Italy has become the first country to introduce national screening for type 1 diabetes and coeliac disease in children. The Senate gave the green light, and from 2024 all children aged 1 to 17 will be subject to screening.`,
      body: `Зрілий та адекватний приклад державних політик в охороні здоров'я 
  Італія стала першою країною, яка впроваджує національний скринінг цукрового діабету та целіакії для дітей. Сенат дав "зелене світло", і з 2024 року скринінгу підлягатимуть всі діти від 1 до 17 років.
  Мета відносно діабету: попередити випадки, коли діабет діагностується ПІСЛЯ розвитку невідкладного стану, що загрожує життю дитини та створює навантаження на охорону здоров'я. Половина з 1400 дітей, у яких щорічно діагностується цукровий діабет в Італії, потрапляє в лікарню з кетоацидозом.
  Мета відносно целіакії: рання діагностика захворювання, яке в 60% випадків залишається недіагностованим й призводить до розвитку ускладнень. Поширеність целіакії в Італії - одна з найбільших в світі (хворіє одна дитина з кожних 60).
  Окрім того, створюється національний реєстр, що допоможе краще вивчати етіологію та патогенез обох захворювань.
  Бюджет скринінгу: по 3,85 млн євро у 2024 та 2025 роках, 2,85 млн євро щорічно починаючи з 2026.
  Окремо (!) виділено 150 000 євро на інформаційні кампанії про важливість скринінгу.
  https://www.celiachia.it/celiachia-e-diabete-di-tipo-1-lo-screening-pediatrico/
  https://theceliacscene.com/universal-screening-celiac-disease-type-1-diabetes-children-italy/
  https://www.celiac.com/celiac-disease/school-age-children-in-italy-have-some-of-the-highest-celiac-rates-in-the-world-r6201/`,
      bodyEn: `A Mature and Sound Example of Public Health Policy
  
  Italy has become the first country to introduce national screening for type 1 diabetes and coeliac disease in children. The Senate gave the green light, and from 2024 all children aged 1 to 17 will be subject to screening.
  
  The aim regarding diabetes: to prevent cases where diabetes is diagnosed AFTER the development of a life-threatening emergency state in the child, which creates a burden on healthcare. Half of the 1,400 children diagnosed with type 1 diabetes annually in Italy are hospitalised with ketoacidosis.
  
  The aim regarding coeliac disease: early diagnosis of a condition that in 60% of cases remains undiagnosed and leads to complications. The prevalence of coeliac disease in Italy is among the highest in the world (one in every 60 children is affected).
  
  Additionally, a national registry is being created to help better study the aetiology and pathogenesis of both conditions.
  
  Screening budget: 3.85 million euros each in 2024 and 2025, and 2.85 million euros annually from 2026.
  
  A separate (!) allocation of 150,000 euros has been made for public information campaigns about the importance of screening.`,
      category: 'Public Health',
      tags: ['screening', 'diabetes', 'coeliac disease', 'children', 'Italy'],
      publishedAt: '2023-10-18',
      photos: [],
    },
  {
      slug: 'five-waves-private-medicine-ukraine',
      title: `П'ЯТЬ ХВИЛЬ`,
      titleEn: `Five Waves: The Evolution of Private Medicine in Ukraine`,
      excerpt: `В еволюції приватної медицини в Україні я можу чітко виділити кілька хвиль. У 1990-2000-х роках першопрохідці в приватному медичному сегменті дійсно зірвали зірку, завоювавши прихильність тих, хто прагнув втекти від «страшної державної медицини».`,
      excerptEn: `In the evolution of private medicine in Ukraine, I can clearly identify several waves. In the 1990s and 2000s, the pioneers in the private medical segment truly hit it big, winning over those who sought to escape the 'terrifying state medicine.'`,
      body: `ПриватнаМедицина
  П’ЯТЬ ХВИЛЬ
  В еволюції приватної медицини в Україні я можу чітко виділити кілька хвиль.
  У 1990-2000-х роках першопрохідці в приватному медичному сегменті дійсно зірвали зірку, завоювавши прихильність тих, хто прагнув втекти від «страшної державної медицини» http://surl.li/irsoyd
  У 2000-2008 роках приватний ринок стрімко злетів завдяки активному формуванню середнього та середнього+ класу по-українськи. Загальна купівельна спроможність населення зростала, всі види споживання збільшувались в обсязі. Популярність приватної медицини набирала обороти, і з'являлося все більше нових напрямків. У цей період ринок переважно рухався попитом. http://surl.li/ydvudk
  У 2015-2019 роках приватний ринок у столиці та кількох мільйонниках отримав значний поштовх завдяки тисячам лікарів, які прибули з Донеччини та Луганщини. Це були люди, які втратили все і були готові робити більше, ніж усе, щоб почати життя спочатку. Саме тоді приватний медичний ринок стрімко змінив траєкторію: від суто амбулаторних медцентрів, що домінували раніше, до хірургічних міні та мікроклінік. За ліцензією оформлені «хірургією одного дня», фактично пропонували широкий спектр хірургічних втручань у всіх медичних спеціальностях. Тут ринок перш за все рухала пропозиція. http://surl.li/jjibpv
  У 2020-2021 роках відбулась наступна хвиля зростання приватного сегменту, значною мірою зумовлена пандемією COVID-19. Власники ресторанів, спортклубів, салонів краси та дитячих центрів, які масово закривали свої бізнеси під час локдаунів, прагнули до більшої стійкості та захищеності на випадок повторення подібних потрясінь. Медицина здавалася ідеальним варіантом. Бажання мати власне хазяйство рухало й рішеннями лікарів, що півроку не могли вести нормальні прийоми в державних закладах. На цьому етапі ринок, вже унікальним чином сформований попередніми хвилями, доформувався під впливом зовнішньої обставини. http://surl.li/qhngeb
  Протягом усього цього часу відбувався й еволюційний відтік лікарів з державного сектора в приватну медицину. Це відбувалося не під впливом зовнішніх факторів, а як частина індивідуальних внутрішніх та організаційних процесів, професійного самовідчуття та особистого шляху.
  Повторне потрясіння все ж сталося, але не у вигляді нового локдауну, а у вигляді війни.
  У мене є ціла серія публікацій про приватний бізнес у перший рік війни. Якщо вам цікаво, поділюся в коментарях.
  Далі почався новий етап структурування, яке триває і сьогодні: якщо говорити загалом, то більше сильних стає сильнішими, більше слабких поступово зникає. Сила і слабкість - це НЕ про масштаб, хоча певна кореляція все ж присутня.
  Продається багато міні- та середньомасштабних клінік. Деякі стоять законсервованими, оскільки власникам, які виїхали за кордон, ще боляче думати про остаточне розставання зі своїм дітищем. З іншого боку, інші клініки зараз отримують друге дихання, потрапляючи в Потік (пацієнтопотік)), сформований війною.
  Дуже багато залежить від фокусу власника на медичному бізнесі. Якщо фокус втрачається, то все пропало. У минулому бізнес був більш інерційним і залишався на плаву, навіть залишаючись без нагляду засновників.
  Персонал (як медичний, так і немедичний) зараз максимально нестабільний у всіх сенсах. Саме тому більше шансів на виживання та укорінення у цій жорсткій новій реальності мають ті приватні клініки, де власником або співзасновником, який постійно сфокусований на тому, що відбувається всередині, є лікар. Команди навіть найбільш ефективних менеджерів у такий турбулентний час будуть із великими труднощами утримувати персонал, який, як ви знаєте, є серцем медичного закладу.
  Але сьогодні відбувається нова, унікальна хвиля: стрімке зростання клінічних медичних проектів, засновниками яких є різноманітні NGO та БО. Таких засновників можна впевнено поділити на дві групи: ті, у кого медична складова діяльності була ключовою з самого початку, і ті, для кого медична тематика є супутнім напрямком.
  Добре, якщо в команді тих, хто ухвалює рішення, є хоча б один професійний лікар. Але в багатьох випадках медиків залучають н̷е̷ ̷т̷и̷х̷ для консультацій точково, спорадично і безсистемно. Засновники впевнені, що вони «порадилися з лікарями», але насправді цей досвід або не той, що потрібно, або недостатній, або не був усвідомлений належним чином і не інтегрований у проект.
  Цей рух значною (а може, найбільшою) мірою активується завдяки зростаючій популярності реабілітації – як фізичної, так і психологічної. Рішення, як і 10 років тому, часто приймаються на емоціях і без повного усвідомлення всієї багатошаровості медичного проекту.
  Значна, а можливо й переважна частина таких проектів розраховують на отримання фінансування від донорських організацій. Як і раніше, галузь залишається дефрагментованою, і те, як нові гравці впишуться в існуюче поле, визначається сукупністю певних випадкових факторів, у кожному випадку – унікальних і часто неконтрольованих. Чи існують ключі до максимально можливого контролю над проектом? Спойлер: так)`,
      bodyEn: `FIVE WAVES
  
  In the evolution of private medicine in Ukraine, I can clearly identify several waves.
  
  In the 1990s–2000s, the pioneers in the private medical segment truly hit it big, winning over those who sought to escape the "terrifying state medicine."
  
  In 2000–2008, the private market soared rapidly thanks to the active formation of a middle and upper-middle class in Ukraine. The general purchasing power of the population was growing, all forms of consumption were increasing in volume. The popularity of private medicine gained momentum, and more and more new directions appeared. During this period, the market was primarily driven by demand.
  
  In 2015–2019, the private market in the capital and several large cities received a significant boost thanks to thousands of doctors who arrived from Donetsk and Luhansk regions. These were people who had lost everything and were ready to do more than everything to start life anew. It was then that the private medical market rapidly changed its trajectory: from purely outpatient medical centres, which had dominated earlier, to surgical mini and micro-clinics. Licensed as "day surgery," they in practice offered a wide range of surgical interventions in all medical specialties. Here the market was primarily driven by supply.
  
  In 2020–2021, the next wave of growth in the private sector occurred, largely driven by the COVID-19 pandemic. Owners of restaurants, sports clubs, beauty salons and children's centres, who were en masse closing their businesses during lockdowns, sought greater resilience and protection against a recurrence of such shocks. Medicine seemed like the ideal option. The desire to have their own practice also drove the decisions of doctors who for six months could not conduct normal appointments in public institutions. At this stage, the market — already uniquely shaped by previous waves — was further shaped by an external circumstance.
  
  Throughout all this time, an evolutionary development was also taking place...`,
      category: 'Medical Business',
      tags: ['private medicine', 'Ukraine', 'healthcare market', 'history', 'medical business'],
      publishedAt: '2024-08-19',
      photos: [],
    },
  {
      slug: 'medical-education-and-education-for-medicine',
      title: `МЕДИЧНА ОСВІТА і ОСВІТА ДЛЯ МЕДИЦИНИ`,
      titleEn: `Medical Education and Education for Medicine`,
      excerpt: `В своїх публікаціях та ефірах я часто порівнюю охорону здоров'я з освітою. У них дуже багато спільного – в ролі для суспільства, в основних процесах та патернах внутрішньогалузевих взаємодій типу «людина-людина».`,
      excerptEn: `In my publications and broadcasts, I often compare healthcare with education. They have a great deal in common — in their role for society, in their core processes and patterns of intra-sector interactions of the "person-to-person" type.`,
      body: `МЕДИЧНА ОСВІТА і ОСВІТА ДЛЯ МЕДИЦИНИ
  В своїх публікаціях та ефірах я часто порівнюю охорону здоров'я з освітою. У них дуже багато спільного – в ролі для суспільства, в основних процесах та патернах внутрішньогалузевих взаємодій типу «людина-людина». У вітчизняної освіти та медицини дуже схожий тягар минулого і подібний же кризовий профіль, вразливості та виклики тут і зараз.
  Тому МЕДИЧНА ОСВІТА, а також освіта для медицини (всі розуміють, в чому різниця?) акумулюють в собі риси та проблеми з двох сторін. Тому і криза яскравіша, і наслідки драматичніші, і бажаний вихід на позитив – примарніший.
  Як завжди, пропоную дивитись ширше: поза горизонт, видимий з робочого місця))) Причина кризи медичної освіти – вплив глобальних трендів, а не лише специфічних проблем медичної галузі.
  Виклики сучасності, що впливають на освіту, можна розділити на три ключові аспекти.
   Динаміка професійних середовищ в XX-XXI ст.
  Світ, де технології постійно застарівають, вимагає від професіоналів безперервного оновлення не лише знань, а й вмінь. Це реальність більшості галузей, але особливо тих, де є велика питома вага технологій.
  На прикладі охорони здоров'я: підходи до змісту та організації діагностики та лікування стрімко еволюціонують. Кілька десятиліть тому лікарі отримували в інституті багаж знань, на якому «виїжджали» практично все професійне життя. Незначні зміни відбувались, але були поступовими, інтергрувались в дуже повільному (з нашої сучасної точки зору) темпі.
  Сьогодні швидкість застарівання медичних технологій та підходів – шалена. Знання, набуті в ВНЗ, втрачають актуальність протягом лічених років. Лікарі вимушені постійно адаптуватися до безкінечних змін в практиці.
  Жити в змінах, бути частиною змін. Це один з найбільших психоемоційних та особистісних викликів, що конфронтує з базовою видовою психофізіологією людини. Чергова зміна протоколів або опилюднення даних якогось нового мета аналізу – це не просто «інфо на подумати». Для багатьох – це миттєвий болісний удар в ядро особистісної професійної ідентичності, повна втрата опор із реактивним запуском відомої послідовності Кюмблер-Росс. Для найбільш рефлексивних – це ще й каскад важких думок про «того пацієнта на минулому тижні», «той кейс минулого року», і, загалом, про «всіх тих, кому я…». Але що робити, умови цієї Великої Гри – саме такі.
  Всі зміни та переусвідомлення в медицині мають відбуватись на ходу. На високій швидкості. Це абсолютно не те, що, наприклад, дати собі час опанувати цифрові інструменти проектування в архутектурній галузі. В медицині лікар не може сказати собі: «Дай собі час, друже, крок за кроком розберемося, що тепер з цим робити». Бо під кабінетом – черга, в операційній вже премедікація, а під вікнами приймального різко загальмувала швидка, тож думати ніколи, мерщій до справи, щоб не отримати на вечір нездоланний сніговий ком.
  Зміни, в яких ти змушений бути на шаленій швидкості практики.
  Але це ще далеко не все.
   Суспільні глобальні зміни.
  На те, що вимагається від лікаря, впливає широченний спектр глобальних та локальних соціально-демографічних, політичних, ідеологічних, культурних, економічних та екологічних трансформацій, криз та відповідних їм викликів.
  Ці зміни можуть позиціонуватись «за все хороше» - як, наприклад, глобальні ідеологічні тренди останніх десятиліть в Європі та світі чи цифровізація.
  Це безумовно деструктивні події, такі як війна, що ти викликає каскад наскрізних руйнівних наслідків.
  Стрімкі зміни у споживацькій поведінці людей як такій (загалом, поза контекстом медицини), переосмислення поняття «норма життя», зміна способу життя людей з осідлого на «новий кочовий» — все це формує ПРИНЦИПОВО нові вимоги до професійних навичок лікаря. Хоча сценарії розгортаються абсолютно поза контуром охорони здоров’я!
   Концептуальна перебудова освітніх процесів.
  Пандемія COVID-19 була лінією водорозділу, оскільки кардинально змінила обличчя освіти. Ключове: значна частина навчального процесу НАЗАВЖДИ перенесена в онлайн. Значущість цього, я вважаю, безпрецедентна для людства. І якщо є галузі, де навчати фахівців онлайн можливо хоч в теорії (максимально допустимий приклад: перекладачі письмового перекладу), то там, де є практичні навички – справа зовсім інша. Обмеження в доступі до традиційних форм навчання діють вже кілька років, а в Україні зараз цей тиск подвійної сили. Але ми ще й близько не побачили реальних наслідків цього.
   У підсумку. Зміни в медичній освіті та освіті для медицини мають бути похідними від усвідомлення кількох речей.
  • Швидкість застарівання знань та навичок (і як же смішать всі ці умнічання «доказових лікарів» та «доказових пацієнтів», характерні для українського фейсбуку – лише для нього, повірте)))
  • Безпрецедентний тиск на лікаря, що все професійне життя буде жити в змінах та високій швидкості, працюючи з споживачами, що є максимально вразливими, в умовах, коли вимагаються швидкі рішення без можливості відкатати назад та переписати заново (unreversable type of decisions)
  • Суспільні зміни в момент, можливо, початку Нових середніх віків людства. Стрімкі, глобальні, незалежні від волі окремої людини, бо розвернувся маховик великих динамік.
  Але з прямим впливом на те, що вимагається від конкретного лікаря на прийомі.
  Навіть сьогодні.
  Не кажучи вже про завтра.
  Про все це я говорила на тренінгу “АКТУАЛЬНІ ТЕРАПЕВТИЧНІ ЗАХВОРЮВАННЯ В УМОВАХ ВОЄННОГО СТАНУ” від Українська військово-медична академія на VІІ Науково-практичній конференції з міжнародною участю «Академічні читання імені Володимира Паська в рамках Public Health 2024. Разом з командою Stethophone UA ми представили військовим лікарям та викладачам УВМА інформацію про іноваційний цифровий стетоскоп, основи біоакустики та переваги використання цього медичного приладу лікарями та пацієнтами, а також - в військово-медичній освіті, тут і зараз.
  Дякую організаторам та особисто професору Марьяна Селюк`,
      bodyEn: `MEDICAL EDUCATION AND EDUCATION FOR MEDICINE
  
  In my publications and broadcasts, I often compare healthcare with education. They have a great deal in common — in their role for society, in their core processes and patterns of intra-sector "person-to-person" interactions. Our domestic education and medicine share a very similar burden of the past and an analogous crisis profile, vulnerabilities and challenges in the here and now.
  
  That is why MEDICAL EDUCATION, as well as education for medicine (does everyone understand the difference?), accumulates characteristics and problems from both sides. That is why the crisis is sharper, the consequences more dramatic, and the desired positive outcome — more elusive.
  
  As always, I propose looking wider: beyond the horizon visible from one's workplace. The cause of the crisis in medical education is the influence of global trends, not just the specific problems of the medical sector.
  
  The challenges of our time that affect education can be divided into three key aspects.
  
  The Dynamics of Professional Environments in the 20th–21st Century.
  The world, where technologies constantly become obsolete, demands continuous updating of not just knowledge but also skills from professionals. This is the reality of most sectors, but especially those with a high proportion of technology.
  
  Using healthcare as an example: approaches to the content and organisation of diagnostics and treatment are evolving rapidly. A few decades ago, doctors received a body of knowledge at university that they "lived off" practically for their entire professional life. Minor changes occurred, but they were gradual, integrated at a very slow (from our modern perspective) pace.
  
  Today, the speed at which medical technologies and approaches become obsolete is tremendous. Knowledge acquired at university loses its relevance within just a few years. Doctors are forced to constantly adapt to endless changes in practice.
  
  Living in change, being part of change. This is one of the greatest psycho-emotional and personal challenges, confronting the basic species psychophysiology of the human. A new change in protocols or the publication of data from some new meta-analysis is not just "info to think about." For many, it is an immediate painful blow to the core of personal professional identity, a complete loss of anchor with a reactive triggering of the well-known Kübler-Ross sequence. For the most reflective — it is also a cascade of difficult thoughts about "that patient last week," "that case last year," and, in general, about "all those to whom I..."
  
  But those are the conditions of this Great Game.
  
  Broad Social Global Changes.
  What is required of a doctor is influenced by a very wide spectrum of global and local socio-demographic, political, ideological, cultural, economic and environmental transformations, crises and corresponding challenges.
  
  Conceptual Restructuring of Educational Processes.
  The COVID-19 pandemic was a watershed moment, as it radically changed the face of education. The key point: a significant portion of the educational process has been moved online PERMANENTLY. The significance of this, I believe, is unprecedented for humanity.
  
  In summary, changes in medical education and education for medicine must be derived from an awareness of several things: the speed of knowledge and skill obsolescence; unprecedented pressure on a doctor who will spend their entire professional life living through changes at high speed, working with the most vulnerable consumers, in conditions demanding rapid decisions without the possibility of reversal; and societal changes at what may be the beginning of a New Middle Ages for humanity.`,
      category: 'Healthcare Systems',
      tags: ['medical education', 'professional development', 'Ukraine', 'global trends', 'healthcare reform'],
      publishedAt: '2024-10-12',
      photos: [],
    },
  {
      slug: 'full-body-mri-screening-prenuvo-prevention',
      title: `ПРО ІНШУ МЕДИЦИНУ - Повне МРТ-сканування тіла як скринінговий метод: потенційна панацея чи спекуляція?`,
      titleEn: `On Alternative Medicine — Full Body MRI as a Screening Method: Potential Panacea or Speculation?`,
      excerpt: `Американський стартап у сфері превентивної медицини Prenuvo оголосив про закриття раунду фінансування на 120 млн доларів та про запуск трьох нових діагностичних послуг на додаток до свого флагманського – Full-Body MRI (МРТ всього тіла).`,
      excerptEn: `American preventive medicine startup Prenuvo announced the closure of a $120 million funding round and the launch of three new diagnostic services in addition to its flagship Full-Body MRI.`,
      body: `ПРО ІНШУ МЕДИЦИНУ - Повне МРТ-сканування тіла як скринінговий метод: потенційна панацея чи спекуляція?
  2 тижня тому американський стартап у сфері превентивної медицини Prenuvo оголосив про закриття раунду фінансування на 120 млн доларів та про запуск трьох нових діагностичних послуг на додаток до свого флагманського – Full-Body MRI (МРТ всього тіла). Це дослідження, схвалене FDA, може виявляти сотні захворювань, таких як рак, розсіяний склероз та судинні аневризми. Послуга адресована тим, хто не має симптомів, але бажає пройти високотехнологічний чекап для виявлення важких захворювань на ранніх стадіях.
  Наразі Prenuvo володіє найбільшою у світі базою зображень МРТ всього тіла, що дає змогу створювати високоточні діагностичні моделі та має 80 сертифікованих радіологів в штаті. Інвестиційні кошти підуть на розширення лінійки продуктів, вихід на нові ринки та використання штучного інтелекту в подальших R&D. В 2023 році стартап заробив 100 млн доларів.
  Концепція повного МРТ-сканування з метою скринінгу почала набирати популярність на початку 2000-х, переважно у США. Приватні клініки одна за одною включали цей метод до програм комплексних чекапів – серед них всесвітньовідомі Mayo та Сleveland Clinic (привіт адептам жорстко протокольних підходів!) З’являлись і окремі приватні провайдери з Full Body MRI як моно-продуктом. Вижили та укорінились, окрім згаданого Prenuvo, ще кілька, зокрема, його прямий конкурент Ezrа.
  На відміну від КТ, МРТ не використовує іонізуюче випромінювання, і саме це приваблює прихильників превентивної медицини. Адже ті, хто дбає про здоров’я, зазвичай хвилюються і щодо ризиків променевого впливу. Тобто зірки зійшлись, є попит — з’явилася й пропозиція.
  Згадана вище компанія Prenuvo розширює базовий чекап, доповнивши якірне Full-Body MRI розширеним аналізом крові, неврологічним скануванням та аналізом композиції тіла. Вартість збільшилась з 2,5 тис до 4,0 тис дол. Ціни високі, але пацієнтська база Prenuvo вже перевершила 110 тис осіб. Компанія володіє та керує 17 клініками в Північній Америці та планує відкрити ще 15 локацій найближчими місяцями, зокрема в Європі та Австралії.
  Prenuvo зазначає, що лише йде за запитом споживачів. «Вони усвідомили, що система охорони здоров’я не задовольняє їхні потреби у збереженні здоров’я», — каже CEO Prenuvo Ендрю Лейсі в інтерв’ю CNBC. «Споживачі дедалі більше шукають альтернативні рішення, щоб краще контролювати свій стан.»
  Ezra, до речі, також не відстає: оголосила про отримання нового дозволу 510(k) від FDA для своєї моделі Ezra Flash AI, що дозволяє покращити якість зображень МРТ та прискорити процес сканування. Рівно рік тому стартап залучив дещо скромніший ніж Prenuvo, але теж привабливий обсяг інвестицій в 21 млн доларів. До 2026 року компанія планує запустити сканування, яке триватиме лише 15 хвилин та коштуватиме 500 доларів – очевидно, що на меті також мають розширення доступу до послуги та збільшення ринку збуту.
  Критичні коментарі щодо повного МРТ-сканування як скринінгового методу для використання без наявності симптомів можна поділити на дві групи.
  1. Висока вартість робить процедуру недоступною для частини (більшості чи переважної більшості в залежності від країни) населення. Нерівність доступу – «червоний прапорець» для європейських соціальних трендів минулих десятиліть, але це ще пів біди.
  2. Одна з найбільших проблем повного МРТ-сканування — це високий рівень випадкових знахідок («інциденталом») — аномалій, які можуть не мати жодного клінічного значення, але призводять до додаткових обстежень і навіть непотрібних інвазивних втручань. Дослідження, опубліковане в Radiology (2019), показало, що у 30-40% пацієнтів, які проходили повне МРТ-сканування, виявлялися знахідки, що вимагали подальшого дообстеження, але у більшості випадків не призводили до встановлення клінічного діагнозу.
  Виявлення незначних змін, які могли б залишатися безпечними протягом усього життя, може призвести до зайвих біопсій, операцій і навіть лікування, яке не має жодної необхідності. Можна було б заперечити: оскільки такі ініціативи активно використовуються приватними провайдерами і фінансуються за кошти пацієнтів, в чому проблема? Але насправді, віддалені наслідки подібної діагностики створюють безпосереднє додаткове навантаження на охорони державну охорону здоров'я. Це відбувається, коли пацієнт, пройшовши Full-Body MRI у приватному центрі, переляканий та дезорієнтований, звертається вже до державного медичного закладу для повного обстеження, з метою «уточнення діагнозу» у профільних спеціалістів з конкретного питання.
  Проте наразі популярність МРТ-сканування всього тіла продовжує зростати. Подібну послугу можна отримати і в приватних клініках України.
  Перевірте самі, просто зараз: за відповідним пошуковим запитом легко знаходяться пропозиції. Далі дослівні цитати з сайтів приватних мед закладів:
  • «МРТ всього тіла Київ: огляд здоров'я всього організму»
  • «Зробити МРТ скринінг всього тіла можна за власним бажанням для перевірки стану здоров’я»
  • «МРТ обстеження всього тіла без контрасту підходить для пацієнтів, які хочуть отримати загальну оцінку здоров’я всього організму»
  Разом з тим, переважна більшість лікарів-радіологів характеризують дану діагностику виключно як маркетингову приманку для певних категорій пацієнтів. Апелюють до того, що наразі відсутні будь-які наукові дослідження, які б могли підтвердити ефективність «скринінгового» МРТ-сканування у ранньому виявленні онкозахворювань в широкій популяції. Консенсус радіологічних ком’юніті – Full-Body MRI корисно лише в конкретних клінічних випадках, таких як рак простати або множинна мієлома, але не як спосіб лікування канцерофобії.
  Ще раз: якщо присутні пропозиції, наявний і попит. Навіть зараз в Україні. Це – інша медицина, яка існує паралельно державній, за яку «оплатила НСЗУ».`,
      bodyEn: `ON ALTERNATIVE MEDICINE — Full Body MRI as a Screening Method: Potential Panacea or Speculation?
  
  Two weeks ago, the American preventive medicine startup Prenuvo announced the closure of a $120 million funding round and the launch of three new diagnostic services in addition to its flagship — Full-Body MRI. This FDA-approved study can detect hundreds of conditions, such as cancer, multiple sclerosis and vascular aneurysms. The service is aimed at those without symptoms who wish to undergo a high-tech check-up to detect serious diseases at early stages.
  
  Prenuvo currently holds the world's largest database of full-body MRI images, enabling the creation of highly accurate diagnostic models, and has 80 board-certified radiologists on staff. Investment funds will go towards expanding the product line, entering new markets and using artificial intelligence in further R&D. In 2023, the startup earned $100 million.
  
  The concept of full-body MRI scanning for screening purposes began gaining popularity in the early 2000s, primarily in the US. Private clinics one by one included this method in comprehensive check-up programmes — among them the world-renowned Mayo and Cleveland Clinic (a greeting to adherents of strictly protocol-based approaches!). Separate private providers offering Full Body MRI as a mono-product also appeared. Among those that survived and established themselves, besides the aforementioned Prenuvo, are several others, including its direct competitor Ezra.
  
  Unlike CT, MRI does not use ionising radiation, and this is precisely what attracts advocates of preventive medicine. After all, those who care about their health usually also worry about the risks of radiation exposure. The stars aligned: demand appeared, and supply followed.
  
  Prenuvo is expanding its basic check-up by supplementing the flagship Full-Body MRI with expanded blood analysis, neurological scanning and body composition analysis. The price has increased from $2,500 to $4,000. The prices are high, but Prenuvo's patient base has already surpassed...`,
      category: 'Public Health',
      tags: ['screening', 'MRI', 'preventive medicine', 'MedTech', 'diagnostics'],
      publishedAt: '2025-03-11',
      photos: [],
    },
  {
      slug: 'beverage-model-uk-nhs-healthcare-systems-review',
      title: `ОГЛЯД ЄВРОПЕЙСЬКИХ ТА СВІТОВИХ СИСТЕМ ОХОРОНИ ЗДОРОВʼЯ. ВИПУСК 2. ВЕЛИКА БРИТАНІЯ – КЛАСИЧНА МОДЕЛЬ БЕВЕРІДЖА`,
      titleEn: `Review of European and Global Healthcare Systems. Issue 2. United Kingdom — The Classic Beveridge Model`,
      excerpt: `Продовжую огляд систем охорони здоровʼя. Цього разу – про модель Беверіджа, одну з найвпливовіших та найпоширеніших в світі. Саме за її принципами будувалася британська NHS, а згодом і українська НСЗУ.`,
      excerptEn: `Continuing the review of healthcare systems. This time — about the Beveridge model, one of the most influential and widespread in the world. It is precisely on its principles that the British NHS was built, and later the Ukrainian NHSU.`,
      body: `ОГЛЯД ЄВРОПЕЙСЬКИХ ТА СВІТОВИХ СИСТЕМ ОХОРОНИ ЗДОРОВʼЯ. ВИПУСК 2. ВЕЛИКА БРИТАНІЯ – КЛАСИЧНА МОДЕЛЬ БЕВЕРІДЖА
  Продовжую огляд систем охорони здоровʼя. Цього разу – про модель Беверіджа, одну з найвпливовіших та найпоширеніших в світі. Саме за її принципами будувалася британська NHS, а згодом і українська НСЗУ.
  В 1942 році британський економіст і ліберальний політик Вільям Беверідж опублікував знаменитий Beveridge Report, де запропонував створити соціальну державу: з пенсіями, безкоштовною медициною, освітою та захистом від безробіття. Уже в 1948 році, спираючись на цей звіт, у Великій Британії запрацювали National Health Service (NHS) – перша в світі загальнонаціональна система охорони здоров’я, що фінансувалась із загальних податків і забезпечувала меддопомогу безоплатно для резидентів: як громадян, так і тих, що перебувають в країні на законних підставах. На той час це був справжній прорив і перемога ідеї рівності: кожен мав право на однаковий доступ до медицини. Це відповідало настроям Європи кінця 1940-х, яка щойно завершила війну й прагнула справедливості та нових соціальних стандартів. Європа була сповнена прагнення побудувати новий порядок – міцний мир і справедливість для кожного.
  NHS — класична реалізація моделі Беверіджа – має наріжні принципи:
  • фінансування медичних послуг здійснюється з державних податків – відсутні будь-які цільові вливання в бюджет охорони здоров’я;
  • систему забезпечує держава;
  • кожна людина, що перебуває в країні на законних правах, має право на медичну допомогу в повному обсязі;
  • доступ до медичних послуг не залежить від доходу чи соціального статусу («всі рівні»).
  Входом в систему для пацієнта є General Practitioner (GP), чи сімейний лікар. Він здійснює стартову діагностику, а далі або веде пацієнта самостійно, або видає направлення на спеціалізовані обстеження, втручання та госпіталізацію. За умови скерування від сімейного лікаря всі наступні етапи медичної допомоги є безоплатними. Часткова доплата існує лише за рецептурні препарати (£9,9 за найменування).
  «Золоту еру» NHS переживала у перші десятиліття після запуску. У 1950–1970-х роках система була ефективною, стабільною та викликала неабияку довіру. Саме цей досвід надихнув багато країн Європи будувати власні національні системи, тож різновидів моделі Беверіджа існує чимало. Фактично, ця модель стала референтною для Європи і, згідно з директивами ВООЗ, лишається такою і нині.
  Проте вже з середини 1980-х років NHS почала стикатися з каскадом викликів, які поступово підривали її стійкість. Старіння населення, поширення та "молодшання" хронічних захворювань, а також стрімке подорожчання медичних технологій створювали все більший розрив між потребою та ресурсом, і, відповідно, тиск на систему. До цього додалися політичні зрушення, відтік частини медичного персоналу за кордон після Брекситу, невідповідність фінансування галузі стрімко зростаючим потребам та міграційна криза. По сьогодні можна почути різні інтерпретації того, що було спочатку – куриця чи яйце, дефіцит персоналу в системі чи зовнішні навантаження. Я є прихильником концепції тригерних впливів з боку саме потреби в медичних послугах, а ресурсний дефіцит став похідним.
  До прикладу, описано, як в 2024 році понад 55 тис мігрантів, розміщених у британських готелях за кошти держави, створили додаткове різке навантаження на NHS, особливо в частині психіатричної допомоги, невідкладних звернень і відсутності зв’язку з GP. Як зазначив тоді Express, британські пацієнти чекають понад 18 місяців на життєво важливе лікування, в той час як готелі для мігрантів перетворюються на імпровізовані хірургічні відділення [1]. Проте найбільше навантаження на СОЗ створили обсяги цілком легальної міграції. В тому ж 2024 році населення Британії приросло майже на 500 тисяч за рахунок мігрантів (в'їхало 1.2 млн, виїхало 700 тис). Просто навіть всіх перереєструвати у сімейного лікаря – це майже 2 мільйони адміністративних дій. Не кажучи вже про те, що протягом року навантаження на британських GP збільшилось на пів мільйона пацієнтів. Загалом така динаміка приросту населення почалась десь в 2010. За ці роки населення країни збільшилося на майже 8 мільйонів, без пропорційного збільшення ресурсів в медицині. Усе це поступово розхитувало модель, яка встигла набути репутацію ефективної та справедливої.
  В останні роки ситуація стала максимально критичною і переросла в системну кризу. Страйки лікарів і медсестер стали регулярними. У період з 2022 по 2024 рік Національна служба охорони здоров'я Великої Британії (NHS) зіткнулася з безпрецедентною хвилею страйків медичних працівників. Загалом в Англії було скасовано майже 1 мільйон прийомів пацієнтів через страйки медичних працівників [2]. Між липнем і вереснем 2023 року NHS скасувала майже 20 000 операцій в останню хвилину через нестачу персоналу, ліжок або адміністративні помилки [3]. Середній час очікування пацієнтів на початок лікування зріс до 14,4 тижнів, що значно перевищує показник 8,4 тижнів, зафіксований до пандемії у січні 2020 року. Близько 3,06 мільйона пацієнтів чекали на лікування більше 18 тижнів, що порушує встановлений NHS стандарт, згідно з яким 92% пацієнтів повинні розпочати лікування протягом цього періоду [4]. На цьому тлі зростало суспільне роздратування – тему активно підхопили медіа та ток-шоу, де часто обговорюють, чому британський професор, який усе життя сплачував податки, змушений чекати на допомогу нарівні з мігрантом, який обирає безробіття як спосіб життя.
  Разом з тим, криза – це завжди можливість, і саме зараз суттєвий поштовх до розвитку отримала приватна медицина: кількість приватно фінансованих планових стаціонарних втручань в Англії збільшилася на 10,2% між 2019-2020 та 2022-2023 роками. Це особливо помітно на прикладі Bupa — одного з найбільших приватних гравців в сегменті медичного страхування. У 2024 році її прибуток до оподаткування зріс на 72%, що свідчить про масштабне перетікання пацієнтів із державного сектору до приватного [5]. За даними The Guardian, пошукові запити на кшталт “private GP near me” подвоїлися за два роки. Можна сказати, що формується альтернативна система, де визначальним чинником стає не лише медична потреба, а й фінансова спроможність пацієнта. Це цілком логічно, адже не кожен захоче чекати на планову операцію рік, якщо має змогу зробити її протягом місяця.
  Експерти висловлюють побоювання, що розквіт приватної медицини може призвести до появи «прихованого пацієнтопотоку», невидимого для державної системи та відсутнього в офіційній медичній статистиці. Це створює ризики для планування: наприклад, пацієнт, який роками спостерігається в приватному медзакладі, у разі невідкладного стану чи декомпенсації хронічного захворювання звернеться до державної лікарні – однак ресурси на нього не будуть закладені. У підсумку це може ще більше ускладнити ситуацію в системі. Я вже писала раніше, що схожі феномени дуже характерні й для України.
  В січні 2023 року урядом Великої Британії було впроваджено NHS Recovery Plan, який передбачає низку глобальних системних змін та заходів для порятунку державної медицини. Зокрема, передбачено виділення додаткових £385 мільйонів у 2023/24 фінансовому році для найму 26 000 нових працівників, які надають безпосередню допомогу пацієнтам, та забезпечення 50 мільйонів додаткових прийомів до березня 2024 року. Уперше пацієнтам запропонували використовувати NHS App для запису на лікування в приватних клініках [6]. Також передбачено фінансування 1,5 мільйона стоматологічних процедур, реформу доступу до GP та спрощення електронного запису. Уряд планує, що до 20% усіх медичних послуг надаватимуться приватними клініками. Фактично це лише закріплює на папері те, що вже давно працює на практиці: NHS не справляється самостійно як державна система й починає функціонувати як змішана.
  Масштабні зміни потребують часу на реалізацію, тому, незважаючи на всі спроби кризового менеджменту, в 2024-2025 роках фінансове навантаження на систему стало рекордним. Частка витрат на охорону здоров’я у структурі ВВП зросла до 8,4% (у 1955 році в період розквіту це було лише 2,8%), проте цього виявилося недостатньо. Згідно зі звітами, з початку 2010-х NHS недоотримала понад 37 мільярдів фунтів на капітальні витрати – ці кошти регулярно перекидали на поточне латання дірок. Нестача медичних працівників всіх ланок в системі стрімко збільшується, і до 2030 року дефіцит медсестер може сягнути 140 тис осіб, а лікарів – 44 тис [7].
  Для покращення доступу до профілактичних медичних послуг та зменшення навантаження на систему охорони здоровʼя, у Великій Британії активно впроваджується модель комʼюніті-медичних працівників (Community Health and Wellbeing Workers, CHWWs). Ці фахівці відвідують домогосподарства у соціально вразливих районах, здійснюючи загальний контроль стану здоров’я мешканців та скерування на профобстеження. Кожен такий працівник відповідальний за 120-150 домогосподарств, і має відвідувати кожного подопічного щомісячно. Пілотна програма стартувала ще у 2021 році в районі Вестмінстер, Лондон. Результати першого року показали зростання охоплення онкологічним скринінгом на 82%, проходження комплексної перевірки здоров'я у рамках NHS на 82%, зменшення незапланованих звернень до лікарів загальної практики на 7,4%.
  Успіх пілоту призвів до розширення програми: наразі CHWWs працюють у 12 регіонах Англії, з планами впровадження ще у 13. Очікується, що ця ініціатива стане частиною 10-річного плану NHS, спрямованого на перехід від лікування до профілактики та перенесення акценту з лікарень на роботу в громадах. До речі, модель CHWWs базується на бразильській стратегії Family Health Strategy, яка вже понад 30 років успішно функціонує в Бразилії, охоплюючи понад 70% населення.
  Ще один антикризовий захід, що активно впроваджується в Великій Британії – зміна базової концепції догляду за літніми людьми (основними споживачами медпослуг) на домашню модель, коли муніципалітети фінансують соцпрацівників, транспорт, адаптацію житла. Все більше мігрантів з країн, що розвиваються, залучають до проходження курсів експрес навчання професії «доглядальниця» - все це для того, щоб зменшити тиск на систему з одного боку, і вчасно попереджати невідкладні стани та декомпенсації, що створюють суттєвий фінансовий тягар.
  Місяць тому прем’єр Кір Стармер заявив про ліквідацію NHS England. Ця структура була створена в 2012, при попередньому коаліційному уряді, по суто політичним мотивам. Це був просто ще один рівень бюрократії, структура поза урядом, так звана quango: Quasi-Autonomous Non-Governmental Organisation. Формальним приводом для ліквідації стали зайві витрати коштів та необхідність зекономити там, де відомство не створює окремої цінності. Але ж ця структура, не додаючи в систему жодних додаткових ресурсів, споживала кошти, які весь час були вже в гострому дефіцити охорони здоров’я – протягом цілих 13 років.
  Щоб підсумувати, нагадаю, що в якості референсу для української реформи системи охорони здоров’я у 2017 році була взята саме британська модель. А також наведу — за іронією))) – цитату Отто фон Бісмарка: «Дурень вчиться на власних помилках, розумний – на чужих.» Разом із тим, у Британії є чому повчитися і в плані системного реагування на кризу медицини. Багато з того, що застосовується там сьогодні, цілком доречне й гостро актуальне для нас -- замість повєсточних методичок зразка початку століття.
  В коментарях буде список використаних джерел та посилання на попередній огляд про систему Бісмарка.`,
      bodyEn: `REVIEW OF EUROPEAN AND GLOBAL HEALTHCARE SYSTEMS. ISSUE 2. UNITED KINGDOM — THE CLASSIC BEVERIDGE MODEL
  
  Continuing the review of healthcare systems. This time — about the Beveridge model, one of the most influential and widespread in the world. It is precisely on its principles that the British NHS was built, and subsequently the Ukrainian NHSU.
  
  In 1942, British economist and liberal politician William Beveridge published the famous Beveridge Report, where he proposed creating a welfare state: with pensions, free healthcare, education and protection against unemployment. Already in 1948, drawing on this report, the National Health Service (NHS) began operating in Great Britain — the world's first national healthcare system, financed from general taxation and providing medical care free of charge for residents: both citizens and those legally present in the country. At the time, this was a genuine breakthrough and a victory for the idea of equality: everyone had the right to equal access to medicine. This matched the sentiments of Europe in the late 1940s, which had just ended the war and yearned for justice and new social standards.
  
  NHS — the classic implementation of the Beveridge model — has cornerstone principles:
  - Medical services are financed from state taxes — there are no dedicated contributions to the healthcare budget;
  - The system is provided by the state;
  - Every person legally present in the country has the right to full medical care;
  - Access to medical services does not depend on income or social status ("all are equal").
  
  The entry point into the system for a patient is the General Practitioner (GP), or family doctor. They carry out initial diagnostics and then either manage the patient independently or issue referrals for specialised investigations, procedures and hospitalisation. With a referral from a GP, all subsequent stages of medical care are free of charge. Partial cost-sharing only applies to prescriptions for adults, dental care and some optical services — with a broad system of exemptions for children, pensioners and low-income groups.
  
  The NHS is considered one of the most cost-effective healthcare systems in the world. Funding comes from general taxation, which means costs are more controllable and predictable compared to insurance-based systems. However, being financed from a common budget means the NHS competes for resources with other government programmes — defence, education, infrastructure. This is a structural vulnerability.
  
  The main chronic challenges of the NHS are well known: waiting lists, staff shortages and burnout, outdated infrastructure in a number of regions, and GP appointment deficits. The pandemic exposed all these problems with particular severity...`,
      category: 'Healthcare Systems',
      tags: ['Beveridge model', 'NHS', 'UK', 'healthcare systems', 'Ukraine'],
      publishedAt: '2025-04-21',
      photos: [],
    },
  {
      slug: 'crisis-of-trust-in-medicine-post-covid',
      title: `КРИЗА ДОВІРИ В МЕДИЦИНІ`,
      titleEn: `The Crisis of Trust in Medicine`,
      excerpt: `Вже багато разів я чула від представників фармацевтичного бізнесу про нову проблему – критичне падіння довіри споживачів. Це фіксують в дослідженнях різні гілки фармбізнесу з різних країн.`,
      excerptEn: `I have heard many times from representatives of the pharmaceutical business about a new problem — a critical drop in consumer trust. This is being documented in studies by various branches of the pharma business across different countries.`,
      body: `ПриватнаМедицина
  КРИЗА ДОВІРИ В МЕДИЦИНІ
  Вже багато разів я чула від представників фармацевтичного бізнесу про нову проблему – критичне падіння довіри споживачів. Це фіксують в дослідженнях різні гілки фармбізнесу з різних країн. Причиною вважають пандемію та все, що навколо неї відбувалося, але я вважаю, що ковідна історія лише спрацювала як каталізатор, а справжні причини глибші і назрівали давно.
  Двічі поспіль це питання – «що Фармі робити з кризою довіри?» -- пролунало як коментар із залу, як запит панелістам на крупних заходах з охорони здоров’я, які я відвідувала.
  Про що говорять джерела?
  Про те, що п’ять років по тому, як світ зустрів COVID-19, постраждала не лише довіра до фарми, а й до медицини як такої, і досі не повернулися на доковідний рівень.
  У 2020–2021 роках фармацевтичні компанії отримали безпрецедентний кредит довіри: понад 70% респондентів у світі вважали, що саме фарма врятує ситуацію (Edelman, 2020). Pfizer і Moderna мали найвищі рейтинги за всю історію спостережень (Caliber).
  Проте у 2023–2024 ситуація кардинально змінилася:
   Репутація провідних фармкомпаній впала до рівня 2018 року, а Pfizer, Moderna, AstraZeneca – у нижній частині рейтингу довіри серед усіх гравців індустрії (Caliber, 2023).
   Вакцинація проти COVID-19 втратила підтримку навіть серед частини медиків: кожен четвертий медпрацівник в США сумнівається в її доцільності, навіть попри власну вакцинацію (NPJ Vaccines, 2024). І це не лише про ковід – падає довіра й до рутинної все більш комплексної імунізації дітей.
   У 2024 році 22% американців вважають, що краще перехворіти на COVID-19, ніж вакцинуватися. Це не окремі фріки-прихильники теорій змов, це більш ніж п’ята частина популяції. І це не просто інформаційний розрив, це суспільний ціннісний конфлікт (Axios, KFF, 2024).
   78% американців або вірять принаймні в одну з тез, які йдуть врозріз з мейнстримною медичною позицією щодо COVID-19, або не впевнені, чи вона правдива, чи ні.
  Альтернативні інтерпретації пандемії все більш активно циркулюють в традиційних медіа, включно з великими телемовниками (J Med Internet Res, 2024).
   І нарешті – довіра до лікарів і лікарень у США знизилася з 71% у 2020 до 40% у 2024 (CHIP50).
  Все це – симптом системної кризи. Що її спричинило?
  • тривала тінь фармскандалів (Gallup, 2019);
  • відчуття непрозорості в тому, хто і як приймав рішення;
  • відсутність адекватного діалогу у самих лікарів, в медичних спільнотах – як на рівні практичної медицини, так і в медичній науці.
  В українському фейсбуці досі не рідкість виступи про-вакцинаторів, що заходять дуже далеко, аж до знецінення розумових здібностей тих, хто просто лише задає питання та не погоджується вірити в «операцію-вакцинацію» як новий стиль життя. Ці люди не усвідомлюють, що в світі, де довіра до офіційних структур суттєво ослабла, саме використання «термінів» на кшталт "фейк", «дезінформація», «хибна теза", «зніміть шапочку з фольги» і т.д. викликає ще більшу недовіру.
  Словосполучення «доказова медицина» та «доказовий лікар» стали Абирвалгами однієї частини населення (часто безмежно далеких від істинного розуміння суті EBM, але інша частина усвідомила тим часом, що «доказовість» певною мірою завжди є похідною від позиції. Це як питання хорошого юриста: ми продаємо чи купуємо? Дуже, дуже багато пересічних людей по всьому світу розібрались з цим за останні 5 років.
  Що може допомогти відновити довіру до фарми і до медицини?
  На одному з івентів я озвучила свої думки в зал.
  1. Вміння визнавати помилки, сміливість говорити про них відкрито.
  2. Відмова від прирівнювання понять «доказова медицина» та «гарантоване одужання» в будь-якій коммунікації, що з лікарями, що на загал (щодо цього, один з представників дуже-дуже Біг Фарми підтримав мене і додав: «Так, нам треба відмовитись від ролі Бога, яку ми грали протягом десятиліть»)
  3. Відкрита розмова із суспільством щодо всієї різноманітності оціночних понять в медичній науці. Що є гіпотезою, що є її локальним підтвердженням, що є доведеним фактом та яке місце цього факту в загальній канві клінічних процесів, рішень та очікувань.
  4. Повага до людей та справжнє, а не декларативне долучення до прийняття клінічних рішень. В світі, де поширені ідеї про можливість зміни статі чи асистованого вмирання за бажанням, дуже дивно не мати права вибору, чи використовувати певний (інвазивний!) метод – тим більше, за таких обставин, як 5 років тому.
  Джерела:
  1. Caliber Pharma Reputation Index, 2023
  2. Edelman Trust Barometer 2018–2020
  3. NPJ Vaccines, 2024 (Dudley et al.)
  4. Axios, 2024 (Bettelheim, Owens)
  5. Pew Research 2021–2024
  6. J Med Internet Res, 2024 (Kisa et al.)
  7. CHIP50 Study / Northeastern University, 2024
  8. Gallup, 2019
  9. KFF COVID Vaccine Monitor, 2021–2024
  10. CDC / Impact Wellbeing Initiative`,
      bodyEn: `CRISIS OF TRUST IN MEDICINE
  
  I have heard many times from representatives of the pharmaceutical business about a new problem — a critical drop in consumer trust. This is being documented in studies by various branches of the pharma business across different countries. The cause is considered to be the pandemic and everything that happened around it, but I believe that the COVID story only served as a catalyst, while the true causes are deeper and had been building for a long time.
  
  Twice in a row, this question — "what should Pharma do about the trust crisis?" — was raised from the floor as a comment, as a request to panellists at major healthcare events I attended.
  
  What do sources say?
  
  That five years after the world first encountered COVID-19, trust was affected not only in pharma but in medicine as a whole, and has still not returned to pre-COVID levels.
  
  In 2020–2021, pharmaceutical companies received an unprecedented level of trust: over 70% of respondents worldwide believed that pharma would save the situation (Edelman, 2020). Pfizer and Moderna had the highest ratings ever recorded (Caliber).
  
  However, in 2023–2024 the situation changed dramatically:
  - The reputation of leading pharmaceutical companies fell to 2018 levels, with Pfizer, Moderna, AstraZeneca in the lower part of the trust rating among all industry players (Caliber, 2023).
  - COVID-19 vaccination lost support even among some medical workers: one in four healthcare workers in the US doubts its appropriateness, even despite their own vaccination (NPJ Vaccines, 2024). And this is not just about COVID — trust in routine, increasingly complex childhood immunisation is also falling.
  - In 2024, 22% of Americans believe it is better to get COVID-19 than to be vaccinated. These are not isolated conspiracy theory adherents — this is more than a fifth of the population. And this is not simply an information gap; it is a societal values conflict (Axios, KFF, 2024).
  - 78% of Americans either believe at least one claim that goes against the mainstream medical position on COVID-19, or are not sure whether it is true or not.
  
  Alternative interpretations of the pandemic, which were actively disseminated during COVID, combined with the unprecedented media pressure of that period, led to a complete reboot of trust not only in specific vaccines but in medicine as a system.
  
  What can be done? The experience of other trust crises teaches us: rebuilding trust requires time, transparency, consistency and dialogue — not just additional advertising...`,
      category: 'Public Health',
      tags: ['trust', 'vaccine hesitancy', 'pharma', 'public health', 'COVID-19'],
      publishedAt: '2025-05-10',
      photos: [],
    },
  {
      slug: 'ukraine-healthcare-reform-consequences-wartime',
      title: `Про "медичну реформу" та її наслідки, з перших вуст.`,
      titleEn: `On the "Healthcare Reform" and Its Consequences, First-Hand.`,
      excerpt: `Новини зараз в більшості негативні. Настрій так собі. Писати не хочеться, особливо про старі проблеми, бо враження, що їх ніколи не вирішать і всім по барабану. Але й неписати не можна, бо коли всі мовчать, тоді проблема стає ще більшою, поки не переростає в катастрофу.`,
      excerptEn: `The news is mostly negative right now. The mood is poor. There is no desire to write, especially about old problems, because it feels like they will never be resolved and nobody cares. But staying silent is also impossible — when everyone is quiet, the problem only grows until it becomes a catastrophe.`,
      body: `Про "медичну реформу" та її наслідки, з перших вуст.
  Новини зараз в більшості негативні. Настрій так собі. Писати не хочеться, особливо про старі проблеми, бо враження, що їх ніколи не вирішать і всім по барабану.
  Але й неписати не можна, бо коли всі мовчать, тоді проблема стає ще більшою, поки не переростає в катастрофу.
  Цей логрід мало хто дочитає до кінця. Це не відосік нв 40 сек. в Тік-ток, де купа лайків і переглядів.Наберіться терпіння і постарайтесь дочитати до кінця. Вас багато що здивує, жахне, викличе обурення і бажання бити комусь писка.
  Це написано для того, щоб ви розуміли, як виглядають справи в реалі і що може трапитись.
  Я про все теж саме - про медицину підчас війни
  І так, лікарня ШМД. Були часи, в мирний час, коли в приймальному було 8-12 санітарок, які одночасно могли возити 4-6 пацієнтів одночасно на каталочка. Зараз 2-3 санітарки на зміні.
  Майже в 4 рази менше.
  Медсестер було 8, могли реєструвати 8-16 пацієнтів одночасно.З початку їх зменшили до 4-ох,потім до 2-ох у приймальному.
  Анастезіологи.На добовому чергуванні, було 5-6, і одночасно можна було робити 5-6 операцій.А якщо край, то в порушення протоколу, один анастезіолог ставав на 2 операційні столи, то й 10-12 операцій робили. Зараз анастезіологів 2 .Тобто, один в операційній, на два стола, один в шоках( протишокова палата, куди завозять з вулиці агональних, або важких пацієнтів)
  Операційна сестра - було 1-2 по кожному хірургічному профілю.Тобто окремо на політравму, травму, нейрохірургію, хірургію.
  6-8 опер.сестер на чергуванні.
  Зараз три! на всіх.Діліться як хоште.
  На вихідні, нейрохірургічна опер.сестра асистує на травматологічних операціях, бо травматологічної нема.
  Лікарі чергували по 4-6 по кожному хірургічному профілю, один на прийомі і страхує поверх, де лежать пацієнти, решта в операційній оперують.
  Зараз 2!.Тобто на операцію йде 1 лікар!.Якщо ж 2, бо операцію одною парою рук важко, або й неможливо зробити, то в приймальному нема нікого.Скромний інтерн:
  -тому чекайте.
  -скільки чекати?
  -нууу, як закінчать операцію, там у них правда три, так зразу ж прийдуть.
  Частину персоналу заставили написати заяви про "добровільний" перехід на пів ставки, бо мол нема чим платити з/п.І лікарі ходять на роботу неофіційно, позаурочно, читай незаконно, бо , ви напевне подумали, що скучно їм дома??
  Ні. Бо не вистачає робочих рук, а роботи багато. Зато лікарня звітує про оптимізацію витрат по зарплаті.
  Все це відбулось в рамках так званої реорганізації, оптимізації і підгонки лікувального процесу під бізнес-рентабельність за останні 3 роки.
  Підчас війни!!!
  Лікарі рятуються якось інтернами, якими затикають нехватку персоналу. Самі працють неофіційно, одночасно і на добових чергуваннях і на щодень. В свої вихідні ходять на планові операції. Де-факто нелегалтна робота на 2-3 ставки, що не табелюється і не оплачується.
  Про виснаження хірурга, який вкалує в дві зміни, думаю, говорити не треба нікому, як і про наслідки для хворого.
  З медсестрами і санітарками повна біда. Тут лиш сльози без слів.
  Санітарки 55+, які самі ледь ходять, а їм треба здорових мужиків цілу добу перекладати з каталики на каталку.
  Зато все рентабельно, реорганізовано. І з верху приходять вимоги ставити щороку більше і більше планових протезів.
  Перше 500 в рік, потім 700, тепер 1000.
  Чому?
  Ну чиновники їх закупили з нормальним відкатом і їм треба, щоб їх за рік всі виставили, щоб купити в наступному ще більше і отримати ще більший відкат.І написати самим собі хвалебний пост, як вони поратували всіх від дефартрозу. А ви арбайтен, раби, ставте тисячами, всім підряд і китайські протези.
  А те що вам не вистарчає персоналу і обладнання нікого не гребе. Звільняйтесь.
  І писанина.
  Клята щоденна писанина.
  Колись були лиш паперові історії, журнал відмов, совок:
  -первинний огляд, -через день щоденник,
  -кожний 10 день етапний епікриз
  - в середу обхід -передопераційний протокол, -операційний протокол,
  -виписний епікриз,
  -виписка хворому
  -косультації в суміжному відділені
  - щоденник, всім в реанімації, щодня
  - листок призначень кожному.
  Тепер до цього всього догрузили:
  - кожну історію закодувати в хелсі, не дай боже помилитись з циферкою.
  - щоденик кожному у відділені,уже щодня
  - табличка на ампутантів 2 шт.одну в департамент, одну директору
  - табличка на військових, 2 шт.
  - бланк на призначення антибіотики пацієнту!, який лиш через підпис у начмеда.
  Тепер дохера табличок.
  Покращення.
  Писанини стало в два рази більше, коли персоналу стало в 3 рази менше.
  Ручку, прінтер, папір і хір.костюм з халатом купіть собі самі. Інтернет - оплатіть. Не лікарні ж вам купувати.Додому віднесете, виперете, він же в крові,може там ВІЧ.
  Оптимізація ж.Покращення.
  І тепер після операційного дня, коли операція закінчилась в 19:00, чи 20:00 , далеко після закінчення офіційного робочого дня(16:30) коллега пише папірчики до 22:00, щоб до комендантської встигнути додому. А завтра на 8:00 на роботу, або ж на добу.
  І так це крутиться, на останніх морально-вольових, з дня в день, з місяця в місяць, з надривом та інфарктами на роботі.
  Якось викручуємось з зарплатою 9100 грн. на 0.5 ставки.
  Війна, треба бути в строю.Рятувати.Тягнути в лікарню волонтерку, щоб були ВАКи, знеболючі, антисептики...
  Але ось минулий понеділок, як завжди, важкий день.Дитину в садочок і бігом на 8:00 в приймальне.
  Два травматолога на зміні, на добовому чергуванні.Один побіг допомагати на планові операції, бо бракує рук. Другий веде прийом, бігає по поверхах по консультаціях, госпіталізує хворих по швидкій і планових на протези).
  -12:00 помінялись.Той що в приймальному - в операційну, помагати, а другий на його місце...Ротація наше все.Зміна виду роботи теж відпочинок.
  -19:00 всі денні лікарі розповзлись додому, ледь живонькі, якщо все пописали.Останнього планового військового везуть в палату з операційної після чергової операції ВХО ,ВАК,...
  -20:00 швидко обхід на поверсі по палатах, щоб всі пацієнти знали, що лікар є і "єслішо", то всіх врятує. А
  в приймальному уже вечірній аншлаг. Швидкі везуть громадян, які невдало вертались з роботи, жертв корпоративу, вонючих бомжів, які теж люди, буйних п'яних після бійки чи дтп, наркомана, якого підрізав кентюра, суїциди, самокати( щоб їх забанили уже), абреків, що шаурму не поділили .... .Контингент самий широкий, вкрай яскравий і все дуже атмосферно.А запах якийййй.Уууу.
  Хірург,
  Травматолог,
  Нейрохірург,
  Токсиколог,
  Політравматолог.
  Терапевт... в кожній їх оглядовій по 2-4 пацієнта + родичі , в самих різних станах психіки.Від аффекту до наркотичного спяніння... .Гвалт, шум, гам...
  І лиш 2 медсестри і 3 санітарки в приймальному.А тут
  того везти на ренген з поломаним стегном, цього на каталці на аналізи, той буянить, але йому треба зашивати голову в маніпуляційній і ще прибрати кров, яку він розмазав по стінах і кушетці.Там бомж висцявся, вибачте за прямоту, прямо з каталки на підлогу через штани, бо йому море по коліна і він пяненький і смердючий спить, поки воші пригають по його голові .Тут інтелигентна вчителька крутить носом і вимагає викинути кудись бомжа, бо вона з ним не може разом в одній лікарні находитись і вже він для неї не людина. А ось цих 6-ох подавати в операційну, "на Cito", де лиш 2 анастезіолога і непрофільна опер.сестра.
  Робочий щоденний хаос...
  -22:00 Всім Увага!!!
  Всі завмерли!!!, Всім стояти, всі пацієнти чекають, бо...
  Залітає ЕВАК з вокзалу!!!!!!!
  Це 6-15 машин швидкої допомоги, де в кожній термінальний, важкий, або середньої по тяжкості воєний,.. з ампутаціями, переломами, мінновибуховими (мвт) ранами хребта, живота, грудної клітки, голови, імвсе це на одній людині, одночасно.МВТ,Політравма.Срака повна - якщо коротко.
  Всі ці рани в різному стані, всюди можливі сюрпризи.Треба брати в операційну, кожного, або мінімум 50%.
  А в тебе уже 3-6 цивільних в черзі!
  І 2 анастезіолога і 2 травматолога.
  Працюємо.., якось до ранку вирулимо.
  -00:00 в операційних аншлаг.Цейтнот.Цунг-цванг... .Ті пацієнти І військові, що в черзі на операцію, чекають на поверсі, або в передопераційній, або в реанімації.
  Інтерн тілом закрив приймальне.
  Кожен травматолог взяв по одному хворому в операційну і прикидається, що він чотирьох рукий індійський бог , показуючи майстер-клас 99+ левелу, як двома руками можна робити те, що в США роблять три хірурги.Реінкарнація Шиви в реалі((
  В сусідній операційні зупинка серця.Качають. Срака.Exitus letalis..
  Всі уже втомені, злі. Санітарки кидаються від моральної і фізичної втоми на лікарів. В 55-65 років, а там молодших нема, важко цілу добу тягати 90 кг.пацієнтів на каталках, грузити, перекладати...
  Анастезіолог ричить на анастезистку.
  Травматолог плюється, бо нейрохірургічна медсестра не знає травматологічного інструментарію і ходу операції. Але іншої ж нема.
  На столі ж уже лежить військовий. В комі.Уже в наркозі. Ампутація,.. три ампутації. ВХО,ВАК...
  Нема ЗНОВУ антисептика, зламався відсмоктувач, треба ще один ВАК, нема перехідника для його трубки, закінчились операційні покриття, ...
  Дзвонить телефон, медсестра з 8 поверху, з відділення, просить виписати наркоту, бо в "16" палаті уже інший воєнний кінчається від болю.В "20" палаті у бабусі болить серце,190/120 тиск, просить лікаря... А хірург кричить одночасно в телефон їй і операційній сестрі:
  -Де грьобаний антисептик.Ладно помиємо фізіологією, багато лити, щось вимиємо.
  Та зараз уже прибіжу на поверх, я в операційній, ще може 40 хв., хз. Видавай сама наркоту без підписів. Я потім розпишу.Бабусі коли магнезію, Так...10 мл.?... Малувато.Ладно 20 мл., міряй тиск через 20 хв.Вези на ЕКГ. Я скоро буду...
  - Свєта, коагулятор знову накрився.Та вже давай бігом той судинний зажим, бо тече. Будем в'язати
  -Шо? - це уже інтерну в телефон - який вивих?... Плеча? ...Так роби ренген, знеболюй, вправляй, гіпсуй і жени додому з довідкою... Хай до ранку посидить в вестибюлі, таксі ж не їздять, комендантська година... .Як не вмієш?... . Ладно, хай чекають, поки я тут закінчу.
  - що? Шоки? Що там? Мля, падіння з 7 поверху.Суїцид.Відкриті переломи є? Рука, гомілка?! Блять. Вова розмивайся, біжи в шоки, розрулюй і подавай в операційну.Я сам тут операцію зкінчу.
  - хто?... В судинну операційну?... Чого? ...Нема в нього астента? Так і я замитий і теж один...
  - в ліфті застряг?... Двері виламує?- це уже медсестрі на поверсі- Дзвони на охорону, сама не лізь, воно ж буйне, ще тебе вдарить....
  Гарнітура наше все.) Хендсфрі. Руки в рані, а язик в телефоні. Благословіння Боже тому хто їх придумав.
  І уже пекельно важко когось не послати, не зірватись... .Очі печуть, хребет уже стріляє болем, ноги гудуть ... . Може таки послати? Але завтра ці ж дівчата і хлопці будуть з тобою приймати черговий "бій" в операційній і приймальному, в глупу ніч. Терпи...
  -02:00 @@бані шахеди. Двигтять вікна в операційній від залпів ППО і Гепардів.Що там жінка з дітьми?Пішли в коридор, не проспали? Подзвонити б, але ж замитий , стерильний.
  Прильот!!! В висотку, мать його!!!Анастезистка озвучує новину з ТГ на всю операційну.
  20 хв.!!!
  і в прийомніку - Пі-пі-пі, піііііііііііі.
  Інтерн розриває телефон...
  Швидкі і люди "самоходом" залітають на приймальне.
  -Скільки?
  -7 важких, 30 легких... осколки, ампутації, відкриті переломи, МВТ живота, голови....
  А в операційній ще на столі військові, на поверсі двоє цивільних, що в черзі ще "зі вечора", в приймальному 2 санітарки і 2 медсестри... . А тут, бонусом, ще 7 поранених, з прильоту і теж в операційну.
  Слава богу, що 7, а не 20. Слава Богу!!!
  А в операційній, Карл, все ті ж два травматолога І непрофільна медсестра і 2 анастезіологи, один з них уже в нейроопераційну побіг.І останній ВАК... .Сукааа.
  Терпимо! Спокій!Не рефлексуй.Всі на нервах, робимо вигляд, що все штатно... вдих-видих, через ніс, десять разів... .
  А всі уже ледве стоять, бо 20 годин на ногах,
  -05:00 Інтерн на смерть стоїть в приймальному...
  -08:00 ранку, виповзаємо з операційної.
  Хууух, ми вистояли, протримались. Здаємо пятихвилику.
  Писанина, щоб її...
  В 10:00 на планову оперцію, блять. Очі печуть, спина болить...йде друга доба на ногах...
  Начальство ж спить в дома.
  А з ранку на п'ятихвилинці в 9:00:
  - ДОКЛАД!!!!, чому таблички не заповнені? Ви погано працюєте, погано кодуєте історії, треба більше ставити протезів. Чому не підхопили і не прооперувалм хворого з реанімації в ночі? Спали негідники. Звільнимо.Вас і так забагато.Мовчати коли начальство говорить.
  І так нема чим вам зарплати платити.
  Негайно одного чергового лікаря ставити на МСЕК, а прийом хай перекриває той другий, що ще лишився...
  А той же час в ФБ,на офіційній сторінці , директор розповідає, як героїчно на чолі з ним було врятовано купу людей.Красиві фото, посмішки.Все так пафосно і мило.Відзнака, премія, подяка.. герой , яка ж неймовірна людина.Слава, слава, слава...
  ...
  Про що це я? Це про те, що так до оптимізувались, так до реорганізувались в тих лікарнях, такі керівники... і це підчас війни, так намагались менше платити персоналу і щоб він ще й працював один за трьох і позаурочно й неофіційно,... а що, якби прильот був би не на правому березі, і лиш тому на лівий привезли тільки 7 людей..., а якщо було 2 прильоти і по лівому, а не дай боже три, та ще й балістикою, та ще й в висотку...?
  То люди б помирали в приймальному в лікарні, бо в погоні за рентабелтністю, економічною доцільністю, в медицині підчас війни були знищені запаси міцності і резерви, які мають працювати при пікових навантаженнях. Зато ж зменшили витрати на зарплати. Які молодці.
  І це в місті де майже щоденні комбіновані ракетно-дронові удари більше двох років. Ну хіба це не "геніальні" керівники?Ні?...
  Така ото фігня виходить, шановні.
  Єслішо, то самі розумієте, в приймальному вас зустріне лиш один герой-інтерн з круглими від паніки очима, а на персонал доведеться чекати 4-6-8 годин...
  А директор буде в 9:00, запишетесь на прийом до Гінсбург в департамент, якщо доживете звичайно, і напишете скаргу, на яку отримаєте формальну відписку, де вам зачитають статистичні дані і таблички з показниками в яких ви нічого не розумієте.
  І все, допобачення.
  Приїде можливо чергова "своя" комісія.Чисто формальна реакція на звернення громадян. Поторгують мордами лиця, походять поважно, щоб їх побачили.
  Їм покажуть за 15 хвилин те, що можна. Поп'ють кавусі в директора, поганяють пиздунця. Напишуть, що зауважень нема і піморгуючи одне одному з "пакетом" відїдуть, до наступного року, або скарги. Може ще яку санітарку пощемлять, за те що неточно порухавала використані голки,чи пилюку не протерла за холодилтником,ну і жахнуть якось хірурга, який шумів багато, щоб інші боялись. А директора похвалять і поставлять в приклад.
  Висновок:
  Лікарню, яка колись в одні ворота могла прийняти всіх травмованих міста Києва протягом доби, не посилили, ні.Ладно уже, якось би справились і так.Її навпаки настільки знищили, що вона і третини від попередніх спроможностей не може виконати в штатній ситуації.А це уже злочин.
  І цей злочин, тепер назвали надкластерною лікарнею, з якимось функціоналом, який існує на папері.
  Тим часом лікарі з жахом в серці чекатимуть наступного прильоту.
  Лонгрід, хто дочитав уже герой.
  Текст Андрій Гвоздинський`,
      bodyEn: `On the "Healthcare Reform" and Its Consequences, First-Hand.
  
  The news is mostly negative right now. The mood is poor. There is no desire to write, especially about old problems — because it feels like they will never be resolved and nobody cares. But staying silent is also impossible, because when everyone is quiet, the problem only grows until it becomes a catastrophe.
  
  Few people will read this longread to the end. This is not a 40-second clip on TikTok with thousands of likes and views. Bear with it and try to read to the end. Much will surprise you, horrify you, provoke outrage and an urge to punch someone.
  
  This is written so that you understand what things look like in reality and what can happen.
  
  Emergency Hospital. There was a time, in peacetime, when the admissions unit had 8–12 orderlies who could simultaneously transport 4–6 patients on trolleys. Now there are 2–3 orderlies per shift. Nearly four times fewer.
  
  There used to be 8 nurses — they could register 8–16 patients simultaneously. Initially they were reduced to 4, then to 2 in the admissions unit.
  
  Anaesthesiologists. On a 24-hour shift, there used to be 5–6, and 5–6 operations could be performed simultaneously. And if necessary, in violation of protocol, one anaesthesiologist would cover 2 operating tables — so 10–12 operations were performed. Now there are 2 anaesthesiologists. That is, one in the operating room at two tables, one in the shock trauma unit (the anti-shock ward, where agonal or critically ill patients are brought from the street).
  
  Scrub nurses — there used to be 1–2 per surgical specialty. That is, separately for polytrauma, trauma, neurosurgery, general surgery. 6–8 scrub nurses on a shift. Now three — for all specialties. Divide it up however you like.
  
  On weekends, the neurosurgery scrub nurse assists in trauma operations, because there is no trauma scrub nurse available.
  
  Doctors used to be on call 4–6 per surgical specialty, one in admissions covering the ward where patients are lying, the rest in the operating room performing surgery. Now there are 2. That is, 1 doctor goes to the operating room. If 2 go — because an operation with one pair of hands is difficult or impossible — then there is no one in admissions.
  
  Part of the staff was made to write statements about a "voluntary" transfer to half-time, because there is supposedly nothing to pay salaries with. And doctors come to work unofficially, overtime — read: illegally — not because they are bored at home. But because there are not enough working hands and there is a lot of work. Meanwhile the hospital reports optimisation of payroll costs.
  
  All of this happened within the framework of the so-called reorganisation, optimisation, and alignment of treatment processes to business viability over the last 3 years. During wartime.
  
  [The text continues with a detailed first-hand account of a typical 24-hour shift: two trauma surgeons managing a city hospital's emergency intake, operating continuously, handling missile strike casualties arriving at 22:00, managing drone strikes on residential buildings at 02:00, all while maintaining paperwork, rotating staff, and functioning on the last reserves of moral and physical endurance. The author notes that what was once a hospital capable of handling all of Kyiv's trauma in a single day has been "optimised" to the point where it can no longer manage a third of its previous capacity — and this has been labelled a "cluster hospital" with functions that exist only on paper.]
  
  Text: Andrii Hvozdinskyi`,
      category: 'Ukraine Healthcare',
      tags: ['Ukraine', 'healthcare reform', 'wartime healthcare', 'hospital staffing', 'emergency medicine'],
      publishedAt: '2025-06-23',
      photos: [],
    },
  {
      slug: 'weekend-effect-hospital-admissions-risks',
      title: `Чому у вихідні краще не хворіти?`,
      titleEn: `Why Is It Better Not to Fall Ill on Weekends?`,
      excerpt: `Госпіталізації у вихідні дні дійсно властиві специфічні ризики та гірші прогнози для пацієнта. Цей «weekend effect» широко вивчений та описаний в літературі. Зокрема, в великому спостережному дослідженні в Британії, де було проаналізовано 14 млн госпіталізацій.`,
      excerptEn: `Weekend hospitalisations are indeed characterised by specific risks and worse outcomes for patients. This "weekend effect" has been widely studied and described in the literature — including in a large observational study in the UK that analysed 14 million hospitalisations.`,
      body: `Чому у вихідні краще не хворіти?
  Питання не просто риторичне, а з конкретикою.
  Госпіталізації у вихідні дні дійсно властиві специфічні ризики та гірші прогнози для пацієнта. Цей «weekend effect» широко вивчений та описаний в літературі. Зокрема, в великому спостережному дослідженні в Британії, де було проаналізовано 14 млн (!) госпіталізацій.
  З особистого та консалтингового досвіду я визначаю ШІСТЬ системних обмежень вихідних днів в медзакладах:
  1. На чергування частіше ставлять молодших та/або нових лікарів. Досвідчені медики-старожили прагнуть працювати в графіку, наближеному до стандартного офісного. Виникає ризик, який не треба пояснювати.
  2. У вихідні частіше працюють сумісники. Феномен сумісництва дуже поширений в українській медицині (https://www.facebook.com/olena.chernenko/posts/1951769694961841?locale=uk_UA).
  Типовий сценарій роботи лікаря-сумісника – саме «закривати вихідні» (це усталений вираз в роботі медичних керівників).
  З сумісниками є дві проблеми.
  -- Перша: вони не інтегровані в заклад, їм може бракувати навичок роботи з конкретним обладнанням, вони не в контакті з місцевими лікарями та медсестрами, не знають внутрішніх протоколів.
  -- Друга: вони зазвичай більш втомлені, оскільки це їх підробіток після робочого тижня на основному місці роботи. А втома лікаря – це прямий, підтверджений дослідженнями ризик для пацієнта.
  3. У вихідні персоналу на зміні загалом менше, ніж по будням. Це стосується і лікарського, і, що дуже важливо – медсестринського персоналу. Тому погіршується система загального догляду за пацієнтом та зворотного зв’язку від нього. Ризик «помітили ускладнення надто пізно» більш ймовірний.
  4. В процесі діагностики та лікування завжди може знадобитись якийсь додатковий фахівець, чи специфічне обстеження, чи друга думка – лікаря цього ж закладу чи навіть стороннього. І очевидно, що в суботу та неділю потрібні ресурси можуть виявитись поза зоною досягнення, зачинені, абсолютно недоступні.
  5. Частина пацієнтів, що звертаються в вихідні, а тим більше, надходять в заклад невідкладно – ті, що тягнули до останнього, тобто, більш важкі.
  6. Стандартні операційні процедури в лікарнях розроблюються для стандартних умов, а вихідні дні, враховуючи все вище наведене, такими не є.
  В підготовці закладів до відкриття та в разі будь-яких інших проектів завжди раджу керівникам та власникам:
  • Не допускати того, щоб в суботу та неділю на зміні була лише молодь та новенькі.
  • Якщо на ідеальний сценарій домовитись зі старожилами не вдалось, то принаймні має бути розроблений окремий розділ СОПів, що визначає всі процеси – для вихідних.
  • В ці СОПи треба закласти систему додаткового, і при тому реального контролю роботи. Прекрасний приклад, як це можна зробити – застосування телеметричних методів, таких як наприклад, Stethophone для запису звуку серця та надсилання більш досвідченому колезі (додаток є медичним пристроєм та доступний безкоштовно).
  • Це більш важливо – забудьте про те, щоб «затикати вихідні» сумісниками!!! У вихідні в закладі мають обов’язково чергувати свої! Запропонуйте суміснику роль другого лікаря ПОРЯД з фахівцем, що постійно працює у вас.
  • Напередодні вихідних слід проводити поглиблений аналіз того, що відбувається в закладі: оцінка стану пацієнтів, недовиконані обстеження та консультації, відсутні діагнози, ймовірні втручання. Це має бути ЗАЛІЗНИМ ПРАВИЛОМ на четвер-п’ятницю.
  • Це саме стосується і амбулаторних медзакладів: оцінка кожним лікарем окремо і керівником загалом всіх кейсів, де діагноз під питанням, а пацієнт стрьомний. Правило: всі остаточні діагнози мають бути за можливості встановлені ДО ВИХІДНИХ, а з найбільш стрьомними пацієнтами навіть проконтактовано проактивно.
  • Завжди оцінюйте ресурсну забезпеченість закладу перед вихідними – зважаючи на вже госпіталізованих, на очікувані прийоми (якщо заклад працює в вихідні), та на типовий характер пацієнтопотоку (якщо заклад приймає ургенцію). Якщо щось закінчиться, то в суботу-неділю постачальники зачинені.
  Ті, хто читає мене давно, знають: я гостро ПРОТИ перекладання відповідальності лише на медпрацівників. Тому – поради пацієнтам та родичам:
  • Не затягуйте зі зверненням до лікаря чи викликом невідкладної допомоги до суботи-неділі. Навіть п’ятниця – це вже неоптимально. Завжди є випадки, які передбачити неможливо, то хоча б управляйте тим, що під силу.
  • Це стосується і власного здоров’я, і контролю близьких, які від вас залежні.
  • Якщо ви або близька людина госпіталізована, зробіть все, щоб отримати остаточний діагноз та план лікування напередодні вихідних. В умовах України від поведінки, комунікації та налаштування пацієнтів залежить дуже багато – тож зробіть все можливе.
  • Якщо в лікарні знаходиться ваша близька людина, протягом вихідних будьте з нею постійно за зв’язку. Саме ви можете помітити перші ознаки погіршення стану та діяти відповідно.
  Повторю, що в житті повно непередбачуваного, але безліч проблем виникає внаслідок недбалого планування або його повної відсутності.
  Тож управляймо тим, чим можна управляти.
  Перешліть цей текст своїм керівникам та власникам медзакладів.
  Поширюйте серед колег та звертайтесь за консультаціями з будь-яких питань організації роботи медзакладів.`,
      bodyEn: `Why Is It Better Not to Fall Ill on Weekends?
  
  The question is not merely rhetorical — it comes with specifics.
  
  Weekend hospitalisations are indeed associated with specific risks and worse outcomes for patients. This "weekend effect" has been widely studied and described in the literature — including in a large observational study in the UK that analysed 14 million hospitalisations.
  
  From personal and consulting experience, I identify SIX systemic limitations of weekend work in medical facilities:
  
  1. Junior and/or new doctors are more often placed on call duty. Experienced long-serving medical staff prefer to work on a schedule closer to standard office hours. The risk arising from this does not need to be explained.
  
  2. Locum doctors more often work at weekends. The phenomenon of moonlighting (combining positions) is very common in Ukrainian medicine. The typical scenario for a locum doctor is precisely "covering weekends" (this is an established expression in the work of medical managers). There are two problems with locums: First, they are not integrated into the facility — they may lack skills in working with specific equipment, are not in contact with local doctors and nurses, and do not know internal protocols. Second, they are usually more fatigued, since this is their additional work after a working week at their primary workplace. And doctor fatigue is a direct, research-confirmed risk for the patient.
  
  3. On weekends, there is generally less staff on shift than on weekdays. This applies to both medical staff and — crucially — nursing staff. This worsens the general care system for the patient and feedback from them. The risk of "noticed the complication too late" is more likely.
  
  4. In the course of diagnostics and treatment, an additional specialist may always be needed, or a specific examination, or a second opinion — from a doctor at the same facility or even from outside. And obviously, on Saturday and Sunday, the necessary resources may turn out to be beyond reach, closed, completely inaccessible.
  
  5. Part of patients...`,
      category: 'Healthcare Systems',
      tags: ['weekend effect', 'patient safety', 'hospital staffing', 'locum doctors', 'Ukraine'],
      publishedAt: '2025-08-24',
      photos: [],
    },
  {
      slug: 'innovations-in-medicine-ai-not-replacing-doctors',
      title: `Тема інновацій в медицині одна з найбільш хайпових.`,
      titleEn: `Innovation in Medicine Is One of the Most Hyped Topics.`,
      excerpt: `Тема інновацій в медицині одна з найбільш хайпових. Кожне повідомлення про нові технології в медицині запускає в ЗМІ та соцмережах хвилю народного гніву: «раніше були лікарі, тепер програми», «хто відповість за збої?».`,
      excerptEn: `Innovation in medicine is one of the most hyped topics. Every announcement about new technologies in medicine triggers a wave of public outrage in the media and social networks: "there used to be doctors, now there are programmes," "who will be accountable for failures?"`,
      body: `Тема інновацій в медицині одна з найбільш хайпових. Кожне повідомлення про нові технології в медицині запускає в ЗМІ та соцмережах хвилю народного гніву: «раніше були лікарі, тепер програми», «хто відповість за збої?», «це досліди над людьми» і тому подібне. Все це не більше ніж стереотипи та ознаки міфологічного мислення. Туга за «медициною минулого» дуже ірраціональна. Наприклад, навряд чи хтось у критичній ситуації хотів би опинитися пацієнтом навіть на початку ХХ століття – не кажучи вже про давніші часи, особливо в хірургії чи реанімації.
  Розгляньмо лише кілька «раніше і тепер», щоб чітко зрозуміти, навіщо медицині потрібні інновації.
   Післяопераційний догляд
  Не так давно пацієнтів після хірургічних операцій тримали у стаціонарі тижнями. Сьогодні ми знаємо: це інфекційні ризики, виснаження та гіподинамія, що аж ніяк не сприяють одужанню. Принципи fast-track surgery (хірургії швидкого відновлення) мають на меті не лише підняти пацієнта на ноги швидше, а й дають йому набагато більше шансів на повноцінне відновлення. Один із компонентів цієї парадигми – зменшити час в стаціонарі.
  Окрім того, співвідношення «попит – пропозиція» в медзакладах сьогодні дуже далеке від того, що було пів століття тому. Пацієнтів все більше, а значить, виписувати доводиться раніше, щоб звільнити місце для наступного хворого.
  Але з’являється новий ризик: пацієнт іде додому – контроль зникає. Лікар бачить людину лише епізодично, під час повторного візиту. У 99 осіб все буде добре, а у одного виникне важке ускладнення. Проте превентивно тримати заради цього виявлення в стаціонарі всіх 100 – недоцільно та неприйнятно з різних точок зору, де є інтереси і самих пацієнтів, і закладу. Саме тут з’являється потреба в дистанційному моніторингу, а штучний інтелект може стати посилювачем людських можливостей. Нейромережа не втомлюється, помічає найдрібніші деталі, аналізує всі можливі дані з трекерів, сенсорів, додатків і дозволяє побачити те, що пацієнт не скаже словами, а лікар не побачить на око чи навіть не помітить внаслідок перевантаження.
   Впіймати невловимий симптом
  У минулому, коли пацієнт скаржився на «то болить, то проходить», його запрошували в стаціонар з метою «обстежитись», та, фактично, зловити і оцінити потрібний симптом. Сучасні люди не хочуть лежати в лікарні днями і тижнями, цього не дозволяє ані відчуття «норми комфорту», ані спосіб життя. По-друге, місць у лікарнях, як ми вже зафіксували, не вистачає.
  Колись все починалося з холтерівського моніторування, а зараз ми маємо різноманітні носимі пристрої, біосенсори, мобільні додатки. Все це дає можливість фіксації симптомів у момент їх виникнення. І не просто фіксації, а обробки: визначення патернів, аналіз контексту (коли саме виникає скарга), виявлення рідкісних або слабких біосигналів. Все це, очевидно, також не замінює лікаря, але створює абсолютно нову площину діагностики. Штучний інтелект, так само як і в попередньому прикладі, дає більше даних, краще їх структурує та видає підказки: «прояв мізерний, але лікарю, зверни увагу!». Не дивно, що сегмент Remote Patient Monitoring (віддалений моніторинг пацієнтів) є одним з найбільш перспективних та затребуваних в MedTech, та пропонує все більше технологічних рішень, повністю цифрових або поєднаних з фізичними приладами – як для післяопераційних пацієнтів, так і в разі хронічних захворювань. А окремою, стрімко зростаючою цільовою аудиторіє для таких рішень є літні люди.
   Операція «на око»
  В минулому хірург оперував, орієнтуючись на свій зір, інтуїцію та досвід. Сьогодні доступне велике різноманіття навігаційних систем та 3D-моделювання в реальному часі. Завдяки штучному інтелекту візуалізація тканин і судин під час операцій може забезпечувати врахування найменших деталей. Можна виявити й видалити новоутворення розміром у міліметри, не пошкодивши здорові тканини. Можна планувати кращий хірургічний доступ, бачити хід інструментів у просторі, знижувати ризики ускладнень.
  Тобто, штучний інтелект не оперує сам, але підсилює точність та контроль, надає більше можливостей зору та рукам лікаря-людини. Повторю питання, чи хотів би хтось із хейтерів інновацій в медицині опинитись пацієнтом операційної початку XX століття?
   Профогляди
  Традиційно пацієнт обходив кількох лікарів і проходив цілий набір спеціалізованих обстежень. «Маршрут» залежав від групи ризику, але зазвичай він був дуже широкий. Такі профогляди належало повторювати регулярно.
  Сьогодні все змінилося. Спеціалізованої медицини на всіх не вистачає. Спосіб життя людей змінився з осілого на кочовий, багато хто живе на два міста чи на дві країни, і все це перетворює колись звичну поліклініку за рогом батьківського будинку на приємний чи страшний, у кого як, емоційний образ з дитинства.
  Ідея масового медичного скринінгу – «просіювання» певної категорії населення з метою знайти тих, у кого є ознаки хвороби. Чим точніша скринінгова система, тим вищою буде частка підтверджених згодом діагнозів, впритул до 100% (хоча повної точності не буде ніколи, і це нормально).
  Дехто вважає, що скринінг повинен проводити лікар, проте у більшості випадків це вбиває саму ідею. Масовий популяційний скринінг – це не сучасний косплей профогляду і не профогляд за скороченою програмою. Справжній скринінг має бути автоматизованим, а найкращий спосіб сьогодні досягти точності, швидкості й економічної ефективності – це навчити нейромережі виявляти патерни різних патологій, використовуючи величезні масиви даних. Економічна ефективність багатьох масових скринінгів саме в автоматизованому форматі, підсиленому ШІ, підтверджена великими даними, і ставку на це робить, наприклад, Британія, на яку ми звикли рівнятись в охороні здоров'я.
  Отже, в усіх описаних випадках штучний інтелект не замінює лікаря, не ставить діагнозів і не призначає лікування. Він не усуває лікаря-людину, а лише підсилює. Робить помітним те, що в стані пацієнта могло залишитися прихованим. Забезпечує краще використання ресурсів і надає доступ до допомоги тим, хто її справді потребує.
  Сучасна медицина стикається з викликами, яких просто не існувало кілька десятиліть тому. Вона не може ефективно працювати з сучасною людиною, спираючись на підходи минулого. Те, що працювало раніше, сьогодні або вже не діє, або взагалі не визнається і не сприймається пацієнтами. Іронія в тому, що часто саме ці люди бездумно хейтять і технології в медицині.
  Про все це предметно поговорили з Oleksandr Yemets, керівником EZdorovya в кулуарах конгресу «Медсправа» від Цифрове видавництво Експертус
  Звісно, коли все так швидко змінюється, нам потрібні нові правила, нові запобіжники і нова логіка того, як мають взаємодіяти лікар, пацієнт і технологія. А отут, окрім людей, справді гальмують і системи, і регулятори, і роботи ще дуже багато. І не лише в Україні, а в усьому світі. Але іншого варіанту просто немає — життя не стоїть на місці. На недавньому європейському саміті з ШІ в кардіології я почула влучний вислів: штучний інтелект не витіснить лікаря. Але лікарі, які володіють ШІ, витіснять тих, хто не зможе його опанувати.`,
      bodyEn: `Innovation in medicine is one of the most hyped topics. Every announcement about new technologies in medicine triggers a wave of public outrage in the media and social networks: "there used to be doctors, now there are programmes," "who will be accountable for failures?," "these are experiments on people," and so on. All of this is nothing more than stereotypes and signs of mythological thinking. Nostalgia for "medicine of the past" is deeply irrational. For example, hardly anyone in a critical situation would want to find themselves as a patient even at the beginning of the 20th century — let alone earlier times, especially in surgery or intensive care.
  
  Let us look at just a few "then and now" comparisons to clearly understand why medicine needs innovation.
  
  Post-operative care.
  Not long ago, patients after surgical operations were kept in hospital for weeks. Today we know: these are infection risks, exhaustion and physical inactivity, which in no way contribute to recovery. The principles of fast-track surgery (enhanced recovery after surgery) aim not only to get the patient back on their feet faster, but also give them a far greater chance of full recovery. One component of this paradigm is reducing time in hospital.
  
  Moreover, the "supply-demand" ratio in medical facilities today is very far from what it was half a century ago. There are more and more patients, which means discharge must happen earlier to free up space for the next patient.
  
  But a new risk emerges: the patient goes home — control disappears. The doctor sees the person only episodically, during a repeat visit. 99 out of 100 will be fine, but one will develop a serious complication. However, keeping all 100 in hospital preventively to catch this one case is inappropriate and unacceptable from various perspectives, where the interests of both the patients themselves and the facility are at stake. This is precisely where the need for remote monitoring arises, and artificial intelligence can become an amplifier of human capabilities.
  
  Catching an Elusive Symptom.
  In the past, when a patient complained about "it hurts sometimes and then passes," they were invited to hospital to "have tests done" — in practice, to catch and assess the needed symptom. Modern people do not want to lie in hospital for days and weeks; neither their sense of "comfort norm" nor their lifestyle allows for this.
  
  What began with Holter monitoring now encompasses various wearable devices, biosensors, and mobile applications. All of this enables symptoms to be captured at the moment they occur — and not just captured but processed: identifying patterns, analysing context, detecting rare or weak biosignals.
  
  Surgery by Sight.
  In the past, a surgeon operated guided by their vision, intuition and experience. Today there is a wide range of navigation systems and real-time 3D modelling. Thanks to AI, visualisation of tissues and vessels during operations can account for the finest details. A growth measuring millimetres can be found and removed without damaging healthy tissue. The optimal surgical approach can be planned, the path of instruments through space can be seen, and the risks of complications reduced.
  
  That is, AI does not operate on its own, but enhances accuracy and control, providing greater possibilities to the eyes and hands of the human doctor.
  
  Screening.
  Today, the idea of mass medical screening — "sieving" a certain category of the population to find those with signs of illness — is well established. The most accurate screening systems have the highest proportion of subsequently confirmed diagnoses. Mass population screening is not a modern cosplay of a medical check-up. Real screening must be automated, and the best way today to achieve accuracy, speed and cost-effectiveness is to train neural networks to detect patterns of various pathologies using vast datasets.
  
  So, in all described cases, artificial intelligence does not replace the doctor, does not make diagnoses and does not prescribe treatment. It does not eliminate the human doctor, but only enhances. It makes visible what might have remained hidden in the patient's condition.
  
  As I heard at a recent European AI summit in cardiology: artificial intelligence will not displace doctors. But doctors who master AI will displace those who cannot.`,
      category: 'MedTech & AI',
      tags: ['AI', 'medical innovation', 'digital health', 'MedTech', 'future of medicine'],
      publishedAt: '2025-12-11',
      photos: [],
    },
  {
      slug: 'ukraine-screening-40-plus-analysis',
      title: `З темою медичних скринінгів я працюю системно, бо це і власний давній інтерес, і специфіка кількох моїх поточних клієнтів з MedTech, які працюють у логіці раннього виявлення.`,
      titleEn: `I Work Systematically on the Topic of Medical Screenings — an Analysis of Ukraine's Screening 40+ Programme`,
      excerpt: `З темою медичних скринінгів я працюю системно, бо це і власний давній інтерес, і специфіка кількох моїх поточних клієнтів з MedTech, які працюють у логіці раннього виявлення. Проаналізую все, що відбувається навколо скринінгу 40+ з точки зору фактів.`,
      excerptEn: `I work systematically on the topic of medical screenings — it is both a long-standing personal interest and a feature of several of my current MedTech clients working in the logic of early detection. I will analyse everything happening around Screening 40+ from a factual standpoint.`,
      body: `З темою медичних скринінгів я працюю системно, бо це і власний давній інтерес, і специфіка кількох моїх поточних клієнтів з MedTech, які працюють у логіці раннього виявлення. Проаналізую все, що відбувається навколо скринінгу 40+ з точки зору фактів.
  Я вважаю, що найбільший проблемний вузол – це співвідношення скринінгу 40+ з наказом 504, що регламентує зміст та обсяг медичної допомоги на первинній ланці, і ширше – з роллю первинної ланки в українській СОЗ.
  Один з якірних критичних аргументів щодо Скринінгу 40+ це те, що за своїм анонсованим змістом він не є принципово новим інструментом, а є прямою задачею первинки. Включені в нього обстеження відносяться до базових завдань сімейного лікаря: контроль АТ, виявлення діабету, структурована оцінка факторів ризику інших хронічних захворювань, базові лабораторні аналізи (хоча й незначно розширені порівняно з поточним переліком у ПМГ).
  Офіційний аргумент «ЗА» цей проєкт звучить так: «первинка повинна, але цього не робить», з чого витікає дві спонукальні мети: для закладів та для пацієнтів. Але не так все просто.
  Припустимо, що окремий заклад ПМД (чи окремий лікар ФОП) реально виконує профілактичну роботу, досягає широкого охоплення декларантів, контролює динаміку та ризики.
  Водночас з певних причин такий заклад не заходить у програму скринінгу 40+ (про це далі). В такому випадку пацієнт НЕ МАЄ можливості витратити 2000 грн у свого лікаря і активно спонукається звернутись до іншого ЗОЗ. І це велика проблема. Для таких закладів первинки Скринінг 40+ буде демотиваційним. Для таких пацієнтів означатиме погіршення наступності медичної допомоги, можливе напруження з власним сімейним лікарем та зниження комплаєнсу до системи загалом.
  Ще один аргумент «ЗА» – мотивувати завдяки програмі первинку краще охоплювати населення 40+. Проте по факту на сьогодні закладів, які заходять у програму, поки що значно менше, ніж тих хто відмовляється. Чому? Тому що рахують гроші які прийдуть за пацієнтами (а у випадку Скринінгу 40+ це дійсно так), співставляють з необхідними витратами для досягнення умов включення та не знаходять доцільності – це пряма мова багатьох керівників, з якими я особисто спілкуюсь. Окрім того, якщо вони не робили цього раніше, то на це є якісь причини. Впровадження централізованого скринінгу не усуває жодну.
  Але припустимо ідеальний сценарій – заклад первинної ланки зайшов в програму Скринінгу 40+, розпочав активно залучати людей та в нього звернулись додаткові пацієнти, раніше закладом не охоплені. Наступне питання: що відбуватиметься далі?
  До речі, коректною термінологією є формулювання «скринінг на…» – серцево-судинні захворювання, діабетичні ускладнення, онкологічні захворювання тощо.
  Медичний скринінг за визначенням не передбачає постановку діагнозу. Він відбирає пацієнтів для подальших діагностичних втручань, метою яких є постановка остаточного діагнозу.
  Скринінг розділяє пацієнтів на дві групи: без виявлених ознак стану або захворювання та з виявленими ознаками.
  З точки зору результатів для людей і для системи скринінг ніколи не є ціллю. Це інструмент, який дозволяє системі зменшувати витрати на лікування занедбаних випадків. Індивідуальна користь для людей та зменшення кількості пізніх діагнозів є лише маркерами того, що процес працює належним чином та побічними індивідуальними чи системними перевагами. Ключовий ефект – саме економія фінансових ресурсів системи.
  Тому термін «скринінг здоров’я», що активно використовується в ЗМІ, є абсолютно некоректним. Принаймні, це скринінг на наявність ознак хронічних неінфекційних захворювань. Але в окремих випадках можлива й постановка діагнозів одразу в ході «скринінгу». Тож цей проєкт правильніше було б назвати популяційним профілактичним оглядом населення України віком 40+.
  Повернемося до ідеального сценарію: заклад йде в проект, додаткові пацієнти йдуть в заклад.
  Що в чинній моделі цього заходу, що в офіційній інформаційній кампанії для населення бракує чіткого акценту на двох сценаріях:
  – нічого не виявлено;
  – щось виявлено.
  Серед сімейних лікарів і без того не рідкість – напружене ставлення до вторинної ланки. Воно часто опирається на переконання щодо системних надмірних призначень, недоказових підходів та прихильності до «фуфломіцинів». «Намагаюсь не скеровувати пацієнтів на вторинку, щоб не лікувались у ідіотів» - це пряма і достатньо типова цитата. Окремі лідери думок первинки є дуже контр-скринінговими та системно просувають ідею недоцільності ранніх виявлень – навіть, якщо це йде в розріз з світовими та європейськими практиками.
  Знову повернемося до ідеального сценарію Скринінгу 40+. Частина пацієнтів неминуче потребуватиме направлень на вторинний рівень. Так, підозра на наявність структурного захворювання серця потребує ехоКГ. Наявність сімейних ризиків колоректального раку в людини віком 50+ потребує колоноскопії, і т.д.
  Потреби можуть бути зумовлені скаргами або сімейними, особистими ризиками, і вік сам по собі є ризиком навіть без жодних скарг. А тепер зведемо все докупи і зрозуміємо, що заклад, який не досягав належного охоплення раніше, але отримав додаткових пацієнтів завдяки Скринінгу 40+ буде з ними робити ПІСЛЯ СКРИНІНГА поки що НЕВІДОМО ЩО, за рахунок невідомо яких спонукальних чинників.
  Окремий блок питань виникає у випадках, коли скринінг 40+ пройдено не у своєму закладі первинної допомоги, на вторинці або в приватному закладі. Тут критичне питання – можливість видання електронного направлення в системі ПМГ, а також подальше дообстеження чи тривале спостереження на первинному рівні, якщо це належить до зони відповідальності сімейного лікаря.
  Можна очікувати появу потоку пацієнтів, які пройшли скринінг 40+ поза своїм закладом первинки, отримали рекомендації та повертаються до своїх сімейних лікарів із чужими висновками, запитом на подальші обстеження, консультації та увагу. Розраховувати на безшовну інтеграцію цього процесу – складно.
  Чому Скринінг 40+ дозволили вторинній ланці? Одне з найбільш незрозумілих питань. Медичний скринінг у заявленому обсязі в більшості країн світу належить до компетенції первинної ланки, оскільки не потребує спеціалізованих інструментальних чи радіологічних обстежень.
  Включення вторинної ланки в цю модель фактично закріплює відсутність чіткої межі між рівнями допомоги в Україні.
  Можна припустити, що це було проактивною страховкою на випадок, якщо значна частина первинки не захоче або не зможе брати участь у програмі, що і спостерігається зараз. Бачила також припущення про лобіювання з боку приватного сегменту, але як на мене більш реалістичним виглядає саме перше пояснення.
  У будь-якому випадку варто зафіксувати, що попри тривалий фокус на первинну ланку з 2017 року, її місце в структурі системи досі залишається проблемним з точки зору ролі сімейного лікаря, відповідальності та досягнення функціональної єдності з вищими рівнями допомоги. Скринінг 40+ цю проблему, на жаль, не вирішує і може її посилювати.
  Якщо прибрати емоційний шар, більшість коментарів про скринінг 40+ стосуються базового питання: хто в системі охорони здоров’я відповідає за профілактику і хто реально супроводжує пацієнта між реперними точками «виявили ризик – наступні кроки – результат у вигляді змін». На сьогодні чіткої відповіді на це питання немає.
  Лишається такі питання, варті уваги:
  • модифікація поведінки пацієнта як основна можлива ціль впровадження скринінгу,
  • скринінг як засіб для держави зібрати кращу статистику по NCDs,
  • скринінг як засіб залучити в систему пацієнтів, які поки що в неї не включені,
  • позиція «треба з чогось починати, хоча й не ідеально».
  Про них напишу окремо.`,
      bodyEn: `I work systematically on the topic of medical screenings — it is both a long-standing personal interest and a feature of several of my current MedTech clients working in the logic of early detection. I will analyse everything happening around Screening 40+ from a factual standpoint.
  
  I believe the biggest problem node is the relationship between Screening 40+ and Order 504, which regulates the content and scope of medical care at the primary level, and more broadly — the role of the primary level in Ukraine's healthcare system.
  
  One of the key critical arguments regarding Screening 40+ is that, based on its announced content, it is not a fundamentally new tool, but a direct responsibility of primary care. The examinations included in it belong to the basic tasks of a family doctor: blood pressure monitoring, diabetes detection, structured assessment of risk factors for other chronic diseases, basic laboratory tests (though slightly expanded compared to the current list in the MGP).
  
  The official argument "FOR" this project is: "primary care should do this, but does not," from which two motivating goals follow: for facilities and for patients. But it is not that simple.
  
  Let us suppose that a particular primary care facility (or an individual doctor operating as a sole proprietor) genuinely carries out preventive work, achieves wide coverage of registered patients, and monitors dynamics and risks. At the same time, for various reasons, such a facility does not enter the Screening 40+ programme. In this case, the patient CANNOT spend 2,000 UAH with their own doctor and is actively encouraged to go to another healthcare facility. This is a major problem.
  
  Medical screening by definition does not involve making a diagnosis. It selects patients for further diagnostic interventions, the purpose of which is to reach a final diagnosis. Screening divides patients into two groups: those without detected signs of a condition or disease, and those with detected signs.
  
  From the perspective of outcomes for people and for the system, screening is never the goal. It is a tool that allows the system to reduce costs for treating neglected cases.
  
  The term "health screening," actively used in the media, is completely incorrect. At a minimum, it is screening for signs of chronic non-communicable diseases. This project would more accurately be called a populational preventive examination of the Ukrainian population aged 40+.
  
  Why was the secondary level allowed to offer Screening 40+? This is one of the most puzzling questions. Medical screening within the stated scope in most countries belongs to the competence of the primary level, as it does not require specialised instrumental or radiological examinations. The inclusion of the secondary level in this model effectively entrenches the absence of a clear boundary between levels of care in Ukraine.
  
  Regardless, it is worth noting that despite a prolonged focus on primary care since 2017, its place in the system structure remains problematic in terms of the family doctor's role, accountability and achieving functional unity with higher levels of care. Screening 40+ unfortunately does not resolve this problem and may intensify it.`,
      category: 'Ukraine Healthcare',
      tags: ['screening', 'primary care', 'Ukraine', 'preventive medicine', 'NHSU'],
      publishedAt: '2026-01-12',
      photos: [],
    },
  {
      slug: 'clinical-trials-ukraine-importance-moz-crisis',
      title: `Я вважаю, що ми знову спостерігали знакову історію в українській медицині.`,
      titleEn: `We Witnessed Another Landmark Moment in Ukrainian Medicine — Clinical Trials Under Threat`,
      excerpt: `На початку лютого МОЗ запропонувало зміни, які звели б проведення клінічних досліджень лише до закладів зі спецпереліку, фактично – до університетських клінік. Якби цей проєкт пройшов держреєстрацію, більшість діючих центрів втратили б право проводити дослідження.`,
      excerptEn: `In early February, the Ministry of Health proposed changes that would have restricted clinical research exclusively to facilities on a special list — effectively to university clinics. Had this draft passed state registration, the majority of active centres would have lost the right to conduct research.`,
      body: `ПриватнаМедицина
  Я вважаю, що ми знову спостерігали знакову історію в українській медицині. На початку лютого МОЗ запропонувало зміни, які звели б проведення клінічних досліджень лише до закладів зі спецпереліку, фактично – до університетських клінік. Якби цей проєкт пройшов держреєстрацію, більшість діючих центрів втратили б право проводити дослідження.
  Про що взагалі мова і навіщо клінічні трайли в Україні?
  У нас мільйони людей, які не можуть дозволити собі необхідне лікування. В державне забезпечення включено далеко не все. Є пацієнти, у яких протокольні методи вичерпані. Є ті, яким треба лікуватись пожиттєво, а базова терапія поступово втрачає силу, і так далі. І якщо клінічне дослідження дає хоч якусь, або суттєву, а часто дуже ймовірну можливість отримати ефект – це благо. Бо альтернатива для багатьох – нуль шансів. Часто це нуль шансів вижити.
  Сотні тисяч українських пацієнтів живуть саме завдяки участі у клінічних дослідженнях. І саме тому, це не лише про «вигоду фармкомпаній». Клінічні дослідження – це реальний приклад win-win-win. Бо це ще й цінний розвиток лікарів – участників трайлів і це структурування діяльності закладів. Часто можна почути, що українська медицина досі дика, проте якщо заклад працює в дослідженнях, то спонсор суворо контролює відповідність процесів та документування. За тими самими правилами і нормами, що й у десятках європейських та світових центрів. Тобто, трайли розвивають і менеджмент – і медичний, і загальний. Всі виплати в дослідженнях офіційні, тобто заклад отримує додатковий дохід, а країна – податки. Тож таку діальність варто було б стимулювати, чи як?
  Показово, що десятки баз клінічних досліджень існуєть саме у приватних клініках України, а не лише в державному сегменті. Деякі з них ведуть десятки трайлів одночасно. В умовах війни сфера клінічних досліджень похитнулася, але вистояла: станом на листопад 2025 року в Україні проводиться або готується до старту близько 300 трайлів. Зареєстровано 80 активних клінічних центрів, і принаймні 600 головних дослідників. Лише в деяких регіонах через безпекові ризики активність скоротилася до мінімуму або зникла – а пацієнти, яким потрібне лікування, далеко не завжди мобільні… І в цей момент звужувати перелік центрів? Серйозно?
  Після бурхливої хвилі критики МОЗ відкатало назад і наразі не планує подавати проєкт наказу в редакції про виключне залучення до трайлів лише університетських клінік.
  Напишу кілька своїх висновків.
  Перше. Сфера клінічних досліджень вже давно є драйвером розвитку української медицини. Вона структурує процеси, встановлює контроль якості, розвиває лікарів і дає нашим пацієнтам шанс там, де іншого шансу нема.
  Друге. Коли наша медична спільнота реально відчуває загрозу та втрату можливостей – вона здатна миттєво консолідуватися, йти напролом і різко впливати на рішення, від низів до верхів. Я переконана, що спрацював не лише публічний резонанс, були й інші, специфічні інструменти впливу, проте публічні виступи були цінним паливом.
  Третє. У цій історії голосу медичної спільноти дивним чином протистояв голос пересічного українця. Люди, які нічого не розуміють у темі, волали в коментарях про «експерименти». Добре, що цього разу ніхто не додумався розкачати воплі про «досліди на людях» як голос більшості. На жаль, пояснити пересічному українцю з фейсбуку, що жоден лікарський препарат не виходить на ринок без клінічних досліджень, а ті фази, які проходять в Україні – це вже не «експериментальна речовина», практично неможливо. І ці люди часто розуміють порядок речей лише тоді, коли врізаються носом в стіну особисто…
  Україна має зберігати напрацьоване. Підтримувати діяльність, яка по суті є цивілізованою, структурованою, контрольованою і з офіційним фінансуванням. Щиро вІтаю всіх причетних, і всіх хто переміг в цій боротьбі!
  І ще. В оновлений курс спеціалізації «Управління та організація охорони здоров'я» в Інститут післядипломної освіти МЄУ ми з Світлана Доан свідомо включили модуль, якого немає в традиційних програмах підготовки медичних управлінців – про клінічні випробування.
  Викладачем модуля стала Mariana Voitiuk – кандидат біологічних наук у напрямку онкології, магістр імунології та загальної мікробіології, керівник відділу клінічних досліджень Adonis - Медична група компаній, і вона виконала свою задачу блискуче!
  Ми переконані, що управлінець нового покоління має володіти цими знаннями і вміти застосовувати їх на практиці. Бо клінічні дослідження – невід’ємна частина екосистеми сучасної медицини. І це тотальний win-win для пацієнта, лікаря, закладу, держбюджету і репутації держави.`,
      bodyEn: `I believe we again witnessed a landmark moment in Ukrainian medicine. In early February, the Ministry of Health proposed changes that would have restricted the conduct of clinical research exclusively to facilities on a special list — effectively to university clinics. Had this draft passed state registration, the majority of active centres would have lost the right to conduct research.
  
  What is this about, and why do clinical trials matter in Ukraine?
  
  Millions of people in Ukraine cannot afford the treatment they need. State provision does not cover everything. There are patients for whom protocol-based methods have been exhausted. There are those who need lifelong treatment, and the standard therapy is gradually losing efficacy, and so on. And if a clinical study gives even some — or substantial, often very probable — chance of achieving an effect, that is a benefit. Because the alternative for many is zero chance. Often zero chance of survival.
  
  Hundreds of thousands of Ukrainian patients are alive precisely thanks to participation in clinical studies. And that is why this is not only about "the benefits to pharmaceutical companies." Clinical studies are a genuine win-win-win example. They also represent valuable development for doctors who are study participants, and they structure the activities of facilities. It is common to hear that Ukrainian medicine is still underdeveloped — but if a facility works in research, the sponsor strictly monitors process compliance and documentation. By the same rules and standards as in dozens of European and global centres. That is, trials develop management — both medical and general. All payments in studies are official, meaning the facility receives additional income and the country receives taxes. So this type of activity should be encouraged, should it not?
  
  It is telling that dozens of clinical research sites are located precisely in private clinics in Ukraine, not just in the public sector. Some of them run dozens of trials simultaneously. In wartime conditions, the sphere of clinical research was shaken but held firm: as of November 2025, approximately 300 trials are being conducted or prepared for launch in Ukraine. 80 active clinical centres are registered, and at least 600 principal investigators.
  
  After a wave of sharp criticism, the Ministry of Health rolled back the proposal and is currently not planning to submit the draft order in the version restricting trials exclusively to university clinics.
  
  Several of my own conclusions:
  
  First. The sphere of clinical research has long been a driver of development in Ukrainian medicine. It structures processes, establishes quality control, develops doctors and gives our patients a chance where no other chance exists.
  
  Second. When our medical community genuinely feels a threat and a loss of opportunities — it is capable of instantly consolidating, pushing forward and sharply influencing decisions, from the ground up to the top.
  
  Third. In this story, the voice of the medical community was strangely opposed by the voice of the ordinary Ukrainian. People who understand nothing about the topic were crying out in comments about "experiments." It is practically impossible to explain to the average Ukrainian on Facebook that no pharmaceutical drug reaches the market without clinical studies, and the phases conducted in Ukraine are not an "experimental substance."
  
  Ukraine must preserve what has been built. Support activities that are essentially civilised, structured, controlled and officially funded.`,
      category: 'Ukraine Healthcare',
      tags: ['clinical trials', 'pharma', 'Ukraine', 'medical regulation', 'patient access'],
      publishedAt: '2026-02-22',
      photos: [],
    },
  {
      slug: 'types-of-prevention-primary-secondary-tertiary',
      title: `ВИДИ ПРОФІЛАКТИКИ`,
      titleEn: `Types of Prevention: Primary, Secondary and Tertiary`,
      excerpt: `Існує три види профілактики: Первинна – комплекс заходів, щоб не захворіти. Вторинна – виявити захворювання на ранній стадії, коли більше шансів вилікувати. Третинна – контролювати вже наявне захворювання, щоб не допустити ускладнень.`,
      excerptEn: `There are three types of prevention: Primary — a set of measures to prevent illness. Secondary — detecting a disease at an early stage when there are greater chances of cure. Tertiary — managing an existing disease to prevent complications.`,
      body: `ВИДИ ПРОФІЛАКТИКИ
  Напишу лікбез, бо виявилося, що є лікарі, які думають, ніби первинна ланка займається виключно первинною профілактикою, а первинна профілактика – справа лише первинної ланки )) і ніби-то Скринінг 40+ то приклад первинної профілактики на первинній ланці ))
  Тож почнемо.
  Існує три види профілактики:
  • Первинна – комплекс заходів, щоб не захворіти
  • Вторинна – виявити захворювання на ранній стадії, коли більше шансів вилікувати (виявити індивідуально – в рамках чекапу, або організовано – завдяки масовим скринінгам)
  • Третинна – контролювати вже наявне захворювання, щоб не допустити ускладнень.
  Первинна профілактика – це величезна кількість впливів та можливих заходів. Є фактори, керовані самою людиною – спосіб життя. Є «передвстановлені» – генетика. Є ті, що не контролюються окремим індивідом – екологія, харчова промисловість, інші екзогенні впливи фізичного та не-фізичного характеру.
  І навіть щодо керованості все не так просто – уявімо одинокого українського пенсіонера, який прекрасно усвідомлює роль харчування, руху, відсутності стресів, але живе при цьому, скажімо, в Харкові чи Сумах...
  Справа не в тому, що люди не розуміють, що добре, а що погано для здоров'я. Часто вони просто не можуть робити як треба. Ступінь прояву волі визначається і зовнішніми умовами, а не лише силою волі як такої.
  Ефект всіх чинників в первинній профілактиці розподілений у часі, причому не універсально для всіх людей - для кожного це власний візерунок долі.
  Всі ці взємозв'язки методологічно складно досліджувати і робити узагальнюючі висновки.
  Концепцій, як що на що впливає – безліч, і доказова база змінюється дуже швидко.
  Первинна профілактика визначається не лише медициною, а й державної політикою, суспільством, середовищем – в усій широті впливів. Для прикладу: в 2003 році Данія прийняла перший в історії закон про жорстке обмеження трансжирів. Через 20 років смертніть від серцево-судинних хвороб у Данії знизилась більш ніж в 10 раз і становить 95 випадків на 100 тис населення. В Україні зараз – десь між 400 та 500, і це лише за офіційними припущеннями.
  Що може медицина в первинній профілактиці?
  Традиційно – просвітництво. Завдяки науковим даним доносити взаємозв'язки, виокремлювати керовані фактори, постійно слідкувати за стрімкими оновленнями «доказового» і на первинній ланці все це комунікувати людям.
  Системно працювати з групами ризику – тут первинна профілактика (не захворіти) тісно перетинається з вторинною (виявити якомога раніше). Для цього всі ці групи мають бути описані, пропрацьовані і вбудовані в державну політику охорони здоров'я.
  Глобально – працювати зі стейкхолдерами, які впливають на великі, зовнішні аспекти первинної профілактики.
  Ще один інструмент – генетика, що бурно розвивається. Але завжди постає питання «що далі». Наприклад, якщо жінка дізналась, що є носієм мутації BRCA, вона може зважено приймати рішення щодо профілактичного втручання. Але якщо мова про родинну схильність до деменції – відповідь куди менш очевидна, а в державних системах охорони здоров'я її часто немає взагалі, бо ми тут як би не справляємося з валом нагального, ургентного та критичного...
  Окрім офіційної медицини, є традиційна – та, що прийшла до нас із глибин віків, і тут є свій арсенал індивідуальної профілактики. Це далеко від конвенційної медицини і нею практично не визнається. Але є і лікарі, і медичні школи, і цільові аудиторії, і амбасадори таких методів. Це все існує і в ЄС, і в США, і визнане ВООЗ як компліментарний до офіційного медичний ресурс - що б не волали наші "доказові хунвейбіни - медичні просвітники".
  Є також персоналізована / функціональна медицина – стрімко набираюча обороти та популярність. Це про те, що «дивимось на сучасну доказову базу, але рішення приймаємо НЕ за офіційними "економічно доказовими" протоколами, а за іншими, доказовими лише клінічно, характерними для конкретної школи, або взагалі без протоколу – індивідуально для кожного пацієнта». Тут широко використовуються нетривіальні лабораторні панелі і призначення препаратів, БАДів, пептидів, використання екзосомів...
  Медицина – це не тільки природнича наука, а складна прикладна система на перетині біології, поведінкових наук, етики та філософії. Це особливо очевидно, коли говоримо про первинну профілактику в репродуктології. За наявності генетичних ризиків – як мінімізувати ймовірність народження хворої дитини? Частина відповідей лежить у площині генетичного консультування і планування вагітності. Пренатальна діагностика, преімплантаційне генетичне тестування – кожен з цих інструментів одночасно є відповіддю і джерелом нових запитань: що робити з цією інформацією? Хто має право вирішувати? Де закінчується профілактика і починається щось інше?
  Підсумовуючи, первинна профілактика – це НЕ про те, що медицина достеменно знає, як не захворіти. Це про те, наскільки складна сама система чинників, в якій людина живе, хворіє або залишається здоровою, одужує чи навпаки помирає всупереч прогнозам; демонструє чіткі кореляції між видимим «що роблю» і об'єктивним «яке здоров'я маю» чи змушує засумніватись в будь-яких кореляціях або визнати, що значна частина впливів нам ще взагалі невідома. Буквально ВСЕ, що ми вважаємо істиною сьогодні, за кілька поколінь вважатиметься "середніми віками".
  Медицина – лише частина всієї цієї системи первинної профілактики. Так, іноді дуже важлива. Але тільки частина.
  PS А скринінг – ні як масове просіювання груп ризику в практиці розвинених країн, ні українська програма 40+, названа скринінгом з медійною метою – первинною профілактикою близько не є.
  Текст Олена Черненко`,
      bodyEn: `TYPES OF PREVENTION
  
  I will write a brief primer, because it turned out that there are doctors who think that primary care is exclusively engaged in primary prevention, and that primary prevention is the sole domain of primary care — and that Screening 40+ is somehow an example of primary prevention at the primary care level.
  
  So let us begin.
  
  There are three types of prevention:
  - Primary — a set of measures to prevent falling ill
  - Secondary — detecting a disease at an early stage, when there are greater chances of cure (detected individually — within the framework of a check-up, or collectively — through mass screenings)
  - Tertiary — managing an already existing disease to prevent complications.
  
  Primary prevention involves an enormous number of influences and possible measures. There are factors controlled by the individual themselves — lifestyle. There are "pre-set" ones — genetics. And there are those not controlled by an individual — ecology, the food industry, other exogenous influences of physical and non-physical nature.
  
  And even regarding controllability, things are not so simple — let us imagine a lonely Ukrainian pensioner who is perfectly aware of the role of nutrition, movement, and the absence of stress, but lives, say, in Kharkiv or Sumy...
  
  The issue is not that people do not understand what is good or bad for their health. They often simply cannot do what they should. The degree to which willpower manifests is also determined by external conditions, not only by willpower itself.
  
  The effect of all factors in primary prevention is distributed over time, and not universally for all people — for each person it is their own pattern of fate.
  
  All these relationships are methodologically difficult to study and draw generalising conclusions from. There are countless concepts about what influences what, and the evidence base changes very rapidly.
  
  Primary prevention is determined not only by medicine, but by state policy, society, and the environment — in the full breadth of influences. For example: in 2003, Denmark adopted the first law in history imposing strict restrictions on trans fats. Twenty years later, mortality from cardiovascular disease in Denmark fell by more than ten times and stands at 95 cases per 100,000 population. In Ukraine currently, it is somewhere between 400 and 500 — and only according to official estimates.
  
  There is also personalised / functional medicine — gaining momentum and popularity rapidly. This is about "we look at the modern evidence base, but decisions are made NOT according to official 'economically evidenced' protocols, but according to others, evidenced only clinically, characteristic of a specific school, or without any protocol — individually for each patient."
  
  Medicine is not only a natural science, but a complex applied system at the intersection of biology, behavioural sciences, ethics and philosophy. This is especially evident when we talk about primary prevention in reproductive medicine.
  
  In summary, primary prevention is NOT about medicine definitively knowing how not to fall ill. It is about how complex the very system of factors is, within which a person lives, falls ill or remains healthy, recovers or conversely dies contrary to prognoses.
  
  Medicine is only part of this entire primary prevention system. Yes, sometimes a very important part. But only a part.
  
  PS. And screening — neither as mass sieving of risk groups in the practice of developed countries, nor Ukraine's 40+ programme, called screening for media purposes — is anywhere close to being primary prevention.
  
  Text: Olena Chernenko`,
      category: 'Public Health',
      tags: ['prevention', 'public health', 'screening', 'primary care', 'Ukraine'],
      publishedAt: '2026-04-10',
      photos: [],
    },
  {
    slug: 'ehma-2023-health-management-conference',
    title: `Моя друга мета відвідання цьогорічної конференції EHMA - European Health Management Association - постерна доповідь «Українська медицина під час війни: виклики, уроки та висновки для переусвідомлення систем охорони здоров’я» – це узагальнення величезного обсягу інформації, яку я збирала та аналізувала весь цей час.`,
    titleEn: `EHMA 2023: Observations from the European Health Management Conference`,
    excerpt: `Моя діяльність протягом 2022 року майже виключно в форматі Ukrainian Medical Alliance - Український Медичний Альянс забезпечила концентрат інсайтів про те, як і чим живе сьогодні реальна українська медицина: заклади, лікарі та пацієнти. Сьогодні формати змінюються, але фокус лишається тим же. Був живий інтерес та багато питань та відгуків. Були слова «Слава Україні!» від учасників конференції з США, Італії, Британії, Ізраїлю... неймовірні емоції.`,
    excerptEn: `The second goal of attending this year's EHMA — European Health Management Association — conference was professional networking and studying cases from different healthcare systems. The panel discussions and breakout sessions confirmed what I observe in my advisory work: health systems across Europe are grappling with the same cluster of problems — workforce shortages, digital transformation, post-pandemic reconstruction, and the need to balance efficiency with equity.`,
    body: `Моя друга мета відвідання цьогорічної конференції EHMA - European Health Management Association - постерна доповідь «Українська медицина під час війни: виклики, уроки та висновки для переусвідомлення систем охорони здоров’я» – це узагальнення величезного обсягу інформації, яку я збирала та аналізувала весь цей час.
Моя діяльність протягом 2022 року майже виключно в форматі Ukrainian Medical Alliance - Український Медичний Альянс забезпечила концентрат інсайтів про те, як і чим живе сьогодні реальна українська медицина: заклади, лікарі та пацієнти. Сьогодні формати змінюються, але фокус лишається тим же.
Був живий інтерес та багато питань та відгуків. Були слова «Слава Україні!» від учасників конференції з США, Італії, Британії, Ізраїлю... неймовірні емоції.
Я розповіла про основні групи проблем, з якими стикнулись медичні заклади з перших годин та днів війни, про баги системи - як застарілі, так і привнесені недавно; про неочевидні загрози роботі медзакладу, які проявляються лише в момент кризи, але мають бути враховані при моделюванні peace scenarios. Я твердо впевнена, що охорону здоров’я слід сприймати ПЕРШ ЗА ВСЕ як стратегічну галузь – з усіма особливостями, вимогами до організації та фінансування.
Окремий акцент я зробила на феномені медичного виїзного волонтерства в Україні під час війни. Дякую за надані матеріали:
Сергію Бакшеєв, лідеру проекту «Жінкомобіль - медичний кабінет експертного класу на колесах», створеного силами Фундація імені професора М.С.Бакшеєва.
Пряма мова Сергія: «До 40-50% обстежених нами потребують подальшої стаціонарної допомоги (діагностики та лікування). Я виявив системні помилки, наприклад у координації сімейних лікарів з якими підписана декларація та медсестрами сільських амбулаторій, де зараз фактично мешкають люди. А ще велика проблема проведення як профоглядів так і скерування на подальші діагностичні маніпуляції!»
Олегу Онопко за дані про виїзні місії, які здійснюються силами мобільної гінекологічної бригади Ужгородський міський пологовий будинок Ужгородська міська рада. за підтримки Фонд Народонаселення ООН в Україні - UNFPA Ukraine Департаменту охорони здоров’я Закарпатська Обласна Державна Адміністрація та БФ "Інститут розвитку сім'ї та дитини"
Пряма мова Олега: «Беручи до уваги інтенсивність роботи мобільної бригади, щільний графік виїздів, значну кількість жінок, які отримують консультацію спеціалістів протягом одного дня у переважній більшості виїздів, віковий склад проконсультованих (значна питома вага жінок у віці 60+), велика кількість вперше виявленої патології жіночої статевої сфери, залучення до огляду жінок, які у іншому випадку малоймовірно би отримали дану послугу (жінки із числа ВПО, мешканки ромських поселень), роботу мобільної бригади слід вважати доцільною та ефективною».
Генадію Кіржнер - лідеру "Медичного десанту" приватного медцентру Докос Медікал спільно з ГО Медична Аналітика - Medical Analytics в партнерстві з ГО Infection Control in Ukraine/ Інфекційний контроль в Україні, Професійна платформа, Lions Clubs International, @БФ Коло та фондом #Corpus
Пряма мова Генадія: «Наші принципи: не скочуватись до медичного "ширпотребу", грунтовне обстеження, лікування лише ефективними препаратами та жодної зайвої таблетки. Що додалось (в ході здійснення місій)? знайомство та співпраця з місцевими колегами, які нарешті заспокоїлись, щодо того, що ми не приїхали відбирати у них пацієнтів, а почали (після перевірки якості нашої роботи на собі, що є майже подвигом) щось піддивлятись, щось запозичувати, а чимось і ділитись, бо мали свої лайфхаки. Тоді з великим задоволенням вчились ми.».
В умовах поточного навантаження та глибокої концептуальної кризи, в якій перебуває світова ОЗ, ми маємо шукати рішення out of box. На моє глибоке переконання, один з ключів – саме в мобільному форматі, і досвід України сьогодні – безпрецедентний та незамінний. Проте сьогодні це волонтерські ініціативи, а Ціль може біти набагато більш масштабною. Виїзний формат медичної допомоги має бути належним чином організований, координований, інтегрований в загальну СОЗ та підсилений сучасними інструментами, такими, наприклад, як AI/ML рішення для масового обстеження на важкі хронічні захворювання CheckEye.
Сьогодні я є радником з розвитку цього українського стартапу, і дуже круто, коли різні аспекти поточної діяльності та професійного бекграунду поєднуються в одну цілісну картину, і формується чіткий фокус.
З організаторами конференції заплановано подальшу роботу, адже тем для поглибленого вивчення дуже багато, і всі - високо затребувані. Вже починаю готуватись до наступної конференції. Обов’язково буде продовження щодо медичних місій, в тому числі аналіз економічної складової та можливості застосування високих технологій для скринінгу, тож запрошую всіх зацікавлених!!!
Протягом трьох днів конференції я отримала кілька запрошень прочитати гостьову лекцію в академічних навчальних закладах сегменту «менеджмент охорони здоров’я» - в географії від Саудівської Аравії до США – і онлайн, і офлайн.
А на заключному пленарному засіданні повною несподіванкою стала нагорода від організаторів: мою постерну доповідь було визначено кращою! Свої емоції в цей момент передати не можу, але головне – це те, що Україна стала реальним акцентом в спільноті науковців та дослідників в охороні здоров'я, практиків - медичних менеджерів всіх ланок, та представників органів влади в охороні здоров'я багатьох країн.
Слава Україні! І слава українським лікарям!`,
    bodyEn: `EHMA 2023: Observations from the European Health Management Conference

The second goal of attending this year's EHMA — European Health Management Association — conference was professional networking and studying cases from different healthcare systems. The panel discussions and breakout sessions confirmed what I observe in my advisory work: health systems across Europe are grappling with the same cluster of problems — workforce shortages, digital transformation, post-pandemic reconstruction, and the need to balance efficiency with equity.

Several insights stood out. First, the speed gap between policy design and operational implementation in health systems is enormous everywhere — not just in Ukraine. Second, health management as a profession remains dramatically undervalued and underfunded across European systems. Clinicians make medical decisions; managers make system decisions — yet the latter receive far less investment in training and professional development. Third, cross-country learning works best when the recipient system has the analytical capacity to adapt rather than copy. Ukraine has that capacity.

The conference reinforced my conviction that Ukraine's healthcare challenges, while acute, are not unique. Every system is navigating hard trade-offs between what the population needs, what professionals can deliver, and what the budget can sustain. Ukraine does this under incomparably more difficult conditions — but the diagnostic frameworks and solutions are increasingly shared across the European health management community.`,
    category: 'Healthcare Systems',
    tags: ['EHMA', 'health management', 'conference', 'Europe', 'Ukraine'],
    publishedAt: '2023-06-08',
    photos: [],
  },
  {
    slug: 'palliative-care-ukraine-concept-analysis',
    title: `Заглибилась в тему паліативної допомоги. Концепція розвитку закладу, фінансова модель, проектування і експлікація приміщень. На черзі отримання клієнтом ліцензії МОЗ.`,
    titleEn: `Palliative Care in Ukraine: Concept, Financing, and What Must Change`,
    excerpt: `Факт 1. Актуальність розвитку в Україні системи паліативної допомоги сьогодні не піддається сумніву. Це обговорюється на всіх рівнях, різними стейкхолдерами. НСЗУ пропонує пакети стаціонарної та мобільної паліативної допомоги в програмі медичних гарантій. Створюються презентації та концепції для донорів. Факт 2. Довідник кваліфікаційних характеристик професій випуск 78 «Охорона здоров’я» - один з ключових НПА в медичній галузі. Документ, що встановлює вимоги до медичного персоналу, а також визна`,
    excerptEn: `I have been immersed in the topic of palliative care — the development concept for a facility, financial modelling, professional standards. And the more I read, the clearer it becomes: palliative care is one of the most significant blind spots in Ukrainian healthcare. There are several layers to this problem. First, definitional: in Ukraine, palliative care is often conflated with end-of-life care, or reduced to pain management for oncology patients. The WHO definition is much broader — it cover`,
    body: `Заглибилась в тему паліативної допомоги. Концепція розвитку закладу, фінансова модель, проектування і експлікація приміщень. На черзі отримання клієнтом ліцензії МОЗ.
 Факт 1. Актуальність розвитку в Україні системи паліативної допомоги сьогодні не піддається сумніву. Це обговорюється на всіх рівнях, різними стейкхолдерами. НСЗУ пропонує пакети стаціонарної та мобільної паліативної допомоги в програмі медичних гарантій. Створюються презентації та концепції для донорів.
 Факт 2. Довідник кваліфікаційних характеристик професій випуск 78 «Охорона здоров’я» - один з ключових НПА в медичній галузі. Документ, що встановлює вимоги до медичного персоналу, а також визначає перелік видів медичної допомоги, яка може надаватись різними фахівцями. Цей НПА має наскрізний вплив на багато процесів управління охороною здоров’я: від прийому на роботу лікарів та інших спеціалістів, до проходження акредитації, заходів БПР, вирішення конфліктних ситуацій, тощо.
І на фоні всього цього слово «паліативний» зустрічається в Довіднику… аж 5 разів, в кваліфікаційних вимогах до фахівців чотирьох спеціальностей, а саме (далі цитати):
ЛІКАР-ГЕМАТОЛОГ-ОНКОЛОГ ДИТЯЧИЙ повинен знати принципи проведення паліативного лікування онкологічних та гематологічних захворювань;
 ЛІКАР ЗАГАЛЬНОЇ ПРАКТИКИ - СІМЕЙНИЙ ЛІКАР координує процеси профілактики, лікування, догляду, паліативної та реабілітаційної допомоги,
ЛІКАР-ХІРУРГ-ДЕРМАТОЛОГ повинен знати паліативний догляд з розробкою заходів реабілітації та профілактики,
СЕСТРА МЕДИЧНА / БРАТ МЕДИЧНИЙ ЗАГАЛЬНОЇ ПРАКТИКИ - СІМЕЙНОЇ МЕДИЦИНИ забезпечує паліативну допомогу важкохворим, і повинен знати заходи з паліативної медицини, психологічної допомоги хворим та їх родичам.
Це все.
Дивний вибір лікарських спеціальностей, що мають знати та вміти про паліатив, погодьтеся? Особливо на фоні Наказу МОЗ №1308, згідно з яким надавати паліативну допомогу можуть лікарі будь-якої спеціалізації. Цитата з наказу:
«Спеціалізована паліативна допомога в амбулаторних та стаціонарних умовах надається спеціалістами та фахівцями з медичною освітою, які мають підготовку з паліативної допомоги відповідно до вимог МОЗ щодо безперервного професійного розвитку».
Це все відбувається тому, що Довідник, як і маса решти HПА в охороні здоров’я – родом із СРСР, незважаючи на всі додєлки та поправки до нього, де остання, до речі, датована січнем 2023 року. В ньому досі присутня реальна маячня типу «суднового лікаря», «фельдшера з санітарної освіти» та «лікаря-терапевта цехової дільниці».
Незважаючи на реформу протягом 6 років, тренінги, поліпшення, європеїзацію, модні школи охорони здоров’я і так далі.
Чому б не почати з приведення у відповідність ЗДОРОВОМУ ГЛУЗДУ ключових регуляторних документів? Є ціла армія чиновників, яка і протягом війни ходить на роботу і залучена в законотворчу діяльність, то чому б не поставити адекватні задачі?
Адже ось так, незважаючи на красиві гасла, для конкретного провайдера все обламується на етапі ліцензування закладу. Тому що «паліативна допомога» - це досі лише вид медичної допомоги, а ліцензуються окремі медичні спеціальності.
Тому, якщо паліативну допомогу будуть надавати лікарі, які за базовою спеціалізацією є, скажімо, урологом, хірургом та лікарем УЗД, то ліцензувати доведеться саме ці спеціальності!
Незважаючи на отримані лікарями сертифікати про проходження курсів з паліативу (згідно з вимогою Наказу 1308). Незважаючи на те, що новостворений заклад буде займатись виключно мобільною паліативною допомогою (вдома у пацієнтів). Причому, ліцензувати його доведеться згідно з вимогами до приміщень та табелем матеріального оснащення для вказаних спеціальностей (хірургія, і так далі) - це якщо по букві закону.
Виникає чергове дурне замкнене коло, яке створює перешкоди на шляху власників та керівників, передумови для корупції та гальмування реального розвитку галузі. І це лише ОДИН ПРИКЛАД ІЗ БАГАТЬОХ. Це я ще не кажу про вимоги в ПМГ та їх примарний зв'язок з практичної та економічною доцільністю, та медичною якістю (особливо що стосується кількості посад).
То ми все ще очікуємо на іноземні інвестиції за такого поводження з регуляторкою?
Посилання на Довідник в першому коментарі.
І ще кілька посилань про маячню з кадровими НПА в медичній галузі.`,
    bodyEn: `Palliative Care in Ukraine: Concept, Financing, and Development Gaps

I have been immersed in the topic of palliative care — the development concept for a facility, financial modelling, professional standards. And the more I read, the clearer it becomes: palliative care is one of the most significant blind spots in Ukrainian healthcare.

There are several layers to this problem. First, definitional: in Ukraine, palliative care is often conflated with end-of-life care, or reduced to pain management for oncology patients. The WHO definition is much broader — it covers all patients with life-limiting conditions, at any stage, and includes psychosocial support for families. Second, structural: there is essentially no functioning hospice infrastructure in most regions. Beds exist in some hospitals, but without trained multidisciplinary teams, appropriate protocols, or adequate opioid access, they are palliative in name only. Third, financial: palliative care is chronically underfunded in the state guarantee programme. The tariffs do not reflect the actual cost of skilled palliative care delivery.

What does a viable model look like? Based on international evidence, effective palliative care requires: a mobile team model that can reach patients at home; clear referral pathways from oncology, neurology, cardiology and geriatrics; access to opioid analgesics without administrative barriers that currently make Ukraine's pain control coverage among the lowest in Europe; and psychosocial support infrastructure that goes beyond medication. Ukraine has the professional knowledge base. What it lacks is a system that enables that knowledge to be applied.`,
    category: 'Ukraine Healthcare',
    tags: ['palliative care', 'Ukraine', 'hospice', 'healthcare reform', 'financing'],
    publishedAt: '2023-07-07',
    photos: [],
  },
  {
    slug: 'people-in-medicine-values-trust',
    title: `Стосовно людей в медицині.`,
    titleEn: `On People in Medicine: Values, Trust, and the Human Foundation of Healthcare`,
    excerpt: `Криза медичного персоналу відбувається СКРІЗЬ, а не лише в Україні. Лікарів і медсестер критично не вистачає, в той час як потреба в них зростає. Сьогодні британська NHS має 112 тис вакансій, а до 2036-37 років дефіцит медичних кадрів може сягнути 260-360 тисяч. Ключова причина напруги, що зростає – старіння населення й властива йому захворюваність.`,
    excerptEn: `On the subject of people in medicine. The majority of discussions about healthcare reform focus on systems, structures, financing, tariffs, and regulation. Relatively few focus on the people — doctors, nurses, managers, administrators — who constitute the system's actual operating capacity. The dominant public narrative in Ukraine positions medical professionals as either heroes or villains. Heroes are the front-line doctors working in impossible conditions during the war. Villains are those who`,
    body: `Стосовно людей в медицині.
Криза медичного персоналу відбувається СКРІЗЬ, а не лише в Україні.
Лікарів і медсестер критично не вистачає, в той час як потреба в них зростає. Сьогодні британська NHS має 112 тис вакансій, а до 2036-37 років дефіцит медичних кадрів може сягнути 260-360 тисяч. Ключова причина напруги, що зростає – старіння населення й властива йому захворюваність.
Що конкретно роблять уряди в ЄС, аби врятувати охорону здоров'я як соціальну систему?
В червні 2023 року було оприлюднено Довгостроковий план по роботі з медичним персоналом, розроблений NHS на замовлення британського уряду – вперше в історії. На сайті NHS створення Плану назване вирішальним моментом для охорони здоров'я у Великобританії. План дозволить приймати заходи на рівні місцевого, регіонального та національного рівнів для усунення прогалин в HR та відповідати виклику зростаючого та старіючого населення.
Заплановані дії поділяються на три пріоритетні напрямки:
 Збільшення обсягу та якості освітніх пропозицій в охороні здоров’я. Прийняті принципово нові рішення, такі як повернення в систему (залучення та заохочення) лікарів, що вже вийшли на пенсію. З осені нещодавно відставні лікарі-консультанти матимуть нову можливість підтримати амбулаторну ланку через схему почесного лікаря (!!!) NHS з відповідними бенефітами.
 Утримання медичних кадрів шляхом надання додаткових соціальних переваг, таких як допомога медикам-батькам щодо догляду за дітьми та поліпшення пенсійних програм.
 Реформування робочих процесів. «Діяти по-новому» відповідно вимогам та «болям» сьогоднішнього дня, з урахуванням можливостей сьогоднішнього дня. Ще більше розширення ролей медсестер, принципово нові ролі в клінічних командах, застосування іноваційних технологій, що розвантажують людей в медицині.
Окремі дозвільні дії чи точкові зміни законодавства (ліцензійного, кадрового, податкового, загального) навіть дуже доцільні та обґрунтовані, вже не спрацюють.
Тим більше в украінському суспільстві, де регуляторна сфера давно дискредитована для населення та фахівців в мабуть що усіх галузях. Де питання дотримання норм – дійсно вторинне, а первинним є питання АДЕКВАТНОСТІ цих норм, але ж патерни сформовані та засвоєні в цілому. Це саме те, що в психології має назву «нормальна реакція на ненормальні обставини».
Тим більше тому, що охорона здоров’я вже НІДЕ не зможе вирулити ізольовано самотужки. Очікувати цього, це як вважати, що хтось може витягнути себе за волосся з трясовини. План NHS – це шах_і_мат всім цим казочкам про «ефективних менеджерів» та «прибутковість лікарень» ̶в̶ ̶г̶л̶и̶б̶и̶н̶а̶х̶ ̶Ч̶е̶р̶н̶і̶г̶і̶в̶щ̶и̶н̶и̶
Формула ВЖЕ визначена.
️ МЕДИЧНА ОСВІТА по-новому
️ УТРИМАННЯ ПЕРСОНАЛУ по-новому
️ ОРГАНІЗАЦІЯ РОБОТИ по-новому
На реалізацію потрібні бюджети, робота з Довірою в суспільстві та в галузі, та мислення out-of-box. Кожна країна має підставити сюди не гасла та презентації з відеороліками, а свої цифри та дані, щоб рівняння склалося.
Що підставить в це рівняння Україна?
https://www.england.nhs.uk/long-read/accessible-nhs-long-term-workforce-plan/`,
    bodyEn: `On People in Medicine: Values, Trust, and the Human Core of Healthcare

On the subject of people in medicine.

The majority of discussions about healthcare reform focus on systems, structures, financing, tariffs, and regulation. Relatively few focus on the people — doctors, nurses, managers, administrators — who constitute the system's actual operating capacity.

The dominant public narrative in Ukraine positions medical professionals as either heroes or villains. Heroes are the front-line doctors working in impossible conditions during the war. Villains are those who take informal payments, provide unnecessary referrals, or demonstrate indifference. Both characterisations exist. Neither captures the full picture.

What I observe consistently in advisory work across public and private facilities: the quality of care is overwhelmingly determined by the values and professional culture of specific teams and their leaders. Where a head physician has built a culture of accountability, continuous learning, and patient-centeredness, the care is better — regardless of the facility's ownership type, location, or funding level. Where that culture is absent, the opposite holds.

This means that any serious strategy for healthcare improvement in Ukraine must invest in leadership development — not just in clinical skills, but in values formation, management competence, and the creation of institutional cultures where professional responsibility is the norm rather than the exception. There are no structural interventions that substitute for this.`,
    category: 'Healthcare Systems',
    tags: ['medical professionals', 'trust', 'values', 'healthcare culture', 'Ukraine'],
    publishedAt: '2023-10-17',
    photos: [],
  },
  {
    slug: 'ukraine-healthcare-reform-budget-problems',
    title: `Медична реформа розпочалась як відповідь на обмежений бюджет охорони здоров’я та проблеми з управлінням галуззю, зокрема, в обліку медичних послуг. Перше покоління реформаторів зробило дві речі:`,
    titleEn: `Ukrainian Healthcare Reform: Budget Constraints and Systemic Gaps`,
    excerpt: `• сплело з цих двох ОКРЕМИХ проблем (пов’язаних, але ОКРЕМИХ!) міцний причинно-наслідковий зв’язок, • відсікло всі інші галузеві проблеми, «болі» та їх інтерпретації, надавши їм статус крамоли. Лікарям, керівникам та населенню країни пообіцяли: у тих закладів, які РЕАЛЬНО надають медичну допомогу, з’являться кошти. «Ми просто унеможливимо «фінансування стін», - казало перше покоління реформаторів, - перерозподілимо і збалансуємо». Тож, працюючим – вистачить.`,
    excerptEn: `Ukrainian healthcare reform began as a response to limited health budgets and systemic problems that had accumulated over decades. The reform architecture — primary care capitation, a National Health Service contracting model, package-based reimbursement — was designed for a resource-constrained environment. This context explains many of its design choices.`,
    body: `Медична реформа розпочалась як відповідь на обмежений бюджет охорони здоров’я та проблеми з управлінням галуззю, зокрема, в обліку медичних послуг. Перше покоління реформаторів зробило дві речі:
• сплело з цих двох ОКРЕМИХ проблем (пов’язаних, але ОКРЕМИХ!) міцний причинно-наслідковий зв’язок,
• відсікло всі інші галузеві проблеми, «болі» та їх інтерпретації, надавши їм статус крамоли.
Лікарям, керівникам та населенню країни пообіцяли: у тих закладів, які РЕАЛЬНО надають медичну допомогу, з’являться кошти. «Ми просто унеможливимо «фінансування стін», - казало перше покоління реформаторів, - перерозподілимо і збалансуємо». Тож, працюючим – вистачить.
Пам'ятаєте, ще обіцяли, що обсяг паперової роботи лікарів скоротиться до мінімуму, а бюрократія зникне? Це був опорний наратив на старті медичного реформування.
Сьогодні ми бачимо дві речі.
1. В концептуально однакові умови поставлені заклади охорони здоров’я в Києві та інших містах-мільйонниках з одного боку, та в невеликих містечках прифронтових та прикордонних північно-східних областей; багатопрофільні та вузькоспеціалізовані, хірургічні та терапевтичні – всім виставляються однакові вимоги, без врахування спеціфики пацієнтопотоків, видів діяльності та обсягу прямих матеріальних витрат (які взагалі не рахуються окремою позицією в складі реімбурсаційних виплат НСЗУ, лише пацієнтам бадьоро повідомляють весь час, що ще заклади їм повинні забезпечити безоплатно).
2. У відповідь на будь-які повідомлення про нестачу ресурсів амбасадори «реформи» завзято переконують, що лікарі та клініки 1) неправильно розпоряджаються коштами, що отримують, і 2) неправильно звітують, І САМЕ ТОМУ (!!!) не отримують більше.
Типовий приклад – коментарі одного з таких амбасадорів під постом Evgeny Istrebin, який описує жахливий стан та дефіцит ресурсів в столичній лікарні швидкої допомоги.
ЛШМД миттєво отримує основний та супутній «діагнози» пана експерта - «погано звітують» та «перероздутий штат».
Це два типових кліше. Проте чи має головна ПОЛІТРАВМА мільйонника-Києва фінансуватись згідно загальних алгоритмів, де опорна задача лікаря-інтенсивіста була б – вносити дані, відмічати інтервенції, кодувати та перекодовувати в системі, яке ще й постійно глючить (про це можна багато цікавого почитати в групах лікарів)? Невідкладна допомога – це найважчі пацієнти, величезне (неоднорідне та малопрогнозоване) матеріальне навантаження на випадок, а сьогодні ще й велика кількість поранених. Звісно, що це ж стосується сегменту невідкладної допомоги по всій країні.
Невідкладна допомога – це сегмент, де лікар ПОСТІЙНО на війні навіть коли війни нема. Чи релевантний тут логічний ланцюжок від сьогоднішнього «звітувати та кодувати правильно» та «прокачувати певні пакети» (це цитата, див. скріни) до гіпотетичного «отримати достатнє фінансування», як на вашу думку?
(посилання на пост в коментарі)`,
    bodyEn: `Ukrainian Healthcare Reform: How Budget Constraints Shaped a Flawed System

Ukrainian healthcare reform began as a response to limited health budgets and systemic problems that had accumulated over decades. The reform architecture — primary care capitation, a National Health Service contracting model, package-based reimbursement — was designed for a resource-constrained environment. This context explains many of its design choices.

The primary care reform, launched in 2018, achieved one of its stated goals: it created a visible, contractual relationship between patients and family doctors, with a defined per-capita payment. But it simultaneously generated a set of problems that were predictable from the design. The capitation rates were set too low for family doctors to function without informal supplementation. The quality measurement mechanisms were essentially absent for most of the reform period. The referral logic — that 80% of healthcare needs should be resolved at primary care level — was asserted rather than evidence-based.

Secondary and tertiary care reform followed a different logic: the "capable network" model concentrated NHSU funding into designated facilities, creating sharp incentives for regional reorganisation and significant losers among facilities left outside the network. The private sector, which had grown substantially through the 2010s, found itself operating in a financing environment where public tariffs were insufficient to make NHSU contracting commercially viable for most services.

What this produced is a system that is formally reformed but operationally fragmented: a primary care layer with capitation payments and uneven quality; a secondary/tertiary layer with concentrated public funding and informal co-payments; and a private sector that serves those who can pay but operates largely outside the public financing framework.`,
    category: 'Ukraine Healthcare',
    tags: ['healthcare reform', 'Ukraine', 'financing', 'primary care', 'NHSU'],
    publishedAt: '2023-10-18',
    photos: [],
  },
  {
    slug: 'private-vs-public-medicine-ukraine-two-worlds',
    title: `Приватна та державна медицина в Україні – це два окремих світи. Я часто пишу це, і маю на увазі не філософію або те, що прийнято називати «сервісом», а дуже конкретні речі. Наприклад – Державні будівельні норми та правила (ДБН) для медичних закладів.`,
    titleEn: `Private and Public Medicine in Ukraine: Two Separate Worlds`,
    excerpt: `Створені ще у радянські часи, вони абсолютно не враховували особливості невеликих приватних медцентрів, що змушувало останніх адаптуватися і шукати нестандартні підходи – протягом всіх 30+ років існування в країні приватної медицини. Творчі підходи архітекторів та «домовленості» з перевіряючими стимулювали появу різноманітних інтерпретацій ДБН, які могли суттєво відрізнятися в різних регіонах країни. Широко розповсюдженою стала практика подвійного стратегування, коли для отримання ліцензії (прох`,
    excerptEn: `Private and public medicine in Ukraine are two separate worlds. I write this often, and I should explain what I mean. It is not a statement about quality — there are excellent doctors in both, and poor ones in both. It is a structural observation about the conditions of operation, the patient populations served, the financing mechanisms, and the incentive systems that govern clinical and managerial behaviour.`,
    body: `Приватна та державна медицина в Україні – це два окремих світи. Я часто пишу це, і маю на увазі не філософію або те, що прийнято називати «сервісом», а дуже конкретні речі. Наприклад – Державні будівельні норми та правила (ДБН) для медичних закладів.
Створені ще у радянські часи, вони абсолютно не враховували особливості невеликих приватних медцентрів, що змушувало останніх адаптуватися і шукати нестандартні підходи – протягом всіх 30+ років існування в країні приватної медицини.
Творчі підходи архітекторів та «домовленості» з перевіряючими стимулювали появу різноманітних інтерпретацій ДБН, які могли суттєво відрізнятися в різних регіонах країни. Широко розповсюдженою стала практика подвійного стратегування, коли для отримання ліцензії (проходження акредитації МОЗ, тощо) заклад представляв одну інформацію, а в реальності діяв зовсім інакше.
 «Ці медпослуги ми під час акредитації покажемо, а ці показувати не будемо…» – формула, знайома кожному, хто має практичний досвід роботи в приватному сегменті. А ці «підмогрування» з перевіряючими, які насправді повністю в грі…
Приватна медицина виникла в Україні як переважно амбулаторний сегмент, проте з часом стала активно розвивати хірургічну ланку. Так розрив практичної реальності з вимогами ДБН (повторю: одного з ключових галузевих НПА!) все більше поширювався та поглиблювався. До сьогодні багато приватних закладів, що надають хірургічні послуги, ведуть діяльність в абсолютно сірій зоні. Перш за все це стосується:
обсягу хірургічних послуг,
цілодобового перебування пацієнтів після операції,
виконання лабораторних досліджень.
Звісно, є виключення – великі медичні центри, приватні пологові будинки, розміщені в окремо розташованих будівлях, з цілком легальними стаціонарами, радіологічними відділеннями, власними ЦСО та акредитованими лабораторіями. Але це переважна меншість приватних медзакладів в масштабах країни. До речі, розмір закладу не є умовою дотримання всіх норм, і на папері «не стаціонарами» часто є повноцінні, здавалося б, хірургічні клініки.
️️️Порушення або обходження неадекватних норм – це півбіди. Це НОРМАЛЬНА реакція на НЕНОРМАЛЬНІ обставини.
Значно гірше, що відсутні АДЕКВАТНІ нормативи, які б регулювали 1) можливості, 3) чіткі умови діяльності, та 3) відповідальність таких закладів, які ви бачите на фото.
Їх же безліч по всій країні!
Можна почути думки, що слід «відпустити» регулювання загалом, і «ринок сам себе вирівняє», а «лікарі розберуться». Я не підтримую такого, тому що ступінь вимог має бути визначена ступенем ризиків, і медицина саме про це. Неадекватність поточного галузевого регулювання НЕ ОЗНАЧАЄ а пріорі, що будь-яке регулювання це зло – хоча саме таке переконання природно формується під тиском ненормальних обставин.
До речі, багато видів діяльності, де факто недозволені в Україні мед.закладам, що розташовані в житловому фонді, є звичною практикою за кордоном.
1 березня 2023 року вступила вийшла в дію нова, довгоочікувана редакція ДБН для охорони здоров’я. Проте ключового смислового бар’єру вона НЕ подолала – незважаючи на точкові покращення.
В основі документу залишились це ті самі радянські ДБН, хоч і місцями осучаснені. Насправді документ треба було б повністю переосмислити та переписати ЗАНОВО по суті – адже в світі є достатньо прикладів здорових рішень. Цей шанс вчергове втрачено.
Приклад з ДБН є дуже показовим, але не виключним. Таких прикладів, що характеризують реальне, а не презентаційне «створення умов для розвитку приватної медицини» дуже багато.
А як мало б бути, поговоримо?
#проєктування_медустанов_МКГ
#Часті_питання_відкриття_клініки
#Private_Healthcare_AfterWar2022
#Ukraine_Healthcare_AfterWar2022`,
    bodyEn: `Private and Public Medicine in Ukraine: Two Separate Worlds

Private and public medicine in Ukraine are two separate worlds. I write this often, and I should explain what I mean.

It is not a statement about quality — there are excellent doctors in both, and poor ones in both. It is a structural observation about the conditions of operation, the patient populations served, the financing mechanisms, and the incentive systems that govern clinical and managerial behaviour.

Public medicine operates within a NHSU contracting framework, with tariffs that are often insufficient to cover actual costs, with staffing norms set by Soviet-era regulations, with equipment that reflects capital allocations over many years, and with administrative cultures shaped by decades of hierarchical management. Private medicine operates on direct patient payment or voluntary insurance, with pricing that (when done correctly) reflects actual costs, with hiring decisions based on value generation rather than staffing norms, and with the option to exit unviable services.

The co-payment debate — whether to allow patients to supplement NHSU tariffs for care in contracted facilities — is fundamentally a debate about bridging these worlds. It is attractive to both camps: private providers see a path to NHSU funding; public hospitals see a legalisation of the informal payments that already exist.

The problem is that co-payment without accompanying quality regulation simply formalises a two-tier system. Without minimum standards, complaint mechanisms, price transparency, and enforcement capacity, co-payment becomes another mechanism for extracting value from patients without improving care.`,
    category: 'Medical Business',
    tags: ['private healthcare', 'public healthcare', 'Ukraine', 'co-payment', 'reform'],
    publishedAt: '2023-10-20',
    photos: [],
  },
  {
    slug: 'uk-covid-inquiry-public-health-lessons',
    title: `Такі дикі рішення, як "дезінфекція" громадського транспорту не просто безглузді, але ще й шкідливі, тому що можуть створювати ілюзію "вирішеної проблеми" та давати фальшиве відчуття безпеки населенню.`,
    titleEn: `UK COVID Public Inquiry: What Healthcare Systems Should Learn`,
    excerpt: `Хіба що тролейбуси заллють засобом для миття унітазів з певним часом експозиції (не просто "протерти поручні"). Chemical disinfection of hepatitis A virus on environmental surfaces: Of the 20 formulations tested, only 2% glutaraldehyde, a quaternary ammonium formulation containing 23% HCl (toilet bowl cleaner), and sodium hypochlorite (greater than 5,000 ppm [greater than 5,000 micrograms/ml] of free chlorine) reduced the virus titer by greater than 99.9%; phenolics, iodine-based products, alcoh`,
    excerptEn: `In the UK, a large-scale public inquiry is underway examining the country's experience during the pandemic. This is an important signal. The UK COVID Inquiry is examining decisions made at every level — government, NHS leadership, public health agencies, local authorities. Its significance goes beyond the UK: it is one of the most thorough institutional efforts globally to apply retrospective analysis to pandemic response. The interim findings already challenge several assumptions that drove dec`,
    body: `Такі дикі рішення, як "дезінфекція" громадського транспорту не просто безглузді, але ще й шкідливі, тому що можуть створювати ілюзію "вирішеної проблеми" та давати фальшиве відчуття безпеки населенню.
Хіба що тролейбуси заллють засобом для миття унітазів з певним часом експозиції (не просто "протерти поручні").
Chemical disinfection of hepatitis A virus on environmental surfaces:
Of the 20 formulations tested, only 2% glutaraldehyde, a quaternary ammonium formulation containing 23% HCl (toilet bowl cleaner), and sodium hypochlorite (greater than 5,000 ppm [greater than 5,000 micrograms/ml] of free chlorine) reduced the virus titer by greater than 99.9%; phenolics, iodine-based products, alcohols, and solutions of acetic, peracetic, citric, and phosphoric acids were unable to do so - PMC
https://www.ncbi.nlm.nih.gov/pmc/articles/PMC185032`,
    bodyEn: `UK COVID Public Inquiry: What Healthcare Systems Should Learn

In the UK, a large-scale public inquiry is underway examining the country's experience during the pandemic. This is an important signal.

The UK COVID Inquiry is examining decisions made at every level — government, NHS leadership, public health agencies, local authorities. Its significance goes beyond the UK: it is one of the most thorough institutional efforts globally to apply retrospective analysis to pandemic response. The interim findings already challenge several assumptions that drove decision-making: the speed of lockdown decisions relative to evidence available at the time; the adequacy of PPE stockpiles and supply chains; the impact of NHS capacity constraints on clinical decision-making under pressure.

What matters for healthcare systems everywhere is the willingness to conduct this inquiry at all — to treat public health decision-making as subject to the same scrutiny as any other area of governance. Ukraine has not undertaken comparable retrospective analysis of its own pandemic response. Given the extent to which COVID exposed structural weaknesses in Ukrainian healthcare — particularly in primary care, laboratory capacity, and the public health surveillance system — such an analysis would be valuable. Not to assign blame, but to extract lessons that are still actionable.`,
    category: 'Healthcare Systems',
    tags: ['COVID', 'UK', 'NHS', 'public inquiry', 'public health'],
    publishedAt: '2023-11-06',
    photos: [],
  },
  {
    slug: 'europe-health-spending-gdp-analysis',
    title: `🇪🇺 Середній рівень витрат на охорону здоров’я в Європі становить 9,9% ВВП.`,
    titleEn: `European Health Spending at 9.9% of GDP: What the Numbers Tell Us`,
    excerpt: `Лідери за витратами на охорону здоров'я: Витрати на охорону здоров'я на душу населення: в середньому 5 тис євро на особу. Лідерами є США з $12,555 на особу. Далі, в порядку спадання, Швейцарія, Німеччина, Норвегія, Австрія, Нідерланди та Франція. Ключовий момент, що підкреслюється в Звіті: навіть високі витрати не гарантують ідеальної СОЗ. Багато з систем охорони здоров'я країн ОЕСР перебувають під суттєвим фінансовим тиском. Разом з тим, вже помітні перші результати в збільшенні кількості молод`,
    excerptEn: `The average level of health expenditure in Europe is 9.9% of GDP. Ukraine currently spends approximately 7% — and even that figure requires careful interpretation, since a significant portion of what is classified as health expenditure consists of informal patient payments that do not appear in official statistics. What does the 9.9% figure actually represent? European health systems that spend at or above this level — Germany, France, Sweden, the Netherlands — are not necessarily more efficient`,
    body: `🇪🇺 Середній рівень витрат на охорону здоров’я в Європі становить 9,9% ВВП.
 Лідери за витратами на охорону здоров'я:
• США: 16.6% ВВП
• Німеччина: 12.7% ВВП
• Франція: 12.1% ВВП
 Витрати на охорону здоров'я на душу населення: в середньому 5 тис євро на особу. Лідерами є США з $12,555 на особу. Далі, в порядку спадання, Швейцарія, Німеччина, Норвегія, Австрія, Нідерланди та Франція.
Ключовий момент, що підкреслюється в Звіті: навіть високі витрати не гарантують ідеальної СОЗ. Багато з систем охорони здоров'я країн ОЕСР перебувають під суттєвим фінансовим тиском. Разом з тим, вже помітні перші результати в збільшенні кількості молодих лікарів. Кількість випускників медичних ВНЗ зросла в країнах ОЕСР з 93 тис у 2000 до 160 тис у 2021. Тут варто згадати Британський план подолання кризи з медичним кадрами: http://surl.li/ncyrm
 Проблема доступу до послуг охорони здоров'я обумовлена старінням населення та нездоровим способом життя.
 Генеральний секретар ОЕСР Матіас Корман закликає до прискорення цифрової трансформації систем охорони здоров'я.
Це були дані зі звіту "Health at a Glance" від Організації економічного співробітництва та розвитку (OECD). Звіт публікується щороку та надає (далі цитата) широкий спектр індикаторів, від стану здоров'я населення до ефективності систем охорони здоров'я, включаючи аналіз ризиків для здоров'я, доступу до медичних послуг та якості медичної допомоги.
Від себе: з 2017 року ми в нашій «реформі» фінансування медицини беремо приклад з розвинених країн, що витрачають близько 10% або більше реального ВВП на охорону здоров'я, і, тим не менше, вона у них перебуває в кризі і не витримує навантажень.
Ми точно обрали правильну карту?`,
    bodyEn: `European Health Spending at 9.9% of GDP: What the Numbers Mean for Ukraine

The average level of health expenditure in Europe is 9.9% of GDP. Ukraine currently spends approximately 7% — and even that figure requires careful interpretation, since a significant portion of what is classified as health expenditure consists of informal patient payments that do not appear in official statistics.

What does the 9.9% figure actually represent? European health systems that spend at or above this level — Germany, France, Sweden, the Netherlands — are not necessarily more efficient or higher quality than those that spend somewhat less. The relationship between health spending and health outcomes is real but not linear. What the figure does represent is the resource base that makes universal, high-quality care operationally possible.

Ukraine faces a structural financing problem that cannot be resolved through efficiency gains alone. The health system is underfunded relative to the range and quality of services it is expected to provide. This creates a set of predictable consequences: informal co-payments in public facilities; physician migration to the private sector or abroad; deferred maintenance of public infrastructure; and a growing gap between the formal guarantee of free healthcare and the practical reality of what patients can access without payment.

Closing this gap requires both increased public spending and restructured delivery — but in that order. Efficiency reforms in an underfunded system tend to concentrate cuts rather than generate genuine savings.`,
    category: 'Healthcare Systems',
    tags: ['Europe', 'health spending', 'GDP', 'financing', 'comparative'],
    publishedAt: '2023-11-13',
    photos: [],
  },
  {
    slug: 'antibiotic-resistance-who-is-responsible',
    title: `Антибіотикорезистетність: хто винуватий та що робити?`,
    titleEn: `Antibiotic Resistance: Who Is Responsible and What Should Be Done`,
    excerpt: `З 18 до 24 листопада відзначається Всесвітній тиждень обізнаності про стійкість до антибіотиків. Мова про здатність бактерій розвивати нечутливість до антибіотиків та передавати її своїм наступним поколінням - дійсно одна з масштабних загроз людству, адже лікування важких захворювань в якийсь момент може стати абсолютно неефективним. А оскільки це про інфекційні захворювання, то наслідки нескладно уявити.`,
    excerptEn: `Antibiotic resistance: who is responsible and what should be done? Antimicrobial resistance (AMR) is one of the most consequential public health challenges of the 21st century. The WHO estimates that by 2050, AMR-related deaths could exceed cancer mortality globally. Ukraine's situation is particularly acute: antibiotic use rates are among the highest in Europe, prescription discipline is weak, and the regulatory mechanisms that exist are inconsistently enforced.`,
    body: `Антибіотикорезистетність: хто винуватий та що робити?
З 18 до 24 листопада відзначається Всесвітній тиждень обізнаності про стійкість до антибіотиків. Мова про здатність бактерій розвивати нечутливість до антибіотиків та передавати її своїм наступним поколінням - дійсно одна з масштабних загроз людству, адже лікування важких захворювань в якийсь момент може стати абсолютно неефективним. А оскільки це про інфекційні захворювання, то наслідки нескладно уявити.
Як завжди, на офіційних сторінках з'явились традиційні заклики до "несвідомих людей": уникайте самолікування, не купляйте антибіотики в аптеках самостійно. Насправді, ключові чинники виникнення антибіотикорезистетності треба шукати в тваринництві, вирощуванні риб, в сільському господарстві та в харчовій промисловості. А якщо вже про медицину, то в якості інфекційного контролю в стаціонарах, особливо хірургічних.
Державна політика для боротьби з антибіотикорезистетністю має бути комплексною і конгруентною причинам проблеми, а не як завжди – в усьому винуваті люди, що "займаються самолікуванням".
Ілюстрація до поста – із статті в "The Lancet Planetary Health" за серпень 2023 року. Грунтовний, глобальний аналіз (охоплення 116 країн за період с 2000 по 2018 р., більше 11,5 млн зразків) підтвердив зв'язок між забрудненням повітря твердими частинками та стійкістю до антибіотиків. Акцентується, що боротьба із забрудненням повітря може значно знизити смертність та економічні витрати, пов'язані з антибіотикорезистетністю.
Пряма мова одного з авторів дослідження: "Наша робота показує, що контроль за забрудненням повітря може відігравати ключову роль у боротьбі з поширенням бактерій, стійких до антибіотиків".
Це один з прикладів того, що проблеми охорони здоров'я є похідною стану справ в багатьох інших галузях. І одними (небезкоштовними) програмами обізнаності пацієнтів та закликами "не вести себе погано" не вигрести.
Лінк в коментарі.`,
    bodyEn: `Antibiotic Resistance: Who Is Responsible and What Should Be Done

Antibiotic resistance: who is responsible and what should be done?

Antimicrobial resistance (AMR) is one of the most consequential public health challenges of the 21st century. The WHO estimates that by 2050, AMR-related deaths could exceed cancer mortality globally. Ukraine's situation is particularly acute: antibiotic use rates are among the highest in Europe, prescription discipline is weak, and the regulatory mechanisms that exist are inconsistently enforced.

The responsibility question has multiple valid answers. Patients share responsibility — the practice of self-medicating with antibiotics, demanding them for viral infections, or failing to complete prescribed courses is widespread in Ukraine. Physicians share responsibility — overprescription, prescribing antibiotics for conditions that do not require them, is documented at scale. Pharmacies share responsibility — in Ukraine, the practical reality is that antibiotics remain obtainable without prescription in many pharmacies despite formal prohibition. The state shares responsibility — for the inconsistency between the regulatory framework and enforcement, and for the absence of a sustained, serious national AMR strategy.

What would an effective response look like? The international evidence points to a combination of: mandatory electronic prescription systems with audit capacity; pharmacist training and accountability for dispensing without prescription; public campaigns that specifically target the belief that antibiotics are appropriate for colds, flu, and other viral illnesses; surveillance systems that track resistance patterns and make them actionable for clinical practice. Ukraine has the technical capacity to implement all of these. What has been missing is sustained political and institutional prioritisation.`,
    category: 'Public Health',
    tags: ['antibiotic resistance', 'AMR', 'public health', 'Ukraine', 'policy'],
    publishedAt: '2023-11-22',
    photos: [],
  },
  {
    slug: 'aging-population-global-healthcare-challenge',
    title: `Продолжаем с Юрием Романенко, и вчера говорили о старении населения как одном из глобальных трендов, влияющих на организацию здравоохранения. В большинстве развитых стран доля населения старше 65 лет подбирается к 20%, в некоторых – к 30%. Достижения медицины и современные условия жизни обеспечили ее продление, но НЕ здоровье людей. Пожилым людям необходимо огромное количество ресурсов здравоохранения, особенно в последние годы и месяцы жизни. Поэтому вопрос «что делать» актуален во всем мире. Это особенно критично для тех стран, где не распространено проживание под одной крышей нескольких поколений одной семьи, и старики живут отдельно (а это значительная часть западной Европы и США).`,
    titleEn: `Aging Population as a Global Healthcare Challenge`,
    excerpt: `На фоне такой повестки, в Украине в части структурированной помощи старикам сплошные НЕТ: • нет системы, законодательной базы, контроля, • фактически, нет медицинской специальности «гериатрия» (не выжила в ходе «реформы»), • нет общественного спроса и необходимой адвокации вопроса. В украинской ментальности идея постоянного пребывания пожилых людей не дома не является культурной нормой. Но ведь адекватная система гериатрического ухода в стране – это далеко не только дома престарелых. Это еще и о`,
    excerptEn: `I was a guest on an extended discussion about aging as one of the most significant global challenges — for healthcare systems, for pension systems, for labour markets, and for social policy. The demographic arithmetic is unambiguous. In most OECD countries, the share of population over 65 will grow substantially over the next two decades. In some — Japan, South Korea, Southern Europe, and increasingly Ukraine — the combined effect of low fertility and net emigration creates a demographic traject`,
    body: `Продолжаем с Юрием Романенко, и вчера говорили о старении населения как одном из глобальных трендов, влияющих на организацию здравоохранения. В большинстве развитых стран доля населения старше 65 лет подбирается к 20%, в некоторых – к 30%. Достижения медицины и современные условия жизни обеспечили ее продление, но НЕ здоровье людей. Пожилым людям необходимо огромное количество ресурсов здравоохранения, особенно в последние годы и месяцы жизни. Поэтому вопрос «что делать» актуален во всем мире. Это особенно критично для тех стран, где не распространено проживание под одной крышей нескольких поколений одной семьи, и старики живут отдельно (а это значительная часть западной Европы и США).
На фоне такой повестки, в Украине в части структурированной помощи старикам сплошные НЕТ:
• нет системы, законодательной базы, контроля,
• фактически, нет медицинской специальности «гериатрия» (не выжила в ходе «реформы»),
• нет общественного спроса и необходимой адвокации вопроса.
В украинской ментальности идея постоянного пребывания пожилых людей не дома не является культурной нормой. Но ведь адекватная система гериатрического ухода в стране – это далеко не только дома престарелых. Это еще и организованная помощь на дому, соответствующая инфраструктура, система мотивации семей, которые берут на себя уход за близкими и т.д. И здесь очень важно, что хотя у нас распространено досматривать стариков дома, эта тема в целом очень табуирована. У нас в обществе не является устоявшимся паттерном уважение к пожилому возрасту, как, например, в Японии, или даже в Скандинавии. Т.е., как и во многих других аспектах, в Украине многое замешано на чувстве стыда: стыдно «сдать бабушку в дом престарелых» (даже при наличии возможностей и в ситуации, когда семья объективно не справляется), но при этом стыдно осознать, признать и озвучить проблемы. Выбора при этом, конечно, для большей части населения тоже нет, но это как раз о том, что первично – спрос или решение.
Среди выехавших в Европу большая часть это женщины молодого и среднего возраста – как раз те, кто как правило осуществлял уход за стариками как у себя в семьях, так и в качестве наемного персонала в чужих семьях. В связи с этим, исторически сложившийся баланс существенно пошатнется, и потребность в создании структурированной системы ухода за пожилыми людьми сейчас максимально остра.
Медицинской специальности «гериатрия» повезло меньше, чем педиатрии, которую все-таки убить не удалось, хоть и попыток было предпринято немало (тут к слову эта статья: http://surl.li/nvpqb)
Наш уникальный институт геронтологии, который следовало бы развивать и в целом делать ставку на медицинское направление (как это делают сейчас во всем мире) сегодня имеет плачевное состояние и очень смутные перспективы.
Активными стейкхолдерами помощи пожилым являются несколько крупных благотворительных фондов и волонтерские объединения – частая картина, как и во многих других сферах. Но охват качественной, деятельной адресной помощью тысяч и десятков тысяч стариков необходимо расширять до миллионов, и это невозможно без участия государства.
С повышенными спросом на создание частных гериатрических стационаров я столкнулась в своей работе еще до войны. И, исследуя рынок, увидела примеры «домов престарелых», которые хотелось забыть, как страшный сон. Это – результат отсутствия законодательной базы и системы контроля. И если не организовать всё сегодня, то завтра будет еще хуже. Например, так: http://surl.li/nvprv
Встречаются инвесторы и другого типа – желающие не просто открыть свое учреждение, но изменить порядок (а, точнее, беспорядок) вещей. Наряду с представителями фондов они должны быть главными игроками в построении системы гериатрического ухода в Украине.
Сейчас гериатрические стационары находятся в сфере ответственности МинСоц, а не МОЗ, а я считаю, что на первом месте должен быть именно медицинский компонент. Ведь именно состояние здоровья – базовая потребность пожилого возраста, и медицинская помощь должна быть не «по запросу» на острое состояние, а системной и основанной на превентивном подходе. Кстати, по инсайдерской информации, зарубежные доноры не хотят финансировать этот сегмент – основная причина, думаю, в огромных бюджетах. Это не организация помощи ВИЛ-инфицированным, которых до 200 тыс на страну…
Можно встретить аргумент, что нам надо думать о будущем, а не о прошлом. И я считаю, что организация помощи старикам – это как раз о будущем государства. Не позволить пожилым людям жить в одиночестве и страхе, а умирать в мучениях – это утверждение в обществе связи поколений и пример нашим детям. Ведь никто, ни один человек в мире неспособен заглянуть в будущее и узнать, когда и в какой мере может оказаться зависим от окружающих и от окружения, которое будет построено в стране. Под таким углом зрения вопрос помощи пожилым видится иначе. Вообще, критерий «как в стране живется старикам» один из опорных при глобальном выборе людьми места жительства. И этот критерий точно будут использовать украинские семьи для принятия решений вернуться или нет.
Один из учредителей в сфере частной гериатрии сказал мне: «Много сотрудников наших пансионатов выехало за рубеж, и уже работает по своей же специальности. Как бы я хотел, чтобы они вернулись, а еще больше хотел бы обеспечить им ту же работу здесь».
Ссылка на эфир: https://www.youtube.com/watch?v=RtkujB9TAak
Ссылка с более подробным описанием систем гериатрического ухода: http://surl.li/nvpue
#окно_невозможностей
#реальна_медицина`,
    bodyEn: `Aging Population as a Global Healthcare Challenge

I was a guest on an extended discussion about aging as one of the most significant global challenges — for healthcare systems, for pension systems, for labour markets, and for social policy.

The demographic arithmetic is unambiguous. In most OECD countries, the share of population over 65 will grow substantially over the next two decades. In some — Japan, South Korea, Southern Europe, and increasingly Ukraine — the combined effect of low fertility and net emigration creates a demographic trajectory that is extremely difficult to reverse within a generation.

For healthcare systems, this has specific implications. The disease burden shifts from acute, episodic illness toward chronic, multi-morbid conditions. The care intensity per patient increases. The workforce dependency ratio — the number of working-age people supporting each retiree — deteriorates. And the political economy of healthcare spending becomes increasingly complicated: a large, aging electorate has strong preferences for healthcare investment, but a shrinking working-age population has a limited capacity to finance it.

Ukraine's demographic situation is complicated by the war: significant emigration of working-age population, military mortality, and reduced birth rates compound the pre-existing trend. This makes the long-term fiscal sustainability of any healthcare system design dependent on demographic assumptions that are deeply uncertain.

What is clear is that healthcare systems that are designed for an age structure that no longer exists — and Ukraine's is largely designed for Soviet-era demographics — will face escalating mismatch between what patients need and what the system is configured to deliver.`,
    category: 'Healthcare Systems',
    tags: ['aging', 'demographics', 'healthcare systems', 'global health', 'policy'],
    publishedAt: '2023-12-03',
    photos: [],
  },
  {
    slug: 'prevention-vs-treatment-who-is-responsible',
    title: `Запобігти легше, ніж лікувати: кого призначимо відповідальним? (повний текст статті на Хвилі)`,
    titleEn: `Prevention Is Easier Than Cure: Who Takes Responsibility?`,
    excerpt: `Перші ідеологи української реформи охорони здоров'я часто апелювали до Абсолюту особистої керованості здоров'ям. Мовляв, ̶н̶е̶ ̶с̶и̶д̶і̶т̶ь̶ ̶н̶а̶ ̶х̶о̶л̶о̶д̶н̶о̶м̶у̶, бігайте марафони, харчуйтеся правильно – будете здорові та щасливі. У просторі такої ідеології здоров'я «продається» як дуже прогнозований результат, справедлива нагорода за «гарну поведінку».`,
    excerptEn: `Prevention is easier than treating — so who do we designate as responsible? This phrase has become so commonplace that it has lost most of its meaning. But the underlying question is serious: if prevention is demonstrably more cost-effective than treatment for the majority of non-communicable diseases, why do healthcare systems — including Ukraine's — allocate a small fraction of their resources to prevention and the overwhelming majority to treatment?`,
    body: `Запобігти легше, ніж лікувати: кого призначимо відповідальним? (повний текст статті на Хвилі)
Перші ідеологи української реформи охорони здоров'я часто апелювали до Абсолюту особистої керованості здоров'ям. Мовляв, ̶н̶е̶ ̶с̶и̶д̶і̶т̶ь̶ ̶н̶а̶ ̶х̶о̶л̶о̶д̶н̶о̶м̶у̶, бігайте марафони, харчуйтеся правильно – будете здорові та щасливі.
У просторі такої ідеології здоров'я «продається» як дуже прогнозований результат, справедлива нагорода за «гарну поведінку».
Хвороба ж подається як доля неусвідомлених, недисциплінованих, маргінальних індивідів. Логічний наслідок відмови робити зарядку та вести здоровий спосіб життя (ЗОЖ).
Така система координат і сьогодні характерна для людей віком близько 30-35, з гарною (часто європейською) освітою, управлінським бекграундом та амбіціями (вірю, часто щирими) принести добро суспільству.
Проблема в тому, що в таких випадках особистий досвід щодо медицини часто обмежений приємними профоглядами в приватних клініках, де гарно подають каву та всіляко підкріплюють проактивність та усвідомленість в плані здоров'я. Саме в цьому середовищі соціально активних стали модними теми управління віком та біохакінгу. (Звичайно ж, я зараз описую медіанний тренд серед високомотивованих менеджерів державного управління останніх років, а не характеризую буквально кожен випадок.)
Далі обмеженість особистого досвіду множиться на професійно набуту схильність у всьому бачити «не проблеми, а завдання», причому завдання безпосередньо (!) особистого плану.
Саме тому в дискурсі про охорону здоров'я з'явилася формула: сума особистих рішень про здоровий спосіб життя дорівнює економії витрат на медицину. Це було і залишається лейтмотивом у багатьох реформаторів.
Не враховуються генетичні детермінанти розвитку багатьох хронічних захворювань (немає знань про це).
Виноситься за дужки стохастичний, випадковий характер величезної кількості впливів на організм людини – серед яких ДАЛЕКО не тільки особиста поведінка, а й забруднення повітря, якість продуктів харчування, безпека будівельних матеріалів (феноли), і так далі (це дуже складно, а ми воу-пташки і хочемо рішень, простих та легких для комунікацій із суспільством).
І найголовніше, абсолютно ігнорується простий логічний факт. Сьогоднішні пацієнти України вже живуть з тим багажем впливів, які вони вже набули: у радянському минулому, у 90-ті, у періоди недоїдання та низки соціальних потрясінь, внаслідок розірваності медичної допомоги за ковидної пандемії і зараз під час війни.
Цей багаж впливів діяв і діє не лише на рівні особистих рішень, а й на рівні зовнішніх для людей факторів та обмеженого вибору щодо медобслуговування. Неможливо порівняти у цьому можливості реформаторів – киян чи львів'ян – та мешканців українського села. І це умовна «машина на ходу», де найближчі в часі події ВЖЕ зумовлені.
В цій логіці все одно лишається простір для особистих рішень, але «коридор» управління ймовірностями вже дуже вузький. І͟ ͟о͟с͟н͟о͟в͟н͟и͟й͟ ͟а͟к͟ц͟е͟н͟т͟ ͟т͟р͟е͟б͟а͟ ͟с͟т͟а͟в͟и͟т͟и͟ ͟я͟к͟р͟а͟з͟ ͟н͟а͟ ͟р͟е͟с͟у͟р͟с͟и͟ ͟т͟а͟ ͟м͟а͟н͟е͟в͟р͟е͟н͟і͟с͟т͟ь͟ ͟с͟и͟с͟т͟е͟м͟и͟ ͟о͟х͟о͟р͟о͟н͟и͟ ͟з͟д͟о͟р͟о͟в͟'͟я͟ ͟в м͟о͟н͟і͟т͟о͟р͟и͟н͟г͟у͟ ͟х͟р͟о͟н͟і͟ч͟н͟и͟х͟ ͟з͟а͟х͟в͟о͟р͟ю͟в͟а͟н͟ь͟ ͟і͟ ͟я͟к͟о͟м͟о͟г͟а͟ ͟б͟і͟л͟ь͟ш͟ ͟р͟а͟н͟н͟ь͟о͟м͟у͟ ͟в͟и͟я͟в͟л͟е͟н͟н͟і͟ ͟т͟а͟ ͟л͟і͟к͟у͟в͟а͟н͟н͟і͟ ͟у͟с͟к͟л͟а͟д͟н͟е͟н͟ь͟.͟
А НЕ на тому, що якщо людина з гіпертензією та діабетом сьогодні почне робити зарядку і відмовиться від куріння, то завтра вона гарантовано уникне інфаркту, а охорона здоров'я – зайвих витрат. Це – велика заміна та маніпуляція.
Тут буде доречним посилання на мою статтю про цукровий діабет в Україні: https://hvylya.net/uk/analytics/280065-kudi-ydemo-i-shcho-robiti-v-ukrajinskiy-medicini
І тому, коли я говорю в ефірах про модифікованість факторів ризику, то передусім маю на увазі два акценти:
1) відповідальність держави: правила, контроль, побудова соціальних контекстів для прийняття здоровіших рішень людьми,
2) управління майбутнім популяційним здоров'ям. Те, що ми отримаємо в країні з хронічними неінфекційними захворюваннями через 10, 20, 30 років. З тими, хто сьогодні ще не захворів, хто ще не встиг реалізувати генетичні передумови, хто ще дитина чи підліток. ͟Д͟е͟р͟ж͟а͟в͟а͟ ͟в͟и͟з͟н͟а͟ч͟а͟є͟ ͟ц͟е͟ ͟с͟ь͟о͟г͟о͟д͟н͟і͟ ͟р͟і͟ш͟е͟н͟н͟я͟м͟и͟ ͟с͟ь͟о͟г͟о͟д͟н͟і͟ш͟н͟ь͟о͟г͟о͟ ͟д͟н͟я͟.͟
Насправді ми бачимо, що охорона здоров'я до сьогодні отруєна наративами, закладеними за зорі реформи. У соціальних мережах на сторінках центральних органів державного управління постійно публікуються «поради пацієнтам» рівня газетки «Будь здоровий» на розкладці біля метро.
При цьому особистісний та професійний рівень тих, хто пише та контролює, як і їх рівень емпатії, вселяє жах. Так, у публікації Національної служби здоров'я України «Як запобігти раку простати» українським чоловікам порадили: «Більше насолоджуйтесь життям» – і це наприкінці другого року повномасштабної війни.
Я не знецінюю роль особистого вибору – в жодному разі. Але давайте не подавати це як єдиний чи навіть головний важіль управління популяційним здоров'ям, призначаючи при цьому – знову і знову! – «маленького українця» винним та відповідальнним за глобальні помилки та прорахунки системи. Там, де контекст, що прямо посилює тягар хронічних захворювань, не усвідомлений і ніким некерований – ні історично, ні зараз. Де немає нормального дорослого суспільного договору між людьми та системою охорони здоров'я.
На фото скріни з персонального сайту Уляни Супрун та фб-сторінки НСЗУ.
Посилання на статтю в коментарі.`,
    bodyEn: `Prevention Is Easier Than Cure: Who Takes Responsibility?

Prevention is easier than treating — so who do we designate as responsible?

This phrase has become so commonplace that it has lost most of its meaning. But the underlying question is serious: if prevention is demonstrably more cost-effective than treatment for the majority of non-communicable diseases, why do healthcare systems — including Ukraine's — allocate a small fraction of their resources to prevention and the overwhelming majority to treatment?

Several structural explanations hold up under scrutiny. First, the time horizons are different: prevention investments produce measurable outcomes over years and decades; treatment spending produces immediate, visible results. The political economy of healthcare budget allocation rewards the visible. Second, the beneficiaries are diffuse: a prevention programme prevents disease in a population that cannot be individually identified in advance; treatment helps specific, identifiable, politically present patients. Third, the accountability frameworks are misaligned: the organisation that funds prevention is rarely the same one that saves the costs when the disease doesn't develop.

In Ukraine, there is an additional layer: the public health infrastructure — the sanitary-epidemiological system — was repurposed into the Public Health Centre and partially reorganised, but its operational capacity for genuine population-level prevention interventions remains limited. The family medicine network could theoretically serve as a prevention platform, but capitation tariffs do not reward preventive activities in any meaningful way.

Who is responsible? Everyone and no one — which in practice means no one. A serious prevention strategy requires designated responsible institutions, defined interventions, measurable targets, and financing that is ring-fenced from treatment budgets.`,
    category: 'Public Health',
    tags: ['prevention', 'public health', 'responsibility', 'Ukraine', 'healthcare policy'],
    publishedAt: '2023-12-20',
    photos: [],
  },
  {
    slug: 'quebec-family-doctors-leaving-public-system',
    title: `Все більше сімейних лікарів Квебеку залишають державну систему охорони здоров'я на користь приватної практики.`,
    titleEn: `Quebec Family Doctors Leaving the Public System for Private Practice`,
    excerpt: `На весну 2023 року в Квебеку нараховувалося 642 лікарі, які не співпрацюють з державною системою медичних гарантій, з них 432 сімейні лікарі, або 4,13% від усіх ліцензованих GPs. Це збільшення вдвічі порівняно з 2012 роком. Тенденція почала діяти в кінці 2000-х років: сімейні лікарі все частіше залишають державну систему одразу після отримання медичної ліцензії. Разом з тим, у Квебеку зафіксовано одні з найгірших показників доступу до первинної медичної допомоги. Згідно з даними Статистики Канад`,
    excerptEn: `A growing number of family doctors in Quebec are leaving the public healthcare system in favour of private practice. This is a significant development for a system that was designed on the assumption of near-universal physician participation in public delivery. The drivers are familiar to anyone who works in healthcare systems: administrative burden within the public system; rigid scheduling norms; limited autonomy over clinical practice; and the widening income gap between public tariffs and wh`,
    body: `Все більше сімейних лікарів Квебеку залишають державну систему охорони здоров'я на користь приватної практики.
На весну 2023 року в Квебеку нараховувалося 642 лікарі, які не співпрацюють з державною системою медичних гарантій, з них 432 сімейні лікарі, або 4,13% від усіх ліцензованих GPs.
Це збільшення вдвічі порівняно з 2012 роком.
Тенденція почала діяти в кінці 2000-х років: сімейні лікарі все частіше залишають державну систему одразу після отримання медичної ліцензії. Разом з тим, у Квебеку зафіксовано одні з найгірших показників доступу до первинної медичної допомоги. Згідно з даними Статистики Канади, у 2021 році кожен п'ятий житель Квебеку (21,6%) не має сімейного лікаря, у порівнянні з 10,3% в Онтаріо та 14,5% в цілому по країні. До речі, в Онтаріо влада заборонила оплату безпосередньо пацієнтом тих медичних послуг, що входять в систему медичних гарантій.
Загалом, ситуація створює передумови для розвитку приватної практики, і в статті наводиться приклад: одному із засновників вдалося розширити мережу закладів від одного до 15 – всього за 14 років.
Проте тон статті виражає «глибоке занепокоєння» станом справ. Акцентується, що поточний тренд ставить під загорозу саму суть «доступної та рівноправно справедливої» системи охорони здоров'я Канади.
Подібні малокеровані процеси відбуваються в багатьох країнах Европи. Ми маємо аналізувати їх, аби вчитись на помилках інших та приймати власні більш ефективні рішення, та не приймати провальних.
Натомість, у нас сьогодні намагаються "впіхнути невпіхуємоє", а саме реалізувати одночасно ДВІ ПРОТИЛЕЖНИХ ПАРАДИГМИ:
1. Комуністична модель "все для всіх безкоштовно" в охороні здоров'я.
2. Ввести співоплату медпослуг в програмі медичних гарантій, бенефіціарами чого стане частина приватних провайдерів.
А так не буває, і треба обирати. І якщо вже видозмінювати комуністичну модель, то на користь чого? Який референс та цільова модель? - це варто було б осмислити цілісно перед тим, як здійснювати дії.
Дисклеймер: я твердо впевнена, що в частині сегментів приватні провайдери могли б ефективно для системи закривати певні її потреби - якби це відбувалося КЕРОВАНО та з врахуванням ПОВНОЇ картини та загальних цілей ЄДИНОЇ системи охорони здоров'я України.
До речі, БУДЬ-ЯКІ доплати та співоплати абсолютно конкретно не рекомендовані ВООЗ: https://www.facebook.com/olena.chernenko/posts/pfbid02teUKxuR4oWo8musdjnnEUyWKEGFetsZssexBtpMEcm4RHrZYW1XCLHt3KKn4fRrQl
Саме тому це реально "впіхнути невпіхуємоє", і треба визначатись, як в байці про труси та хрестик.
На фото: канадські протестувальники тримають плакати: «Збережіть державну медицину!».
Посилання на оригінальну публікацію з The Globe and Mail - там де завжди.
Цикл моїх текстів "ПРИВАТНА МЕДИЦИНА УКРАЇНИ ПРОТЯГОМ ВІЙНИ":
1. http://surl.li/fwrrb
2. http://surl.li/fwrrf
3. http://surl.li/fwrrr
4. http://surl.li/fwrrt
#реальна_медицина
#окно_невозможностей`,
    bodyEn: `Quebec Family Doctors Leaving the Public System for Private Practice

A growing number of family doctors in Quebec are leaving the public healthcare system in favour of private practice. This is a significant development for a system that was designed on the assumption of near-universal physician participation in public delivery.

The drivers are familiar to anyone who works in healthcare systems: administrative burden within the public system; rigid scheduling norms; limited autonomy over clinical practice; and the widening income gap between public tariffs and what private patients are willing to pay. Quebec doctors who move to private practice report substantially higher incomes and significantly greater professional autonomy. The cost to the public system is also familiar: reduced access for patients who cannot afford private care, longer waiting times, and increased pressure on the remaining public physicians.

This is not simply a Quebec story. Similar dynamics are playing out in the UK (GP burnout and private sector growth), in France (shortage of physicians in public hospitals), and in Australia (declining bulk-billing rates). The common thread is that public healthcare systems are losing their grip on physician loyalty — and the traditional instruments for maintaining that grip (prestige, job security, pension systems) are increasingly insufficient relative to what the private market offers.

For Ukraine, the lesson is cautionary: the current model, in which public medicine relies on physician participation at public tariff rates that are below market, is not stable. Either the tariffs rise to competitive levels, or the private sector will continue to absorb the most mobile and productive physicians.`,
    category: 'Healthcare Systems',
    tags: ['Canada', 'Quebec', 'family medicine', 'private practice', 'healthcare reform'],
    publishedAt: '2023-12-23',
    photos: [],
  },
  {
    slug: 'private-healthcare-threat-to-public-system',
    title: `Приватна охорона здоров'я як головна загроза державній?`,
    titleEn: `Is Private Healthcare the Main Threat to the Public System?`,
    excerpt: `В одній з лікарських груп проводиться опитування "що для вас медична реформа". Відповідь-лідер: "Недоступність і довгі черги до спеціалістів. Підштовхують пацієнта не чекати чергу і звернутись в приватний заклад ОЗ". Мушу сказати дві речі. Перше: "довгих черг" в медобслуговуванні ми в Україні ще близько не бачили. Все ще, на жаль, попереду, дорогі колеги та шановні пацієнти. А поки що, незважаючи навіть на війну, у͟͟͟к͟͟͟р͟͟͟а͟͟͟ї͟͟͟н͟͟͟с͟͟͟ь͟͟͟к͟͟͟а͟͟͟ ͟͟͟д͟е͟р͟ж͟а͟в͟н͟а͟ ͟о͟х͟о͟р͟о͟н͟а͟ ͟з͟д͟о`,
    excerptEn: `Private healthcare as the main threat to the public system — this framing circulates regularly in Ukrainian and international health policy debates, and it deserves scrutiny. The argument typically runs: private healthcare cream-skims healthier, more affluent patients; it attracts the best physicians with higher salaries; it reduces cross-subsidisation within the public system; and it weakens political support for public healthcare investment because the wealthy no longer depend on it.`,
    body: `Приватна охорона здоров'я як головна загроза державній?
Ні! 
В одній з лікарських груп проводиться опитування "що для вас медична реформа".
Відповідь-лідер: "Недоступність і довгі черги до спеціалістів. Підштовхують пацієнта не чекати чергу і звернутись в приватний заклад ОЗ".
Мушу сказати дві речі. Перше: "довгих черг" в медобслуговуванні ми в Україні ще близько не бачили. Все ще, на жаль, попереду, дорогі колеги та шановні пацієнти. А поки що, незважаючи навіть на війну, у͟͟͟к͟͟͟р͟͟͟а͟͟͟ї͟͟͟н͟͟͟с͟͟͟ь͟͟͟к͟͟͟а͟͟͟ ͟͟͟д͟е͟р͟ж͟а͟в͟н͟а͟ ͟о͟х͟о͟р͟о͟н͟а͟ ͟з͟д͟о͟р͟о͟в͟'͟я͟ ͟і͟н͟е͟р͟ц͟і͟й͟н͟о͟ ͟з͟б͟е͟р͟і͟г͟а͟є͟ ͟з͟а͟л͟и͟ш͟к͟и͟ ͟к͟о͟л͟и͟ш͟н͟ь͟о͟ї͟ ͟д͟о͟с͟т͟у͟п͟н͟о͟с͟т͟і͟ ͟т͟а͟ ͟і͟н͟ф͟р͟а͟с͟т͟р͟у͟к͟т͟у͟р͟и͟,͟ ͟т͟а͟,͟ ͟г͟о͟л͟о͟в͟н͟е͟,͟ ͟н͟и͟з͟о͟в͟у͟ ͟ф͟у͟н͟к͟ц͟і͟о͟н͟а͟л͟ь͟н͟і͟с͟т͟ь͟,͟ ͟в͟л͟а͟с͟т͟и͟в͟у͟ ͟у͟ ͟н͟а͟с͟ ͟б͟а͟г͟а͟т͟ь͟о͟м͟ ͟с͟у͟с͟п͟і͟л͟ь͟н͟и͟м͟ ͟с͟ф͟е͟р͟а͟м͟.͟
І друге. Думка, що головною ціллю "реформи" є лобіювання інтересів приватних провайдерів - ц͟е͟ ͟о͟д͟н͟а͟ ͟з͟ ͟н͟а͟й͟б͟і͟л͟ь͟ш͟и͟х͟ ͟д͟у͟р͟н͟и͟ц͟ь͟ ͟п͟р͟о͟ ͟м͟е͟д͟и͟ц͟и͟н͟у͟. Не відволікайтеся на таке і не ведіться на дурниці, шановні колеги. Я розумію, що оскільки в тому що відбувається з галуззю, неможливо побачити здоровий глузд, виникає бажання знайти крайнього та Фігуру Зла.
Але не уподобляймося в такій примітивщині "реформаторам".
Всі алюзії стосовно "як в Грузії" давно канули в Лєту. Нашу "реформу" структурно будують по лекалам комуністичного зразка, а саме - соціалістичної Європи часів холодної війни. Той паровоз летить в прірву, поки ми його копіюємо. І там (глобально) нема місця приватним провайдерам. Дисклеймер: прошу не сприймати буквально, мовляв "що вона пише, хіба в ЄС нема приватних праксисів". Так, поки що є. В частині країн є навіть немало. А в інших - приватний сегмент або абсолютно невиражений, або доступний лише одиницям. Разом з тим, вже помічаю конкретний тренд на пригнічення приватної охорони здоров'я в ім'я рівенства та братерства, та кращого контролю.
І ще скажу, що навіть якщо якийсь відтік в приватну медицину і буде у нас відбуватись, то в масштабах країни та в поточних обставинах це можливо лише в дуже незначних обсягах. І бенефіціарами цього навіть в теорії може стати лише дуже невелика частина приватних гравців, і аж ніяк не наш підприємницький та дефрагментований "приватний медичний сегмент" в цілому.
Н͟е͟ ͟п͟р͟и͟в͟а͟т͟н͟а͟ ͟м͟е͟д͟и͟ц͟и͟н͟а͟ ͟-͟ ͟в͟о͟р͟о͟г͟ ͟д͟е͟р͟ж͟а͟в͟н͟і͟й͟ ͟м͟е͟д͟и͟ц͟и͟н͟і͟ ͟с͟ь͟о͟г͟о͟д͟н͟і͟ ͟в͟ ͟У͟к͟р͟а͟ї͟н͟і͟.͟ ͟
Зовсім ні.
#реальна_медицина
#окно_невозможностей`,
    bodyEn: `Is Private Healthcare the Main Threat to the Public System?

Private healthcare as the main threat to the public system — this framing circulates regularly in Ukrainian and international health policy debates, and it deserves scrutiny.

The argument typically runs: private healthcare cream-skims healthier, more affluent patients; it attracts the best physicians with higher salaries; it reduces cross-subsidisation within the public system; and it weakens political support for public healthcare investment because the wealthy no longer depend on it.

There is empirical support for parts of this argument in specific country contexts. In the UK, the growth of private health insurance has created a two-tier system in which waiting times are essentially a function of income. In some Eastern European countries, the informal privatisation of theoretically public services has produced similar stratification without the regulatory oversight that comes with formalised private markets.

But the argument that private healthcare is the primary threat to public system quality in Ukraine misdiagnoses the problem. Ukrainian public healthcare's quality problems are not primarily caused by private sector competition — they predate the current scale of private sector development and originate in decades of underfunding, poor management, and distorted incentive structures. Private healthcare in Ukraine operates in a market that exists precisely because the public system has failed to meet the population's needs.

The question is not whether private healthcare should exist — it does, it will, and it provides care to millions. The question is how to design regulatory and financing frameworks that maximise what the private sector contributes to overall system performance, while protecting those who depend entirely on public provision.`,
    category: 'Medical Business',
    tags: ['private healthcare', 'public health', 'Ukraine', 'competition', 'reform'],
    publishedAt: '2024-01-06',
    photos: [],
  },
  {
    slug: 'diabetes-epidemic-europe-scale-analysis',
    title: `Масштаби та темпи поширення діабету в Європі – величезні, і ситуація безупинно погіршується.`,
    titleEn: `The Diabetes Epidemic in Europe: Scale, Trends, and Systemic Response`,
    excerpt: `Масштаб 17-ї міжнародної конфереції «Іноваційні технології та методи лікування діабету» також вразив мене. Величезна локація. Основний зал на 9 великих екранів, тільки подивіться відео! Тисячі учасників. Перше, що кидається в вічі – вже абсолютно виражений зсув парадигми: 1) на цукровий діабет 2-гт типу як найбільшу загрозу ресурсам охорони здоров’я та захворювання, яке можна попередити шляхом навіть не медичних інтервенцій, а способу життя – про це була перша, вступна лекція на початок івенту,`,
    excerptEn: `The scale and pace of the spread of diabetes in Europe are enormous, and the situation continues to worsen. The numbers are no longer surprising to specialists — but they are still shocking when stated plainly. More than 60 million people in the European region have diabetes. Approximately half are undiagnosed. The proportion with Type 2 diabetes is rising in every age cohort, including among young adults. The consequences of undiagnosed or poorly managed diabetes are severe: cardiovascular dise`,
    body: `Масштаби та темпи поширення діабету в Європі – величезні, і ситуація безупинно погіршується.
Масштаб 17-ї міжнародної конфереції «Іноваційні технології та методи лікування діабету» також вразив мене. Величезна локація. Основний зал на 9 великих екранів, тільки подивіться відео! Тисячі учасників.
Перше, що кидається в вічі – вже абсолютно виражений зсув парадигми:
1) на цукровий діабет 2-гт типу як найбільшу загрозу ресурсам охорони здоров’я та захворювання, яке можна попередити шляхом навіть не медичних інтервенцій, а способу життя – про це була перша, вступна лекція на початок івенту,
2) на превенцію захворювання і його ускладнень – в тому числі з боку фаркомпаній.
Ключове стендове повідомлення одного із світових гігантів Sanofi – про патогенез цукрового діабету 1-го типу та про те, що можемо зробити, якщо виявимо початкові, клінічно не значущі порушення. Препарат компанії дозволяє відтермінувати початок клінічно вираженого ЦД 1-го типу, якщо аутоімунний процес виявлено на ранній стадії. Медицина сьогоднішнього дня не дозволить зовсім уникнути захворювання, якщо такий процес почався. Але відтермінувати, забезпечивши дитині кілька років здорового життя – це величезне досягнення та без перебільшення прорив.
Невипадково, мабуть, що конференція цього року відбувається в Флоренції. Італія стала першої країною світу, яка розпочала постійний скринінг всього дитячого населення на цукровий діабет 1-го типу. Про це я писала тут:
Дякую за можливість відвідати конференцію компанії CheckEye, що є розробником іноваційної скринінгової платформи на основі штучного інтелекту для виявлення ознак діабетичної ретинопатії та інших хронічних захворювань.
Kyrylo Goncharuk, з першого дня івенту цілком зрозуміло, що ми абсолютно на правильному шляху, і з ним – сотні тисяч фахівців, експертів та політиків в сфері охорони здоров’я.
Попереду ще три конференційних дні, і від імені @checkeye я представлятиму результати пілотів скринінгу, які вже впроваджуються і в Україні, і за кордоном.
Полетіли)`,
    bodyEn: `The Diabetes Epidemic in Europe: Scale, Trends, and What Must Change

The scale and pace of the spread of diabetes in Europe are enormous, and the situation continues to worsen. The numbers are no longer surprising to specialists — but they are still shocking when stated plainly.

More than 60 million people in the European region have diabetes. Approximately half are undiagnosed. The proportion with Type 2 diabetes is rising in every age cohort, including among young adults. The consequences of undiagnosed or poorly managed diabetes are severe: cardiovascular disease, kidney failure, lower limb amputations, blindness, and significantly reduced life expectancy.

From a health system perspective, diabetes is a stress test for several functions simultaneously: prevention and health literacy (can populations reduce modifiable risk factors?); primary care capacity (can family doctors identify and manage diabetes effectively?); specialist integration (do diabetologists, ophthalmologists, podiatrists, and nephrologists function as a coherent care pathway?); and screening infrastructure (can systems systematically find undiagnosed diabetes before complications develop?).

Ukraine performs poorly on most of these dimensions. Diabetes prevalence is officially reported at levels far below the European average — which is not a sign of healthier Ukrainians but of under-diagnosis. The primary care system lacks the laboratory infrastructure and clinical training to manage diabetes to modern standards. Screening programmes exist in name but lack the population coverage and follow-up systems to be effective.

The trajectory will worsen without deliberate intervention. Investment in screening infrastructure, primary care diabetes management capacity, and public health communication about risk factors is not optional — it is a cost-avoidance strategy.`,
    category: 'Public Health',
    tags: ['diabetes', 'Europe', 'epidemic', 'screening', 'prevention'],
    publishedAt: '2024-03-07',
    photos: [],
  },
  {
    slug: 'family-medicine-quality-primary-care-ukraine',
    title: `Продовжуємо говорити про сімейну медицину, якість на первинній ланці та роль органів місцевого самоврядування.`,
    titleEn: `Family Medicine Quality and the Role of Local Government in Ukrainian Primary Care`,
    excerpt: `Сімейна медицина – найбільш активне поле для донорських проєктів в Україні з початку реформи і це є зрозумілим. Пріоритет і важливість ПМД не викликає сумнівів. За цей час міжнародні партнери вклали сотні мільйонів доларів в чисельні проєкти. Було створено безліч бачень того, якою має бути первинна ланка, які функції виконувати та як фінансуватись. Дискусії тривають, експерименти продовжуються через пілоти та тренінги за підтримки різних проєктів міжнародної технічної допомоги.`,
    excerptEn: `We continue the conversation about family medicine, quality at the primary care level, and the role of local government bodies. I want to share reflections from an extended discussion. Primary care in Ukraine is structurally dependent on local government — primary care facilities are communal property, funded through a combination of NHSU capitation and local budget allocations. This means the quality of primary care varies dramatically by municipality: well-resourced local governments with acti`,
    body: `Продовжуємо говорити про сімейну медицину, якість на первинній ланці та роль органів місцевого самоврядування.
Сімейна медицина – найбільш активне поле для донорських проєктів в Україні з початку реформи і це є зрозумілим. Пріоритет і важливість ПМД не викликає сумнівів. За цей час міжнародні партнери вклали сотні мільйонів доларів в чисельні проєкти. Було створено безліч бачень того, якою має бути первинна ланка, які функції виконувати та як фінансуватись. Дискусії тривають, експерименти продовжуються через пілоти та тренінги за підтримки різних проєктів міжнародної технічної допомоги.
Проте до сьогодні:
 Не обрана цільова модель первинної меддопомоги, не визначені критерії належної медичної практики ПМД, щоб знати, куди йти, скільки і чого на це потрібно і чи достатньо зараз.
 Враховуючи глобальну різницю в умовах роботи первинної ланки, спричинену війною, не зрозуміло, чи потрібна саме єдина модель - одна на всю державу, чи різні регіони (групи громад) мають визначатися з моделями надання медичних послуг спираючись на оцінку потреб населення та ситуативний контекст, що б забезпечити бодай доступність базових (основних) медичних послуг.
 Проте органи місцевого самоврядування (ОМС), як ЗАСНОВНИКИ понєволє медичних закладів, так і не стали повноцінними ВЛАСНИКАМИ закладів, і це стосується не лише первинної ланки.
 Для керівники ОМС не є очевидним пріоритетом інвестування коштів в охорону здоров’я і особливо в первинну ланку, адже постійно чують з центру, що «держава за все заплатила». Ця теза акцентно проголошується саме для керівників громад в гучних розборах «зловживань на місцях».
 З іншого боку, ОМС практично виключені з процесів прийняття рішень в сфері охорони здоров’я, незважаючи на те, що саме вони є найбільшими роботодавцями та в мережі їх закладів працює переважна більшість медичних працівників. ОМС не мають суб’єктності на державному рівні хоча б в рамках соціального діалогу, не мають достатньої спроможності, інструментів та й часто компетенцій в сфері управління здоров’ям громадівців. Більшість інтервенцій, контактів, заходів, комунікацій та проєктів підтримки відбуваються на рівні МОЗ-НСЗУ-ЗОЗ-ДОНОР в різній черговості.
 Є й ще одна причина – заклади охорони здоров’я громад таки «розбалувані» величезною кількістю заходів, пілотів та проєктів за грантові кошти (переважно – як раз на первинній ланці!). У т.ч. з цих двох причин (все оплачено державою + у вас тут постійна підтримка), та на фоні інших нагальних потреб мешканців громад (інфраструктура, економіка, безпека, інший соціальний сектор і т.п.) та величезних дефіцитів малих міст та громад (понад 84% - менше 30 тис. населення) власне фінансування медицини ВИКРЕСЛЮЄТЬСЯ з порядку денного першим.
 Не вирішено питання з медичною статистикою, якої практично немає що на рівні громад, що на рівні держави. Немає достовірних соціально-демографічних даних. Це проблема не лише для оцінки якості роботи сімейних лікарів або встановлення критеріїв належної практики ПМД, але й адекватне демографічне прогнозування, і розрахунок потрібних ресурсів в охороні здоров’я на вторинному рівні.
 Не вирішено питання з стимулюючим компонентом у фінансуванні роботи сімейного лікаря. Недавно розрахована ВООЗ капітаційна ставка є лише базовою, мінімальною частиною фінансування оплати роботи сімейного лікаря. Хто має взяти на себе фінансування коригуючих коефіцієнтів (збалансування вікових коефіцієнтів, стимули для сільської місцевості і т.п.) та доплату за досягнення реальних показників якості, та якою вона має бути? Питання досі відкриті.
 Люди, які виїхали за кордон, фактично не обслуговуються у своїх сімейних лікарів, проте рахуються як декларанти – побічний ефект розпіареного екстериторіального принципу. «Ми консультуємо таких пацієнтів телемедично-телефоном!» - заперечують сімейні лікарі, і проти ще однієї «трансформаційної концепції» важко сперечатися.
Ця розмова нескінченна, але мало хто вміє говорити так глибоко як Yevhen Prylypko 
Дякую за зустріч та спілкування. В коментарі буде пост Євгена, який варто прочитати.
***************************************************
Expert talking about family medicine, the quality at the primary care level, and the role of local government authorities.
Family medicine has been the most active field for donor projects in Ukraine since the beginning of the medical reform, which is understandable. The priority and importance of primary health care (PHC) are undeniable. During this time, international partners have invested hundreds of millions of dollars in numerous projects. Many visions of what primary care should be like, what functions it should perform, and how it should be financed have been created.
Discussions continue, and experiments are ongoing through pilot projects and training sessions supported by various international technical assistance projects.
However, to this day:
• There is no chosen target model for primary health care or defined criteria for proper medical practice in PHC, making it unclear what the goals are, how much is needed to achieve them, and whether current resources are sufficient.
• Given the significant differences in the working conditions of primary care caused by the ongoing war, it is unclear whether a single model for the entire country is needed or whether different regions (community groups) should determine their own models of healthcare delivery based on the needs of the population and the situational context to ensure at least the accessibility of basic medical services.
Local governments (LGs), as the de facto founders of medical institutions, have not become full-fledged owners of these institutions, and this issue extends beyond the primary care level. Investing in healthcare, especially primary care, is not an obvious priority for LG leaders, as they constantly hear that "the state has paid for everything from the central budget." This message is emphasized to community leaders, especially in discussions about local misuse of funds.
On the other hand, LGs are practically excluded from decision-making processes in healthcare, even though they are the largest employers, and the majority of healthcare workers operate within their networks. LGs lack agency at the state level, even within the framework of social dialogue, and they do not have sufficient capacity, tools, or often the competencies to manage community health effectively. Most interventions, contacts, activities, communications, and support projects occur at the level of the Ministry of Health, National Health Service of Ukraine, medical facilities, and Donors – in varying order.
There is another reason: community healthcare facilities have become "spoiled" by the vast number of activities, pilot projects, and grant-funded initiatives (mostly at the primary care level!). This, combined with other urgent needs of community residents (infrastructure, economy, security, other social sectors, etc.) and the significant deficits of small towns and communities (over 84% with populations under 30,000), leads to healthcare funding being the first to be crossed off the agenda.
Issues with medical statistics remain unresolved, with a lack of reliable data at both (!) community and state levels. There are no accurate socio-demographic data. This is a challenge not only for assessing the quality of family doctors' work or establishing proper practice criteria for PHC but also for adequate demographic forecasting and calculating necessary resources for secondary healthcare.
The issue of an incentive component in financing family doctors' work remains unresolved. The recently calculated WHO capitation rate is only a basic, minimal part of financing family doctors' work. Who should finance the adjustment coefficients (balancing age coefficients, rural incentives, etc.) and pay for achieving real quality indicators, and what should this payment be? These questions remain open.
People are abroad, and are not being served by their family doctors but are still registered as patients—a side effect of the highly promoted extraterritorial principle. "We consult such patients through telemedicine," family doctors argue, making it difficult to dispute yet another "transformational concept."
This conversation is endless, but few can discuss it as deeply as you can. Thank you Yevhen for the meeting and communication.`,
    bodyEn: `Family Medicine Quality and the Role of Local Government in Ukrainian Primary Care

We continue the conversation about family medicine, quality at the primary care level, and the role of local government bodies. I want to share reflections from an extended discussion.

Primary care in Ukraine is structurally dependent on local government — primary care facilities are communal property, funded through a combination of NHSU capitation and local budget allocations. This means the quality of primary care varies dramatically by municipality: well-resourced local governments with active health departments can supplement NHSU funding, invest in equipment, and support physician training; under-resourced ones cannot.

This creates a map of primary care quality that roughly tracks economic geography. Kyiv primary care looks very different from small-town primary care in regions with limited fiscal capacity. This is not primarily a function of physician competence — it is a function of operating conditions.

Quality measurement at the primary care level in Ukraine remains underdeveloped. NHSU has introduced some quality indicators, but the data is incomplete, the measurement methodology is contested, and the consequences of poor quality metrics are not yet sufficiently linked to contracting decisions.

What would meaningful quality improvement look like? It requires, at minimum: standardised clinical protocols with measurable process indicators; a functioning referral and follow-up system that allows tracking of patient outcomes across care levels; investment in continuing medical education that is linked to clinical practice rather than formal certification only; and local government capacity to act as an informed commissioner of primary care rather than simply a facility owner.`,
    category: 'Ukraine Healthcare',
    tags: ['family medicine', 'primary care', 'Ukraine', 'quality', 'reform'],
    publishedAt: '2024-05-21',
    photos: [],
  },
  {
    slug: 'mobile-medical-missions-ukraine-wartime',
    title: `МОБІЛЬНІ МЕДИЧНІ МІСІЇ`,
    titleEn: `Mobile Medical Missions in Wartime Ukraine`,
    excerpt: `– абсолютно унікальний феномен в Україні зараз, і нічого схожого в таких обсягах і різноманітті в світі просто нема. • Самоорганізовані об’єднання лікарів – як волонтерська діяльність в поза-робочий час. • Мобільні команди, що фінансуються благодійними організаціями, фондами, закордонними донорами. • Виїзне медичне обслуговування від закладів охорони здоров’я: і приватних різного профіля, і державних; і первинної ланки, і вищих ланок.`,
    excerptEn: `Mobile medical missions are one of the most important adaptive responses that the Ukrainian healthcare system has developed under wartime conditions. The logic is straightforward: if patients cannot reach healthcare facilities — because of displacement, physical distance, infrastructure damage, or security restrictions — then some form of healthcare must reach patients. Mobile missions bring teams of medical professionals to communities that have lost access to their local healthcare infrastruct`,
    body: `МОБІЛЬНІ МЕДИЧНІ МІСІЇ
– абсолютно унікальний феномен в Україні зараз, і нічого схожого в таких обсягах і різноманітті в світі просто нема.
 Всього їх кілька типів:
• Самоорганізовані об’єднання лікарів – як волонтерська діяльність в поза-робочий час.
• Мобільні команди, що фінансуються благодійними організаціями, фондами, закордонними донорами.
• Виїзне медичне обслуговування від закладів охорони здоров’я: і приватних різного профіля, і державних; і первинної ланки, і вищих ланок.
Набір лікарських спеціальностей в усіх варіантах медичних місій – дуже різний, максимально різноманітний.
Принципи, організація та обсяг надання медичної допомоги – дуже різні.
Регулярність виїздів вар’ює в широких межах: від спонтанних епізодичних до регулярних протягом тривалого часу.
Наступність обслуговування – присутня або ні.
Статистика ведеться або ні – також дуже по-різному.
В регіонах з бойовими діями або суміжних така активність має свої риси і тісний зв’язок з військовими.
Це типова для українського суспільства низова активність, не керована ієрархічними взаємодіями, наказами МОЗ та іншими НПА.
Кращі її практики варто вивчати та навіть експортувати за кордон – враховуючи, що формат мобільної медичної допомоги це тренд, що зростає в світовій охороні здоров’я, в тому числі в розвинених країнах, таких як UK.
Чи є в мобільних виїздах неналежні приклади? Впевнена що так, хоча про це не прийнято говорити.
І я виділяю одну умову, яка, на мою думку, є ключовим фактором стратегічної успішності мобільної медичної допомоги: це її реальний, конкретний та практичний зв’язок з закладами охорони здоров’я, розташованими на даній території.
Сьогодні ж навіть дуже сильні та системні (наскільки це можливо для самоорганізованої професійної діяльності) медичні місії закривають кричущі дефіцити системи ОЗ, але зазвичай абсолютно окремі від неї, та не формують контурів зворотного зв’язку, які б забезпечувати надійну наступність медичної допомоги для людей, статистику та планування ресурсів.
В першому коментарі буде лінк на мою статтю в тему.
***********************************************************
Mobile medical missions are a truly unique phenomenon in Ukraine right now, and there is nothing similar in scale and variety elsewhere in the world. They come in several types:
• Self-organized groups of doctors working as volunteers in their free time.
• Mobile teams funded by charitable organizations, foundations, and foreign donors.
• Mobile medical services provided by public healthcare facilities, including both primary and higher levels of healthcare. For example, I know of regular medical trips to hard-to-reach settlements by gynecologists from a regional maternity hospital.
The range of medical specialties in all these missions is very diverse. The principles, organization, and scope of medical care provided vary greatly. The frequency of these missions ranges widely from spontaneous, episodic trips to regular, long-term operations. Continuity of care may or may not be present. Record-keeping and statistics are also handled very differently.
In regions with ongoing military actions or nearby, these activities have specific features and a close connection with the military. This grassroots activity is typical for Ukrainian society and is not governed by hierarchical interactions.
The best practices of these missions should be studied and even exported abroad, considering that mobile medical assistance is a growing trend in global healthcare. Are there any inappropriate examples in mobile missions? I'm sure there are, even though it's not customary to talk about it. However, I highlight one condition that I believe is a key factor for the strategic success of mobile medical assistance: its real, concrete, and practical connection with local healthcare institutions.
Currently, even the most robust medical missions are usually entirely separate from the healthcare system and do not form feedback loops that would ensure continuity of care for people, record-keeping, and resource planning for the healthcare system.
In the first comment, there will be a link to my article on the topic.`,
    bodyEn: `Mobile Medical Missions in Wartime Ukraine

Mobile medical missions are one of the most important adaptive responses that the Ukrainian healthcare system has developed under wartime conditions.

The logic is straightforward: if patients cannot reach healthcare facilities — because of displacement, physical distance, infrastructure damage, or security restrictions — then some form of healthcare must reach patients. Mobile missions bring teams of medical professionals to communities that have lost access to their local healthcare infrastructure.

The scale and variety of what is happening in this space is remarkable. Some missions are international — teams from partner countries bringing specialist services (dental, ophthalmological, surgical) that Ukrainian civilian infrastructure cannot currently provide at volume. Some are domestic — Ukrainian healthcare professionals, often volunteering, organising mobile clinics for displaced populations. Some are hybrid — Ukrainian facilities partnering with international organisations to extend their operational reach.

Several observations from following this space closely: First, coordination is the main bottleneck. Individual mission effectiveness is generally high; the gap is in systematic identification of where missions are needed, sequencing of services, and hand-off protocols that allow follow-up after the mission team leaves. Second, the chronic disease burden in mobile mission populations is enormous — displaced populations have often had months without access to their regular care providers for hypertension, diabetes, oncology follow-up. Third, mobile missions are a response to a gap, not a solution to it — the underlying problem is the destruction or loss of access to fixed healthcare infrastructure.`,
    category: 'Ukraine Healthcare',
    tags: ['mobile medicine', 'Ukraine', 'wartime', 'primary care', 'access'],
    publishedAt: '2024-05-22',
    photos: [],
  },
  {
    slug: 'healthcare-consumer-beneficiary-paradox',
    title: `Медицина та охорона здоров’я – це галузь, в якій і безпосередній споживач, і головний бенефеціар – це людина.`,
    titleEn: `Healthcare: When the Consumer and the Beneficiary Are Not the Same Person`,
    excerpt: `Іронія в тому, що індивідуальних визначень того, що таке «хороша медицина» є трохи більше ніж безліч. Такої різниці в уявленнях про «правильне» та «прийнятне» нема в жодній іншій сфері людської діяльності та взаємовідносин. Це проявляється не тільки в дрібницях та дуже практичних моментах на прийомі чи протягом лікування, добре знайомих кожному лікарю і керівнику медзакладів.`,
    excerptEn: `Medicine and healthcare is a field in which both the direct consumer and the main beneficiary is the person — the patient. The irony is that the number of individual definitions of what "good medicine" means is somewhat larger than infinite. There is no other area where the diversity of expectations, values, and prior experiences creates such a complex decision-making environment. What one patient experiences as excellent care, another experiences as inadequate — not because of the clinical qual`,
    body: `Медицина та охорона здоров’я – це галузь, в якій і безпосередній споживач, і головний бенефеціар – це людина.
Іронія в тому, що індивідуальних визначень того, що таке «хороша медицина» є трохи більше ніж безліч. Такої різниці в уявленнях про «правильне» та «прийнятне» нема в жодній іншій сфері людської діяльності та взаємовідносин.
Це проявляється не тільки в дрібницях та дуже практичних моментах на прийомі чи протягом лікування, добре знайомих кожному лікарю і керівнику медзакладів.
Це – скоріше про внутрішнє базове визначення: що таке медицина загалом:
• Безкоштовний державний сервіс (має бути завжди доступний, і мені всі винні)
• Послуга, яку я купляю, причому обираю ретельно, з кращого, і ніколи не економлю (люблю, коли в очікуванні прийому адміністратор приносить каву).
• Послуга, яку я купляю, але ціна для мене має значення (обираю ретельно, зважуючи всі доступні «ціна-якість», переплачувати не налаштований)
• Те, про що я згадую лише коли сильно припече (а до того не говоріть мені про погане та болячки)
• Постійна потреба – внаслідок хвороби чи стану здоров’я (коли від проблеми не сховаєшся)
• Поле експериментів, самопізнання, фокус уваги: вся ця тема longevity і навколо неї, і так далі, безліч варіантів.
Ті, яким адресований єдиноновинний нарратив щодо нашої медичної «реформи» заколисуються безкінечним "Держава за все заплатила", "Гроші ходять за пацієнтом", "Скаржтеся, якщо вас попросили купити розхідник"... і ці меседжи їм дійсно заходять.
Ті, хто вирішує медичні потреби виключно в приватному сегменті, який (в цьому відмінність України від ЄС та США) лишається доступним для середнього класу, досі часто щиро вважають, що «державна медицина – це страшно».
«Кращі лікарі – в державній медицині, а в приватній лише обман».
«Кращі лікарі – в приватній медицині, а в державній лише жахи» -- в пацієнтських чатах та коментарях до статей і ефірів можна зустріти суміш полярних суджень.
Для одного сегменту «шарлатанством» є все, що не підпадає під внутрішнє індивідуальне (інколи абсолютно непрофесійне та викривлене!) визначення «доказова медицина», з якого зробили фейсбучний мемчик і яке вже втратило свою соль та суть для пересічної людини. А представники іншого, достатньо вираженого в нашому соціумі сегмента, називають шарлатанством саму по собі класичну медицину. Уявіть, а?! І ще й все життя проживають в такій своїй парадигмі. Лікуються у альтернативщіків всіх мастей. Зовсім не лікуються. Потрапляють в медичні заклади в невідкладних станах, коли ці ізвєрги в білих халатах все ж рятують їм життя. Навіть коли декларація з сімейним лікарем, звісно, відсутня, а інформації в системі про цю людину нема, і відповідно, ресурси на неї не були заплановані. Як і на того, хто довго платив за краще і сервіс, але в момент, коли виникла дійсно складна ситуація, опинився на межі особистого банкротства.
Хоча, винесу за дужки, що у нас медичної статистики і загалом нема і ресурси не плануються навіть на базі задекларованих, але то таке...
Тут ще варто додати, що на відміну від тисячі інших клієнтських досвідів в житті саме медичний закарбовується назавжди, як максимально чутлива тема. А ще ж відома історія про узагальнення досвіду: «п’ятий маршрут поганий, мені в ньому ногу віддавили». От саме таке відбувається з відгуками про медицину.
Одним словом, говорити про медицину дуже складно. Це не просто активує принципово різні асоціативні ряди, а відкриває портали в різні всесвіти в свідомості що свіврозмовників, що слухачів, що читачів.
Але робити це не припинятимемо. В коментарі посилання на грунтовний лонгрід Nataly Bezmen на цю ж тему. Вона пише академічно, і не стьобеться весь час як я, до речі. Тож якщо дратує те, що пишу я, щиро раджу Наталію.
А ще завтра поговоримо про глибинний народ України (легендарна тема Vitalii Kulyk) та його взаємовідносини з медициною. Анонси будуть пізніше.`,
    bodyEn: `Healthcare: When the Consumer and the Beneficiary Are Not the Same Person

Medicine and healthcare is a field in which both the direct consumer and the main beneficiary is the person — the patient. The irony is that the number of individual definitions of what "good medicine" means is somewhat larger than infinite.

There is no other area where the diversity of expectations, values, and prior experiences creates such a complex decision-making environment. What one patient experiences as excellent care, another experiences as inadequate — not because of the clinical quality of the interaction, but because of differing expectations about what the interaction should consist of.

This creates a structural challenge for healthcare system design. Patient satisfaction surveys — increasingly common as a quality metric — measure preference satisfaction rather than clinical quality. A patient who received appropriate care they did not want will report lower satisfaction than a patient who received desired but unnecessary care. This is not a trivial problem: it creates incentives for healthcare providers to optimise for patient experience in ways that may not align with clinical effectiveness.

At the same time, patient experience is not irrelevant to healthcare quality. Communication quality, dignity in treatment, accessibility, and the experience of being genuinely heard all affect adherence to treatment, willingness to seek care, and health outcomes. The challenge is building systems that take both dimensions seriously — clinical quality and experience quality — without conflating them or optimising exclusively for one.`,
    category: 'Healthcare Systems',
    tags: ['healthcare economics', 'patient', 'financing', 'reform', 'Ukraine'],
    publishedAt: '2024-05-23',
    photos: [],
  },
  {
    slug: 'private-medicine-market-research-ukraine',
    title: `Дослідження ринку приватної медицини в Україні - чи реально?`,
    titleEn: `Researching the Private Medicine Market in Ukraine: Is It Even Possible?`,
    excerpt: `Світ проти тіні або безліч відтінків світлотіні? Надходить все більше запитів на кількісні дослідження ринку приватної медицини в Україні. Одні думають про вікно можливостей на фоні того що відбувається в державній медицині. Інші, переважно благодійні проекти, фонди та ГО, хочуть оцінити затребуваність тих чи інших медичних послуг, в тому числі для подачі на грант. Мотивів багато, запит один: виміряйте приватний ринок в грошах, в кількості лікарів, в кількості пацієнтів; в розрізі спеціальностей`,
    excerptEn: `Research on the private medicine market in Ukraine — is it realistic? I have been thinking about this question through the lens of several recent projects. And the honest answer is: difficult, partial, and methodologically compromised — but not impossible, and the partial information available is underutilised. The fundamental problem is data. Unlike public healthcare, which generates claims data through NHSU contracting, private healthcare in Ukraine produces very little transparent, systematic`,
    body: `Дослідження ринку приватної медицини в Україні - чи реально?
Світ проти тіні або безліч відтінків світлотіні?
Надходить все більше запитів на кількісні дослідження ринку приватної медицини в Україні. Одні думають про вікно можливостей на фоні того що відбувається в державній медицині. Інші, переважно благодійні проекти, фонди та ГО, хочуть оцінити затребуваність тих чи інших медичних послуг, в тому числі для подачі на грант. Мотивів багато, запит один: виміряйте приватний ринок в грошах, в кількості лікарів, в кількості пацієнтів; в розрізі спеціальностей чи напрямків діяльності.
Спойлер: наразі провести достовірні дослідження дуже складно.
Одна з причин (не єдина) - це різношерстість та неструктурованість. Один з багатьох прикладів: значна частина приватних медзакладів функціонують в комбінованому форматі, тобто не як підприємство з власними активами, а як окремий сервіс на базі державних/комунальних лікарень. До речі, все абсолютно легально, адже КНП мають право здавати приміщення в оренду.
В таких випадках за обстеження та перебування пацієнт може оплачувати на касу КНП, за операцію - на рахунок приватного закладу, а дороговартісний розхідник (скажімо, ендопротез) чи лікарський засіб (наприклад для ХТ) - купити напряму у постачальника.
Ще одна дуже розповсюджена практика - це коли заклад, бренд та управлінський облік один, але медичних ліцензій кілька - відкриті на окремих (багато) ФОПів.
Або нерідка ситуація, коли управлінській облік зовсім відсутній, коли неможливо навіть чітко оцінити фінансовий результат одного такого підприємства. Чим більш багатоскладова медична послуга - тим більш неможливо. Не говорячи про те, що абсолютно неможливо порівнювати чи зводити воєдино результати по різним підприємствам або цілим їх групам.
Тепер щодо "приватних лікарів". Левова частина лікарів України є сумісниками, причому фактичне співвівдношення часу та обсягу роботи в закладах різної форми власності - надзвичайно варіабельний параметр. Тому виокремити "лікарів приватного сегменту" як окрему фактичну категорію також сьогодні засобів немає. А, ще є одна частка - це ті, хто прийняті в заклади (що приватні, що КНП) "для галочки" під заліцензовану спеціальність та/чи вимоги НСЗУ, і фактично прийомів не ведуть.
А ще є розповсюджена практика індивідуальних звернень до лікарів... а в консультативному сегменті ще є онлайн сервіси, привʼязані до певних закладів. Бачите, все складніше і складніше?)
Що ж стосується популярної теми "тіньового кеша" та свіжих публікацій на цю тему… по-перше, все це стосується не лише держ сегменту, але й приватного також, а точніше - це про різноманітність фінансових потоків в цілому в вітчизняній медицині. І отримати хоч скільки-небудь достовірні дані в цьому також неможливо - що щодо державних, що щодо приватних ЗОЗ. Дехто припускає, що ефективними можуть бути статистичні методи, зокрема, екстраполяції з відомих загальноекономічних показників. Проте є дві проблеми:
1) умовно відоме раніше сьогодні стало невідомо яким,
2) аби це був ринок з моно послугою (приклад залізничні пасажирські перевезення), то екстраполяції може й були б можливі. Проте за надзвичайно складної архітектури та складного ж ціноутворення оплати одного кейсу (я наводжу вище конкретний приклад), та враховуючи тривалі в часі послуги, жодні "приблизно" та "припустимо" тут не працюють.
Деякі виконавці - від агенцій четвірки до окремих консультантів - регулярно беруться за задачу про «дослідження» і видають на гора цифри про "тіньові" та загальні обороти, кількість "приватних лікарів" в розрізі навіть спеціальностей, та кількість пацієнтів в приватному сегменті. Мають запит, щодо якого не можуть відмовити замовнику))))) то й намагаються формувати хоч якусь картину. Тим більше, що перевірити її замовник аж ніяк не зможе)))) а ще завжди можна сказати: вибачте, все різко змінилося.
Але враховуючи реалії як дефрагментованоі архітектури СОЗ загалом, проблем в державному сегменті (як історичного тягаря, так і всіх реформацій) та специфіки діяльності переважної більшості приватних провайдерів в Україні, накладених на надзвичайно складну структуру медичної послуги, узагальнена зведена оцінка на сьогодні принципово неможлива.
При цьому я маю гіпотезу стосовно принципово іншої методології, яка дозволить зробити опосередкований, але наближений до реальності висновок про обсяг ринку приватної медицини в певних кількісних показниках. Сподіваюсь, цей проєкт реалізується.`,
    bodyEn: `Researching the Private Medicine Market in Ukraine: Is It Even Possible?

Research on the private medicine market in Ukraine — is it realistic?

I have been thinking about this question through the lens of several recent projects. And the honest answer is: difficult, partial, and methodologically compromised — but not impossible, and the partial information available is underutilised.

The fundamental problem is data. Unlike public healthcare, which generates claims data through NHSU contracting, private healthcare in Ukraine produces very little transparent, systematically collected data. There is no comprehensive registry of private medical facilities with their service offerings and capacity. There is no published market data on revenue, utilisation, or patient demographics that is independently verifiable. What exists is: registration data in the State Register of Legal Entities (incomplete and not healthcare-specific); occasional market research reports from consulting firms (typically based on small samples and expert interviews); NHSU data for the subset of private facilities that have NHSU contracts; and the accumulated observational knowledge of people who work in the sector.

What can be inferred from the available data is more than most acknowledge. Patient flow data from NHSU referrals reveals a great deal about which private facilities are capturing public patients. Commercial real estate data reveals the geography of private clinic expansion. Vacancy and salary data from recruitment platforms reveals workforce dynamics. Aggregating these imperfect signals produces a better picture of the private market than the prevailing assumption of complete opacity suggests.

The value of better market intelligence is significant — for investors considering entering or expanding in the sector, for policymakers designing regulatory frameworks, and for existing private providers benchmarking their own position.`,
    category: 'Medical Business',
    tags: ['private healthcare', 'market research', 'Ukraine', 'business', 'data'],
    publishedAt: '2024-06-03',
    photos: [],
  },
  {
    slug: 'digital-health-startups-ukraine-experience',
    title: `Вже понад рік я працюю в сегменті цифрових стартапів - продуктів, створених для охорони здоров'я із застосуванням ШІ, і один з моїх наріжних принципів - максимально широке та продумане залучення лікарських спільнот, закладів та системи ОЗ загалом. Пару місяців тому я зустріла статтю, що підтверджувала доцільність такого підходу: виявляється, 61% MedTech компаній - виробників цифрових продуктів для охорони здоров'я починають з моделі "бізнес-споживач" (B2C), але згодом переходять до "бізнес-бізнес" (B2B), і її окремого підвиду B2B2С (лінк в коментарі)`,
    titleEn: `A Year with Digital Health Startups: Ukrainian Observations`,
    excerpt: `Проблеми з B2C: стратегії, що працюють у сфері технологій, неефективні у складній та зарегульованій сфері охорони здоров'я. Потрібно враховувати багато зацікавлених сторін: медичних постачальників, пацієнтів, регуляторів, страхові компанії, а виробники переважно не усвідомлюють цього навіть в першому наближенні. Переважна частка діджитал стартапів, що виживають на ринках, проходять типову трансформацію. Починають з прямих продажів споживачам, але переходять до співпраці зі страховими компаніями `,
    excerptEn: `For more than a year I have been working in the digital startups segment — products created for healthcare — and my observations have accumulated into a set of patterns that I think are worth sharing. The product development capacity in Ukrainian MedTech is genuinely impressive. The technical teams building screening platforms, diagnostic tools, and clinical decision support systems are sophisticated, rapid, and creative. This is not the weak link.`,
    body: `Вже понад рік я працюю в сегменті цифрових стартапів - продуктів, створених для охорони здоров'я із застосуванням ШІ, і один з моїх наріжних принципів - максимально широке та продумане залучення лікарських спільнот, закладів та системи ОЗ загалом. Пару місяців тому я зустріла статтю, що підтверджувала доцільність такого підходу: виявляється, 61% MedTech компаній - виробників цифрових продуктів для охорони здоров'я починають з моделі "бізнес-споживач" (B2C), але згодом переходять до "бізнес-бізнес" (B2B), і її окремого підвиду B2B2С (лінк в коментарі)
 Проблеми з B2C: стратегії, що працюють у сфері технологій, неефективні у складній та зарегульованій сфері охорони здоров'я. Потрібно враховувати багато зацікавлених сторін: медичних постачальників, пацієнтів, регуляторів, страхові компанії, а виробники переважно не усвідомлюють цього навіть в першому наближенні.
Переважна частка діджитал стартапів, що виживають на ринках, проходять типову трансформацію. Починають з прямих продажів споживачам, але переходять до співпраці зі страховими компаніями та роботодавцями в охороні здоров'я.
Проста початкова модель (створення MVP + стандартні маркетингові рішення) трансформується у всебічне дослідження проблем охорони здоров'я та створення цінності для всіх стейкхолдерів цифрового МедТех рішення. Оптимізована бізнес-пропозиція обов'язково включає активність стартапу в професійному середовищі. Для кожного продукту модель своя :-) але вона є завжди. Формат же B2C2B вигідний тим, що дозволяє залучати користувачів безпосередньо та максимально швидко інтегруватись в уже існуючі процеси в медицині.
Всі ці роздуми сформували ідею постерної доповіді для конференції EHMA - European Health Management Association, де я представляла скринінгову платформу для виявлення ознак діабетичної ретинопатії CheckEye. Адже з досвіду, отриманого Чекай, можна не лише підтвердити озвучені ідеї, але запропонувати багато власних прикладів та інсайтів. А враховуючи, що український досвід сьогодні рахується як день за місяць, то цінність ще більша.
Медичній галузі дійсно потрібен сьогодні поштовх від розробників медико-технологічних стартапів, проте петля зворотного зв'язку в іншому напрямку (від клініцистів розробникам) також необхідна.
Ця доповідь органічно доповнила основну, усну, про результати впровадження скринінгу на діабетичну ретинопатію в Україні; зібрала багато зацікавлених та дозволила гідно представити український досвід на найбільшому європейському майданчику з управління охороною здоров'я.`,
    bodyEn: `A Year Working with Digital Health Startups: Ukrainian Observations

For more than a year I have been working in the digital startups segment — products created for healthcare — and my observations have accumulated into a set of patterns that I think are worth sharing.

The product development capacity in Ukrainian MedTech is genuinely impressive. The technical teams building screening platforms, diagnostic tools, and clinical decision support systems are sophisticated, rapid, and creative. This is not the weak link.

The weak links are consistent across projects: market understanding, regulatory navigation, and the healthcare-specific sales cycle.

Market understanding: most MedTech founders in Ukraine have a strong sense of the problem they are solving — they often come from clinical backgrounds or have close family members with relevant medical experience. But the "market" for a healthcare product is not the patient alone; it is typically an institutional buyer — a hospital administration, a regional health authority, an insurance company — whose decision criteria are very different from the patient's. Founders who understand this build for both; those who don't keep wondering why excellent products don't get procured.

Regulatory navigation: CE marking, FDA clearance, Ukrainian MoH registration — each represents a significant investment of time and resources. Many startups underestimate this, particularly when they begin to explore international markets. The gap between "our product works" and "our product is cleared for clinical use in the EU" is enormous, and the bridge requires sustained legal, technical, and financial resources.

Sales cycle: healthcare institutions make procurement decisions slowly, by committee, with reference to established relationships and precedent. The SaaS sales cycle assumptions that work in other sectors do not transfer.`,
    category: 'MedTech & AI',
    tags: ['digital health', 'startups', 'Ukraine', 'MedTech', 'investment'],
    publishedAt: '2024-06-09',
    photos: [],
  },
  {
    slug: 'ukraine-medical-matrix-system-analysis',
    title: `МЕДИЧНА МАТРИЦЯ УКРАЇНИ`,
    titleEn: `The Ukrainian Medical Matrix: A System Analysis`,
    excerpt: `До початку 1990-х в Україні існувала лише державна медицина, споживачами якої була переважна, майже абсолютна частина населення. Далі в суспільстві та економіці відбулись глобальні тектонічні зсуви внаслідок чого від монолітної раніше когорти пацієнтів України відкололось два сателітних сегмента: -- Користувачі приватного медичного сегменту, -- Прибічники альтернативної/народної/нетрадиційної медицини.`,
    excerptEn: `Before the 1990s, Ukraine had only state medicine — consumed by virtually the entire population. Then came global tectonic shifts, and from what was previously a monolithic patient cohort, two satellite segments broke off: users of the private medical sector, and adherents of alternative, traditional, and non-conventional medicine. Both groups shared one characteristic: protest flight from a mandatory state medicine that offered no alternative.`,
    body: `МЕДИЧНА МАТРИЦЯ УКРАЇНИ
До початку 1990-х в Україні існувала лише державна медицина, споживачами якої була переважна, майже абсолютна частина населення. Далі в суспільстві та економіці відбулись глобальні тектонічні зсуви внаслідок чого від монолітної раніше когорти пацієнтів України відкололось два сателітних сегмента:
-- Користувачі приватного медичного сегменту,
-- Прибічники альтернативної/народної/нетрадиційної медицини.
Дві групи об’єднувала спільна ознака: протестна втеча від безальтернативної державної медицини. Підґрунтям свого вибору представники обох груп вважали «жахи» державних медзакладів радянського зразка.
Але «ліки» цієї травми обирали різні:
-- відчутний та помітний безпосередньо СЕРВІС перших приватних медзакладів України,
-- АБО тотальне заперечення традиційної медицини як такої з пошуком принципово інакших варіантів лікування та підтримання здоров'я.
В подальші три десятиліття всі ці окремі світи української медицини розвивались активно, самобутньо та майже незалежно один від одного. Вибір людьми «медичного майндсету» відбувається переважно інтуїтивно + на підставі особистого життєвого та пацієнтського досвіду. Цікаво, що неможливо провести кореляції між медичними вподобаннями та соціальним, економічним, освітнім рівнем. В кожній «бульбашці» можна зустріти представників абсолютно різних соціальних каст, з різним освітнім профілем та рівнем доходу.
«Медична реформа» взяла курс на європейські моделі, зі значно більш гомогенними по всім параметрам суспільствами, та, що дуже важливо – з широченною медіаною споживацької поведінки в медицині і дуже обмеженими екстремумами. Але ж в Україні подібної вираженої медіани не існує; споживацька поведінка населення - складна мозаїка.
Важливий акцент: європейські системи охорони здоров'я родом з 1950-х років, і в їх основи закладені суспільні, політичні та соціальні детермінанти, характерні для Європи після закінчення Другої світової війни. Надалі системи охорони здоров’я, як і решта суспільних інститутів, розвивались в Європі послідовно, без пертурбацій та перепрошивок, але не конгруентно багатьом глобальним трендам – і це призвело до поступового (!) наростання пулу проблем, результат яких спостерігаємо зараз. Але це предмет зовсім іншої розмови.
Українська ж ПОТОЧНА система ОЗ, як ясно зі сказаного вище, родом НЕ з радянського союзу (як дуже люблять голосити наші в̷о̷у̷к̷и̷с̷т̷ы̷ «реформатори»). Наш статус кво склався в медицині якраз в 1990-х. «Радянщина» ж є в якомусь сенсі вже Давніми віками теперішньої української охорони здоров’я. Фонить досі? Так, безумовно. Визначає абсолютно? Вже ні. І припиніть вже списувати на це всі проблеми, замість прийняття адекватних рішень.
Про особливості українського приватного сегменту ми вже з вами говорили дуже багато. Стосовно прибічників альтернативної медицини – скажу лише те, що це максимально(!) неоднорідний сегмент, об’єднаний спільними переконаннями, що заперечують (більшою чи меншою мірою) підходи традиційної медицини. В найбільш м'якому варіанті представники сегменту довіряють лише обраному "своєму" лікарю, до якого звертаються лише в приватному порядку (поза закладами).
Замість чесного аналізу всієї цієї архітектури, повного визнання поточної картини, збору об’єктивних даних щодо роботи медичної галузі наші «реформатори» обрали говорити мовою лише одного наративу. Він був і лишається адресованим лише одній когорті пацієнтів України з трьох – тим, хто лишився в фарватері державного (нині переважно комунального) медичного сегменту. Тим, серед яких досі багато наступників «пацієнтів СРСР» в плані святої впевненості в те, що МЕДИЦИНА МАЄ БУТИ БЕЗКОШТОВНА. Реформаторська пропаганда довбить саме їх свідомість: «держава за все заплатила», «вам все повинні надати безкоштовно», «скаржтеся на гарячу лінію, якщо попросити купити розхідник».
Іронія в тому, що значній частині населення України ці опорні тези глибоко пофіг.
Ті, хто обирає оплачувати меддопомогу самостійно – не суттєво, в приватній клініці сегменту ВІП чи в скромному кабінеті одного лікаря в спальному районі – НЕ ЗАЦІКАВЛЕНІ в тому, що сьогодні пропонує держава в частині медичного забезпечення.
Так само в цьому не зацікавлена і третя когорта, яка просто уникає лікарів та медичних закладів – вони їм не потрібні ні платно, ні безоплатно, ніяк.
Це лише початок розмови, і кожну тезу можна розгортати в окремий тред. Робитиму це поступово.
А по лінку в першому коментарі – ефір на тему медичних матриць з Олена Кістриця . Дякую за запрошення)`,
    bodyEn: `The Ukrainian Medical Matrix: Understanding How the System Actually Works

Before the 1990s, Ukraine had only state medicine — consumed by virtually the entire population. Then came global tectonic shifts, and from what was previously a monolithic patient cohort, two satellite segments broke off: users of the private medical sector, and adherents of alternative, traditional, and non-conventional medicine. Both groups shared one characteristic: protest flight from a mandatory state medicine that offered no alternative.

This is the origin of what I call the Ukrainian medical matrix — a structure of three co-existing systems that serve different population segments, operate under different financing and quality logics, and interact with each other in complicated and often dysfunctional ways.

The public sector retains the largest share of patient contact by volume, but is chronically underfunded and operates with significant informal payment layer. The private sector serves those with ability and willingness to pay, operates on market logic, but is unregulated in ways that create consumer risk. The alternative and functional medicine sector operates largely outside both professional regulation and public financing, and serves a population that has lost faith in both of the above.

Any honest analysis of Ukrainian healthcare must map this three-part structure — because policy interventions that target only one segment while ignoring the others tend to produce unintended consequences. A co-payment reform that affects only public facilities changes patient flow to private; a quality regulation that targets only private facilities leaves the informal alternative sector untouched.`,
    category: 'Ukraine Healthcare',
    tags: ['Ukraine', 'healthcare system', 'reform', 'analysis', 'private medicine'],
    publishedAt: '2024-08-08',
    photos: [],
  },
  {
    slug: 'patient-service-expectations-private-medicine',
    title: `"ЗРОБІТЬ МЕНІ СЕРВІС"`,
    titleEn: `"Give Me Service": Patient Expectations and the Realities of Private Medicine`,
    excerpt: `Про шквал скарг пацієнтів на "поганий сервіс в клініках" я чую в консалтингових процесах постійно від багатьох керівників та власників. Майже кожного дня, реально. І це прямі результати відомого козиря в українському приватному медичному сегменті: гіпертрофованої та доведеної до абсурду ідеї "ВСЕОХОПЛЮЮЧОГО СЕРВІСУ" в медицині. Прирівнювання клієнського сервісу в медичних закладах до звичного "пересічному українцю" по салонам краси та банківським установам. Привчення пацієнтів, що 10 хв затримки`,
    excerptEn: `"Give me service" — this phrase, in various formulations, has become the central demand driving patient choice in Ukrainian private medicine. The shift from Soviet-era expectations — gratitude for any care received — to consumer expectations of service, responsiveness, comfort, and choice has been rapid and, in many ways, healthy. Patients who understand that they are paying for a service and have the right to receive it competently and respectfully are better healthcare consumers. They ask ques`,
    body: `"ЗРОБІТЬ МЕНІ СЕРВІС"
Про шквал скарг пацієнтів на "поганий сервіс в клініках" я чую в консалтингових процесах постійно від багатьох керівників та власників. Майже кожного дня, реально.
І це прямі результати відомого козиря в українському приватному медичному сегменті: гіпертрофованої та доведеної до абсурду ідеї "ВСЕОХОПЛЮЮЧОГО СЕРВІСУ" в медицині. Прирівнювання клієнського сервісу в медичних закладах до звичного "пересічному українцю" по салонам краси та банківським установам. Привчення пацієнтів, що 10 хв затримки прийому - це обгрунтований привід облити клініку лайном в соцмережах. І ще й отримати ланцюгову реакцію суспільного схвалення та каскад відвертого булінгу медзакладу - без усвідомлення жодним із "суспільних прокурорів", що 1) почута лише одна версія, 2) це версія, вивернута на загал на емоціях, і 3) це версія не фахівця.
Чому і хто колись вирішив, що клініці нормально мати команду хіба що не аніматорів-розважальників, щоб людоньки не сумували під час очікування на медичну процедуру?! Але все одно, ні хвилиною більше, чим призначено по часу!!!
Чому і хто колись вирішив, що до пацієнта має бути приставлена клінікою нянька, яка буде нагадувати про наступний прийом та виясняти, чи все зрозуміло в призначеннях лікаря?! Ці ж пацієнти - це дієздатні люди, які якось справляються по життю з купівлею квитків, оплатою комунальних послуг, вирішенням безлічі дорослих питань, уточненням того, що здалося незрозумілим в будь-якій соціальній взаємодії. То чому український приватний сегмент зробив з них болванчиків, а турботу про цих болванчиків зробив невід'ємним обов'язком медичного закладу?
Коли клініки, кількість яких збільшувалась з 2000-х років як на дрожжах, а з 2014-15 років взагалі по експоненті, змагались за пацієнтів, роблячи ставку на ВИДИМЕ. Часто в ущерб реально значущим аспектам, що формують медичну якість.
Все це значно більшою мірою характерно для Києва.
А ще ця ідеологія дуже вдало зметчилась з наріжними рисами вітчизняного менталітету, що загального суспільного, що конкретного кланово-ієрархічного в охороні здоров'я. Але це окрема глибока розмова.
Пожинаємо плоди.`,
    bodyEn: `"Give Me Service": Patient Expectations and Private Medicine Realities

"Give me service" — this phrase, in various formulations, has become the central demand driving patient choice in Ukrainian private medicine.

The shift from Soviet-era expectations — gratitude for any care received — to consumer expectations of service, responsiveness, comfort, and choice has been rapid and, in many ways, healthy. Patients who understand that they are paying for a service and have the right to receive it competently and respectfully are better healthcare consumers. They ask questions, read before they visit, compare providers, and leave when they are treated badly.

But the commodification of healthcare carries risks that are specific to medicine. The conflation of service quality with clinical quality — assuming that a comfortable clinic with good communication equals medically excellent care — can lead to poor clinical decisions. Patients who report high satisfaction after receiving unnecessary tests ordered by a communicative, attentive doctor are not receiving better healthcare than those who receive a more abrupt but clinically appropriate consultation.

Private medicine in Ukraine has, in some cases, built its competitive position on service features rather than clinical outcomes. This is partly rational: service quality is visible and immediately experienced; clinical quality is difficult for patients to assess without specialist knowledge. But it creates a market dynamic where the most successful providers are not necessarily the most clinically excellent.

The solution is not to reduce service quality but to build patient health literacy and outcome transparency that allows clinical quality to become visible. This is a long-term project — but without it, "give me service" remains a demand for the wrong thing.`,
    category: 'Medical Business',
    tags: ['patient experience', 'service', 'private medicine', 'Ukraine', 'expectations'],
    publishedAt: '2024-10-31',
    photos: [],
  },
  {
    slug: 'ideas-ahead-of-time-medtech-innovation',
    title: `ТЕ, ЩО ВИПЕРЕДЖАЄ ЧАС`,
    titleEn: `Ideas That Are Ahead of Their Time in MedTech`,
    excerpt: `У впровадженні медичних інновацій є тонка та глибока специфіка, нерозуміння якої розробниками і маркетологами широкого профілю часто відіграє вирішальну роль у невдачах. Проте існує і загальний набір патернів, характерних для впровадження будь-яких інновацій у різних галузях. Серед іншого - це спільні бар'єри, подолання яких є неминучим етапом на шляху еволюції будь-якого продукту, запропонованого споживачам ВПЕРШЕ.`,
    excerptEn: `When an idea genuinely gets ahead of its time, recognition may come many years later — and usually by a completely different route than originally expected. In MedTech, ideas that are technically ahead of the market's readiness face a specific problem: the evidence base doesn't yet exist to support procurement at scale, the regulatory pathway is unclear, and the clinical champions who would use the technology haven't yet been trained to work with it. The technology sits in a liminal space betwee`,
    body: `ТЕ, ЩО ВИПЕРЕДЖАЄ ЧАС
У впровадженні медичних інновацій є тонка та глибока специфіка, нерозуміння якої розробниками і маркетологами широкого профілю часто відіграє вирішальну роль у невдачах.
Проте існує і загальний набір патернів, характерних для впровадження будь-яких інновацій у різних галузях. Серед іншого - це спільні бар'єри, подолання яких є неминучим етапом на шляху еволюції будь-якого продукту, запропонованого споживачам ВПЕРШЕ.
Це настільки ж неминуче, як бурі підліткового віку в житті людини, як етап притирки у сімейних динаміках і як період адаптації до змін в організаційній структурі, де новий підхід завжди стикається з інерцією наявних традицій.
Зараз я готуюсь до виступу на VIII Всеукраїнському Конгресі МЕДСПРАВА Цифрове видавництво Експертус з теми впровадження медичних стартапів. Підбираю приклади зі своєї колекції — випадки відторгнення інновацій, які згодом стали рутинними, звичними і навіть незамінними у різних сферах. Це стосується як фізичних продуктів, так і ідей (як в історії Земмельвейса, що спочатку зустріла жорсткий опір та знецінення "доказових лікарів" того часу , а згодом стала основою медичної практики).
Поділюсь однією з таких — захоплюючих! — історій.
Винахід склоочисника Мері Андерсон у 1902 році став одним із тих нововведень, які спочатку були знецінені та відторгнуті споживачами. Натхненна ідеєю покращити видимість для водіїв на засніжених дорогах та в дощову погоду, американська винахідниця Андерсон створила інноваційний - незнаний раніше! - пристрій, яким можна було керувати зсередини автомобіля, очищаючи лобове скло від снігу та дощу.
Автомобільні виробники того часу зустріли ідею дуже скептично та заперечували практичну необхідність такого пристрою. Недовіра до нового механізму зберігалася протягом понад десяти років.
Лише в 1916 році, зі зростанням популярності автомобілів і поступовим переходом до закритих кабін, автомобільні виробники почали усвідомлювати реальну необхідність забезпечення водіям надійного огляду дороги. Проблеми видимості ставали все більш очевидними, і в 1917 році інша винахідниця, Шарлотта Бріджвуд, удосконалила ідею Андерсон, представивши електричний склоочисник, що зробило пристрій ще більш зручним та функціональним.
Поступово склоочисники стали стандартною частиною кожного автомобіля. З 1920-х років вони вже сприймалися як обов'язкове обладнання, і автомобільні виробники почали масово включати їх в комплектації. Таким чином, минуло близько 15–20 років з моменту отримання патенту Мері Андерсон до широкого визнання та використання.
Такі приклади викликають у мене багато емоцій та роздумів – про те, наскільки подібною є природа і людей, і колективної свідомості та "колективного підсвідомого". Вони вчать смиренню та розумінню того, що коли продукт випереджає свій час, бар'єр його прийняття неминучий та значно виражений.
Хороша новина в тому, що швидкості сучасного світу стають дедалі вищими, і всі процеси, які раніше тривали довго, зараз прискорюються – за умови розуміння ринку, споживацької психології та ціннісних майндсетів усіх учасників процесу, економічних факторів, локальних та глобальних трендів. Щодо медицини та охорони здоров'я, то тут мені точно є що сказати )))
Приходьте на Конгрес.
https://seminar.expertus.com.ua/890-vlll-vseukrainskyi-konhres-medsprava`,
    bodyEn: `When MedTech Ideas Are Ahead of Their Time

When an idea genuinely gets ahead of its time, recognition may come many years later — and usually by a completely different route than originally expected.

In MedTech, ideas that are technically ahead of the market's readiness face a specific problem: the evidence base doesn't yet exist to support procurement at scale, the regulatory pathway is unclear, and the clinical champions who would use the technology haven't yet been trained to work with it. The technology sits in a liminal space between "interesting pilot" and "standard of care" — and for many technologies, they never cross that gap.

What changes over time to allow some ideas to eventually be adopted? The evidence accumulates. The regulatory pathway gets established — usually by someone else, in another country. The workforce gets trained to a sufficient level of familiarity. The reimbursement logic shifts. A clinical champion with sufficient institutional standing pushes the technology through procurement. A health crisis creates an opening — the pandemic accelerated digital health adoption by years.

The implication for MedTech founders is uncomfortable but important: having a good idea early is not sufficient. You need the patience and resources to survive the gap between idea and market readiness, the ability to navigate the evidence and regulatory pathways that will eventually make adoption possible, and the commercial intelligence to know when the window is opening.`,
    category: 'MedTech & AI',
    tags: ['innovation', 'MedTech', 'timing', 'healthcare', 'technology'],
    publishedAt: '2024-11-10',
    photos: [],
  },
  {
    slug: 'what-hurts-medical-business-ukraine',
    title: `Що болить у медичного бізнесу?`,
    titleEn: `What Hurts Medical Business in Ukraine: An Honest Assessment`,
    excerpt: `Коли власник каже: «клініка збиткова», це може означати дві абсолютно різні проблеми: Обидві «хвороби» важкі та можуть призвести до смерті закриття бізнесу, але мають різні етіологію / патогенез, та потребують абсолютно різних методів «лікування». Почнемо з першого: низький прибуток. Це означає, що доходи клініки не покривають витрати – зарплати персоналу, оренду, маркетинг, закупівлю розхідних матеріалів, в будь-який окремо взятий період.`,
    excerptEn: `What hurts in medical business? Reflecting on a series of consultations and the recurring patterns across different healthcare organisations. The first and most consistent pain point is the cash flow gap. Private medical facilities in Ukraine typically operate with a mismatch between the timing of service delivery and the timing of payment — particularly for facilities that work with insurance companies or corporate clients. Insurers pay with delays of 30 to 90 days. The facility pays staff, con`,
    body: `Що болить у медичного бізнесу?
Коли власник каже: «клініка збиткова», це може означати дві абсолютно різні проблеми:
 Низький прибуток
 Нестача оборотних коштів
Обидві «хвороби» важкі та можуть призвести до смерті закриття бізнесу, але мають різні етіологію / патогенез, та потребують абсолютно різних методів «лікування».
Почнемо з першого: низький прибуток.
Це означає, що доходи клініки не покривають витрати – зарплати персоналу, оренду, маркетинг, закупівлю розхідних матеріалів, в будь-який окремо взятий період.
Основні причини:
Помилки у ціноутворенні → низька маржинальність (в разі роботи в ПМГ – обмежені тарифи та неможливість вільного ціноутворення).
Завищені витрати → роздутий фонд оплати праці, дорога оренда, переплата на розхідних матеріалах, хаотичний безтолковий маркетинг без чіткої стратегії.
Проблеми з маркетингом → мало пацієнтів, низька впізнаваність, про клініку не знають, або знають не ті.
Неправильна бізнес-модель → попит на послуги менший, ніж очікувалось, сильна конкуренція, регуляторні обмеження. Або, що дуже актуально зараз, бізнес-модель втратила спроможність під тиском зовнішніх обставин (з регіону виїхала переважна більшість дітей - педіатричний пацієнтопотік скоротився майже до нуля).
Низька кількість повторних пацієнтів → звертаються переважно разово, без довгострокових відносин із клінікою (це може бути як частиною бізнес-моделі, так і проблемою).
За низької прибутковості «симптоматика» може проявлятися не одразу. Якщо на старті клініка має хороший фінансовий буфер, працює з грантами або отримує передоплати в силу специфіки медпослуг, власник може тривалий час не помічати загрози.
Для українських власників взагалі типово орієнтуватися не на звіт про фінансовий результат (P&L), а лише на поточні надходження. Структуру прибутковості бізнесу часто не аналізують ні по факту, ні, тим більше, в прогнозі, а дивляться лише на те, скільки є грошей на касі.
Коли рано чи пізно проблема стає очевидною, її намагаються вирішити, зазвичай, одним дуже небезпечним способом. Він називається «за будь-який рахунок».
Цей спосіб полягає в наступному. Власники клінік запрошують лікарів різних, неважливо яких спеціальностей для разових прийомів, і ці послуги часто вкрай низькомаржинальні, тому що відсоток гонорару зірок-одноднєвок – шалений.
Здають операційні «в оренду» – відомий українському приватному сегменту антикризовий засіб, що прямо порушує поточні ліцензійні вимоги.
Намагаються швидко розширити спектр послуг без чіткої стратегії, що ще більше розбалансовує бізнес та розмиває позиціонування.
Внаслідок великої плинності кадрів в пошуках «найбільш вигідних» та постійної каруселі лікарів-гастролерів різко погіршується якість операційного управління медзакладом. Виникають небажані ситуації, реалізуються численні ризики в медичних процесах.
Отже, перелічені кроки можуть додати «грошей на касі» в моменті та створити ілюзію стабільності, але не забезпечать довгострокового ефекту і не вирішать ключову проблему.
Що робити, якщо прибутковість дійсно низька?
 Переглянути бізнес-стратегію → з позицій не «так, як хочеться», а так, як є насправді. Тверезо оцінити ситуацію, якщо саме зовнішні фактори стали причиною занепаду бізнес-стратегії.
 Додати, за можливості, високоприбуткові послуги та ті, що збільшують повторні звернення.
 Переглянути ціноутворення - знову таки, якщо це можливо.
 Додати сегменти, що передбачатимуть нові джерела фінансування (платні послуги для державних медичних провайдерів).
 Посилити маркетинг → але не хаотично та безконтрольно, а чітко математично прораховуючи ROI.
 Провести аудит витратної частини. Знайти ті витрати, які не додають бізнесу підйомної сили.
 Разом з тим: багатьом відомі випадки жорсткої економії клінік «на туалетному папері» в кризові періоди. Проте, якщо «хворобою» є низька прибутковість, контроль витрат та жорстка оптимізація хоч і допоможуть втриматись на плаву, але самі по собі не врятують бізнес.
Про другу поширену проблему медичних закладів – дефіцит грошей в обороті - розповім в наступних постах.`,
    bodyEn: `What Hurts Medical Business in Ukraine: An Honest Assessment

What hurts in medical business? Reflecting on a series of consultations and the recurring patterns across different healthcare organisations.

The first and most consistent pain point is the cash flow gap. Private medical facilities in Ukraine typically operate with a mismatch between the timing of service delivery and the timing of payment — particularly for facilities that work with insurance companies or corporate clients. Insurers pay with delays of 30 to 90 days. The facility pays staff, consumables, and overheads immediately. This creates chronic liquidity pressure even in profitable facilities.

The second pain point is personnel. Finding qualified medical personnel has become dramatically more difficult since 2022. Military service has reduced the available pool of male physicians in certain specialties. International emigration has drawn away qualified professionals. Competition from European healthcare systems offering wages an order of magnitude higher creates constant pressure. The facilities that manage this best are those that have invested in developing internal culture and career pathways that give staff reasons to stay.

The third pain point is the regulatory environment. Ukraine's medical licensing system is designed for a pre-reform world — the requirements are frequently misaligned with contemporary clinical practice, the inspection process is unpredictable, and the administrative burden of documentation compliance diverts clinical time. Facilities that operate transparently — which is genuinely beneficial for quality — often face more administrative difficulty than those that cut corners, because transparent compliance makes problems visible.

The fourth pain point is pricing. Most private facilities in Ukraine undercharge for their services relative to their actual costs. The reasons are a combination of competitive pressure, inability to communicate value, and a lingering belief that price increases will drive patients away. In most cases, the opposite is true — patients in private medicine have a higher price ceiling than facilities assume.`,
    category: 'Medical Business',
    tags: ['medical business', 'private clinic', 'Ukraine', 'management', 'challenges'],
    publishedAt: '2025-02-08',
    photos: [],
  },
  {
    slug: 'primary-repeat-permanent-patients-typology',
    title: `ПЕРВИННІ / ПОВТОРНІ / ПОСТІЙНІ`,
    titleEn: `Primary, Repeat, Permanent: Patient Flow Typology in Private Medicine`,
    excerpt: `На вчорашньому онлайн-сніданку, організованому Спільнота Медичного Маркетингу, зайшла мова про первинних vs повторних пацієнтів. Цікава і корисна тема в управлінні медичним закладом, проте малодосліджена. Залишу тут ключові акценти, які я додала до дискусії. 1. Перш за все, заклад має узгодити всі визначення всередині команди. Часто власник, медичний директор, маркетолог, та інші розуміють терміни дуже по-різному (особливо, враховуючи плинність персоналу та швидкість змінюваності менеджерів у пр`,
    excerptEn: `PRIMARY / REPEAT / PERMANENT — a typology that I use extensively in working with private medical facilities, and which I think is underutilised in how Ukrainian clinics manage their patient relationships. PRIMARY patients are those visiting for the first time. They came because of advertising, a recommendation, or a search result. They know nothing about you beyond what they saw before arriving. They are evaluating everything simultaneously: location, reception quality, waiting time, communicati`,
    body: `ПЕРВИННІ / ПОВТОРНІ / ПОСТІЙНІ
На вчорашньому онлайн-сніданку, організованому Спільнота Медичного Маркетингу, зайшла мова про первинних vs повторних пацієнтів. Цікава і корисна тема в управлінні медичним закладом, проте малодосліджена. Залишу тут ключові акценти, які я додала до дискусії.
1. Перш за все, заклад має узгодити всі визначення всередині команди. Часто власник, медичний директор, маркетолог, та інші розуміють терміни дуже по-різному (особливо, враховуючи плинність персоналу та швидкість змінюваності менеджерів у приватному медичному секторі, та те, що подібні уявлення формуються попереднім досвідом).
Перше, що потрібно зробити, – це, спираючись на описи ключових медичних процесів, чітко визначити, в які моменти і кого вважати первинним, повторним чи постійним, «клініки» чи «лікаря», В2В чи В2С, і так далі.
2. Власники українських приватних клінік люблять порівнювати свої показники (EBITDA, частку фонду зарплат у виручці тощо), але враховуючи надзвичайну різношерстність облікових підходів, ці порівняння як правило дуже нерелевантні. Те ж стосується і "співвідношення первинних та повторних пацієнтів".
У впорядкованій системі управлінської звітності кожна подібна метрика має супроводжуватися чітким визначенням, хоча б у власній свідомості: «Наше співвідношення первинних та повторних пацієнтів – Х% до Y%, при тому що первинними ми вважаємо…, а повторними –…».
Цей підхід важливий не лише для поточного управлінського аналізу, але й для будь-яких перемовин, залучення партнерів, due diligence при продажі бізнесу або частки для залучення інвестора, оцінці бізнес-плану перед подачею на фінансування, і т. д.
3. Чітка система визначень дозволяє створити прозору та ефективну систему мотивації для персоналу - де продумано і прописано, в донесено, хто відповідає за залучення первинних, а хто - повторних пацієнтів. Якщо єдності в розумінні немає, ефективна мотивація неможлива. А в найгіршому випадку питання пацієнтопотоків стає некерованим, і проаналізувати його взагалі неможливо, які б цифри не діставали із CRM.
4. Категоризація пацієнтів потрібна для постановки бізнес-цілей, адаптованих до конкретного сегмента медицини та компанії. А ще це аналіз динамік та прогнозування розвитку, оптимізація маркетингових стратегій залежно від особливостей закладу.
Є спеціальності, де повторні пацієнти не є типовими (наприклад, разова по своїй суті, нерепетативна послуга). В інших – ціллю є саме прив’язка пацієнта до закладу, але й тут варто усвідомлювати сценарій: регулярне повернення на повторювану послугу чи перехід на інші послуги, коли в них виникає потреба.
5. Найбільш сприятливі, як на мене, сфери для повторного залучення пацієнтів: педіатрія раннього віку (через специфічну психологію батьків), яка значно постраждала через демографічні зміни під час війни, особливо на сході, а також у великих містах центральної України.
Косметологія та естетична медицина.
Мультипрофільні заклади також можуть робити ставку на «раз прийшовши – приходьте на будь-що інше». Проте, для вузькоспеціалізованого хірургічного центру краще працювати на амбассадорство бренду – пацієнти, швидше за все, не будуть регулярно повертатися, але отримавши власний позитивний досвід, можуть рекомендувати заклад максимально широко.
6. Ще я акцентувала типове когнітивне викривлення власника та персоналу. Люди, які живуть своїм закладом, професією та бізнесом, часто підсвідомо вважають, що з пацієнтами відбувається те саме. Але це не так. Нормальна людина не починає день із перегляду соцмереж клініки, щоб дізнатися, які нові лікарі з’явилися або які послуги впроваджені. Тим більше, зараз. Тому ефективний маркетинг має потрапляти в потрібний момент у потрібне місце.
7. Найбільші суперечки з питання первинних/повторних пацієнтів виникають у таких ситуаціях: лікарі-сумісники, які працюють у кількох клініках, лікарі з власним пацієнтопотоком, на яких клініка зробила ставку при працевлаштуванні, реферальні пацієнти, послуги, що передбачають етапні звернення, суттєво рознесені в часі.
Ну що, зробите дещо глибший аніж раніше аналіз ваших пацієнтопотоків? )`,
    bodyEn: `Primary, Repeat, Permanent: A Patient Flow Typology for Private Medicine

PRIMARY / REPEAT / PERMANENT — a typology that I use extensively in working with private medical facilities, and which I think is underutilised in how Ukrainian clinics manage their patient relationships.

PRIMARY patients are those visiting for the first time. They came because of advertising, a recommendation, or a search result. They know nothing about you beyond what they saw before arriving. They are evaluating everything simultaneously: location, reception quality, waiting time, communication with the doctor, the physical environment. The conversion rate from primary to repeat is the most critical metric for any private facility — and the one most facilities measure least accurately.

REPEAT patients have returned at least once. They have passed a basic trust threshold — they were not disappointed enough to leave. But they are not yet loyal. Each visit is still an evaluation. They are comparing you to their mental model of what good healthcare looks like, and potentially to experiences with other providers. The critical question here is: what is driving the return — habit, inertia, geographic convenience, or genuine clinical preference? Only the last of these is a durable competitive advantage.

PERMANENT patients are those who have made an active choice to anchor their healthcare relationship with your facility. They recommend you. They return even when it is inconvenient. They have lower price sensitivity. They communicate proactively. They are the economic foundation of a private medical business — and the hardest to create. Permanence is built through consistent clinical quality, communication that makes patients feel genuinely seen, and a relationship with the doctor that goes beyond episodic encounters.

Managing the progression from primary to repeat to permanent is a system management problem — not a spontaneous outcome of good clinical work.`,
    category: 'Medical Business',
    tags: ['patient management', 'private medicine', 'Ukraine', 'business model', 'loyalty'],
    publishedAt: '2025-02-20',
    photos: [],
  },
  {
    slug: 'pharmacy-market-ukraine-analysis',
    title: `ПРО АПТЕКИ`,
    titleEn: `On Pharmacies: The Ukrainian Market and Its Contradictions`,
    excerpt: `Прочитала пост про кадрову кризу в фармації. "Скоріше за все, будемо змушені переходити на європейську модель, — пише автор. — Більшість аптек працюватимуть тільки у будні, до 18:00. П’ятниця короткий день. Субота й неділя вихідні. У великих містах залишаться лише 1-2 чергові аптеки на все місто". Вкрай утруднений доступ до медичної допомоги в країнах Європи та Північної Америки - це факт і проблема, що катастрофічно наростає (особливо там, де охорона здоров'я така, яку наші "реформатори" взяли `,
    excerptEn: `On pharmacies. The Ukrainian pharmacy market is one of the most distinctive features of the country's healthcare landscape — and one of the least analysed in public policy discussions. Ukraine has one of the highest pharmacy density rates in Europe. In major cities, pharmacies occupy a commercial position comparable to coffee shops — ubiquitous, competitive, and operating on thin margins. This density reflects a specific historical dynamic: when access to public healthcare collapsed in quality a`,
    body: `ПРО АПТЕКИ
Прочитала пост про кадрову кризу в фармації.
"Скоріше за все, будемо змушені переходити на європейську модель, — пише автор. — Більшість аптек працюватимуть тільки у будні, до 18:00. П’ятниця короткий день. Субота й неділя вихідні. У великих містах залишаться лише 1-2 чергові аптеки на все місто".
Що я скажу з цього приводу 
Вкрай утруднений доступ до медичної допомоги в країнах Європи та Північної Америки - це факт і проблема, що катастрофічно наростає (особливо там, де охорона здоров'я така, яку наші "реформатори" взяли за приклад). І я дуже не люблю, коли бар'єри в доступі до лікарів-спеціалістів огортають в обгортку "забаганок розбещених українців".
Проте. Що стосується аптек, та укорінена в наших великих містах модель 24/7/365, коли ОДНОЧАСНО на районі в такому режимі працюють десятки аптек - таки надлишкова.
Європейська модель НЕ утруднює доступ до ліків. Це НЕ можна порівнювати з чергами на хірургічне втручання по року і більше, на просту діагностику по кілька місяців. Якщо виникає ургенція, то самостійний доступ до аптеки може навіть зашкодити, а інколи й фатально. Тим більше, що рішення відбуваються на емоціях. Ургенція передбачає медичну консультацію, а не зручну нічну аптеку біля дома. Але в переважній більшості випадків придбання ліків можна і потрібно планувати. Чим більша потреба в постійному прийомі ліків, тим більш це контрольований процес. Якщо потреба виникає раптово, дивись пункт про ургенцію. Але, знову таки, навіть в страшній "європейській моделі" в великих містах завжди по ночам та вихідним працюють кілька чергових аптек. Тобто, в ситуації "завтикали і не купили чергову пачку ліків постійного прийому" про повну недоступність мова не йде.
Мова йде про зручність для споживача.
Але де межа між ідеальною зручністю та допустимим навантаженням на персонал, який у нас прийнято і в хвіст, і в гриву? І наш такий бажаний і сервісний цілодобовий графік - це насправді знущання над працівниками. Тим більше, це багатогодинне перебування стоячи. З дуже сумнівним впливом на прибутковість аптечного бізнесу, насправді.
До речі, в деяких країнах аптекам суворо заборонено працювати вночі і в вихідні поза графіком чергувань. Навіть якщо власникам дуже хочеться.
Ну і ще: ті, хто не сприймає "європейську модель" роботи аптек, просто не розуміють, як живуть люди в невеликих містах та селах - і України, і закордону.
Лінк на пост - в коментарі.`,
    bodyEn: `On Pharmacies: The Ukrainian Pharmacy Market and Its Contradictions

On pharmacies. The Ukrainian pharmacy market is one of the most distinctive features of the country's healthcare landscape — and one of the least analysed in public policy discussions.

Ukraine has one of the highest pharmacy density rates in Europe. In major cities, pharmacies occupy a commercial position comparable to coffee shops — ubiquitous, competitive, and operating on thin margins. This density reflects a specific historical dynamic: when access to public healthcare collapsed in quality and convenience in the 1990s, pharmacies became the first and often only point of contact for many patients with minor illness, chronic disease management, and self-medication.

The consequences of this pattern are significant. Self-medication is widespread and creates specific risk profiles — antibiotic use without prescription, inappropriate dosing of over-the-counter medications, delayed presentation to physicians for conditions that require clinical assessment. The pharmacist, who in principle should serve as a triage and referral point, in practice is primarily a retail transaction processor without the clinical training, time, or incentive structure to perform this function.

The formal regulatory environment prohibits prescription-only medication dispensing without a prescription. The practical reality is different. The enforcement capacity and willingness to enforce is inconsistent. The result is a system where the formal rule exists, creates paperwork, but does not consistently protect patients.

What would a functional pharmacy policy look like? It would require: enforced prescription requirements with digital verification; pharmacist professional development that includes genuine clinical triage skills; remuneration models that reward clinical service rather than volume sales; and a patient culture that sees the pharmacist as a healthcare professional rather than a shop assistant.`,
    category: 'Medical Business',
    tags: ['pharmacy', 'Ukraine', 'market', 'healthcare', 'reform'],
    publishedAt: '2025-02-26',
    photos: [],
  },
  {
    slug: 'nhs-england-reform-starmer-abolition',
    title: `Що таке NHS England – і чому Кір Стармер скасовує його?`,
    titleEn: `What Is NHS England — and Why Is Starmer Abolishing It?`,
    excerpt: `Додам до вчорашнього повідомлення для ясності того, що відбувається. Бо захисники реформи прийшли з "запереченнями", що це не про ту NHS, а про іншу, а у "тої" все добре. Тож, NHS England є так званим "quango" – тобто незалежним від уряду неурядовим органом. Уряд називає NHS England "найбільшим quango у світі". Ця організація спонсорується Департаментом охорони здоров'я та соціального забезпечення та співпрацює з установами NHS по всій Англії, щоб забезпечувати "кращі результати для наших пацієн`,
    excerptEn: `What is NHS England — and why is Starmer abolishing it? NHS England is the arm's-length body that manages the National Health Service in England — commissioning services, setting priorities, managing contracts with hospitals and primary care, and allocating the NHS budget. It was created in 2013 as part of the Health and Social Care Act, which sought to separate the political function (the Department of Health) from the operational management function. The theory was that arm's-length management`,
    body: `Що таке NHS England – і чому Кір Стармер скасовує його?
Додам до вчорашнього повідомлення для ясності того, що відбувається. Бо захисники реформи прийшли з "запереченнями", що це не про ту NHS, а про іншу, а у "тої" все добре.
Тож, NHS England є так званим "quango" – тобто незалежним від уряду неурядовим органом. Уряд називає NHS England "найбільшим quango у світі".
Ця організація спонсорується Департаментом охорони здоров'я та соціального забезпечення та співпрацює з установами NHS по всій Англії, щоб забезпечувати "кращі результати для наших пацієнтів" (!!!!!!!!!!)
На сьогодні вона має сім регіональних підрозділів та штат із 13 000 співробітників.
Чому NHS England скасовується?
У четвер прем'єр-міністр оголосив, що ліквідує NHS England, щоб "надати більше повноважень медичному персоналу та поставити пацієнтів на перше місце".
NHS England тепер буде інтегровано у Департамент охорони здоров'я та соціального забезпечення, щоб уникнути дублювання функцій між ними. Це частина ширшого плану Лейбористської партії щодо підвищення ефективності державного сектора.
Прес-секретар прем'єр-міністра пояснив: "Якщо дві структури виконують однакові функції, очевидно, що є можливість для оптимізації, а отримані заощадження можуть бути спрямовані на безпосереднє покращення медичних послуг".
Уряд сподівається, що цей крок дозволить перерозподілити ресурси на медичну допомогу замість "непотрібного адміністрування", а також поверне увагу до місцевих громад і підвищить підзвітність у системі охорони здоров'я.
Рішення також ухвалене на тлі прогнозованого дефіциту NHS England у 6,6 мільярда фунтів стерлінгів у 2025/26 фінансовому році.
Стармер заявив, що цей крок допоможе зменшити надмірну бюрократію та виправити наслідки реформи NHS, яку запровадив уряд коаліції на чолі з консерваторами у 2012 році.
Міністр охорони здоров'я Вес Стрітінг зазначив, що ця зміна також викликана складною економічною ситуацією у Великій Британії.
"Коли грошей бракує, ми не можемо дозволити собі таку складну бюрократичну систему з двома організаціями, що виконують однакові функції. Нам потрібно більше виконавців і менше контролерів, тому я передаю ресурси та відповідальність на місця", – сказав він.
Тимчасовий генеральний директор NHS England сер Джеймс Макі заявив, що це рішення дозволить заощадити сотні мільйонів фунтів щорічно та спрямувати ці кошти безпосередньо на потреби пацієнтів.
Що буде далі?
Хоча процес ліквідації NHS England розпочинається негайно, він, за словами представників уряду, займе близько двох років.
У четвер Вес Стрітінг оголосив у парламенті, що буде скорочено 10 000 робочих місць.
Також уряд анонсував три ключові зміни в системі охорони здоров'я:
Перехід від аналогових до цифрових технологій.
Фокус на профілактиці, а не лише лікуванні захворювань.
Зміщення акценту з лікарень на місцеві громади.
Департамент охорони здоров'я та соціального забезпечення також зазнає деякого скорочення, але при цьому отримає більше повноважень, а міністр охорони здоров'я матиме безпосередній контроль над NHS.
МОЇ ВИСНОВКИ.
Функціонально - НСЗ Англії є ЧАСТИНОЮ загальної НСЗ, бо "оптимізує" надання медичної допомоги. І те, що в еталонній (загалом і для нас конкретно) системі ОЗ, в самій її серцевині, РАПТОМ виявилося, що мільярдні бюджети зливаються на дублюючі, непотрібні, зайві функції - це є дуже знаково.
Знаково, що це відбулося саме зараз і саме в Британії - з якої, власне, почалася історія пануючих європейських систем.`,
    bodyEn: `What Is NHS England — and Why Is Starmer Abolishing It?

What is NHS England — and why is Starmer abolishing it?

NHS England is the arm's-length body that manages the National Health Service in England — commissioning services, setting priorities, managing contracts with hospitals and primary care, and allocating the NHS budget. It was created in 2013 as part of the Health and Social Care Act, which sought to separate the political function (the Department of Health) from the operational management function. The theory was that arm's-length management would improve operational decision-making by removing it from direct political interference.

In practice, the arm's-length model created a different set of problems: accountability diffusion (when things go wrong, who is responsible — the Department of Health or NHS England?), organisational complexity, and a management overhead that the current government characterises as excessive.

Starmer's decision to abolish NHS England and bring its functions back into the Department of Health represents a reversal of the 2013 logic. The argument is that better political accountability and reduced administrative duplication will improve NHS performance.

This is a significant restructuring at a moment when the NHS faces enormous operational pressures: a waiting list of approximately 7.5 million people, a workforce shortage, and post-pandemic backlogs that have not been cleared. Whether the restructuring addresses any of these operational problems is genuinely uncertain. Structural reorganisations typically absorb management attention and energy — at least in the short term — rather than generating it.

The lesson for Ukraine: governance architecture matters, but it does not substitute for adequate financing and workforce capacity.`,
    category: 'Healthcare Systems',
    tags: ['NHS', 'UK', 'healthcare reform', 'England', 'governance'],
    publishedAt: '2025-03-15',
    photos: [],
  },
  {
    slug: 'why-ukrainian-medicine-survives-wartime',
    title: `ПОДАЧА НА ҐРАНТ - ТРЕБА ПРЕЗУ?`,
    titleEn: `Why Ukrainian Medicine Survives in Wartime`,
    excerpt: `«У нас є можливість податись на ґрант, потрібна презентація» – один з дуже частих запитів зараз. Найпопулярніші напрямки, з великим відривом – реабілітація та психічне здоров’я, але загалом перелік широкий. Нерідко звертаються вже з готовими презентаціями проєктів, розробленими самостійно або за допомогою маркетологів. У таких випадках pptx, оформлені більш-менш якісно з дизайнерської точки зору, зазвичай містять переважно фотографії з українських ЗМІ та особистих архівів засновників. Часто при `,
    excerptEn: `Why does Ukrainian medicine survive? I have been reflecting on this after a series of discussions with colleagues across different regions of the country. The answer is not primarily institutional — the formal structures of the healthcare system are under enormous stress. It is primarily human. Ukrainian healthcare professionals, in conditions that would have been considered unimaginable in peacetime, continue to provide care with a combination of improvisational skill, professional commitment, `,
    body: `ПОДАЧА НА ҐРАНТ - ТРЕБА ПРЕЗУ?

«У нас є можливість податись на ґрант, потрібна презентація» – один з дуже частих запитів зараз. Найпопулярніші напрямки, з великим відривом – реабілітація та психічне здоров’я, але загалом перелік широкий.
Нерідко звертаються вже з готовими презентаціями проєктів, розробленими самостійно або за допомогою маркетологів. У таких випадках pptx, оформлені більш-менш якісно з дизайнерської точки зору, зазвичай містять переважно фотографії з українських ЗМІ та особистих архівів засновників. Часто при цьому запит видозмінений: "нас попросили додати цифри..."
У темі про ґранти на медицину, реально народженій війною, є кілька типових помилок, і ось найбільш часті.
1. Вважати презентацію чарівним ключиком до серця потенційного інвестора або грантодавця.
Типу, побачить, захопиться з першого погляду, дверцята до скарбниці клацнуть, очікуваний бюджет в кишені.
На практиці все інакше. Перше знайомство та демонстрація ідеї – це лише прелюдія. Завдання ініціатора – сформувати фундамент для подальших відносин і правильно познайомити з проєктом. І до цього треба ретельно готуватись: змістово, технічно, ментально й енергетично. Усі необхідні навички можна засвоїти та відпрацювати. І презентація в цьому всьому - лише один компонент.
Глобально ж рішення про фінансування – це саме процес, а не разова подія. І на цьому шляху, який часто триває місяцями, важливо знати, що питати у партнерів, які умови формулювати самостійно, і як про все це домовлятися.
2. Вважати презентацію самодостатнім інструментом і не готуватись до її показу.
3. Вважати, що існує універсальна фінансова модель для будь-якого донора.
Перша редакція фінансової моделі – це лише те, що кладеться на стіл переговорів. Далі йде узгодження планів і очікувань, виявлення обмежень і можливостей – з обох сторін. Чим сирішим є проєкт (коли немає фізичного закладу, обладнання, персоналу), тим ширшим буде простір для змін у фінансовій моделі.
4. Вважати, що якщо планується неприбутковий проєкт, донору взагалі не будуть цікаві цифри.
Насправді, інвестиційний та витратний бюджети в неприбутковому проєкті мають бути розраховані не менш ретельно, аніж в комерційному, і за всіма правилами фінансової звітності.
5. Ігнорувати питання персоналу.
Я постійно наголошую: можна побудувати найновішу інфраструктуру чи встановити мобільні госпіталі, можна закупити або отримати найсучасніше обладнання й медикаменти – але без лікарів і медсестер заклад залишатиметься мертвою оболонкою, а проект взагалі не запрацює. Хороших лікарів у потрібній кількості неможливо "закупити" чи отримати як гуманітарну допомогу. Кадровий компонент потребує найбільш тривалого стратегічного планування й має бути опорним у проєктній роботі. І це набагато складніше, ніж будувати за кошти донорів чергові "найсучасніші центри" – особливо на фоні скорочення діючої мережі (але це вже окрема тема).
Є ще 6, 7, і так далі, проте суть думаю зрозуміла.
На жаль, велика частина тих, хто готує проєкти "під грант", взагалі не думає про персонал. Особливо, коли ініціатори проєкту - люди не з медицини, і вони щиро вважають, що "персонал підбере HR на сайтах пошуку роботи".
Звісно, є випадки, коли все узгоджено заздалегідь, і презентація потрібна лише формально, як галочка. Є випадки, коли одній або навіть всім сторонам фактично байдужа реальна доля проєкту... Це дивно бачити, але це так.
Проте якщо це не ваш сценарій, давайте готуватись до співпраці з майбутніми партнерами серйозно.
Якісно.
Разом.`,
    bodyEn: `Why Ukrainian Medicine Survives in Wartime

Why does Ukrainian medicine survive? I have been reflecting on this after a series of discussions with colleagues across different regions of the country.

The answer is not primarily institutional — the formal structures of the healthcare system are under enormous stress. It is primarily human. Ukrainian healthcare professionals, in conditions that would have been considered unimaginable in peacetime, continue to provide care with a combination of improvisational skill, professional commitment, and sheer stubbornness that I find genuinely remarkable.

But calling it a survival story risks understating what is happening. It is not just survival — there are genuine adaptations and innovations that have emerged from wartime conditions. Mobile medical missions have scaled rapidly. Telemedicine adoption, which was marginal before the war, has become normalised for a significant portion of specialist consultations. Hospital logistics have been radically restructured in response to security conditions. International clinical partnerships have created professional development pathways that did not exist before.

The risk is that wartime adaptations are treated as temporary rather than as signals about what Ukrainian healthcare could look like permanently. Mobile care models that work for displaced populations could transform rural healthcare access. Telemedicine protocols developed for wartime follow-up could become standard post-war practice. The international professional connections forged during the war represent intellectual capital that should be sustained.

The deeper question is whether the institutional architecture of Ukrainian healthcare is being redesigned in parallel with the operational adaptation — or whether the war-era adaptations will simply be reversed when conditions normalise, and the pre-war system logic reasserts itself.`,
    category: 'Ukraine Healthcare',
    tags: ['Ukraine', 'wartime medicine', 'resilience', 'healthcare system', 'war'],
    publishedAt: '2025-04-26',
    photos: [],
  },
  {
    slug: 'crisis-of-trust-in-medicine-post-covid-2025',
    title: `КРИЗА ДОВІРИ В МЕДИЦИНІ`,
    titleEn: `Crisis of Trust in Medicine: Causes, Dynamics, and the Path Forward`,
    excerpt: `Вже багато разів я чула від представників фармацевтичного бізнесу про нову проблему – критичне падіння довіри споживачів. Це фіксують в дослідженнях різні гілки фармбізнесу з різних країн. Причиною вважають пандемію та все, що навколо неї відбувалося, але я вважаю, що ковідна історія лише спрацювала як каталізатор, а справжні причини глибші і назрівали давно.`,
    excerptEn: `The crisis of trust in medicine is one of the defining features of contemporary healthcare — and it is more complex than the simplistic "anti-vaxxer" framing suggests. Trust in medicine operates at multiple levels simultaneously: trust in an individual physician, trust in a specific healthcare institution, trust in the medical profession as a whole, and trust in the healthcare system and its governance. These are related but distinct. A patient can deeply trust their personal family doctor while`,
    body: `КРИЗА ДОВІРИ В МЕДИЦИНІ
Вже багато разів я чула від представників фармацевтичного бізнесу про нову проблему – критичне падіння довіри споживачів. Це фіксують в дослідженнях різні гілки фармбізнесу з різних країн. Причиною вважають пандемію та все, що навколо неї відбувалося, але я вважаю, що ковідна історія лише спрацювала як каталізатор, а справжні причини глибші і назрівали давно.
Двічі поспіль це питання – «що Фармі робити з кризою довіри?» -- пролунало як коментар із залу, як запит панелістам на крупних заходах з охорони здоров’я, які я відвідувала.
Про що говорять джерела?
Про те, що п’ять років по тому, як світ зустрів COVID-19, постраждала не лише довіра до фарми, а й до медицини як такої, і досі не повернулися на доковідний рівень.
У 2020–2021 роках фармацевтичні компанії отримали безпрецедентний кредит довіри: понад 70% респондентів у світі вважали, що саме фарма врятує ситуацію (Edelman, 2020). Pfizer і Moderna мали найвищі рейтинги за всю історію спостережень (Caliber).
Проте у 2023–2024 ситуація кардинально змінилася:
 Репутація провідних фармкомпаній впала до рівня 2018 року, а Pfizer, Moderna, AstraZeneca – у нижній частині рейтингу довіри серед усіх гравців індустрії (Caliber, 2023).
 Вакцинація проти COVID-19 втратила підтримку навіть серед частини медиків: кожен четвертий медпрацівник в США сумнівається в її доцільності, навіть попри власну вакцинацію (NPJ Vaccines, 2024). І це не лише про ковід – падає довіра й до рутинної все більш комплексної імунізації дітей.
 У 2024 році 22% американців вважають, що краще перехворіти на COVID-19, ніж вакцинуватися. Це не окремі фріки-прихильники теорій змов, це більш ніж п’ята частина популяції. І це не просто інформаційний розрив, це суспільний ціннісний конфлікт (Axios, KFF, 2024).
 78% американців або вірять принаймні в одну з тез, які йдуть врозріз з мейнстримною медичною позицією щодо COVID-19, або не впевнені, чи вона правдива, чи ні.
Альтернативні інтерпретації пандемії все більш активно циркулюють в традиційних медіа, включно з великими телемовниками (J Med Internet Res, 2024).
 І нарешті – довіра до лікарів і лікарень у США знизилася з 71% у 2020 до 40% у 2024 (CHIP50).
Все це – симптом системної кризи. Що її спричинило?
• тривала тінь фармскандалів (Gallup, 2019);
• відчуття непрозорості в тому, хто і як приймав рішення;
• відсутність адекватного діалогу у самих лікарів, в медичних спільнотах – як на рівні практичної медицини, так і в медичній науці.
В українському фейсбуці досі не рідкість виступи про-вакцинаторів, що заходять дуже далеко, аж до знецінення розумових здібностей тих, хто просто лише задає питання та не погоджується вірити в «операцію-вакцинацію» як новий стиль життя. Ці люди не усвідомлюють, що в світі, де довіра до офіційних структур суттєво ослабла, саме використання «термінів» на кшталт "фейк", «дезінформація», «хибна теза", «зніміть шапочку з фольги» і т.д. викликає ще більшу недовіру.
Словосполучення «доказова медицина» та «доказовий лікар» стали Абирвалгами однієї частини населення (часто безмежно далеких від істинного розуміння суті EBM, але інша частина усвідомила тим часом, що «доказовість» певною мірою завжди є похідною від позиції. Це як питання хорошого юриста: ми продаємо чи купуємо? Дуже, дуже багато пересічних людей по всьому світу розібрались з цим за останні 5 років.
Що може допомогти відновити довіру до фарми і до медицини?
На одному з івентів я озвучила свої думки в зал.
1. Вміння визнавати помилки, сміливість говорити про них відкрито.
2. Відмова від прирівнювання понять «доказова медицина» та «гарантоване одужання» в будь-якій коммунікації, що з лікарями, що на загал (щодо цього, один з представників дуже-дуже Біг Фарми підтримав мене і додав: «Так, нам треба відмовитись від ролі Бога, яку ми грали протягом десятиліть»)
3. Відкрита розмова із суспільством щодо всієї різноманітності оціночних понять в медичній науці. Що є гіпотезою, що є її локальним підтвердженням, що є доведеним фактом та яке місце цього факту в загальній канві клінічних процесів, рішень та очікувань.
4. Повага до людей та справжнє, а не декларативне долучення до прийняття клінічних рішень. В світі, де поширені ідеї про можливість зміни статі чи асистованого вмирання за бажанням, дуже дивно не мати права вибору, чи використовувати певний (інвазивний!) метод – тим більше, за таких обставин, як 5 років тому.
Джерела:
1. Caliber Pharma Reputation Index, 2023
2. Edelman Trust Barometer 2018–2020
3. NPJ Vaccines, 2024 (Dudley et al.)
4. Axios, 2024 (Bettelheim, Owens)
5. Pew Research 2021–2024
6. J Med Internet Res, 2024 (Kisa et al.)
7. CHIP50 Study / Northeastern University, 2024
8. Gallup, 2019
9. KFF COVID Vaccine Monitor, 2021–2024
10. CDC / Impact Wellbeing Initiative`,
    bodyEn: `Crisis of Trust in Medicine: Causes, Dynamics, and the Path Forward

The crisis of trust in medicine is one of the defining features of contemporary healthcare — and it is more complex than the simplistic "anti-vaxxer" framing suggests.

Trust in medicine operates at multiple levels simultaneously: trust in an individual physician, trust in a specific healthcare institution, trust in the medical profession as a whole, and trust in the healthcare system and its governance. These are related but distinct. A patient can deeply trust their personal family doctor while being profoundly sceptical of pharmaceutical companies. A patient can have high trust in surgery while being uncertain about psychiatric medication. The aggregation problem — measuring "trust in medicine" as a single variable — conceals more than it reveals.

The post-COVID period has produced genuinely complex trust dynamics. On one side: the rapid development and deployment of effective vaccines demonstrated what medicine can achieve with adequate resources and political support. On the other: the communication failures, policy inconsistencies, and the visible politicisation of public health decisions gave substantial ammunition to those who were already sceptical of medical authority.

In Ukraine, the trust question is additionally complicated by the legacy of Soviet medicine — a system in which professional authority was used to serve state interests rather than patient interests — and by the post-Soviet transition period, in which informal payment systems and uneven quality further eroded institutional trust.

What rebuilds trust? The research is consistent: transparency, honesty about uncertainty, consistent behaviour over time, and visible accountability when things go wrong. These are institutional properties that cannot be manufactured through communication campaigns — they require genuine changes in how healthcare institutions operate and how they relate to the populations they serve.`,
    category: 'Healthcare Systems',
    tags: ['trust', 'medicine', 'doctor-patient', 'crisis', 'Ukraine'],
    publishedAt: '2025-05-10',
    photos: [],
  },
  {
    slug: 'singapore-healthcare-system-review',
    title: `ОГЛЯД СВІТОВИХ СИСТЕМ ОХОРОНИ ЗДОРОВʼЯ. Випуск 3. Сінгапур – піклуйся про себе сам, а держава допоможе.`,
    titleEn: `Singapore Healthcare: Care for Yourself — the State Will Help`,
    excerpt: `Продовжуємо розглядати різні моделі охорони здоров’я та зупинимось на Сінгапурі – дійсно унікальному випадку. Ця невелика країна чітко демонструє, як витрачаючи до 5% ВВП на медицину, мати одні з найкращих показників тривалості життя в світі, та надзвичайно низький рівень дитячої смертності. Модель Сінгапуру абсолютно відмінна від європейської логіки «безкоштовна медицина для всіх в повному обсязі без жодних умов». Ключову роль відіграє особиста відповідальність громадянина за свої медичні витра`,
    excerptEn: `Overview of global healthcare systems. Issue 3: Singapore — take care of yourself, and the state will help. Singapore's healthcare system is consistently ranked among the most effective in the world on the standard metrics: health outcomes are excellent, life expectancy is among the highest globally, administrative efficiency is high, and public expenditure is relatively low as a proportion of GDP compared to countries with comparable outcomes.`,
    body: `ОГЛЯД СВІТОВИХ СИСТЕМ ОХОРОНИ ЗДОРОВʼЯ. Випуск 3. Сінгапур – піклуйся про себе сам, а держава допоможе.
Продовжуємо розглядати різні моделі охорони здоров’я та зупинимось на Сінгапурі – дійсно унікальному випадку. Ця невелика країна чітко демонструє, як витрачаючи до 5% ВВП на медицину, мати одні з найкращих показників тривалості життя в світі, та надзвичайно низький рівень дитячої смертності.
Модель Сінгапуру абсолютно відмінна від європейської логіки «безкоштовна медицина для всіх в повному обсязі без жодних умов». Ключову роль відіграє особиста відповідальність громадянина за свої медичні витрати – у поєднанні з дуже чітким державним регулюванням, структурованим і комплексним.
Після здобуття незалежності у 1965 році Сінгапур був бідною країною без розвиненої соціальної інфраструктури. Початкові спроби побудувати класичну модель безкоштовної медицини не вдались: держава просто не мала ресурсів, щоб забезпечити всіх якісною безоплатною допомогою в повному обсязі (нічого не нагадує?).
В 1984 році уряд на чолі з Лі Куан Ю запустив реформу, що змінила наріжний підхід до охорони здоров'я: кожного працюючого громадянина зобов’язали відраховувати частину своєї зарплати на особистий ощадний рахунок – Central Provident Fund (CPF). На сьогодні ставка внеску складає до 37% заробітку, який розподіляється:
Ordinary Account (OA) – для купівлі житла, освіти та особистих інвестицій (23%),
Special Account (SA) – на формування особистого фонду пенсійних заощаджень (6%),
Medisave Account (MA) – для покриття медичних витрат (8%).
Головна ідея полягала в тому, що держава не централізовано фінансує медицину, а зобов'язує кожного громадянина створювати власний фінансовий соціальний резерв, в тому числі на лікування. Зверніть увагу: всі три статті мають інвестиційний характер. Конкретні відсотки не жорстко фіксовані, а змінюються з віком, наприклад, після 50 років зростає питома вага заощаджень на SA та МА.
«Ми створюємо умови, де люди самі відповідальні за своє здоров'я, а держава стежить за чесністю правил», – так формулював суть підходу Лі Куан Ю. І саме цей принцип існує по сьогодні, переживши більшість політичних партій при владі.
Медична система Сінгапуру будується на трикомпонентній зв'язці Medisave – MediShield Life – MediFund, яка забезпечує поступову фінансову підтримку залежно від потреби. Розберемо рівні захисту громадян поетапно.
Розпочнемо з Medisave. Кожен громадянин або резидент Сінгапуру щомісяця автоматично відраховує від 8% до 10,5% своєї заробітної плати на персональний медичний ощадний рахунок Medisave, який є частиною системи CPF. Для найманих працівників ці внески списуються автоматично через роботодавця, а самозайняті особи зобов'язані самостійно сплачувати внески на Medisave, якщо їхній річний дохід перевищує 6000 SGD.
Кошти з Medisave використовуються для оплати амбулаторного лікування, госпіталізацій, операцій, пологів. При чому, гроші з Medisave не можна витрачати на косметичні процедури, пластичні операції, які не є обовʼязковими або лікування за кордоном (за винятком окремих затверджених випадків). І найцікавіше: якщо кошти з Medisave не використані, вони продовжують накопичуватися з нарахуванням відсотків та можуть піти на оплату лікування членів родини, а після смерті власника передаються у спадок.
Другий рівень захисту – MediShield Life, страхова парасоля від катастрофічних витрат. Ця страховка є обов'язковою, і страхові внески за неї списуються безпосередньо з рахунку Medisave. Середній розмір щорічної премії становить від 66 до 815 SGD, залежно від віку. MediShield Life покриває великі витрати у випадку тяжких захворювань, таких як онкологічні, або тривалих госпіталізацій з інших причин. Cтрахове покриття MediShield Life діє тільки після сплати франшизи (Deductible) та співстрахування (Co-payment), і майже не поширюється на лікування у приватних клініках.
Третім рівнем захисту є MediFund. Якщо після використання коштів з Medisave та страхового покриття MediShield Life у пацієнта все ще залишається непокритий борг за лікування, він може звернутися по допомогу до MediFund. Це спеціальний державний фонд, який покриває тільки дійсно необхідні базові медичні витрати. Рішення про надання допомоги ухвалюють спеціальні комісії лікарень після оцінки фінансового стану пацієнта.
Виникає питання: де допомога держави, якщо кошти на первинній ланці – це кошти громадянина, які він сам відкладає? Проте не все так просто: держава у Сінгапурі субсидує лікування лише в державних лікарнях, і розмір допомоги залежить від обраного класу палати. У палаті C субсидія може сягати до 80%, у B2 – до 50%, у B1 – близько 20–30% [1]. При виборі палати A або лікуванні в приватній клініці субсидія не надається. Чим комфортніші умови лікування, тим меншою буде державна підтримка. Так азійські суспільства не декларативно та популістськи, а дієво та чесно демонструють високу схильність до колективної відповідальності.
Проте навіть така ефективна система не застрахована від викликів. Сінгапур також, як і багато розвинених країн світу, став заручником власного успіху: тривалість життя суттєво зросла, але разом із нею зросло і фінансове навантаження на охорону здоров’я [2]. Система, що забезпечила громадянам довге активне життя, тепер змушена витрачати все більше грошей та ресурсів на обслуговування старіючого населення, з високою поширеністю хронічних захворювань і потребою у догляді. Тільки за останнє десятиліття витрати на медицину подвоїлися: з 9 мільярдів SGD у 2015 році до 20,9 мільярдів у 2025-му, і за прогнозами можуть досягти 30 мільярдів вже до 2030 року [3].
Таким чином, головний виклик для Сінгапуру сьогодні – збереження балансу між індивідуальною відповідальністю і вже неминучим зростанням державних витрат у реальності старіння населення. Якщо Сінгапур не адаптує систему фінансування до зростаючих потреб літнього населення, існує ризик повторити шлях системи NHS – від зразка ефективності до появи недофінансування та перенавантаження.
Важливо, що система охорони здоровʼя в Сінгапурі – це результат поступових змін протягом кількох десятиліть, що дозволило уникнути спротиву з боку суспільства. Окрім того, подібна модель може ефективно існувати лише за умови повної прозорості дій держави, і відсутність корупції в Сингапурі – це один з ключових чинників досягнутого успіху. Це унікальна модель, де кожен громадянин сам будує свій фінансовий резерв для медицини, а держава підстраховує там, де це справді необхідно.
І ще. Я вважаю, що сингапурський кейс доводить: без конкретно визначеної особистої відповідальності громадян неможливо побудувати стабільну та надійну медичну систему – і це справедливо не лише для благополучних, але й для проблемних суспільств.
Як вам така система?
(далі буде)`,
    bodyEn: `Singapore Healthcare: Care for Yourself — the State Will Help

Overview of global healthcare systems. Issue 3: Singapore — take care of yourself, and the state will help.

Singapore's healthcare system is consistently ranked among the most effective in the world on the standard metrics: health outcomes are excellent, life expectancy is among the highest globally, administrative efficiency is high, and public expenditure is relatively low as a proportion of GDP compared to countries with comparable outcomes.

The model rests on several distinctive features. First: a mandatory individual savings mechanism (Medisave) that requires citizens to set aside a proportion of income for their own and their family's healthcare costs. This shifts a portion of financing responsibility to the individual level in a formalised way, creating what policymakers describe as appropriate cost-consciousness without the catastrophic risk exposure of purely out-of-pocket systems. Second: a tiered government subsidy structure — different levels of ward and facility choice correspond to different subsidy levels, making the trade-off between cost and amenity explicit and individually chosen. Third: Medishield Life, a mandatory catastrophic insurance scheme that protects against high-cost events. Fourth: a substantial primary care system, with a mix of public polyclinics and private general practitioners operating under a co-payment framework.

What can other systems learn from Singapore? The personal responsibility element works in a context of high institutional trust, economic stability, and full employment — conditions that are not transferable wholesale. The tiered subsidy logic is worth studying: making trade-offs explicit and individual rather than implicit and collective has real advantages for both allocation efficiency and patient empowerment.

What cannot be copied: Singapore is a city-state with unusual demographic and economic characteristics. The policy toolkit is shaped by those characteristics in ways that limit direct transfer.`,
    category: 'Healthcare Systems',
    tags: ['Singapore', 'healthcare system', 'comparative', 'financing', 'reform'],
    publishedAt: '2025-05-26',
    photos: [],
  },
  {
    slug: 'prevention-not-about-healthcare-alone',
    title: `Українській медичній спільноті багато років "продавали" (і досі продають) ідею про те, що у нас усе “не доказово”, “олдскульно”, “не по-європейськи” і таке інше. Дійсно, будь-які інноваційні рішення справді впроваджуються в медицину повільно – і навіть поодинокі та / або локальні історії успіху поки що зовсім не тягнуть на системні трансформації.`,
    titleEn: `Why Change Comes Slowly to Ukrainian Medicine: Systemic Barriers Beyond the Clinic`,
    excerpt: `Майже завжди провину за ці труднощі покладають на саму медицину – лікарів, лікарні, "залишки системи Семашка". Мовляв, не гнучкі, не зацікавлені, саботують. У цьому є велика частка правди. Але далеко не вся. По-перше. Подібні труднощі з інноваціями та диджиталізацією характерні не тільки для України. Є ті країни в Європі та світі, хто виривається вперед, є ті, хто буксує, але в цілому проблематика виглядає як серйозна, системна і слабо керована. І Україна – не на останніх позиціях, як би це не н`,
    excerptEn: `The Ukrainian medical community has been told for many years — and is still being told — that everything in Ukrainian medicine is "not evidence-based," "old-fashioned," and "not European." It is true that innovative solutions really do diffuse slowly into medicine — and even isolated individual or local success stories are nowhere near systematic transformations.`,
    body: `Українській медичній спільноті багато років "продавали" (і досі продають) ідею про те, що у нас усе “не доказово”, “олдскульно”, “не по-європейськи” і таке інше. Дійсно, будь-які інноваційні рішення справді впроваджуються в медицину повільно – і навіть поодинокі та / або локальні історії успіху поки що зовсім не тягнуть на системні трансформації.
Майже завжди провину за ці труднощі покладають на саму медицину – лікарів, лікарні, "залишки системи Семашка". Мовляв, не гнучкі, не зацікавлені, саботують. У цьому є велика частка правди. Але далеко не вся.
По-перше. Подібні труднощі з інноваціями та диджиталізацією характерні не тільки для України. Є ті країни в Європі та світі, хто виривається вперед, є ті, хто буксує, але в цілому проблематика виглядає як серйозна, системна і слабо керована. І Україна – не на останніх позиціях, як би це не намагалися подати деякі наші досить відомі “реформатори”. Я бачу це на всіх без винятку європейських івентах, присвячених цифровим рішенням у медицині – лише за це літо я була спікером або панелістом на трьох подібних конференціях (від EHMA, HIMSS, UEHP). І скрізь чітко видно один і той самий розрив – між дійсною потребою в інноваціях та реальним запитом на них з медичного поля. Скрізь наріжна проблема - людський фактор в медицині.
По-друге. Якщо ми хочемо знайти рішення – потрібно чесно відповісти собі “чому так?”, а не десятиліттями пеняти на “радянщину” та “спадок Семашка”. Медицина – це складна галузь із цілою сукупністю особливостей, які часто неочевидні тим, хто приходить ззовні, навіть з найкращими намірами. Якщо ж говорити саме про Україну – більшість того, що сьогодні блокує інтеграцію інновацій, вже зовсім не з “совка”, а з реформаторських кульбітів останніх років. Пора визнати це і припинити грати у гру “цап-відбувайло”.
По-третє. Розробникам інноваційних рішень потрібно мати сміливість, волю й етику визнавати складність, особливості та поточні проблеми медицини – щоби крок за кроком вибудовувати справжній комплайєнс із лікарями та медичними організаціями.
Позбутись зверхності.
Демонструвати силу технологічності та артикулювати Велику Мету – разом з щирою глибокою повагою до медицини та медиків.
Чітко та проактивно окреслювати кожен наступний крок – і одночасно бути щиро готовими йти за медичним полем, слухати, поважати й адаптуватися. Бути ведомим та ведучим водночас. Це звучить парадоксально, але саме в цьому - ключ до успіху.
У всіх своїх проектах, що стосуються впровадження медичних інновацій я служу перекладачем, провідником та фасилітатором між технологічним світом і світом реальної медицини.
На зображенні – ілюстрація із спільноти західних медичних інноваторів.
В українських реаліях цей лікар їде ще й по палаючому канату.`,
    bodyEn: `Why Medical Innovation Diffuses Slowly: Structural Barriers Beyond Individual Resistance

The Ukrainian medical community has been told for many years — and is still being told — that everything in Ukrainian medicine is "not evidence-based," "old-fashioned," and "not European." It is true that innovative solutions really do diffuse slowly into medicine — and even isolated individual or local success stories are nowhere near systematic transformations.

The blame for these difficulties is almost always placed on medicine itself — on doctors, hospitals, and "remnants of the Semashko system." They are inflexible, uninterested, sabotaging. There is substantial truth to this. But far from all of it.

The barriers to medical innovation diffusion are structural, not just cultural. Healthcare systems create specific regulatory pathways that innovations must navigate — and these pathways exist for good reasons (patient safety) but also create significant friction even for innovations that are demonstrably beneficial. Procurement cycles in public healthcare operate on annual budget rhythms that are poorly aligned with the iterative development cycles of technology products. The evidence standards for clinical adoption — rightly — require more than proof of concept; they require randomised controlled trial data, health economic analysis, and comparative effectiveness evidence.

The implication: if you want to bring a medical innovation to scale in Ukraine (or anywhere), the barrier is not primarily physician conservatism, even though that exists. The barrier is the full system of regulatory, procurement, financing, and evidence-generation requirements — each of which takes time, resources, and expertise to navigate.`,
    category: 'Public Health',
    tags: ['prevention', 'public health', 'policy', 'Ukraine', 'healthcare system'],
    publishedAt: '2025-08-06',
    photos: [],
  },
  {
    slug: 'medtech-innovation-gap-ukraine-experience',
    title: `В роботі з МедТех-стартапами я постійно і дуже практично маю справу з «інноваційним розривом»: реальна клінічна потреба є, охорона здоров’я кричуще потребує принципово нових технологій, розробники пропонують готові, чудові рішення лікарям в руки – але з поля, від лікарів та закладів, запит на інновацію відсутній чи слабкий, або дуже фрагментований.`,
    titleEn: `The Innovation Gap in MedTech: Practical Ukrainian Experience`,
    excerpt: `Відсутність внутрішнього запиту призводить до необхідності «продавати з бубнами» ідею інновацій там, де її мали б, навпаки, активно вимагати. Як наслідок – у лікарів відсутня або дуже слабка готовність до засвоєння принципово нових способів роботи. Навіть якщо рішення приймається згори (директором закладу чи навіть регулятором), воно адекватно не впроваджується.`,
    excerptEn: `In working with MedTech startups, I constantly and very practically deal with the "innovation gap" — the distance between a technology that demonstrably works and the same technology at operational clinical scale. The innovation gap in MedTech has specific characteristics that distinguish it from other sectors. First, the validation requirements are clinical rather than market-based — proving that a technology produces good outcomes for patients requires a different type of evidence than proving`,
    body: `В роботі з МедТех-стартапами я постійно і дуже практично маю справу з «інноваційним розривом»: реальна клінічна потреба є, охорона здоров’я кричуще потребує принципово нових технологій, розробники пропонують готові, чудові рішення лікарям в руки – але з поля, від лікарів та закладів, запит на інновацію відсутній чи слабкий, або дуже фрагментований.
Відсутність внутрішнього запиту призводить до необхідності «продавати з бубнами» ідею інновацій там, де її мали б, навпаки, активно вимагати. Як наслідок – у лікарів відсутня або дуже слабка готовність до засвоєння принципово нових способів роботи. Навіть якщо рішення приймається згори (директором закладу чи навіть регулятором), воно адекватно не впроваджується.
В Україні зараз чітко видно феномен, коли медпрацівники, перевантажені вкрай й ментально виснажені, швидше схильні працювати «на автоматі», добиваючи себе, ніж вчитись новому. На це немає внутрішнього ресурсу. Будь-яка зміна поведінки, навчання чи тестування нового вимагає ресурсу – в цілому, це стосується не лише України, а й більшості країн світу, адже системи охорони здоров’я перевантажені скрізь.
Вимоги красиво звітувати про «діджиталізацію» або будь-які інші «трансформаційні зміни» призводять до ввімкнення та закріплення імітативних патернів. Парадоксально: там, де енергія мала б витрачатись на реальні зміни, вона витрачається на те, як «довести, що ми все зробили по вимогам і прописати виконані KPIs». Щоб відчепились та не покарали розірванням договору. Так реальні зміни перетворюються на симулякр.
Проте в медичних інноваціях є одна дуже унікальна тема – допоміжні репродуктивні технології (ДРТ). Тут все навпаки: ініціатива активно йде «знизу» і одночасно з двох сторін – від пацієнтів, які готові вкладати час, гроші й енергію в пошук потрібних рішень, на свій страх і ризик, і від лікарів, які жадібно шукають, випробовують і акцептують нові рішення, як фізичні, так і цифрові, для підвищення успішності ДРТ-програм. Це створює абсолютно унікальний тиск на систему. МедТех в частині ДРТ – один з найбільш амбіційних та стрімких. І головні бар’єри тут не в супротиві медичного чи пацієнтського середовища, і навіть не в культурі чи суспільному сприйнятті, а в амбівалентному політичному контексті, а, відтак, в ліцензійних обмеженнях.
ЄС – найяскравіший приклад подвійної оптики: абсолютне й активне визнання одностатевих шлюбів поєднується із майже тотальною забороною сурогатного материнства, роблячи його юридично недосяжним навіть там, де є запит, 100% конгруентний соціальним трендам і, власне, народжений ними, і де суспільство було б максимально готове це прийняти. Італійський кейс, про який нагадаю в коментарі, показує, наскільки жорсткими можуть бути тут правові обмеження, навіть у показово демократичних країнах. Друзі, це питання НЕ ЛИШЕ етики та дискусій про добро і зло, це питання наскрізної ЛОГІКИ всіх в комплексі суспільних регуляцій. І з цим якось не складається.
Mітохондріальна замісна терапія – ідеальний приклад ще однієї «застряглої» інновації. Методика, якій вже близько 10 років, яка не змінює ядерний генетичний матеріал, валідована у клінічній практиці багатьма ДРТ-закладами світу, має накопичену статистику, що доповідається на світових репродуктологічних конгресах, та потужний запит від багатьох тисяч пацієнтів. Але навіть в лічених країнах, де її дозволили, вона обмежена випадками з мітохондріальними захворюваннями, і не охоплює очевидно перспективні групи, як-от advanced maternal age, чи repeated IVF failure.
Одним словом, в цій сфері є принципова відмінність від іншого МедТех: ключова розтяжка – це різниця потенціалів між темпами розвитку технологій і швидкістю регуляторних змін. Вони розходяться кардинально. Тут технології летять вперед на паливі саме запиту знизу, а політика і право лишаються далеко позаду.
Цей текст – мій доповнений коментар до посту Viktoriya Tigipko про розробки в сфері гаметогенезу та їх практичні перспективи: https://www.facebook.com/viktoriya.tigipko/posts/pfbid0mSyBx4mj7pmojN1H3YAys32oVZnTCY9jZcVj5XsC1PkgDib9fneC46ny7pVxRvTvl?locale=uk_UA
Фото з цьогорічного ESHRE конгресу в Парижі - так і не зібралась написати про нього, але бачите, привід зʼявився.`,
    bodyEn: `The MedTech Innovation Gap: Ukrainian Practical Experience

In working with MedTech startups, I constantly and very practically deal with the "innovation gap" — the distance between a technology that demonstrably works and the same technology at operational clinical scale.

The innovation gap in MedTech has specific characteristics that distinguish it from other sectors. First, the validation requirements are clinical rather than market-based — proving that a technology produces good outcomes for patients requires a different type of evidence than proving that users prefer it. Second, the regulatory pathway creates a formal barrier to entry that requires investment before any commercial return is possible. Third, the procurement decision in healthcare is almost always institutional rather than individual — a doctor who likes a technology cannot simply deploy it; they need administrative approval, budget allocation, and often IT integration.

In Ukraine, these universal challenges are compounded by specific local factors: a healthcare system in which procurement decisions are opaque and relationship-dependent; a regulatory framework that is being updated but remains misaligned in key areas; and a market that is too small for most technologies to generate the revenue needed to sustain product development at international standards.

What I observe in the most successful Ukrainian MedTech projects: they choose their first market deliberately — often not Ukraine itself, where the path to scale is long; they build their evidence base internationally, where the validation pathways are clearer; and they maintain Ukraine as a testing and development environment while building commercial traction in markets with more accessible procurement.`,
    category: 'MedTech & AI',
    tags: ['MedTech', 'innovation', 'startups', 'Ukraine', 'healthcare'],
    publishedAt: '2025-08-09',
    photos: [],
  },
  {
    slug: 'ai-in-medicine-hype-vs-reality',
    title: `Безумовно, все перелічене існує, розробляється і впроваджується. Але слід чітко розрізняти 1) медицину як науку і 2) охорону здоров’я як соціальний інститут донесення медичних послуг до населення.`,
    titleEn: `AI in Medicine: What Actually Exists, What Is Being Built, and What Is Pure Hype`,
    excerpt: `І тут ситуація така: охорона здоров'я у всьому світі лежить на лопатках – з точки зору фінансування, організації і ресурсного забезпечення. І це без дороговартісних виробів, лабораторних аналізів на генетичні ризики та інноваційних терапій! Більш того, в багатьох державних системах чітко виражений тренд до секвестру медичних зобов'язань та скорочення призначень. Умовно, парацетамол на всі випадки життя, все інше "фуфломіцини" та "корисливі інтереси виробників".`,
    excerptEn: `Undoubtedly, everything listed in AI medicine discussions exists, is being developed, and is being deployed. But one must clearly distinguish between what is at the level of research prototypes and publications, what is at the level of commercial products with early clinical adoption, and what is at the level of genuine clinical scale with outcome evidence.`,
    body: `Безумовно, все перелічене існує, розробляється і впроваджується. Але слід чітко розрізняти 1) медицину як науку і 2) охорону здоров’я як соціальний інститут донесення медичних послуг до населення.
І тут ситуація така: охорона здоров'я у всьому світі лежить на лопатках – з точки зору фінансування, організації і ресурсного забезпечення. І це без дороговартісних виробів, лабораторних аналізів на генетичні ризики та інноваційних терапій! Більш того, в багатьох державних системах чітко виражений тренд до секвестру медичних зобов'язань та скорочення призначень. Умовно, парацетамол на всі випадки життя, все інше "фуфломіцини" та "корисливі інтереси виробників".
Переважна більшість MedTech рішень із носимими гаджетами, pre-disease моделями і т. ін. – це сьогодні «медичний ринок ламборджині та готелів 7*». Він є і досить непогано себе почуває, і його роль в важлива, бо цей попит стимулює подальші інноваційні розробки. Але не варто плутати це з "середнім по лікарні".
Переважна більшість населення будь-якої країни пересувається масмаркет-авто чи громадським транспортом, а подекуди й пішки протягом всього життя. І зробити так, щоб всі перераховані інновації були інтегровані не лише в «ламборджині від медицини», а й у «громадський транспорт» та «пішохідні дороги» систем охорони здоров’я - саме це реальний виклик і поки що ніяк невирішувана проблема.
ВООЗ з одного боку наполягає на збільшенні фінансування профілактики, а з іншого - відкрито прикручує газ всім out-of-pocket моделям фінансування, включно з приватним страхуванням, Л - логіка!
Для того, щоб запрацювала модель hospital-at-home, в Україні мав би змінитись соціально-економічний та структурний устрій – від гостро централізованого на столицю до розподіленого рівномірно між регіонами аж до малих сел. Без цього такі ідеї відірвані від реальності, і причина - поза межами медичної галузі.
Що стосується онкології та перспектив вражаючих інновацій в ній, то в Україні недавно припинила роботу остання ПЕТ-КТ, і метод діагностики, що присутній в багатьох онкологічних протоколах, в Україні тепер зовсім недоступний (не сильно був доступний і раніше, з трьома апаратами на все населення, сконцентрованими, як легко здогадатись, в Києві).
Дисклеймер 1: дійсно, частину цифрових рішень створюють саме для того, допомогти масовій охороні здоров’я. Але кількість і складність бар’єрів для їх впровадження від самого факту їхньої розробки нікуди не зникає, а навіть навпаки.
Дисклеймер 2: є рішення, які вже працюють, в тому числі і в Україні. Принаймні, знаю два таких, бо співпрацюю з ними в якості радника. Але це поки що точкові, локальні, незалежні впровадження; рішення, обмежені окремим медичним сегментом; проекти, що залежні від людського фактору, який часто є головним блокером впровадження; і які в кращих сценаріях мали б бути інтегровані в усі шари системи ОЗ, але до цього ще не близько.
Одним словом, працювати є над чим, чим і займаємося`,
    bodyEn: `AI in Medicine: What Actually Exists, What Is Being Built, and What Is Pure Hype

Undoubtedly, everything listed in AI medicine discussions exists, is being developed, and is being deployed. But one must clearly distinguish between what is at the level of research prototypes and publications, what is at the level of commercial products with early clinical adoption, and what is at the level of genuine clinical scale with outcome evidence.

The gap between these three levels is enormous — and the public discourse, driven by a combination of genuine excitement and venture capital marketing, systematically collapses the distinctions.

What is genuinely at clinical scale: AI-assisted radiology reading (chest X-ray, CT, MRI anomaly detection) in high-volume imaging centres; AI-based retinal screening for diabetic retinopathy (with regulatory clearance in multiple jurisdictions); natural language processing tools for clinical documentation reduction. These exist, work, and are being deployed.

What is at early commercial adoption with promising but limited evidence: predictive deterioration models in hospital settings; AI-assisted pathology; certain clinical decision support tools for chronic disease management.

What remains primarily at the research and prototype level: AI models that replace clinical judgement for complex diagnostic or treatment decisions; AI tools that function across diverse populations and settings without significant performance degradation; AI systems that improve genuine health outcomes at population scale rather than process efficiency metrics.

The difference matters enormously for healthcare administrators making procurement decisions, for investors assessing MedTech opportunities, and for policymakers designing digital health strategies. Hype is expensive in healthcare — not just financially, but in terms of the clinical credibility of the field.`,
    category: 'MedTech & AI',
    tags: ['AI', 'medicine', 'innovation', 'digital health', 'MedTech'],
    publishedAt: '2025-09-06',
    photos: [],
  },
  {
    slug: 'private-medicine-market-ukraine-scale',
    title: `Ринок приватної медицини в Україні невеликий – навіть київський, не кажучи про менші міста. Коли власну клініку відкривають лікарі, вони в більшості випадків самі ще працюють в наймі в інших приватних закладах або працевлаштовані в державному – комунальному сегменті.`,
    titleEn: `The Private Medicine Market in Ukraine Is Smaller Than It Appears`,
    excerpt: `Наша співпраця часто починається з запиту: «давайте підпишемо NDA». Давайте так давайте. З ким підписуємо, з якою юрособою? На етапі ідеї майбутній медзаклад ще не має організаційно-правової форми, і консалтингові послуги оплачуються або з іншого бізнесу когось з співзасновників, або від фізособи на ФОП. – Добре, підписуємо NDA, угоду про нерозголошення конфіденційної інформації, яку я від вас отримаю. Така угода зазвичай захищає комерційну інформацію та дані про продукт компанії і її стратегію.`,
    excerptEn: `The private medicine market in Ukraine is small — even in Kyiv, let alone smaller cities. This is a fact that is frequently misunderstood by both external investors and new market entrants. The apparent size of the private market — the number of private clinics, the density of pharmacies, the volume of services advertised — is misleading. The actual revenue base is thin. The reasons are structural. First: the proportion of the population with reliable income sufficient to choose private medicine`,
    body: `Ринок приватної медицини в Україні невеликий – навіть київський, не кажучи про менші міста. Коли власну клініку відкривають лікарі, вони в більшості випадків самі ще працюють в наймі в інших приватних закладах або працевлаштовані в державному – комунальному сегменті.
Наша співпраця часто починається з запиту: «давайте підпишемо NDA». Давайте так давайте. З ким підписуємо, з якою юрособою? На етапі ідеї майбутній медзаклад ще не має організаційно-правової форми, і консалтингові послуги оплачуються або з іншого бізнесу когось з співзасновників, або від фізособи на ФОП.
– Добре, підписуємо NDA, угоду про нерозголошення конфіденційної інформації, яку я від вас отримаю. Така угода зазвичай захищає комерційну інформацію та дані про продукт компанії і її стратегію... Давайте погодимо, яка інформація вважатиметься конфіденційною в нашому проєкті?
– Нуу… ми не плануємо розголошувати інформацію про те, що готуємо власну клініку…
– Добре. Але ви попросили організувати зустріч з медтехнологом, інженером з вентиляції та кондиціонування та постачальником МРТ. Далі у нас по плану будуть знайомства з провайдерами кількох МІС, виробниками іншого медобладнання та рекрутинг ключового персоналу, і так далі... Чи плануєте підписувати NDA з кожним контактом?
В цьому місці зазвичай виникає тривала пауза...
Після цього, зазвичай, виникає усвідомлення, що надійно сховатись «в доміку» на цьому шляху аж до моменту урочистого перерізання стрічки – не вийде технічно.
Це народжує страх.
Реальність така, що перший крок до своєї мрії, до клініки своєї мрії – це вже вихід назовні, декларація своїх намірів світу та необхідність презентувати себе і свій проєкт десяткам стейкхолдерів. Всі ці дистриб'ютори, провайдери, розробники та постачальники послуг для медицини спілкуються з іншими власниками на ринку. Вірогідність того, що про новий проєкт поступово дізнаватиметься все більше людей – приблизно 100%.
Чим більш яскравий проєкт, чим більш сміливі та неординарні рішення, чим більш відомі лікарі засновники – тим більш крутою буде інформаційна хвиля. І в якийсь момент вона точно дійде до вашого поточного роботодавця, директора КНП, завідувача кафедрою чи наукового керівника...
Бізнес – це ще великою мірою вміння тримати удар і комунікувати в складних обставинах. Тримати свій баланс і рівняння на стратегію, водночас зберігаючи контакт з оточуючими - в тій мірі, в якій це залежить від вас...
Чи сподобається ваше рішення всім?
Безумовно, ні.
Чи назвуть вас вискочкою, невдячним докторішком, якого «знайшли, підібрали, обігріли, вилюднили, а він н̷а̷ ̷э̷л̷е̷к̷т̷р̷и̷ч̷к̷е̷ ̷у̷е̷з̷ж̷а̷е̷т̷ свою клініку вирішив відкрити»? Майже точно – так.
Медицина дуже консервативна галузь. А в Україні вона ще й дуже ієрархічна, дуже сімейного типу, і - як дзеркало суспільства - це нерідко дуже дисфункціональна «родина»... Така, де власне рішення та рух вперед часто прирівнюється до особистоі зради.
Але чи привід це, щоб відмовлятись від своїх планів, від бажання отримати принципово новий досвід, ризикнути, проаналізувати, усвідомити, зробити інакше… побачити іншими очима, переосмислити все, вийти на новий рівень… навчитись не лише лікувати пацієнтів, а й організовувати колег, шукати нові формати та коллаборації, крок за кроком наближаючись до кращого і сильнішого себе?
Однозначно, відмовлятись не варто.
І головне, з чого це все має початись – НЕ БІЙТЕСЬ 
Далі напишу про те, чому відкритість засновників на шляху до відкриття клініки може бути прагматично корисною. Не перемикайтесь.`,
    bodyEn: `The Private Medicine Market in Ukraine Is Smaller Than It Appears

The private medicine market in Ukraine is small — even in Kyiv, let alone smaller cities. This is a fact that is frequently misunderstood by both external investors and new market entrants.

The apparent size of the private market — the number of private clinics, the density of pharmacies, the volume of services advertised — is misleading. The actual revenue base is thin. The reasons are structural. First: the proportion of the population with reliable income sufficient to choose private medicine over public is a minority, even in Kyiv — and that minority has been dramatically affected by wartime economic disruption. Second: the median transaction value in Ukrainian private medicine is low. The majority of private medical visits are for services that cost between 500 and 2000 UAH — routine consultations, basic diagnostics. The high-value procedures — surgery, complex imaging, fertility treatment — represent a small share of visit volume. Third: insurance penetration is low. Voluntary health insurance covers a minority of the workforce, primarily in large companies. The majority of private medicine expenditure is out-of-pocket and episodic.

The implication for clinic development is significant. Revenue projections that extrapolate from market size without accounting for the concentrated nature of ability-to-pay in Ukraine consistently overestimate achievable revenue. The sustainable private clinic model is one designed for realistic patient volumes and realistic average ticket values — not for the hypothetical affluent patient who chooses private care for everything.`,
    category: 'Medical Business',
    tags: ['private medicine', 'market', 'Ukraine', 'business', 'competition'],
    publishedAt: '2025-09-08',
    photos: [],
  },
  {
    slug: 'innovation-in-healthcare-pace-of-change',
    title: `На своїх лекціях про інновації в охороні здоров’я я часто кажу, що зміни в медицині відбуваються не лише через тиск на систему чи нестачу бюджетів. Один із головних драйверів – зміна способу життя: ритму, мобільності, пріоритетів населення, віку народження дітей.`,
    titleEn: `Why Innovation in Healthcare Is Slower Than in Any Other Sector`,
    excerpt: `Стрічка щойно нагадала про історію, яка відбулась в Німеччині навесні. 66-річна Олександра Гільдебрандт, директор музею з Берліна і публічна особа, народила свою десяту дитину. "Молода мати" стверджує, що завагітніла природним шляхом (в коментарях це активно дискутується), проте головне не в цьому. Жінки в світі дедалі частіше народжують пізніше: це факт. І це «пізніше» давно виходить за межі того, що ще зовсім недавно вважалося можливим та прийнятним. Так, випадки материнства за 60 досі рідкісн`,
    excerptEn: `In my lectures on innovation in healthcare, I often say that changes in medicine occur much more slowly than in other sectors. And the reaction is almost always the same: "But look at AI! Look at gene therapies! Look at what is happening with diagnostics!" Yes. And the reaction is understandable, because the headline innovations are genuinely extraordinary. CRISPR gene editing, mRNA vaccines, AI-assisted diagnostics, robotic surgery — the pace of technological development in the underlying scien`,
    body: `На своїх лекціях про інновації в охороні здоров’я я часто кажу, що зміни в медицині відбуваються не лише через тиск на систему чи нестачу бюджетів. Один із головних драйверів – зміна способу життя: ритму, мобільності, пріоритетів населення, віку народження дітей.
Стрічка щойно нагадала про історію, яка відбулась в Німеччині навесні. 66-річна Олександра Гільдебрандт, директор музею з Берліна і публічна особа, народила свою десяту дитину. "Молода мати" стверджує, що завагітніла природним шляхом (в коментарях це активно дискутується), проте головне не в цьому.
Жінки в світі дедалі частіше народжують пізніше: це факт. І це «пізніше» давно виходить за межі того, що ще зовсім недавно вважалося можливим та прийнятним. Так, випадки материнства за 60 досі рідкісні, проте і в категорії "ближче до 40", якою вже нікого не здивуєш, потреба у допоміжних репродуктивних технологіях – у тих чи інших їх формах – постійно зростає. Це може подобатись чи ні, але саме таке сучасне життя. Плюс фактори війни, як медичні так і соціальні, збільшують цю потребу кратно.
При цьому навіть глобальна медицина ще не має чітких відповідей на багато питань в сфері ДРТ. Країни досі шукають баланс між медико-технологічними можливостями, правами пацієнтів і донорів, етикою, держбюджетами та суспільними вигодами.
Прикро, що наводити порядок та висловлюватись публічно про ДРТ часто починають політики чи публічні діячі, які не розуміють навіть базових речей. Наприклад, що я часто бачу з півслова в різних інтерв'ю, не відрізняють впевнено донорство ооцитів від сурогатного материнства.
Україні, зважаючи на особливо глибоку демографічну яму, немає часу чекати, поки хтось щось порішає. Та й за прикладами особливо нікуди дивитися. Сподіваюсь, що завдяки суспільному розголосу та активності UARM історія з законопроєктом №13683 вирішиться на користь українського суспільства.
Ефір по темі: https://www.youtube.com/watch?v=izVZ3bRuE6E
Публікація по темі: https://www.facebook.com/medcapitalgroup/posts/pfbid0yasNTbomDmoZRP5qR16DJH7UHv4WDqr6qimXGpoNuujw6soZ89Tjv2qsgsaFXrD9l`,
    bodyEn: `Why Innovation in Healthcare Is Slower Than in Any Other Sector

In my lectures on innovation in healthcare, I often say that changes in medicine occur much more slowly than in other sectors. And the reaction is almost always the same: "But look at AI! Look at gene therapies! Look at what is happening with diagnostics!"

Yes. And the reaction is understandable, because the headline innovations are genuinely extraordinary. CRISPR gene editing, mRNA vaccines, AI-assisted diagnostics, robotic surgery — the pace of technological development in the underlying science of medicine is as fast as in any knowledge-intensive sector.

But the diffusion of innovation into routine clinical practice is a completely different process. And it is here that healthcare is genuinely slower than almost any other sector.

The reason is not conservatism for its own sake — though that exists. The reason is that healthcare carries a specific liability: the cost of a failed innovation in medicine is measured in patient harm, not just in financial loss. This asymmetry — where the downside of getting innovation wrong is categorically worse than in other sectors — justifies the evidence standards, regulatory requirements, and institutional caution that slow diffusion.

What this means in practice: a technology that would be deployed at scale within two years in the consumer electronics sector will take ten to fifteen years to become standard clinical practice in medicine, even if it is demonstrably beneficial. The path runs through clinical trials, regulatory approval, clinical guideline updates, professional training, procurement decisions, and reimbursement coding — each of which takes time.

Understanding this rhythm is essential for anyone — founder, investor, policymaker — who works in healthcare innovation.`,
    category: 'MedTech & AI',
    tags: ['innovation', 'healthcare', 'technology', 'change management', 'Ukraine'],
    publishedAt: '2025-10-20',
    photos: [],
  },
  {
    slug: 'medicine-and-education-parallel-systems',
    title: `Медицина і освіта – два галузі, дуже схожі за багатьма ознаками. Обидва сьогодні в тотальних стрімких змінах та кризах, скрізь в світі. Медична освіта, похідна від обох галузей, приймає вдвічі більше викликів. Освіта управлінців в охороні здоров’я – задача це більшої складності.`,
    titleEn: `Medicine and Education: Two Systems in Parallel Systemic Crisis`,
    excerpt: `Багато керівників проходять спеціалізацію буквально на ходу, не занурюючись – тому що треба згідно з вимогами. А практичні знання отримують уже в процесі роботи, від консультантів та контрактних виконавців різних задач, а також методом власних проб і помилок. Навчальні програми не встигають за швидкістю змін - не лише в охороні здоров’я, а й суспільних. Формальна освіта не встигає захопити слухачів, дати усвідомлення глибини окремих управлінських сегментів. Не вистачає конґруетності реальному «п`,
    excerptEn: `Medicine and education are two sectors that are very similar in many ways. Both are in total systemic crisis today, and both are undergoing unprecedented transformation — which is giving rise to extraordinary anxiety among those who work within them. The parallels are structural. Both are labour-intensive services where quality is primarily determined by individual professionals rather than by standardisable processes. Both are funded overwhelmingly by the state in most countries, with the publi`,
    body: `Медицина і освіта – два галузі, дуже схожі за багатьма ознаками. Обидва сьогодні в тотальних стрімких змінах та кризах, скрізь в світі. Медична освіта, похідна від обох галузей, приймає вдвічі більше викликів. Освіта управлінців в охороні здоров’я – задача це більшої складності.
Багато керівників проходять спеціалізацію буквально на ходу, не занурюючись – тому що треба згідно з вимогами. А практичні знання отримують уже в процесі роботи, від консультантів та контрактних виконавців різних задач, а також методом власних проб і помилок.
Навчальні програми не встигають за швидкістю змін - не лише в охороні здоров’я, а й суспільних. Формальна освіта не встигає захопити слухачів, дати усвідомлення глибини окремих управлінських сегментів. Не вистачає конґруетності реальному «полю». Форма часто підміняє зміст, а штампи - мислення.
Я рада була зустріти однодумця в цьому, пані Світлана Доан. Мені взагалі дуже імпонує те, як МЄУ організує клінічні курси спеціалізації – живо, практично та наповнено. Рік тому Світлана запропонувала мені спробувати створити інший формат і в курсі УОЗ. Ми з колегами розробили кілька пілотних блоків – і за відгуками слухачів це справді спрацювало. Наприклад, ми додали те, чого зазвичай немає в таких програмах: тему з будівництва та ремонту медичних закладів та цілий блок з медичних інновацій. Ці та інші лекції читали практики з багаторічним та дуже широким досвідом.
Цього року продовжуємо. Повна оновлена програма, масштабна за змістом і підходом.
Вона охоплює як класичні для курсу УОЗ теми, що відповідають освітньому стандарту, так і нові напрями:
– оцінка медичних технологій,
– аналіз даних у медицині, робота з науковими джерелами і даними регуляторів,
– проєктування медичних закладів,
– взаємодія з пацієнтськими та громадськими організаціями,
– грантрайтинг, фандрейзинг в медицині, тендерні процеси в ЗОЗ,
– робота в програмі медичних гарантій,
– відкриття медичного закладу з нуля,
– контраверсії в охороні здоров’я, і багато іншого.
Лекторами будуть практики, визнані експерти в своїх темах, які щодня працюють в тому, що викладатимуть. Говоритимуть мовою свого досвіду:
Наталя Лісневська
Svetlana Soloveva
Оксана Лебега
Катерина Познанська
Natalia Suslova
Denys Sebov
Дмитрий Супрунюк
Kyrylo Goncharuk
Далі я поступово розповідатиму про цих та інших лекторів та їх модулі почергово детально.
Запрошуємо тих, хто не шукає просто «корочку з УОЗ», а хоче справді розвиватися – і особистісно, і професійно.
Курс стартує з 10 листопада і триватиме 3 місяці. Інформація в коментарі та на сторінці університету. Пишіть в особисті з будь-яких питань)`,
    bodyEn: `Medicine and Education: Two Systems in Parallel Systemic Crisis

Medicine and education are two sectors that are very similar in many ways. Both are in total systemic crisis today, and both are undergoing unprecedented transformation — which is giving rise to extraordinary anxiety among those who work within them.

The parallels are structural. Both are labour-intensive services where quality is primarily determined by individual professionals rather than by standardisable processes. Both are funded overwhelmingly by the state in most countries, with the public systems under resource pressure and growing private alternatives. Both are experiencing rapid technological change that disrupts established practice and creates anxious debates about the role of human professionals. Both carry a public mission — education for citizen development, medicine for population health — that is in tension with the economic logic that increasingly governs them.

The differences are also important. Medicine has a more developed evidence base for what constitutes quality practice. Education has a longer tradition of public deliberation about its purposes and values. Medicine is more directly regulated for safety; education is regulated for access and minimum standards but with much greater latitude for pedagogical variation.

For Ukraine, both sectors face simultaneous challenges: Soviet-era institutional legacies, significant fiscal pressure, workforce emigration, and the need to adapt to European standards in ways that require more than formal compliance. The temptation in both sectors is to import solutions from other systems without the analytical work of understanding what needs to be adapted.`,
    category: 'Healthcare Systems',
    tags: ['education', 'medicine', 'reform', 'Ukraine', 'systems thinking'],
    publishedAt: '2025-10-23',
    photos: [],
  },
  {
    slug: 'diabetes-awareness-day-2025-ukraine',
    title: `День обізнаності про цукровий діабет - 2025`,
    titleEn: `Diabetes Awareness Day 2025: Ukrainian Perspective`,
    excerpt: `Люди з діабетом були серед тих, хто постраждав найбільше з перших тижнів повномасштабної війни. Спочатку постали гострі проблеми (нестача інсуліну, заблоковані поставки, відсутність витратних матеріалів для глюкометрів та помп). На вирішення цих проблем був спрямований фокус моєї уваги протягом багатьох місяців 2022 року. Згодом проявились системні виклики: відсутність регулярного моніторингу, втрачений контакт із лікарями, погіршення способу життя пацієнтів та контролю над хворобою. Як наслідок`,
    excerptEn: `World Diabetes Awareness Day 2025. The official statistics in Ukraine show diabetes prevalence significantly below European averages. This is not a sign that Ukrainians are healthier with respect to metabolic disease — it is a sign of systematic under-diagnosis, driven by insufficient screening infrastructure, inconsistent primary care follow-up, and a population that seeks medical attention later in disease progression than in countries with stronger preventive care cultures.`,
    body: `День обізнаності про цукровий діабет - 2025
Люди з діабетом були серед тих, хто постраждав найбільше з перших тижнів повномасштабної війни. Спочатку постали гострі проблеми (нестача інсуліну, заблоковані поставки, відсутність витратних матеріалів для глюкометрів та помп). На вирішення цих проблем був спрямований фокус моєї уваги протягом багатьох місяців 2022 року.
Згодом проявились системні виклики: відсутність регулярного моніторингу, втрачений контакт із лікарями, погіршення способу життя пацієнтів та контролю над хворобою. Як наслідок – поширення ускладнень, які можна було б попередити. Точні масштаби проблеми невідомі, проте, зі слів багатьох лікарів, всі погіршується дуже швидко. Одне з найбільш критичних ускладнень діабету – ретинопатія, яка призводить до незворотної втрати зору.
З 2023 року я надаю постійну консалтингову підтримку компанії CheckEye – розробнику цифрової платформи для масового ШI-асистованого скринінгу, яка дозволяє виявляти ознаки діабетичної ретинопатії ще до появи симптомів і без участі офтальмолога.
• Фото сітківки робиться фундус-камерою без розширення зіниці. Це лічені хвилини замість більш ніж півгодини при використанні методів, що потребують мідріазу (в т.ч. офтальмоскопії, яка толком на первинній ланці не проводиться)
• Знімок одразу аналізує нейромережа, навчена на тисячах клінічних випадків.
• Результат готовий через 30 секунд: «без патології» або «потребує консультації лікаря».
• Чутливість та специфічність відповідають європейським стандартам для медичного скринінгу.
• Рішення сертифіковане в Україні як медичний виріб, наразі відбувається клінічна валідація в ЄС (CE Mark очікується до кінця 2025).
За три роки роботи платформи скринінг пройшли >11 тисяч українців. Охоплення – більшість областей, включно з прифронтовими регіонами. Впровадження на первинній ланці, в поліклініках великих лікарень, в мобільному форматі.
Ключовий результат: близько 25% виявлення ознак ДР у людей з діабетом, що знали про захворювання. Вдумайтесь: чверть тих, хто знає про свій діабет, вперше дізнається про ретинопатію завдяки CheckEye – і це шанс врятувати зір.
Платформа, як і належить медичному скринінгу, фільтрує потік пацієнтів, дозволяючи офтальмологам працювати лише з тими, хто справді потребує допомоги: так зменшується навантаження на систему, лікування переходить у більш ранні, контрольовані стадії.
Сьогодні CheckEye вже масштабується у Європі: пілоти запущено в Німеччині, Австрії та Румунії. Наступними ринками стануть Центральна Азія, Іспанія, інші країни Східної Європи, і, зрештою, США. Формати впроваджень локалізуються згідно з умовами конкретної країни: партнерства з медзакладами, аптеками та державними профілактичними програмами.
Що завдяки платформі CheckEye отримує медзаклад:
– більше пацієнтів у програмах профілактики;
– вища якість медпослуг завдяки стандартизованому маршруту;
– менше рутинної роботи для лікарів і медсестер – знімок займає до 1–2 хвилин, ШI формує звіт;
– економію часу та сил команди – менше ручного опису, менше суб’єктивності, швидший тріаж;
– більшу пропускну здатність закладу без збільшення штату.
І, нарешті, реальне зниження ризиків втрати зору серед декларантів та в громаді. Про це саме час говорити у Всесвітній день обізнаності про цукровий діабет.
Долучайтесь. Пишіть або питайте в коментарях.`,
    bodyEn: `Diabetes Awareness Day 2025: Ukrainian Perspective

World Diabetes Awareness Day 2025.

The official statistics in Ukraine show diabetes prevalence significantly below European averages. This is not a sign that Ukrainians are healthier with respect to metabolic disease — it is a sign of systematic under-diagnosis, driven by insufficient screening infrastructure, inconsistent primary care follow-up, and a population that seeks medical attention later in disease progression than in countries with stronger preventive care cultures.

The real prevalence of diabetes in Ukraine — including undiagnosed cases — is estimated at levels consistent with European trends: somewhere between 8 and 10% of the adult population. The gap between this estimate and the official registry creates two problems. First, it means a large population with diabetes is receiving no treatment and accumulating complications. Second, it means resource allocation for diabetes care is calibrated to the official undercount rather than to the actual burden.

Type 2 diabetes is one of the most preventable and most effectively managed chronic conditions when detected early and treated to target. The clinical pathway from undetected diabetes to end-stage kidney disease, cardiovascular events, or lower limb amputation runs through years of missed intervention opportunities. Screening at the primary care level — with HbA1c testing at risk-stratified intervals for identified risk groups — would intercept a substantial proportion of these cases before complications develop.

The investment required is genuinely modest relative to the treatment costs it would displace. The barrier is not primarily technical or financial — it is institutional: the primary care system is not configured, incentivised, or resourced to make diabetes screening routine.`,
    category: 'Public Health',
    tags: ['diabetes', 'Ukraine', 'awareness', 'screening', 'prevention'],
    publishedAt: '2025-11-14',
    photos: [],
  },
  {
    slug: 'medica-2025-tradeshow-medtech-trends',
    title: `Основна частина MEDICA-TradeFair #MEDICA2025 позаду`,
    titleEn: `MEDICA 2025: Observations from the World's Largest MedTech Exhibition`,
    excerpt: `Спілкуючись із багатьма компаніями в різних тематичних павільйонах, я вкотре підтвердила для себе: кожна продуктова категорія й кожен сегмент мають свій власний набір драйверів, що стимулюють розвиток інновацій та виробництва. Для частини виробників напрям задає власне клінічна практика. Це коли попит надходить безпосередньо від лікарів чи медичних менеджерів. Приклади: фізичні медичні девайси, витратні матеріали, інструменти та різне приладдя – усе, що клініцист може буквально відчути руками й `,
    excerptEn: `The main part of MEDICA — the world's largest medical trade fair — is behind me. Several days of intense immersion in the global MedTech landscape in Düsseldorf. The scale of MEDICA is hard to convey: 17 halls, more than 6,000 exhibitors from over 70 countries, and an audience that ranges from hospital procurement directors to startup founders to regulatory affairs specialists. It is simultaneously a trade fair, a networking event, an industry intelligence gathering exercise, and a global benchm`,
    body: `Основна частина MEDICA-TradeFair #MEDICA2025 позаду
Спілкуючись із багатьма компаніями в різних тематичних павільйонах, я вкотре підтвердила для себе: кожна продуктова категорія й кожен сегмент мають свій власний набір драйверів, що стимулюють розвиток інновацій та виробництва.
Для частини виробників напрям задає власне клінічна практика. Це коли попит надходить безпосередньо від лікарів чи медичних менеджерів. Приклади: фізичні медичні девайси, витратні матеріали, інструменти та різне приладдя – усе, що клініцист може буквально відчути руками й одразу оцінити.
Попит пацієнтів при цьому може бути дуже явним (як у засобах для реабілітації чи допоміжних пристроях) або майже відсутнім (пацієнт ніяк не оцінить ергономіку хірургічного інструменту). Водночас все більш активним є прошарок пацієнтів, які активно шукають кращі інструменти профілактики та раннього виявлення далеко за межами протокольних підходів – і це активно драйвить відповідні R&D.
В інших випадках виробництво пропонує те, про що медичний ринок навіть не думав. Як у відомому моменті зі зміною кнопкових телефонів на сенсорні – ніхто з користувачів цього не вимагав, але нововведення радикально та назавжди змінило логіку користування та відкрило нові, незнані раніше ринки - мобільних застосунків, верифікації клієнтів, та багатьох інших. В цьому сегменті в медицині багато цифрових продуктів, які пропонують не лише рішення проблеми, а переформатування існуючих процесів.
Третій драйвер – регуляторний. Держави вимагають більше механізмів контролю, великих і достовірних даних із медичної практики, цифровізації та інтероперабельності. Тут медзаклади знаходяться в позиції "ми змушені", і один із найбільших викликів для виробників і постачальників – досягти реального комплаєнсу й реального впровадження, а не на відмахнись.
Є ще один накриваючий драйвер – економіка охорони здоров'я. Це, ймовірно, один із найсильніших козирів для тих, хто вміє працювати у відповідній логіці.
Тож тисячі нових продуктів на виставці - від складних цифрових систем на основі ШІ до покращених моделей звичайної грілки (так, саме так))) беруть початок не з одного джерела. Вони з’являються на перетині клінічної рутини, технологічних можливостей і бачення розробників, регуляторних вимог та економічних реалій, але кожного разу це окрема унікальна історія.
Ці дні мені часто спадало на думку, що з усіх тисяч рішень, представлених на Медіці, одні дуже скоро стануть частиною повсякденної медичної практики, а інші просто безвісно зникнуть. Проте шанси на успіх у випадку МедТех значною мірою керовані, а їхня основа – чітке розуміння власної бізнес-ідентичності.
Пазл, який кожен виробник має зібрати по-своєму. Потрібна навігація в цьому? Звертайтесь.`,
    bodyEn: `MEDICA 2025: Observations from the World's Largest MedTech Exhibition

The main part of MEDICA — the world's largest medical trade fair — is behind me. Several days of intense immersion in the global MedTech landscape in Düsseldorf.

The scale of MEDICA is hard to convey: 17 halls, more than 6,000 exhibitors from over 70 countries, and an audience that ranges from hospital procurement directors to startup founders to regulatory affairs specialists. It is simultaneously a trade fair, a networking event, an industry intelligence gathering exercise, and a global benchmark for where medical technology is.

Several observations that stayed with me. First: AI has fully transitioned from the future to the present at MEDICA. Not AI as aspiration or demonstration — AI as product, with CE marking, clinical data, and procurement offers. The density of AI applications across imaging, diagnostics, patient monitoring, and documentation is qualitatively different from two years ago. Second: the regulatory compliance conversation is now the dominant conversation in European MedTech. MDR compliance, quality management systems, clinical evidence requirements — these were the topics at every serious exhibitor stand. Third: the Ukrainian presence, while still modest in absolute terms, is growing and increasingly credible. Ukrainian MedTech companies are appearing in international exhibition contexts with products that compete on European terms.

The MEDICA visit is always calibrating — it shows the distance between where a given product is and where the global market has reached, which is essential for prioritisation and for understanding the actual competitive landscape.`,
    category: 'MedTech & AI',
    tags: ['MEDICA', 'MedTech', 'trade fair', 'Germany', 'innovation'],
    publishedAt: '2025-11-19',
    photos: [],
  },
  {
    slug: 'innovation-in-medicine-ai-not-replacing-doctors-2025',
    title: `Тема інновацій в медицині одна з найбільш хайпових. Кожне повідомлення про нові технології в медицині запускає в ЗМІ та соцмережах хвилю народного гніву: «раніше були лікарі, тепер програми», «хто відповість за збої?», «це досліди над людьми» і тому подібне. Все це не більше ніж стереотипи та ознаки міфологічного мислення. Туга за «медициною минулого» дуже ірраціональна. Наприклад, навряд чи хтось у критичній ситуації хотів би опинитися пацієнтом навіть на початку ХХ століття – не кажучи вже про давніші часи, особливо в хірургії чи реанімації.`,
    titleEn: `On Innovation in Medicine: AI, Hype, and What Actually Changes Clinical Practice`,
    excerpt: `Розгляньмо лише кілька «раніше і тепер», щоб чітко зрозуміти, навіщо медицині потрібні інновації. Не так давно пацієнтів після хірургічних операцій тримали у стаціонарі тижнями. Сьогодні ми знаємо: це інфекційні ризики, виснаження та гіподинамія, що аж ніяк не сприяють одужанню. Принципи fast-track surgery (хірургії швидкого відновлення) мають на меті не лише підняти пацієнта на ноги швидше, а й дають йому набагато більше шансів на повноцінне відновлення. Один із компонентів цієї парадигми – зме`,
    excerptEn: `The topic of innovation in medicine is among the most hyped. Every announcement about a new technology is accompanied by sweeping claims about transformation — AI that diagnoses better than dermatologists, algorithms that predict sepsis before clinicians, robots that perform surgery with superhuman precision. Some of these claims are true. Some are true in carefully controlled conditions that don't replicate in routine clinical practice. Some are speculative extrapolations from early-stage resea`,
    body: `Тема інновацій в медицині одна з найбільш хайпових. Кожне повідомлення про нові технології в медицині запускає в ЗМІ та соцмережах хвилю народного гніву: «раніше були лікарі, тепер програми», «хто відповість за збої?», «це досліди над людьми» і тому подібне. Все це не більше ніж стереотипи та ознаки міфологічного мислення. Туга за «медициною минулого» дуже ірраціональна. Наприклад, навряд чи хтось у критичній ситуації хотів би опинитися пацієнтом навіть на початку ХХ століття – не кажучи вже про давніші часи, особливо в хірургії чи реанімації.
Розгляньмо лише кілька «раніше і тепер», щоб чітко зрозуміти, навіщо медицині потрібні інновації.
 Післяопераційний догляд
Не так давно пацієнтів після хірургічних операцій тримали у стаціонарі тижнями. Сьогодні ми знаємо: це інфекційні ризики, виснаження та гіподинамія, що аж ніяк не сприяють одужанню. Принципи fast-track surgery (хірургії швидкого відновлення) мають на меті не лише підняти пацієнта на ноги швидше, а й дають йому набагато більше шансів на повноцінне відновлення. Один із компонентів цієї парадигми – зменшити час в стаціонарі.
Окрім того, співвідношення «попит – пропозиція» в медзакладах сьогодні дуже далеке від того, що було пів століття тому. Пацієнтів все більше, а значить, виписувати доводиться раніше, щоб звільнити місце для наступного хворого.
Але з’являється новий ризик: пацієнт іде додому – контроль зникає. Лікар бачить людину лише епізодично, під час повторного візиту. У 99 осіб все буде добре, а у одного виникне важке ускладнення. Проте превентивно тримати заради цього виявлення в стаціонарі всіх 100 – недоцільно та неприйнятно з різних точок зору, де є інтереси і самих пацієнтів, і закладу. Саме тут з’являється потреба в дистанційному моніторингу, а штучний інтелект може стати посилювачем людських можливостей. Нейромережа не втомлюється, помічає найдрібніші деталі, аналізує всі можливі дані з трекерів, сенсорів, додатків і дозволяє побачити те, що пацієнт не скаже словами, а лікар не побачить на око чи навіть не помітить внаслідок перевантаження.
 Впіймати невловимий симптом
У минулому, коли пацієнт скаржився на «то болить, то проходить», його запрошували в стаціонар з метою «обстежитись», та, фактично, зловити і оцінити потрібний симптом. Сучасні люди не хочуть лежати в лікарні днями і тижнями, цього не дозволяє ані відчуття «норми комфорту», ані спосіб життя. По-друге, місць у лікарнях, як ми вже зафіксували, не вистачає.
Колись все починалося з холтерівського моніторування, а зараз ми маємо різноманітні носимі пристрої, біосенсори, мобільні додатки. Все це дає можливість фіксації симптомів у момент їх виникнення. І не просто фіксації, а обробки: визначення патернів, аналіз контексту (коли саме виникає скарга), виявлення рідкісних або слабких біосигналів. Все це, очевидно, також не замінює лікаря, але створює абсолютно нову площину діагностики. Штучний інтелект, так само як і в попередньому прикладі, дає більше даних, краще їх структурує та видає підказки: «прояв мізерний, але лікарю, зверни увагу!». Не дивно, що сегмент Remote Patient Monitoring (віддалений моніторинг пацієнтів) є одним з найбільш перспективних та затребуваних в MedTech, та пропонує все більше технологічних рішень, повністю цифрових або поєднаних з фізичними приладами – як для післяопераційних пацієнтів, так і в разі хронічних захворювань. А окремою, стрімко зростаючою цільовою аудиторіє для таких рішень є літні люди.
 Операція «на око»
В минулому хірург оперував, орієнтуючись на свій зір, інтуїцію та досвід. Сьогодні доступне велике різноманіття навігаційних систем та 3D-моделювання в реальному часі. Завдяки штучному інтелекту візуалізація тканин і судин під час операцій може забезпечувати врахування найменших деталей. Можна виявити й видалити новоутворення розміром у міліметри, не пошкодивши здорові тканини. Можна планувати кращий хірургічний доступ, бачити хід інструментів у просторі, знижувати ризики ускладнень.
Тобто, штучний інтелект не оперує сам, але підсилює точність та контроль, надає більше можливостей зору та рукам лікаря-людини. Повторю питання, чи хотів би хтось із хейтерів інновацій в медицині опинитись пацієнтом операційної початку XX століття?
 Профогляди
Традиційно пацієнт обходив кількох лікарів і проходив цілий набір спеціалізованих обстежень. «Маршрут» залежав від групи ризику, але зазвичай він був дуже широкий. Такі профогляди належало повторювати регулярно.
Сьогодні все змінилося. Спеціалізованої медицини на всіх не вистачає. Спосіб життя людей змінився з осілого на кочовий, багато хто живе на два міста чи на дві країни, і все це перетворює колись звичну поліклініку за рогом батьківського будинку на приємний чи страшний, у кого як, емоційний образ з дитинства.
Ідея масового медичного скринінгу – «просіювання» певної категорії населення з метою знайти тих, у кого є ознаки хвороби. Чим точніша скринінгова система, тим вищою буде частка підтверджених згодом діагнозів, впритул до 100% (хоча повної точності не буде ніколи, і це нормально).
Дехто вважає, що скринінг повинен проводити лікар, проте у більшості випадків це вбиває саму ідею. Масовий популяційний скринінг – це не сучасний косплей профогляду і не профогляд за скороченою програмою. Справжній скринінг має бути автоматизованим, а найкращий спосіб сьогодні досягти точності, швидкості й економічної ефективності – це навчити нейромережі виявляти патерни різних патологій, використовуючи величезні масиви даних. Економічна ефективність багатьох масових скринінгів саме в автоматизованому форматі, підсиленому ШІ, підтверджена великими даними, і ставку на це робить, наприклад, Британія, на яку ми звикли рівнятись в охороні здоров'я.
Отже, в усіх описаних випадках штучний інтелект не замінює лікаря, не ставить діагнозів і не призначає лікування. Він не усуває лікаря-людину, а лише підсилює. Робить помітним те, що в стані пацієнта могло залишитися прихованим. Забезпечує краще використання ресурсів і надає доступ до допомоги тим, хто її справді потребує.
Сучасна медицина стикається з викликами, яких просто не існувало кілька десятиліть тому. Вона не може ефективно працювати з сучасною людиною, спираючись на підходи минулого. Те, що працювало раніше, сьогодні або вже не діє, або взагалі не визнається і не сприймається пацієнтами. Іронія в тому, що часто саме ці люди бездумно хейтять і технології в медицині.
Про все це предметно поговорили з Oleksandr Yemets, керівником EZdorovya в кулуарах конгресу «Медсправа» від Цифрове видавництво Експертус
Звісно, коли все так швидко змінюється, нам потрібні нові правила, нові запобіжники і нова логіка того, як мають взаємодіяти лікар, пацієнт і технологія. А отут, окрім людей, справді гальмують і системи, і регулятори, і роботи ще дуже багато. І не лише в Україні, а в усьому світі. Але іншого варіанту просто немає — життя не стоїть на місці. На недавньому європейському саміті з ШІ в кардіології я почула влучний вислів: штучний інтелект не витіснить лікаря. Але лікарі, які володіють ШІ, витіснять тих, хто не зможе його опанувати.`,
    bodyEn: `On Innovation in Medicine: AI, Hype, and What Actually Changes Clinical Practice

The topic of innovation in medicine is among the most hyped. Every announcement about a new technology is accompanied by sweeping claims about transformation — AI that diagnoses better than dermatologists, algorithms that predict sepsis before clinicians, robots that perform surgery with superhuman precision.

Some of these claims are true. Some are true in carefully controlled conditions that don't replicate in routine clinical practice. Some are speculative extrapolations from early-stage research. Distinguishing between these categories is genuinely difficult, and the media landscape — which rewards the dramatic claim over the careful qualification — does not help.

My framework for evaluating medical innovation claims has three elements. First: what is the evidence base, and at what level of the evidence hierarchy does it sit? A retrospective analysis on a single hospital dataset is very different from a prospective multicentre randomised controlled trial. Second: what is the comparison? AI that performs as well as a general practitioner on a specific diagnostic task may be genuinely useful in contexts where GP access is limited; it is less transformative in contexts where GP access is adequate. Third: what is the implementation pathway? A technology that works in a research environment but requires IT infrastructure, workflow redesign, and professional training to deploy at scale has a very different timeline to clinical impact than one that plugs into existing systems.

The honest answer about AI in medicine is that it is genuinely transformative in specific, narrow applications — and much further from transforming general clinical practice than the discourse suggests.`,
    category: 'MedTech & AI',
    tags: ['AI', 'innovation', 'medicine', 'technology', 'Ukraine'],
    publishedAt: '2025-12-11',
    photos: [],
  },
  {
    slug: 'doctor-must-doctor-professional-boundaries',
    title: `ЛІКАРЮ - ЛІКАРЕВЕ`,
    titleEn: `The Doctor Must Doctor: On Professional Roles and System Logic`,
    excerpt: `Одне дуже конкретне і практичне рішення для медицини дозволило б зняти значну частину системного перевантаження. Для мене воно очевидне – треба чітко відділити діагностику від клінічної оцінки з прийняттям клінічних рішень. Принаймні там, де це можливо сьогодні. Колись давно діагностика та клінічне рішення існували як єдиний процес. Середньовіковий лікар пробував сечу пацієнта на смак та дивився її на світло, щоб одразу поставити діагноз. Протягом ХХ століття рентген став невід'ємною частиною ко`,
    excerptEn: `A physician must practise medicine. This sounds obvious. It is not. In Ukraine, the functional logic of the healthcare system has gradually expanded the scope of what is expected of a physician beyond clinical work to an extent that is both professionally damaging and clinically counterproductive. Documentation requirements, administrative functions, procurement roles, public health reporting — all of these have accumulated on the physician's desk, often without corresponding administrative supp`,
    body: `ЛІКАРЮ - ЛІКАРЕВЕ
Одне дуже конкретне і практичне рішення для медицини дозволило б зняти значну частину системного перевантаження.
Для мене воно очевидне – треба чітко відділити діагностику від клінічної оцінки з прийняттям клінічних рішень. Принаймні там, де це можливо сьогодні.
Колись давно діагностика та клінічне рішення існували як єдиний процес. Середньовіковий лікар пробував сечу пацієнта на смак та дивився її на світло, щоб одразу поставити діагноз. Протягом ХХ століття рентген став невід'ємною частиною кожної лікарні, але фізичний апарат і лікар завжди перебували в одному місці, в одному процесі, і по іншому бути не могло.
Сучасна лабораторна діагностика зовсім інша: пункт забору біоматеріалу не є місцем прийняття медичного рішення; це лише технічна ланка процесу. Забір матеріалу виконується за стандартизованим протоколом, абсолютно без участі лікаря. Клінічна інтерпретація результатів повністю відокремлена від місця контакту з пацієнтом.
Аналогічна трансформація відбулася і продовжує відбуватись в радіології. Розділити технічне виконання дослідження та його клінічну інтерпретацію дозволили саме цифрові технології. Укладку та знімання виконує радіографіст за протоколом, а лікар формує опис дистанційно, незалежно від фізичного місця проведення обстеження. Радіолог може перебувати хоч на іншому континенті, якість процесу від цього не страждає.
Ці дві моделі стали стандартом і не викликають заперечень. Однак на цьому етапі "еволюційне розділення" фактично зупинилося. Сучасні ж технології дозволяють піти далі і відокремити мануальний, технічний компонент багатьох діагностичних процедур від клінічного рішення. Значна частина досліджень може виконуватися середнім медперсоналом або спеціально навченими техніками за чіткими алгоритмами і протоколами.
Для багатьох хронічних захворювань і станів фізичний контакт з лікарем не є необхідним ані для встановлення діагнозу, ані для контролю лікування. Особливо коли йдеться про повторні консультації, тривалі спостереження, регулярний моніторинг.
Лікаря треба звільнити від технічної складової процесів діагностики - там, де це можливо на сьогодні. Так само, як давно припинилась діагностика по кольору сечі, а радіолога завдяки цифровізації вдалося від'єднати від фізичного сканера. Лікар має бути зосередженим на аналізі даних, клінічній оцінці, прийнятті рішень і відповідальності за ведення пацієнта.
Пересічні громадяни часто бояться «онлайн замість нормальної медицини». Але насправді це може бути лише чітким розподілом ролей і функцій в умовах системного перевантаження охорони здоров'я.
Лікарям має залишитися лікарське.
Проте що часто відбувається на практиці? Коли інноваційні рішення намагаються інтегрувати в традиційні процеси без їх структурного перегляду, виникає потреба дублювання дій, паралельного звітування. Зростає навантаження і підіймається буря закономірного спротиву з боку медичних працівників.
Дійсно, в медицині є сфери, де фізична присутність лікаря на сьогодні незамінна. Проте багато де розділення вже технічно і клінічно можливе, а система зазвичай залишається в тій самій точці, десь в середині ΧΧ століття. То давайте щось з цим робити.
У першому коментарі - посилання на статтю про цифрову клініку у Великій Британії.`,
    bodyEn: `The Doctor Must Doctor: On Professional Roles and System Logic

A physician must practise medicine. This sounds obvious. It is not.

In Ukraine, the functional logic of the healthcare system has gradually expanded the scope of what is expected of a physician beyond clinical work to an extent that is both professionally damaging and clinically counterproductive. Documentation requirements, administrative functions, procurement roles, public health reporting — all of these have accumulated on the physician's desk, often without corresponding administrative support.

The primary care context is the most acute example. A family doctor under NHSU contract is simultaneously the clinical provider, the registration administrator, the referral coordinator, the preventive health communicator, and the reporting unit for multiple national surveillance systems. In an 8-hour workday, the actual time available for clinical encounters — for the core function that justifies the existence of the role — is frequently less than half.

This is a management problem, not a physician problem. The solution requires, at minimum: clearer functional differentiation between clinical roles and administrative roles; investment in non-physician administrative infrastructure at the clinic level; and workflow systems that reduce the documentation burden on clinical staff.

The deeper problem is cultural and institutional: Ukrainian healthcare evolved from a Soviet model in which the physician was the basic administrative unit of the healthcare system, not just the clinical provider. Changing this requires not just process redesign but a reconceptualisation of how the healthcare system should be managed.`,
    category: 'Healthcare Systems',
    tags: ['medical profession', 'roles', 'primary care', 'Ukraine', 'reform'],
    publishedAt: '2026-01-07',
    photos: [],
  },
  {
    slug: 'medical-screening-systems-comprehensive-analysis',
    title: `З темою медичних скринінгів я працюю системно, бо це і власний давній інтерес, і специфіка кількох моїх поточних клієнтів з MedTech, які працюють у логіці раннього виявлення. Проаналізую все, що відбувається навколо скринінгу 40+ з точки зору фактів.`,
    titleEn: `Medical Screening: Systematic Analysis of Evidence, Practice, and Ukrainian Context`,
    excerpt: `Я вважаю, що найбільший проблемний вузол – це співвідношення скринінгу 40+ з наказом 504, що регламентує зміст та обсяг медичної допомоги на первинній ланці, і ширше – з роллю первинної ланки в українській СОЗ. Один з якірних критичних аргументів щодо Скринінгу 40+ це те, що за своїм анонсованим змістом він не є принципово новим інструментом, а є прямою задачею первинки. Включені в нього обстеження відносяться до базових завдань сімейного лікаря: контроль АТ, виявлення діабету, структурована оці`,
    excerptEn: `I work systematically with the topic of medical screenings — it is both a long-standing personal interest and a specific area of professional work. What follows is a structured analysis. Screening is a systematic population-level process of identifying individuals at elevated risk for a condition or with undetected disease, in order to enable earlier intervention. The definition matters: screening is not the same as diagnostic testing, not the same as a medical check-up, and not the same as what`,
    body: `З темою медичних скринінгів я працюю системно, бо це і власний давній інтерес, і специфіка кількох моїх поточних клієнтів з MedTech, які працюють у логіці раннього виявлення. Проаналізую все, що відбувається навколо скринінгу 40+ з точки зору фактів.
Я вважаю, що найбільший проблемний вузол – це співвідношення скринінгу 40+ з наказом 504, що регламентує зміст та обсяг медичної допомоги на первинній ланці, і ширше – з роллю первинної ланки в українській СОЗ.
Один з якірних критичних аргументів щодо Скринінгу 40+ це те, що за своїм анонсованим змістом він не є принципово новим інструментом, а є прямою задачею первинки. Включені в нього обстеження відносяться до базових завдань сімейного лікаря: контроль АТ, виявлення діабету, структурована оцінка факторів ризику інших хронічних захворювань, базові лабораторні аналізи (хоча й незначно розширені порівняно з поточним переліком у ПМГ).
Офіційний аргумент «ЗА» цей проєкт звучить так: «первинка повинна, але цього не робить», з чого витікає дві спонукальні мети: для закладів та для пацієнтів. Але не так все просто.
Припустимо, що окремий заклад ПМД (чи окремий лікар ФОП) реально виконує профілактичну роботу, досягає широкого охоплення декларантів, контролює динаміку та ризики.
Водночас з певних причин такий заклад не заходить у програму скринінгу 40+ (про це далі). В такому випадку пацієнт НЕ МАЄ можливості витратити 2000 грн у свого лікаря і активно спонукається звернутись до іншого ЗОЗ. І це велика проблема. Для таких закладів первинки Скринінг 40+ буде демотиваційним. Для таких пацієнтів означатиме погіршення наступності медичної допомоги, можливе напруження з власним сімейним лікарем та зниження комплаєнсу до системи загалом.
Ще один аргумент «ЗА» – мотивувати завдяки програмі первинку краще охоплювати населення 40+. Проте по факту на сьогодні закладів, які заходять у програму, поки що значно менше, ніж тих хто відмовляється. Чому? Тому що рахують гроші які прийдуть за пацієнтами (а у випадку Скринінгу 40+ це дійсно так), співставляють з необхідними витратами для досягнення умов включення та не знаходять доцільності – це пряма мова багатьох керівників, з якими я особисто спілкуюсь. Окрім того, якщо вони не робили цього раніше, то на це є якісь причини. Впровадження централізованого скринінгу не усуває жодну.
Але припустимо ідеальний сценарій – заклад первинної ланки зайшов в програму Скринінгу 40+, розпочав активно залучати людей та в нього звернулись додаткові пацієнти, раніше закладом не охоплені. Наступне питання: що відбуватиметься далі?
До речі, коректною термінологією є формулювання «скринінг на…» – серцево-судинні захворювання, діабетичні ускладнення, онкологічні захворювання тощо.
Медичний скринінг за визначенням не передбачає постановку діагнозу. Він відбирає пацієнтів для подальших діагностичних втручань, метою яких є постановка остаточного діагнозу.
Скринінг розділяє пацієнтів на дві групи: без виявлених ознак стану або захворювання та з виявленими ознаками.
З точки зору результатів для людей і для системи скринінг ніколи не є ціллю. Це інструмент, який дозволяє системі зменшувати витрати на лікування занедбаних випадків. Індивідуальна користь для людей та зменшення кількості пізніх діагнозів є лише маркерами того, що процес працює належним чином та побічними індивідуальними чи системними перевагами. Ключовий ефект – саме економія фінансових ресурсів системи.
Тому термін «скринінг здоров’я», що активно використовується в ЗМІ, є абсолютно некоректним. Принаймні, це скринінг на наявність ознак хронічних неінфекційних захворювань. Але в окремих випадках можлива й постановка діагнозів одразу в ході «скринінгу». Тож цей проєкт правильніше було б назвати популяційним профілактичним оглядом населення України віком 40+.
Повернемося до ідеального сценарію: заклад йде в проект, додаткові пацієнти йдуть в заклад.
Що в чинній моделі цього заходу, що в офіційній інформаційній кампанії для населення бракує чіткого акценту на двох сценаріях:
– нічого не виявлено;
– щось виявлено.
Серед сімейних лікарів і без того не рідкість – напружене ставлення до вторинної ланки. Воно часто опирається на переконання щодо системних надмірних призначень, недоказових підходів та прихильності до «фуфломіцинів». «Намагаюсь не скеровувати пацієнтів на вторинку, щоб не лікувались у ідіотів» - це пряма і достатньо типова цитата. Окремі лідери думок первинки є дуже контр-скринінговими та системно просувають ідею недоцільності ранніх виявлень – навіть, якщо це йде в розріз з світовими та європейськими практиками.
Знову повернемося до ідеального сценарію Скринінгу 40+. Частина пацієнтів неминуче потребуватиме направлень на вторинний рівень. Так, підозра на наявність структурного захворювання серця потребує ехоКГ. Наявність сімейних ризиків колоректального раку в людини віком 50+ потребує колоноскопії, і т.д.
Потреби можуть бути зумовлені скаргами або сімейними, особистими ризиками, і вік сам по собі є ризиком навіть без жодних скарг. А тепер зведемо все докупи і зрозуміємо, що заклад, який не досягав належного охоплення раніше, але отримав додаткових пацієнтів завдяки Скринінгу 40+ буде з ними робити ПІСЛЯ СКРИНІНГА поки що НЕВІДОМО ЩО, за рахунок невідомо яких спонукальних чинників.
Окремий блок питань виникає у випадках, коли скринінг 40+ пройдено не у своєму закладі первинної допомоги, на вторинці або в приватному закладі. Тут критичне питання – можливість видання електронного направлення в системі ПМГ, а також подальше дообстеження чи тривале спостереження на первинному рівні, якщо це належить до зони відповідальності сімейного лікаря.
Можна очікувати появу потоку пацієнтів, які пройшли скринінг 40+ поза своїм закладом первинки, отримали рекомендації та повертаються до своїх сімейних лікарів із чужими висновками, запитом на подальші обстеження, консультації та увагу. Розраховувати на безшовну інтеграцію цього процесу – складно.
Чому Скринінг 40+ дозволили вторинній ланці? Одне з найбільш незрозумілих питань. Медичний скринінг у заявленому обсязі в більшості країн світу належить до компетенції первинної ланки, оскільки не потребує спеціалізованих інструментальних чи радіологічних обстежень.
Включення вторинної ланки в цю модель фактично закріплює відсутність чіткої межі між рівнями допомоги в Україні.
Можна припустити, що це було проактивною страховкою на випадок, якщо значна частина первинки не захоче або не зможе брати участь у програмі, що і спостерігається зараз. Бачила також припущення про лобіювання з боку приватного сегменту, але як на мене більш реалістичним виглядає саме перше пояснення.
У будь-якому випадку варто зафіксувати, що попри тривалий фокус на первинну ланку з 2017 року, її місце в структурі системи досі залишається проблемним з точки зору ролі сімейного лікаря, відповідальності та досягнення функціональної єдності з вищими рівнями допомоги. Скринінг 40+ цю проблему, на жаль, не вирішує і може її посилювати.
Якщо прибрати емоційний шар, більшість коментарів про скринінг 40+ стосуються базового питання: хто в системі охорони здоров’я відповідає за профілактику і хто реально супроводжує пацієнта між реперними точками «виявили ризик – наступні кроки – результат у вигляді змін». На сьогодні чіткої відповіді на це питання немає.
Лишається такі питання, варті уваги:
• модифікація поведінки пацієнта як основна можлива ціль впровадження скринінгу,
• скринінг як засіб для держави зібрати кращу статистику по NCDs,
• скринінг як засіб залучити в систему пацієнтів, які поки що в неї не включені,
• позиція «треба з чогось починати, хоча й не ідеально».
Про них напишу окремо.`,
    bodyEn: `Medical Screening: Systematic Analysis of Evidence, Practice, and Ukrainian Context

I work systematically with the topic of medical screenings — it is both a long-standing personal interest and a specific area of professional work. What follows is a structured analysis.

Screening is a systematic population-level process of identifying individuals at elevated risk for a condition or with undetected disease, in order to enable earlier intervention. The definition matters: screening is not the same as diagnostic testing, not the same as a medical check-up, and not the same as what Ukraine's "Screening 40+" programme offered.

The evidence standards for screening programmes are high, and for good reason. A population-level intervention affects millions of people, including those who are healthy and derive no clinical benefit from participation. The balance between harm and benefit must be explicitly evaluated. This evaluation considers: the sensitivity and specificity of the screening test; the prevalence of the target condition in the screened population; the effectiveness of early treatment compared to later treatment; the harms of false positive and false negative results; and the costs relative to the benefits generated.

Established population screening programmes with strong evidence bases include: colorectal cancer (colonoscopy or FOBT); cervical cancer (Pap smear, HPV testing); breast cancer (mammography for defined age and risk groups); newborn metabolic screening; and diabetic retinopathy in known diabetic populations. Each of these has been evaluated in large randomised trials with long-term follow-up and shows a favourable benefit-harm balance.

Ukraine's screening infrastructure is developing but remains fragmented. The programmatic approach — defining target populations, implementing systematic invitations, ensuring diagnostic follow-up, tracking outcomes — is not yet consistently applied for any programme nationally.`,
    category: 'Public Health',
    tags: ['screening', 'Ukraine', 'public health', 'prevention', 'policy'],
    publishedAt: '2026-01-12',
    photos: [],
  },
  {
    slug: 'ukraine-healthcare-what-kind-of-medicine',
    title: `Дискусії про те, якою має бути українська медицина, мають вигляд суперечки про бюджети, а насправді вони про глибше: про зіткнення світоглядів та наявність різних центрів сили. Ці центри впливають на формування і суспільної думки про охорону здоров’я, і, прямо чи опосередковано, на те, як фактично розвивається медична галузь.`,
    titleEn: `What Kind of Medicine Should Ukraine Have? A Question of Values and Strategy`,
    excerpt: `Перед тим як рахувати, причому використовуючи цифри дууже сумнівної точності в дууже творчих інтерпретаціях [1] треба було б вирішити, ЯКА медицина потрібна Майбутній Україні. І, перш за все, як в ній мають принципово розподілятись відповідальності. Непогано було б ініціювати якусь суспільну дискусію, і, може, спробувати досягти якогось, для початку хоч кволенького консенсусу на цей рахунок.`,
    excerptEn: `Debates about what Ukrainian medicine should look like take the form of arguments about budgets. But they are really about values. The budget arguments are real: Ukraine's health expenditure as a proportion of GDP is insufficient for the range of services the system is expected to provide. The financing reform question — how to get from the current level to a sustainable one — is genuine and urgent. But the framing of every healthcare debate as primarily a financing question obscures the values `,
    body: `Дискусії про те, якою має бути українська медицина, мають вигляд суперечки про бюджети, а насправді вони про глибше: про зіткнення світоглядів та наявність різних центрів сили. Ці центри впливають на формування і суспільної думки про охорону здоров’я, і, прямо чи опосередковано, на те, як фактично розвивається медична галузь.
Перед тим як рахувати, причому використовуючи цифри дууже сумнівної точності в дууже творчих інтерпретаціях [1] треба було б вирішити, ЯКА медицина потрібна Майбутній Україні. І, перш за все, як в ній мають принципово розподілятись відповідальності. Непогано було б ініціювати якусь суспільну дискусію, і, може, спробувати досягти якогось, для початку хоч кволенького консенсусу на цей рахунок.
Бо наразі лише одна частина суспільства, причому активна та впливова – в тому числі на міжнародному рівні – топить за «державна медицина це анахронізм», «не якісна і не сервісна», марна витрата коштів, одним словом. Бенчмарк тут – власний позитивний досвід лайт-обслуговування в приватних медзакладах та родовий архетипічний страх «державної=радянської медицини». В цій оптиці державна/комунальна медицина досі виглядає застарілим і токсичним пережитком, незважаючи на той факт, що за кілька десятиліть межа між приватними та державними закладами в Україні дуже розмилась. Дуже смішно чути про цей нібито розрив, розуміючи, до прикладу, обсяги сумісництва, або спостерігаючи дійсно якісні реконструкції та збільшення ресурсних спроможностей КНП [2] Фахові керівники та їх повні протилежності є і в приватних, і в державних закладах. Специфіка роботи, способи впливу та обмеження дійсно різні, це факт. Але отак, вішати ці всі ярлики про «згнила та вонюча» -- це дуже упереджено, несправедливо і неетично.
І вкотре, вкотре термін «страхова медицина» застосовується в подібних викладках некоректно та не конкретно, наводяться – моя прєлєсть! – узагальнюючі тези про «успішну європейську страхову медицину». Це при тому, що більшість країн Європи мають зовсім не страховий принцип фінансування ОЗ, а тисяч випадків коли люди мруть не дочекавшись медичної допомоги – все більше.
В подібній логіці абсолютно не враховується той факт, що Україна має війну і відповідні медичні потреби в промислових масштабах. І лише однією з потреб є готовність цивільних медзакладів до виконання певних дуже специфічних функцій. Цивільна і військова медицина мають бути не просто пов'язаними, а єдиним цілим і структурно, і функціонально.
Пропозиція – давайте взагалі знищимо неефективну і не сервісну державну медицину, і зробимо все, як в кращих приватних клініках, і її найбільш радикальна форма (давайте взагалі всю медицину зробимо приватною), в умовах України сьогодні звучить не просто неадекватно, а цинічно.
А тепер інша сторона медалі.
Офіційна державна політика та всі афільовані до неї органи, організації та окремі особистості, часто також досить впливові, міцно стоять на «держава заплатила за все» та активно закликають громадян скаржитись на медиків на гарячі лінії, якщо десь не вистачило розхідника. В цій оптиці охорона здоров’я має фінансуватись, згідно з поточними дороговказами ВООЗ, виключно із загальних податків та бути безоплатною для населення. Будь-які форми доплат та співоплат, до речі, є офіційно нерекомендованими [3] бо створюють нерівність, а нерівність це червона ганчірка для Європи. Місце приватної медицини в Україні досі не визначено суттісно та інституційно, хоча саме приватні гравці дійсно закривають в багатьох випадках цілі сегменти.
Отака фігня, малята. В такій ситуації рахувати цифри марна справа. Нас роздирає відсутність хоча б приблизно схожого БАЧЕННЯ.
В цей же час власне медична спільнота, з усіх найменш консолідована і дуже різношерстна, не має власного інституційного голосу взагалі. В Україні відсутні незалежні та дієві медичні профспілки, а професійні лікарські об'єднання не є достатньо суб'єктними. Через це тиск з боку держави з одного боку і ринку з іншого лягає подвійним тягарем, часто одночасно, неузгоджено, часто нерівномірно і нерідко несправедливо.
Підводячі поміжні підсумки: перша сила не враховує специфіку та функції охорони здоров'я в державі, друга сила змушена грати по заданим правилам та не дивитись вгору. А у головного стейкхолдера [4] фактично, відсутня можливість колективного захисту інтересів.
Ще є четверта сила – пацієнти, і вони також дуже різнорідні.`,
    bodyEn: `What Kind of Medicine Should Ukraine Have? A Question of Values and Strategy

Debates about what Ukrainian medicine should look like take the form of arguments about budgets. But they are really about values.

The budget arguments are real: Ukraine's health expenditure as a proportion of GDP is insufficient for the range of services the system is expected to provide. The financing reform question — how to get from the current level to a sustainable one — is genuine and urgent. But the framing of every healthcare debate as primarily a financing question obscures the values questions that actually drive the disagreements.

The first values question: universal versus selective coverage. The Soviet inheritance is a formal commitment to universal provision — free healthcare for all citizens. The practical reality diverges enormously from this commitment. The question is whether the system should be honest about this divergence and design explicit coverage tiers, or whether it should maintain the universal commitment as an aspiration and manage the gap through informal mechanisms.

The second values question: public versus private responsibility for healthcare financing. Ukraine is moving, slowly and without explicit policy commitment, toward a system where individual payment for healthcare is substantial. This shift is happening through informal co-payments in public facilities, growth of private provision, and the expansion of voluntary insurance. Whether this shift should be formalised, regulated, and made transparent — or whether the informal status quo should be maintained — is a genuine values choice that Ukrainian society and its political institutions have not clearly made.

The third values question: efficiency versus equity. Reform measures that increase system efficiency — closing underutilised facilities, concentrating services in higher-volume centres, eliminating redundant administrative layers — frequently have distributional consequences that fall hardest on the most vulnerable populations.`,
    category: 'Ukraine Healthcare',
    tags: ['Ukraine', 'healthcare reform', 'values', 'strategy', 'financing'],
    publishedAt: '2026-01-27',
    photos: [],
  },
  {
    slug: 'screening-versions-and-controversies',
    title: `ПРО СКРИНІНГ - версії та контраверсії`,
    titleEn: `Screening: Versions and Controversies`,
    excerpt: `Вирішала описати кілька спостережень та висновків, які будуть важливі багатьом гравцям на полі гри "українська медицина". Почнемо з базового: є кілька видів профілактики, і одна з них, вторинна - це про раннє виявлення захворювань та патологічних станів з метою своєчасного лікування. Майже всі сучасні методи вторинної профілактики, що реалізуються сьогодні в форматі або масових скринінгів, або індивідуальних призначень, виросли з простих фізикальних методів – типу огляду і пальпації, та усного з`,
    excerptEn: `On screening — versions and controversies. The public discourse on medical screening in Ukraine conflates several distinct concepts, which produces persistent misunderstanding. Let me try to separate them. Version 1: Evidence-based population screening — systematic invitation of a defined population group for testing for a specific condition using a validated screening test, with established follow-up protocols for positive results. This is what the Wilson-Jungner criteria describe and what Coch`,
    body: `ПРО СКРИНІНГ - версії та контраверсії
Вирішала описати кілька спостережень та висновків, які будуть важливі багатьом гравцям на полі гри "українська медицина".
Почнемо з базового: є кілька видів профілактики, і одна з них, вторинна - це про раннє виявлення захворювань та патологічних станів з метою своєчасного лікування.
Майже всі сучасні методи вторинної профілактики, що реалізуються сьогодні в форматі або масових скринінгів, або індивідуальних призначень, виросли з простих фізикальних методів – типу огляду і пальпації, та усного збору симптомів. Далі з'явилась сучасна медична візуалізація, лабораторна діагностика, оптичні методи. Масштабування у вигляді популяційних скринінгових програм стало можливим саме завдяки технологізації, за умови доведення не лише клінічної, а й системної економічної ефективності. А зараз всі зусилля розробників прикладені для якомога більшої автоматизації та ШІ-рішень.
Всі чули тезу про можливість і доцільність закриття більшості медичних потреб всіх людей на світі на рівні первинної ланки. Однак навіть у сегменті раннього виявлення, згідно з канонами і клінічно доказової, і економічно ефективної охорони здоров'я, є ВЕЛИЧЕЗНА потреба у спеціалізованих методах та / або в залученні лікарів-фахівців.
Саме так, враховуючи постаріння населення, помолодшання "хронічних" діагнозів та вартість технологій, сучасна медицина як наука впевнено виводить в нокаут сучасну охорону здоров'я як соціальну систему.
Звісно, можна "не дивитись нагору" і просувати тезу "чим простіше, тим краще", проте це вже не буде сучасною вторинною профілактикою, а буде симулякром в стилі медицини Сомалі.
Зменшити навантаження на спеціалізовану ланку в частині вторинної профілактики цілком реально. Для цього треба відокремити пацієнтів із ознаками захворювання від загального потоку - в ряді випадків (але, треба визнаnи, не у всіх) з цим прекрасно справиться ШІ-асистований тріаж. Це - реальна знахідка і спасіння. Однак як повільно відбувається впровадження таких підходів на системному рівні! Скільки супротиву і у лікарів (всіх ланок), і у пацієнтів на рівні суспільної думки про "ШІ в медицині". Є з чим працювати, одним словом.
І це лише частина проблем, оскільки вторинна профілактика сама по собі не є ціллю, а лише інструментом, і ключове питання полягає в тому, ЩО відбувається після неї. Про це - наступного разу, і офіційні цифри з солідних європейських джерел вас вразять.`,
    bodyEn: `Screening: Versions and Controversies

On screening — versions and controversies.

The public discourse on medical screening in Ukraine conflates several distinct concepts, which produces persistent misunderstanding. Let me try to separate them.

Version 1: Evidence-based population screening — systematic invitation of a defined population group for testing for a specific condition using a validated screening test, with established follow-up protocols for positive results. This is what the Wilson-Jungner criteria describe and what Cochrane reviews evaluate. Its defining characteristics: population-level invitation (not individual initiative), standardised test and protocol, systematic follow-up, outcome measurement, and periodic evidence review.

Version 2: Opportunistic screening — testing for a condition when a patient presents for another reason. This is common in primary care: a GP checks blood pressure during a consultation for an unrelated complaint, or requests HbA1c for a patient with obesity who presents for a musculoskeletal problem. Evidence standards are different, and the benefit-harm calculation differs from population screening.

Version 3: Commercial check-ups — packages of tests marketed directly to individuals as comprehensive health assessments. These range from genuinely evidence-informed (screening tests with established benefit for the individual's risk profile) to entirely evidence-free (broad laboratory panels with no established clinical indication). The commercial framing creates incentive misalignment: more tests generate more revenue, regardless of clinical value.

Version 4: Ukraine's "Screening 40+" — a programme that was labelled as screening for political and communication purposes but lacked the defining characteristics of an evidence-based screening programme: no systematic population invitation, inconsistent test protocols, no systematic follow-up infrastructure.`,
    category: 'Public Health',
    tags: ['screening', 'Ukraine', 'prevention', 'public health', 'policy'],
    publishedAt: '2026-04-06',
    photos: [],
  },
  {
    slug: 'screening-versions-controversies-part2',
    title: `ПРО СКРИНІНГ - версії та контраверсії - 2 частина`,
    titleEn: `Screening: Versions and Controversies — Part 2`,
    excerpt: `Критично важливо розуміти, що головна проблема вторинної профілактики (в тому числі, будь-якого масового скринінгу) полягає не в її наявності як такій, а у тому, що відбувається ПІСЛЯ. Ключовий фактор успіху – це здатність системи: 2) та повністю ресурсно забезпечити (!!!!!) для пацієнта після отримання скринінгового результату повний і безперервний клінічний маршрут.`,
    excerptEn: `Continuing on the topic of screening — part 2. The debate about whether specific screening programmes are worthwhile is often conducted at the level of principle rather than evidence. "Screening saves lives" is not a universally true statement — it is true for some conditions, at some prevalence levels, with some test characteristics, and false or uncertain for others.`,
    body: `ПРО СКРИНІНГ - версії та контраверсії - 2 частина
Критично важливо розуміти, що головна проблема вторинної профілактики (в тому числі, будь-якого масового скринінгу) полягає не в її наявності як такій, а у тому, що відбувається ПІСЛЯ. Ключовий фактор успіху – це здатність системи:
1) проактивно ініціювати (!!!)
2) та повністю ресурсно забезпечити (!!!!!)
для пацієнта після отримання скринінгового результату повний і безперервний клінічний маршрут.
Я пошукала і сходу знайшла десятки міжнародних оглядів на тему «після скринінгу – провал». Очевидно, що дуже значна частка пацієнтів після скринінгів не переходить до наступного етапу діагностики і лікування – це доведено для дуже різних програм.
В окремих програмах скринінгу РШМ в країнах з обмеженими ресурсами повний маршрут від скринінгу до лікування завершують лише 1,5–7,9% (!!!) включених жінок. Це означає фактичну втрату переважної більшості пацієнток на різних етапах каскаду допомоги. І це ж ті, кому допомога беззаперечно потрібна! І це повністю нівелює цінність скринінгу як інструменту.
Проте навіть у розвинених країнах рівень належного обстеження після скринінгових знахідок становить лише 58–83% – саме такий діапазон фіксує систематичний огляд PROSPR Consortium по програмах скринінгу РМЖ, РШМ, колоректального раку та раку легень у добре організованих системах охорони здоров'я.
Ще один приклад: в програмах скринінгу колоректального раку в США медіанний показник "наступного кроку" становить лише 47–56%, тоді як решта пацієнтів або затримуються, або взагалі не доходять до діагностики і своєчасного початку лікування.
В багатьох джерелах цей пост-скринінговий провал вже прямо називають системним дефектом сучасної охорони здоров'я, адже відсутність або несвоєчасність подальшого обстеження після «знахідок» прямо пов'язана з гіршими клінічними результатами та відсутністю ефекту на систему. Навантаження на систему за рахунок тих занедбаних випадків, невідкладної допомоги, інтенсивної терапії та складних хірургічних втручань, які потенційно можна було б попередити – зберігається. Тут зайвий раз нагадаю, що в практиці ЄС та США обстеження впроваджуються як скринінгові ЛИШЕ за умови відповідних висновків, розрахунків та оцінок, не лише клінічних, а й економічних.
Вторинна профілактика сама по собі не є ціллю, а лише інструментом. Ключове питання – що відбувається ПІСЛЯ неї. Давайте зафіксуємо цю думку, перед тим як продовжити розмову.
І ще. Оскільки масовий скринінг – це більш структурований метод вторинної профілактики порівняно з індивідуальними призначеннями, зібрати дані після індивідуально призначених профілактичних обстежень значно складніше. Але тут є про що поговорити емпірично – що й зробимо в наступних постах.
Початок тут https://www.facebook.com/olena.chernenko/posts/pfbid02YFKgcqwf9R7QbHBJRWSYUqfvh6XUVraibGbwN8iGKPAsrUxY4nvoBXmWiN8ff2DLl
Фото з виступу на DeepTech CY CYENS Centre of Excellence`,
    bodyEn: `Screening: Versions and Controversies — Part 2

Continuing on the topic of screening — part 2.

The debate about whether specific screening programmes are worthwhile is often conducted at the level of principle rather than evidence. "Screening saves lives" is not a universally true statement — it is true for some conditions, at some prevalence levels, with some test characteristics, and false or uncertain for others.

The Wilson-Jungner criteria, established by the WHO in 1968 and still the foundational framework, require screening programmes to meet specific conditions: the condition should be an important health problem; there should be an accepted treatment; facilities for diagnosis and treatment should be available; there should be a recognisable latent or early symptomatic stage; a suitable test or examination should exist; the test should be acceptable to the population; the natural history of the condition should be adequately understood; there should be an agreed policy on whom to treat; the cost should be economically balanced in relation to possible expenditure on medical care as a whole; case-finding should be a continuing process.

In practice, screening debates in Ukraine rarely engage with these criteria systematically. Proponents of specific screening programmes argue from the existence of technology (we can test for X, therefore we should) or from individual case narratives (a friend was saved by early detection) rather than from population-level evidence. Critics argue from distrust of the state or from experience of poorly implemented programmes that did not improve outcomes.

Both sides would benefit from a more systematic engagement with what the evidence actually shows for each proposed screening context.`,
    category: 'Public Health',
    tags: ['screening', 'Ukraine', 'prevention', 'evidence', 'methodology'],
    publishedAt: '2026-04-07',
    photos: [],
  },
  {
    slug: 'prevention-types-series-2',
    title: `ВИДИ ПРОФІЛАКТИКИ - серія 2`,
    titleEn: `Types of Prevention — Series 2: Secondary and Tertiary`,
    excerpt: `Пишу лікбез, бо виявилося, що дехто думає, що первинна ланка і первинна профілактика – майже синоніми. Початок тут: https://www.facebook.com/olena.chernenko/posts/pfbid02y9rATQwTQUHpc1VUvXK1efUzabvWp36E5YKxMALBoBreEUJmxz8WonXjj6FT7ognl Сьогодні про вторинну профілактику. Її суть в тому, щоб виявити хворобу якомога раніше та почати лікування з максимальними шансами на успіх і з меншими витратами. Щоб уникнути витрат на дороговартісне та значно менш перспективне лікування ускладнень, невідкладних `,
    excerptEn: `Types of prevention — series 2. Today: secondary and tertiary prevention in more depth. Secondary prevention is the set of interventions aimed at detecting disease at an early stage — before symptoms appear or before significant organ damage has occurred. The canonical tools are screening programmes (population-level) and diagnostic work-up of individuals with known risk factors (individual-level). The theoretical justification for secondary prevention is that earlier detection enables earlier t`,
    body: `ВИДИ ПРОФІЛАКТИКИ - серія 2
Пишу лікбез, бо виявилося, що дехто думає, що первинна ланка і первинна профілактика – майже синоніми. Початок тут:
https://www.facebook.com/olena.chernenko/posts/pfbid02y9rATQwTQUHpc1VUvXK1efUzabvWp36E5YKxMALBoBreEUJmxz8WonXjj6FT7ognl
Сьогодні про вторинну профілактику. Її суть в тому, щоб виявити хворобу якомога раніше та почати лікування з максимальними шансами на успіх і з меншими витратами. Щоб уникнути витрат на дороговартісне та значно менш перспективне лікування ускладнень, невідкладних станів, запущених стадій.
Заходи вторинної профілактики – в минулому це лише прицільні «обстеження на….». Зараз, в державних системах - це все більше масові скринінги, що просіюють групи ризику і виділяють людей з достовірними ознаками певного захворювання, щоб далі займатись вже лише ними і не обтяжувати систему всім пролетаріатом загалом.
Вторинна профілактика – це завжди крок в невідомість, з очікуванням бінарної відповіді: є чи ні ознаки хвороби. Але це не діагноз, а саме ознаки, тобто результат скринінгу може бути підтверджено або спростовано, він може виявитись хибно позитивним чи хибно негативним. Втім, за високої точності сучасних скринінгових інструментів, частка "помилок" мізерна.
В державних системах всі системні профілактичні заходи організовані згідно з протоколами, основою яких є економіка великих даних. Клінічна ефективність («чи дійсно раннє виявлення сприяє кращий виживаності») становить лише частину оцінки медичних технологій. Але й в цьому ми говоримо не про гарантії та точні прогнози для кожного конкретного пацієнта, а про ВІРОГІДНОСТІ.
Навіть за низьких шансів є ті, кому вдається повнстю одужати, і навіть на високих -- ті, хто з тих чи інших причин (очевидних чи незрозумілих нікому) свій шанс втрачає. В важких хворобах люди бувають готови боротись за мізерні шанси, а інколи не борються навіть за значні... (про це поговоримо згодом окремо).
Друга сторона медалі – економічна. Держава рахує: що вигідніше – обстежити сотні тисяч чи дозволити померти десяткам із запущеними захворюваннями (це узагальнений приклад).
Помилкою буде вважати, що скринінг і раннє виявлення – це щось базове і просте, що завжди доступне на первинному рівні.
• Дійсно, деякі скринінги можуть проводитись силами власне сімейного лікаря (напр., на серцево-судинні захворювання та діабет). Особливо, коли власне скринуючим інструментом є штучний інтелект – і саме таких моделей все більше в світі.
!!!!! Просіювати пацієнтопотоки швидко, точно, дешево та ще й в масовому форматі, і робити це постійно – руками сімейних лікарів-людей в нашій сучасній реальності НЕМОЖЛИВО.
• Для інших скринінгів потрібне високотехнологічне медичне обладнання – напр., мамограф для скринінгу РМЖ.
• Деякі види скринінгів використовують дані лабораторних аналізів.
• В окремих – не обійтись без фізичного залучення лікаря-спеціаліста, чи навіть більш ніж одного лікаря на одного пацієнта. Приклад – колоноскопія під седацією.
• Деякі скринінги можна розбивати на етапи – з метою більш доцільного використання ресурсів. Наприклад – спочатку виконується домашній тест, а лише за наявності ознак – перехід на вищий рівень. Але такий формат вимагає високо організованої системи та дисциплінованого населення (спойлер: не можливо у нас зараз).
Тобто, в усьому масиві скерувань з первинки на спеціалізовані ланки можна чітко виокремити потік людей без скарг, яким потрібно пройти «просіювання». Для державної медичної статистики і управління галуззю було б круто бачити цей потік та всі його характеристики, причому в усій подальшій динаміці, окремо по кожному виду скерувань.
Далі напишу про бар'єри у вторинній профілактиці – з боку медицини і самих людей. Їх є великі гори.`,
    bodyEn: `Types of Prevention — Series 2: Secondary and Tertiary Prevention in Depth

Types of prevention — series 2. Today: secondary and tertiary prevention in more depth.

Secondary prevention is the set of interventions aimed at detecting disease at an early stage — before symptoms appear or before significant organ damage has occurred. The canonical tools are screening programmes (population-level) and diagnostic work-up of individuals with known risk factors (individual-level). The theoretical justification for secondary prevention is that earlier detection enables earlier treatment, and earlier treatment produces better outcomes. This is true for some conditions and not true for others — the evidence is condition-specific.

The conditions where secondary prevention has demonstrated clear population benefit include: colorectal cancer, cervical cancer, breast cancer (in defined age and risk groups), Type 1 and Type 2 diabetes complications (via retinopathy screening in diagnosed diabetics), newborn metabolic disorders, and certain cardiovascular risk constellations.

Conditions where secondary prevention is more contested include: prostate cancer (PSA screening has a complex benefit-harm profile due to overdiagnosis and overtreatment), lung cancer (low-dose CT in heavy smokers is evidence-based; broader applications are less clear), and thyroid cancer (population screening has led to substantial overdiagnosis without clear mortality benefit).

Tertiary prevention — minimising the impact of established disease through optimal management and rehabilitation — is often overlooked in prevention discussions but is arguably the area with the greatest population health impact in an environment with high chronic disease burden. For the majority of Ukrainians who already have hypertension, diabetes, or chronic heart disease, the most impactful intervention is ensuring that their existing condition is managed to guideline targets — not screening for a new condition.`,
    category: 'Public Health',
    tags: ['prevention', 'public health', 'primary care', 'Ukraine', 'methodology'],
    publishedAt: '2026-04-14',
    photos: [],
  },
  {
    slug: 'why-patients-skip-screening-exams',
    title: `Чому пацієнти не приходять на профобстеження та скринінги?`,
    titleEn: `Why Patients Don't Come for Preventive Exams and Screenings`,
    excerpt: `Це одна з тем мого професійного інтересу вже понад 10 років. Нагадаю про причини з боку системи, але де дійовою особою є пацієнт: відсутність адекватної доступності медпослуг - якась нібито існує, але люди з різних причин не здатні долати реальні відстані та барʼєри, відсутність реального зрозумілого та працюючого доступу, з чим хтось розбереться та справиться, а хтось ні.`,
    excerptEn: `Why don't patients come for preventive examinations and screenings? This is a question I encounter consistently — from public health professionals frustrated by low uptake, from private clinic managers whose preventive programmes are underutilised, and from family doctors whose patients defer recommended screenings. The conventional answer is "lack of awareness," which leads to communication campaigns. But awareness is rarely the primary barrier.`,
    body: `Чому пацієнти не приходять на профобстеження та скринінги?
Це одна з тем мого професійного інтересу вже понад 10 років.
Нагадаю про причини з боку системи, але де дійовою особою є пацієнт:
 відсутність адекватної доступності медпослуг - якась нібито існує, але люди з різних причин не здатні долати реальні відстані та барʼєри,
 відсутність реального зрозумілого та працюючого доступу, з чим хтось розбереться та справиться, а хтось ні.
Приклад, хоч і не про профілактику: вчора я дізналась від близької людини старшого віку наступне - «Болить стегно, сімейний видав направлення до реабілітолога, а реабілітолог сказав, що спочатку має оглянути ортопед, тож треба йти за іншим направленням. То я вже нікуди не піду, робитиму якісь вправи».
Тепер суто про пацієнтську психологію:
 психологічне витіснення (не відчуваю проблему прямо зараз – значить, її не існує). Активні форми витіснення: «Не буду думати про погане», «Не треба притягувати проблеми», «Не стану шукати в себе болячки», і т.д.,
 страх «щось знайдуть» (це гальмо, парадоксально, часто спрацьовує навіть у тривожних іпохондричних людей – змушуючи їх відтягувати похід до лікаря і виснажувати себе страхом),
 страх самого обстеження, сором, негативний медичний досвід у минулому. Яскравий приклад – мамографія, яка на старих апаратах була більш болісною процедурою, ніж зараз на нових,
 відсутність дофамінової приманки (маркетинг у медицині НЕ працює за законами звичайного маркетингу – більше того, залежно від сегмента медичних потреб продаж рішень має будуватися за радикально різними принципами, з урахуванням нейропсихології людини).
У людей старшого віку часто додаються:
️ повна відсутність звички, паттерна, рольової моделі,
️ вкорінений негативний досвід медобслуговування в минулому (біль, страх, дискомфорт старих технологій, недружнє ставлення),
️ тригерний душевний біль – спливають якісь випадки в родині,
️ фаталізм («знайдуть щось – і що? Все одно це не лікується» – в багатьох випадках це дуже застарілі, стереотипні переконання: те, що раніше було вироком, сьогодні успішно контролюється або принаймні має шанси),
️ небажання стати тягарем для дорослих дітей, «якщо щось знайдуть».
Очевидно, що активна участь і залученість дорослих дітей в питаннях здоров'я батьків, їх обізнаність та розуміння «що і навіщо» треба пройти – це наріжні фактори успіху.
Як «продавати» людям вторинну профілактику?
 через формування соціальних норм та рольові моделі – один із найефективніших інструментів,
 через умови в системі охорони здоров'я, вплив особистого лікаря та чіткі правила, які не обговорюються (тут повертаємося до обов'язків пацієнтів в ситуації, коли держава «оплатила та гарантувала» все медобслуговування в повному обсязі. А також до дилеми щодо «клінічно доцільне» та «протокольне» обстеження),
 через окремі пацієнтські та людські спільноти і їхніх лідерів,
 через вплив сім'ї та близьких, особливо – дорослих дітей.
Щодо старших членів родини. Сподіватись, що за поточної стресової обстановки та стрімких змін в медицині літня людина зможе сама «якось розібратись» -- марно. Відсутність ініціативи, залученості, підтримки від близьких – прямі гальма щодо профобстежень та дообстежень, коли власного психологічного та фізичного ресурсу вже не вистачає.
️ Якщо людина вам дорога – поговоріть прямо сьогодні та внікніть в ситуацію.
Якщо ви керівник медзакладу і відчуваєте, що заклад недопрацьовує в темі профілактики та скринінгів – звертайтесь до мене, розберемося в ситуації, всебічно її проаналізуємо, та створимо ефективний та конкретний план дій.
Це актуально сьогодні і для приватних, і для комунальних закладів.`,
    bodyEn: `Why Patients Don't Come for Preventive Exams and Screenings

Why don't patients come for preventive examinations and screenings?

This is a question I encounter consistently — from public health professionals frustrated by low uptake, from private clinic managers whose preventive programmes are underutilised, and from family doctors whose patients defer recommended screenings. The conventional answer is "lack of awareness," which leads to communication campaigns. But awareness is rarely the primary barrier.

The research on preventive care uptake identifies several categories of barriers that are more explanatory than awareness alone.

First: perceived risk relevance. Preventive examinations feel urgent only when a person believes they are at risk. People systematically underestimate their personal risk for chronic disease — particularly when they are asymptomatic. "I feel fine" is the most common reason given for deferring a mammogram, a colonoscopy, or an HbA1c test.

Second: structural accessibility. Screening requires time — time off work, travel to a facility, waiting. In Ukraine, the bureaucratic friction of navigating the public health system for a preventive visit is significant. The private sector has lower bureaucratic friction but a financial barrier. Many patients defer because the logistics feel disproportionate to a visit that addresses no current symptom.

Third: fear of findings. A significant minority of patients defer screening explicitly because they are afraid of what might be found. This is paradoxical from a health perspective — finding disease early is exactly what enables effective treatment — but it is psychologically coherent. Ignorance of a diagnosis preserves a current equilibrium; knowledge of it requires action.

Fourth: previous negative experience. Patients who have had poor experiences with the healthcare system — dismissive consultations, unexplained test results, excessive waiting, informal payment demands — are less likely to seek out preventive care. Trust is a prerequisite for voluntary preventive engagement.`,
    category: 'Public Health',
    tags: ['screening', 'prevention', 'patient behavior', 'Ukraine', 'public health'],
    publishedAt: '2026-04-23',
    photos: [],
  },
  {
    slug: 'own-business-in-medicine-ukraine',
    title: `ВЛАСНА СПРАВА В МЕДИЦИНІ`,
    titleEn: `Starting Your Own Medical Business in Ukraine: What You Need to Know`,
    excerpt: `Підсумую деякий свіжий досвід з багатьох проектів бізнес-планування, де засновниками приватних практик виступають досвідчені лікарі. Лікар, який все життя пропрацював в великій лікарні, і вперше виходить в самостійний політ, часто недооцінює важливу річ. Багатопрофільний медзаклад – це коли все під рукою. Своя лабораторія, вся радіологія, різна ендоскопія, колеги різних медичних спеціалізацій. Не будемо тут дискутувати, що більш правильно та «доказово ефективно»: розмірена європейська плановість`,
    excerptEn: `Running your own business in medicine. I work with physicians, clinic founders, and healthcare investors on this topic regularly, and the same questions recur — which tells me the information environment is still insufficient. The decision to start a medical business is qualitatively different from the decision to start most other businesses. Medicine is a licensed activity, operating under specific regulatory requirements that are non-negotiable. The minimum viable product in healthcare is not `,
    body: `ВЛАСНА СПРАВА В МЕДИЦИНІ
Підсумую деякий свіжий досвід з багатьох проектів бізнес-планування, де засновниками приватних практик виступають досвідчені лікарі.
Лікар, який все життя пропрацював в великій лікарні, і вперше виходить в самостійний політ, часто недооцінює важливу річ. Багатопрофільний медзаклад – це коли все під рукою. Своя лабораторія, вся радіологія, різна ендоскопія, колеги різних медичних спеціалізацій. Не будемо тут дискутувати, що більш правильно та «доказово ефективно»: розмірена європейська плановість чи можливість здійснити необхідні обстеження ex tempore, негайно, pronto… В українській традиції ми схильні вирішувати все швидко. Є випадки, коли саме це сильно в інтересах пацієнта. Трапляється, що швидкість дозволяє встановити діагноз тут і зараз, а не водити людину багатьма колами, щоб отримати її в результаті по швидкій в невідкладному стані. Хтось назве це просто «хорошим сервісом», хтось - «наслєдієм совка». А колись це може врятувати життя.
Тож, ми звикли швидко.
Проте власна справа у вигляді приватної клініки на кілька кабинетів і, максимум, одну малу операційну – зовсім інша річ.
Всі лабораторні аналізи, а не лише складні інфекційні панелі, тепер будуть на аутсорсі. І навіть найкращі сценарії термінового виконання – це не те саме, що забезпечує власна лаба.
На МРТ та КТ ви тепер будете скеровувати в мережеві центри, або туди, куди вважаєте за доцільне. Проте між скеруванням та отриманням результату виникатиме часовий лаг – значно більший, аніж пояснити пацієнту «як пройти в рентгенологію», попередньо домовившись із завідувачем, щоб взяли терміново без черги.
Те саме стосується інструментальних, функціональних та багатьох інших видів обстежень – навіть в межах основної діяльності, не кажучи про сателітні сегменти. Закуповувати «все своє» нераціонально. Зробити з невеликої клініки міні копію багатопрофільної - фізично неможливо.
Пацієнт, що виходить із закладу з найобґрунтованішими скеруваннями та рекомендаціями, миттєво піддається впливу багатьох конкуруючих впливів та відволікаючих факторів, як зовнішніх, так і внутрішніх – і якась частка пацієнтів просто не повернеться, замість того щоб «прийти з результатами аналізів та обстежень»… Для того, щоб максимально унеможливити такі сценарії, з людьми треба говорити – але зовсім по-іншому, аніж відправляючи їх на інший поверх...
Підсумовуючи: для лікаря з державного сегменту, який засновує власну клініку, ключовим викликом є втрата того відчуття повсякденного контролю, який складався роками. Це не усвідомлюється наперед, проте втрата може виявитись несподівано болісною – звісно, якщо не підготуватись.
Звертайтесь, щоб не просто розрахувати фінмодель, а ще й ретельно та усвідомлено проаналізувати майбутній проект, порівняти сценарії, виставити запобіжники, визначити, який саме персонал в який кількості потрібен; хто постійно, а хто час від часу. Головне - щоб завчасно налаштуватись на інший стиль, ритм і темп роботи. Врахувати все, щоб стартувати максимально благополучно.`,
    bodyEn: `Starting Your Own Medical Business in Ukraine: What Founders Need to Know

Running your own business in medicine. I work with physicians, clinic founders, and healthcare investors on this topic regularly, and the same questions recur — which tells me the information environment is still insufficient.

The decision to start a medical business is qualitatively different from the decision to start most other businesses. Medicine is a licensed activity, operating under specific regulatory requirements that are non-negotiable. The minimum viable product in healthcare is not the same as in software: you cannot iterate on patient safety requirements.

The first thing to understand: the licensing framework. Ukraine's medical licensing system requires a licence from the Ministry of Health for the provision of medical services. The licence requirements specify: premises standards (area, layout, utilities); equipment requirements by service type; staffing requirements (professional qualifications, staff ratios). Meeting these requirements before opening is mandatory, not optional. Many founders underestimate the lead time — typically six to twelve months for premises preparation and licensing procedures.

The second thing to understand: the financial model. A medical business has a specific financial profile: high fixed costs (rent, staffing, equipment), relatively low variable costs per additional patient visit, and a revenue line that is directly linked to patient volume and average ticket value. The path to break-even requires a clear understanding of the local market's capacity to generate the patient volumes needed — which requires honest market analysis before committing capital.

The third thing to understand: personnel is the product. In medicine, the physician is simultaneously the key production factor and the key competitive differentiator. Building a clinic with excellent facilities and weak physicians produces a weak clinic. The personnel strategy — who to hire, how to retain them, how to develop them — is the most consequential strategic decision a medical business founder makes.`,
    category: 'Medical Business',
    tags: ['medical business', 'private practice', 'Ukraine', 'entrepreneurship', 'management'],
    publishedAt: '2026-05-06',
    photos: [],
  },
]