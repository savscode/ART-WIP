// ============================================================================
// Projektexempel för "Se projektexempel"-rutan på varje parameter (A–O).
//
// Texterna nedan är hämtade från "källfiler/Texter Best Practice.docx"
// (ligger utanför sajtmappen så att den inte publiceras)
// (importerat 2026-12-16). OBS: sidan läser INTE Word-filen live - om du
// ändrar i .docx-filen måste du be Claude läsa in den på nytt så den här
// filen uppdateras igen.
//
// SÅ HÄR LÄGGER DU IN EN BILD ELLER FILM:
// Lägg filen i mappen "projektexempel/" och döp den till:
//   <Namn>-<nummer>.<filändelse>
// t.ex. "Nyttjande-1.jpg", "Flexibilitet-2.mp4", "Resiliens-3.png"
// Numret (1, 2 eller 3) avgör vilket av de tre exemplen det blir.
// Filändelsen spelar ingen roll - systemet letar automatiskt efter
// .jpg/.jpeg/.png/.gif (bild) och .mp4/.mov (film) och visar det som finns.
// Saknas filen helt visas en grå platshållarbild istället.
//
// Namnen nedan (t.ex. categoryA -> "Nyttjande") måste matcha filnamnen exakt.
// ============================================================================

window.categoryFileNames = {
    categoryA: 'Nyttjande',
    categoryB: 'Välmående',
    categoryC: 'Inkludering',
    categoryD: 'Beteendeförändring',
    categoryE: 'Biodiversitet',
    categoryF: 'Klimatavtryck',
    categoryG: 'Mark',
    categoryH: 'Energi',
    categoryI: 'Pengar',
    categoryJ: 'Resursutnyttjande',
    categoryK: 'Resiliens',
    categoryL: 'Skönhet',
    categoryM: 'Flexibilitet',
    categoryN: 'Ägandeskap',
    categoryO: 'Demonterbarhet'
};

// Rubrik, projekt och kort brödtext per exempel. Bilden/filmen kopplas
// automatiskt utifrån kategorinamnet + numret ovan.
// "70 %" och "100 %" har hårt mellanslag ( ) så att de inte radbryts.
window.projectExamples = {
    categoryA: [ // NYTTJANDE
        {
            title: 'Bo stort på liten yta',
            project: 'Helsingkrona studentboende ”Villan”, Lund',
            text: 'Studentboendet Villan är ett kollektivboende med 9 rum i storlägenheter. Bostäderna är utformade för såväl en socialt som klimatmässigt hållbar livsstil där gemensamma ytor maximerar varje m2. Man delar på kök, matrum, vardagsrum, balkong och takterrass vilket möjliggör att bo stort på liten yta.'
        },
        {
            title: 'Inga tomma rum',
            project: 'Strategisk lokalplanering, t.ex. skolor i Ljungby kommun, Kävlinge kommun m.fl.',
            text: 'Strategisk lokalplanering är en process som innebär kartläggning, analys av lokalers nyttjande och långsiktigt behov för att optimera så ytorna används effektivt och flexibelt över tid. Det är ett verktyg för ekonomisk hållbarhet och minskad miljöpåverkan.'
        },
        {
            title: 'Från skoldag till kvällsscen',
            project: 'Skola Kv Mimer, Stockholm',
            text: 'En ny entrépaviljong skapar flexibilitet i nyttjandet av befintliga hus som gör att de olika gymnasieprogrammens storlek kan varieras över tid, och anpassas utifrån samhällets behov. Skolans aula kan avgränsas vilket möjliggör användning för andra ändamål utanför skoltid.'
        }
    ],
    categoryB: [ // VÄLMÅENDE
        {
            title: 'Ett grönt välkomnande',
            project: 'Kontorshus Dungen, Malmö',
            text: 'I Dungen är det första man möter tre stora träd. Sen rör man sig upp mot atriet, husets hjärta, och trädkronornas lövverk. Byggnaden kännetecknas av varma träinslag och mycket grönska som skapar en lugn, välkomnande miljö som stärker trivsel och fokus.'
        },
        {
            title: 'Rörelse i vardagen',
            project: 'Stadsdelen Jägersro, Malmö',
            text: 'Jägersro ska bli Öresundsregionens mest hållbara stadsdel med stort fokus på hälsa och välmående. Alla vardagens funktioner kommer att finnas inom gångavstånd. Strukturen är uppbyggd för att prioritera cyklister och fotgängare och göra det attraktivt att välja bort egen bil.'
        },
        {
            title: 'Att äta med alla sinnen',
            project: 'Restaurang Vyn, Simrishamn',
            text: 'Restaurang Vyn har en lokalt förankrad arkitektur med fokus på naturmaterial som skapar en lugn, harmonisk miljö som sätter måltiden i fokus. Rum, inredning, design, landskap och matkultur kopplas samman till en helhetsupplevelse.'
        }
    ],
    categoryC: [ // INKLUDERING
        {
            title: 'Ett oseriöst utegym',
            project: 'Equalizer, verktyg för att störa platsbundna normer',
            text: 'Equalizer är resultatet av ett forskningsprojekt med syfte att skapa jämställda och inkluderande miljöer för fysisk aktivitet genom att undersöka och utmana normer. Samarbetet mellan arkitekter, forskare, kommuner och ungdomar har resulterat i metoder och verktyg som gör att fler känner sig bekväma med att ta plats i det offentliga rummet.'
        },
        {
            title: 'En idrottshall där tjejerna får dominera',
            project: 'Riksby idrottshall, Bromma',
            text: 'Riksby idrottshall blir en plats för idrott och umgänge med huvudfokus på tjejdominerade sporter. Multihallen rymmer en isbana specialanpassad för konståkning, gymnastik och truppgymnastik. På det sociala torget kan idrottsutövarna hålla till före och efter träning för att läsa läxor eller äta.'
        },
        {
            title: 'Har Broängsskolan framtidens arkitekter?',
            project: 'Inkluderande brukarprocess skola, t.ex. Broängsskolan Botkyrka', // Word: "Inkluderade ... t. ex." - rättat
            text: 'Ett forskningsprojekt för att väcka intresse för arkitektur bland barn och unga samt ge inblick i vad det innebär att arbeta som arkitekt. Här utvecklar vi ett arbetssätt för att tillvarata elevernas perspektiv på hur platser uppfattas och används, genom text, ritningar och modell.'
        }
    ],
    categoryD: [ // BETEENDEFÖRÄNDRING
        {
            title: 'När resan blir målet',
            project: 'Keldur, Island',
            text: 'En stadsdel som helt utgår från effektiv, tillgänglig och klimatsmart mobilitet. Kring en central bussgata utvecklas ett tätt, blandat och grönt område i Reykjavik där allt som behövs i vardagen är nära. När färdmedelsfördelningen ska gå från 70 % resor med bil till en tredjedel står gång, cykel och kollektiva färdmedel i fokus och utformas för att ge livskvalitet till människor.'
        },
        {
            title: 'Rulla hela vägen in',
            project: 'Kronprinsens cykelgarage, Malmö',
            text: 'På Kronprinsen får cykeln ta plats på riktigt. En cykelpassage leder hela vägen in i stadsdelscentrat och gör det enkelt att använda cykeln för handel och service. Ett vardagsnära grepp för mer klimatvänlig mobilitet.' // Word saknar "att" i "enkelt att använda" - rättat
        },
        {
            title: 'Alla under ett och samma tak',
            project: 'Kv Förrådet Nyköping',
            text: 'Tidigare var HSB Södermanlands verksamhet uppdelad i två byggnader, men nu samlas alla funktioner under ett och samma tak. Den ombonade och varierade inredningen, tillsammans med en layout som uppmuntrar till rörelse, samarbete och spontana möten, bidrar till starkare samspel mellan avdelningarna och en bättre kultur.'
        }
    ],
    categoryE: [ // BIODIVERSITET
        {
            title: 'En trädgårdsstad för salamandrar',
            project: 'Berga trädgårdsstad, Eslöv',
            text: 'Här får människan njuta av en sammanhängande blågrön struktur – utformad efter salamandrarnas behov av att jaga, para sig och leka. Den skyddade arten får sätta spelreglerna och forma rekreationsmiljöer för både människobarn och grodyngel.'
        },
        {
            title: 'Verktyg för ökad grönska i städer',
            project: 'Treeable',
            text: 'FOJABs verktyg Treeable identifierar var nya träd kan ge störst nytta i befintlig stad. Verktyget väger in ledningar, markanvändning och skyddsavstånd och skapar förståelse för vilka faktorer som hindrar respektive gynnar grönska. Större krontäckning ger ökad biologisk mångfald, svalare stadsmiljöer, renare luft och bättre dagvattenhantering.'
        },
        {
            title: 'Med fokus på växter och fåglar',
            project: 'P-huset Fullriggaren, Malmö',
            text: 'Fullriggaren visar hur urban biologisk mångfald kan integreras i arkitekturen. Klättrande bokharabinda och blåregn, självgående vild grönska i växtlådor och knallgula fågel- och fladdermusholkar skapar liv från mark till tak.'
        }
    ],
    categoryF: [ // KLIMATAVTRYCK
        {
            title: 'Mer återbruk, mindre avtryck',
            project: 'Kontorshuset Olivin, Stockholm',
            text: 'I kontorshuset Olivin minskas klimatpåverkan genom användning av klimatförbättrad betong, trä i delar av stommen och återbruk av innerdörrar och fasadzink. Återanvändning av håldäck ger särskilt stor effekt.'
        },
        {
            title: 'Koll från första skiss',
            project: 'Leaf Cutter Ant och Urban Concept',
            text: 'Verktyg som gör klimatpåverkan till en aktiv del av gestaltningen. Leaf Cutter Ant visar hur form, material och konstruktion påverkar klimatavtrycket och gör det enkelt att jämföra och optimera olika designalternativ. Urban Concept gör det möjligt att analysera och beräkna CO2-utsläpp från byggnader redan i detaljplaneskedet.'
        },
        {
            title: 'Trä från stomme till fasad',
            project: 'Trummens strand, Växjö',
            text: 'Trummens Strand är byggt helt i trä, med stomme av massivträ, träfasader och synliga träkonstruktioner. Genom att använda ett naturligt och förnybart material skapas bostäder med lågt klimatavtryck och en tydlig koppling till Växjös träbyggnadstradition.'
        }
    ],
    categoryG: [ // MARK
        {
            title: 'När restytan blir stad',
            project: 'Kv Gränden, Lund',
            text: 'Genom att bebygga tidigare impedimentytor utnyttjar Gränden marken mer effektivt. Den nedsänkta parkeringsgatan omvandlas till bostäder och levande stadsmiljö, samtidigt som ny bebyggelse läker samman områdets tidigare åtskilda delar.'
        },
        {
            title: 'Som en pusselbit',
            project: 'Kv Modellen, Stockholm',
            text: 'Ett nytt gårdshus med 20 hyreslägenheter i kvarteret Modellen i Vasastan. Byggnaden fyller ett tomrum mellan två befintliga hus och har en oregelbunden form, vilket har resulterat i en dynamisk och överraskande planlösning. För att minska koldioxidavtrycket har väggar och bjälklag byggts i KL-trä, ett materialval som också inneburit kortare, renare och tystare byggtid.'
        },
        {
            title: 'Parkera på höjden, bygg staden på marken',
            project: 'Utveckling av Drottninghög, Helsingborg',
            text: 'I Drottninghög blev parkeringshuset en katalysator för förändring. Genom att samla parkeringen på höjden frigjordes stora markytor för nya bostäder och möjliggjorde omvandlingen från ett glest miljonprogramsområde till en tätare stadsdel.'
        }
    ],
    categoryH: [ // ENERGI
        {
            title: 'Låt fasaden göra jobbet',
            project: 'Mobilitetshuset Solkvarteret, Malmö', // Word: "Solkvarteren" - rättat till samma som texten
            text: 'I Solkvarteret blir energin en del av arkitekturen. Integrerade solceller producerar lokal el och tillsammans med batterilagring och smarta energilösningar kan energin användas effektivare, samtidigt som byggnaden bidrar till ett mer hållbart energisystem genom minskad klimatpåverkan och tryggare elförsörjning.'
        },
        {
            title: 'Tillvarata energin',
            project: 'Ekerö Strand',
            text: 'Bostadsprojektet i Ekerö Strand kombinerar klimathänsyn med komfort genom bergvärme, solceller och golvvärme i alla lägenheter. En kulvert förbinder huskropparna och fungerar som ledningsstråk. Byggnaderna har bra U-värden och minimerar köldbryggor genom bland annat fristående balkonger.'
        },
        {
            title: 'Minskat energiläckage',
            project: 'Kronprinsen, Malmö',
            text: 'Kronprinsen visar värdet av att vårda det vi redan har. Genom underhåll, energieffektivisering och varsam förnyelse kan äldre byggnader få längre liv, lägre energibehov och samtidigt behålla de arkitektoniska kvaliteter som skapar identitet.'
        }
    ],
    categoryI: [ // PENGAR
        {
            title: 'När kalkylen skapar stadsliv',
            project: 'Mobilitetshuset Parkside, Malmö',
            text: 'I Parkside omsattes yteffektiv parkering direkt i samhällsnytta: en smart lösning frigjorde ekonomi till ett publikt tak med utegym. Här har projektets förutsättningar använts för att skapa största möjliga värde och glädje.'
        },
        {
            title: 'Stor effekt med enkla medel',
            project: 'Entré, Malmö',
            text: 'Delar av Entré Malmö har omvandlats från köpcentrum till kontor. Genom att vinkla råglasfasaden 90 grader möjliggörs ljusinsläpp och utblick, och ljusa, funktionella kontor har kunnat skapas med minimal ombyggnad.'
        },
        {
            title: 'Så lite som möjligt, så mycket som behövs',
            project: 'Göteborgs Länsresidens', // Word-filen saknar projektrad här - namnet är taget från brödtexten (bekräftat)
            text: 'Genom att bevara även det mindre självklara kunde ombyggnaden av Göteborgs Länsresidens koncentreras till det som verkligen behövde förändras: tillgängligheten har förbättrats, en öppnare entré skapats och Länsstyrelsen har kunnat stanna kvar i sina befintliga lokaler. Förhållningssättet har sparat resurser och skapat god ekonomi.'
        }
    ],
    categoryJ: [ // RESURSUTNYTTJANDE
        {
            title: 'Från utdömt till eftertraktat',
            project: 'Kontor, Markaryd',
            text: 'I Markaryd förvandlades en nedgången bilverkstad till ett modernt kontor genom att ta vara på det som redan fanns. Med få ingrepp, återbruk och bevarade industridetaljer skapades en unik miljö med ny attraktivitet som medarbetarna älskar.'
        },
        {
            title: '100 procent återbruk. 100 procent arkitektur',
            project: 'Mobilitetshuset Hyllieäng, Malmö',
            text: 'Fasaden är skapad av 100 % spillmaterial, däribland industriskrot och delar från lärarhögskolans (Orkanen) kasserade glasfasad. Hyllieäng visar hur man kan designa med osäkerhet och navigera bygglov trots okända materialförutsättningar.' // Word: "kaserade" - rättat
        },
        {
            title: 'Från byggnad till stad',
            project: 'Kv Stinsen, Sollentuna',
            text: 'Visst går det att bevara och förädla befintlig struktur i stället för att riva! Förslaget utvecklar en hel stadsdel med blandade funktioner. Den gamla bilbutiken bidrar till både strukturell ryggrad, parkeringslösningar och platsens identitet.'
        }
    ],
    categoryK: [ // RESILIENS
        {
            title: 'Vatten som skapar fler värden',
            project: 'WiCiD – Vatten I Staden', // Word: "WiCid" i projektraden, "WiCiD" i texten - samma stavning här
            text: 'WiCiD är ett digitalt beslutsverktyg som jämför olika lösningar för dagvatten och skyfall. Genom att väga dem mot projektets mål synliggörs lösningar som kan minska klimatavtrycket, stärka biologisk mångfald och skapa sociala värden.'
        },
        {
            title: 'Med höjd för vattnet',
            project: 'Åstaden, Kävlinge',
            text: 'I Åstaden blev översvämningsrisken från Kävlingeån en aktiv del av planeringen. Bebyggelsen följer ”Venedigprincipen” där vattnet får stiga in vid höga flöden. Husen närmast ån står på pelare så att det kan flöda under dem, och svämytan kan bevaras som en grön resurs för biologisk mångfald och rekreation.'
        },
        {
            title: 'En lågpunkt med potential', // Word: "potentiaI" med stort I - rättat
            project: 'Teaterparken, Landskrona',
            text: 'I Teaterparken utnyttjas platsens läge som en naturlig lågpunkt i staden. Gröningen fungerar som en öppen park- och aktivitetsyta i vardagen, men kan vid kraftiga regn ta emot och fördröja stora mängder vatten.'
        }
    ],
    categoryL: [ // SKÖNHET
        {
            title: 'Skönhet som består',
            project: 'Lunds Tingsrätt',
            text: 'God arkitektur gör mer än att lösa en funktion. Lunds tingsrätt visar hur form, material och ljus kan skapa skönhet, värdighet och identitet, och samtidigt ge något bestående tillbaka till staden och människorna.'
        },
        {
            title: 'Ett fönster till döden',
            project: 'Kvibergs Krematorium, Göteborg',
            text: 'Krematoriets arkitektur bygger på balans mellan stram geometri och poetiska detaljer. Den tydliga kompositionen, konkava fasaderna och lekfullt placerade fönstren skapar tillsammans med ljus och material en harmonisk, värdig och vacker helhet.'
        },
        {
            title: 'När gammalt och nytt lyfter varandra',
            project: 'Kino, Lund',
            text: 'Kino visar hur gammalt och nytt kan bilda en vacker helhet. Varsamt framlyfta originaldetaljer möter ett nytt formspråk med egen karaktär, där kontrasten skapar harmoni och låter byggnadens historia leva vidare.'
        }
    ],
    categoryM: [ // FLEXIBILITET
        {
            title: 'Ett hem som följer med livet',
            project: 'Ryktborsten, Laröd',
            text: 'I Ryktborsten testades ett nytt sätt att tänka kring flexibelt boende. Bostädernas storlek och planlösning kan varieras över tid, vilket ger ett kvarter med ett livslångt perspektiv, anpassat för livets olika faser.'
        },
        {
            title: 'En byggnad – många liv',
            project: 'Hylliehybriden, Malmö',
            text: 'Hylliehybriden är ett hus byggt för förändring. En på samma gång strikt och flexibel struktur gör det möjligt att växla mellan bostäder, kontor och hotell över tid, så att byggnaden kan möta nya behov och få ett längre liv.'
        },
        {
            title: 'Industribyggnadens generositet',
            project: 'Fabriken, Malmö',
            text: 'Kontorshuset Fabriken lånar industribyggnadens generositet för att möta framtidens förändrade behov. Här ger generös takhöjd, stora glaspartier och ett robust installationssystem en flexibel grund som gör byggnaden redo för nya verksamheter, behov och arbetssätt.'
        }
    ],
    categoryN: [ // ÄGANDESKAP
        {
            title: 'Arkitektur på frimärke och i Kalle Anka',
            project: 'MAX IV, Lund',
            text: 'MAX IV visar kraften i en stark arkitektonisk identitet. Som frimärksmotiv och medverkan i en Kalle Anka-serie har byggnaden blivit en symbol för Lund som skapar stolthet, berättelser och igenkänning.'
        },
        {
            title: 'När trapphusen blir konsthall',
            project: 'Mobilitetshuset Oxbacken, Västerås',
            text: 'I parkeringshusets trapphus blir vardagen en konstupplevelse. I den vertikala konsthallen hänger ett lokalt verk, utvalt efter en konsttävling och inspirerat av Västerås historia som invandrarstad, som synliggör människorna och berättelserna som format staden.'
        },
        {
            title: 'Kultur genom delaktighet',
            project: 'Inredning ECIT', // OBS: Word-filen har platshållaren "[stad]" efter namnet - fyll i staden
            text: 'Genom att involvera människor ökar känslan av delaktighet och ägandeskap. Inredningsprojektet ECIT handlade om att samlokalisera fyra olika verksamheter under ett tak och skapa en kultur som bygger på mänskliga möten. Det inleddes med en workshop för att samla medarbetarnas synpunkter och önskemål på det nya kontoret.'
        }
    ],
    categoryO: [ // DEMONTERBARHET
        {
            title: 'Parkera nu, transformera sen',
            project: 'Omställning av parkeringsanläggning från parkering till bostäder/kontor',
            text: 'Hur kan dagens mobilitetshus bli morgondagens bostäder och kontor? Genom att från början planera för framtida omställning kan byggnaden leva längre, möta förändrade behov och minska behovet av att riva och bygga nytt.'
        },
        {
            title: 'Anpassningsbar fasad',
            project: 'Venterminalen, Landskrona',
            text: 'Venterminalen med sin tydliga struktur och fasad med synliga infästningar bejakar en enkelhet och ärlighet samtidigt som den är lätt att demontera, bygga om och anpassa när verksamhetens behov förändras över tid.'
        },
        {
            title: 'Dagens hus, morgondagens material',
            project: 'Trikåfabriken, Malmö',
            text: 'I Trikåfabriken har demonterbarhet varit en viktig del av den cirkulära strategin. Hybridstommen består av återbrukat stål och trä, och byggnadsdelarna är utformade för att kunna demonteras och återbrukas i framtida projekt. På så sätt är huset inte bara en byggnad, utan också en materialbank för framtiden.'
        }
    ]
};
