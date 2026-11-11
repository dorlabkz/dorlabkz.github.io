/* DorLabKZ — наставник: аide sur les champs, programme d'essais, guidage pas à pas, minuteur, recette */
(function(){
"use strict";
function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function num(v){if(v==null)return NaN;v=String(v).replace(/\s/g,"").replace(",",".").replace("−","-");return v===""?NaN:+v}
var LANG="ru";
function fmt(x,d){if(!isFinite(x))return"—";var s=x.toFixed(d);if(s.charAt(0)==="-")s="−"+s.slice(1);return LANG==="en"?s:s.replace(".",",")}
function dot(v){return String(v==null?"":v).replace(",",".").trim()}

/* ---------------- texts ---------------- */
var G={
 ru:{tab:"Наставник",h:"Наставник",hint:"Проведёт по испытанию шаг за шагом простыми словами, напомнит оборудование, засечёт время и сам всё посчитает. Всё сохраняется как черновик на этом устройстве.",
  start1:"Выбрать испытание",start1d:"Знаю, какое испытание нужно сделать",start2:"У меня материал",start2d:"Подскажет все испытания по СТ РК для этого материала",start3:"Создать рецепт",start3d:"Подбор долей материалов и битума, массы для завода",
  drafts:"Незаконченные",noDrafts:"Пока нет незаконченных испытаний.",resume:"Продолжить",del:"Удалить",delQ:"Точно удалить?",back:"Назад",home:"Наставник",
  pickTest:"Какое испытание делаем?",search:"Найти испытание…",pickMat:"Какой у вас материал?",purpose:"Для чего испытываем?",
  pDesign:"Подбор состава (рецепт)",pLot:"Контроль партии на заводе",pSite:"Контроль на объекте",
  prog:"Программа испытаний",progHint:"Что нужно сделать, чтобы материал соответствовал СТ РК. Нажмите на испытание, чтобы начать.",must:"обязательно",period:"периодически",
  doneOf:"готово",startT:"Начать",contT:"Продолжить",doneT:"Готово ✓",
  step:"Шаг",of:"из",eqH:"Подготовьте оборудование",eqHint:"Отметьте всё, что уже стоит перед вами.",prepH:"Подготовка",runH:"Выполнение",measH:"Проверьте все записи",measHint:"Здесь все числа, которые вы ввели по ходу. Можно исправить.",
  resH:"Результат по вашим числам",noCalc:"Автоматический расчёт для этого испытания пока не сделан — посчитайте по формуле ниже; пример расчёта есть в методике.",
  prev:"← Назад",next:"Сделано →",finish:"Закончить",fullFig:"Общая схема",stepFig:"Схема шага",showFig:"Показать схему",zoom:"Нажмите, чтобы увеличить",hideFig:"Скрыть схему",method:"Открыть методику",
  enter:"Запишите:",sample:"Образец",ex:"пример",timer:"Таймер",tStart:"Запустить",tStop:"Стоп",tLeft:"Осталось",tDone:"Время вышло!",tOk:"Понятно",
  tKeep:"Экран не погаснет, пока идёт таймер. Держите телефон рядом.",tNoWake:"Не блокируйте телефон: на заблокированном телефоне сайт не может звонить.",
  transfer:"Перенести в расчёт",transferD:"Числа попадут во вкладку расчёта — оттуда можно сохранить в журнал.",transferred:"Перенесено ✓",journal:"В журнал",journalD:"Черновик попадёт в журнал только если вы сами отправите его из вкладки расчёта.",
  next2:"Следующее испытание",skip:"Пропустить шаг (сделаю позже)",later:"Сделаю это испытание позже",backSkip:"Вернуться к пропущенным шагам",skipped:"Этот шаг пропущен — вернитесь к нему, когда сможете.",allDone:"Все испытания программы выполнены.",keepDraft:"Черновик сохранён на этом устройстве.",
  helpOff:"Больше не показывать",helpOn:"Подсказки к полям: вкл.",helpOffS:"Подсказки к полям: выкл.",
  why:"Зачем",when:"Когда",param:"Исходные данные",
  rec:"Рецепт смеси",recHint:"Выберите тип смеси и проверьте зерновой состав ваших материалов (берётся из вкладки «Подбор состава»). Сайт подберёт доли так, чтобы кривая была ближе к середине границ.",
  mixT:"Тип смеси",auto:"Подобрать доли автоматически",bit:"Битум",bitMode:"Как считать битум",bitOver:"сверх 100 % минеральной части",bitMix:"% от массы смеси",bitNote:"Ориентир по типу смеси. Окончательно уточняется по испытаниям образцов (плотность, пористость, прочность).",
  plant:"Завод",plantT:"Тип завода",batchP:"Циклический (замесы)",contP:"Непрерывный",batch:"Масса замеса, кг",rate:"Производительность, т/ч",order:"Заказ, т",
  recRes:"Рецепт",mat:"Материал",share:"Доля, %",perBatch:"на замес, кг",perHour:"т/ч",perOrder:"на заказ, т",total:"Итого",curve:"Кривая подобрана: все сита в границах",curveBad:"Сит вне границ:",
  apply:"Записать доли во вкладку «Подбор состава»",applied:"Записано ✓",fracName:"Материал",
  mats:{hot:"Горячий асфальтобетон (СТ РК 1225)",cold:"Холодный асфальтобетон (Бх, Вх, Гх, Дх)",black:"Щебень чёрный и чёрные смеси (СТ РК 1215, 1216)",emul:"Эмульсия битумная (СТ РК 1274)",shgps:"ЩГПС — щебёночно-гравийно-песчаная смесь (СТ РК 1549)",pma:"Полимерасфальтобетон (СТ РК 1223)",sma:"ЩМПА — щебёночно-мастичный полимерасфальтобетон (СТ РК 2373)",bitum:"Битум дорожный (БНД, ПБВ)",crushed:"Щебень / гравий",sand:"Песок",powder:"Минеральный порошок",soil:"Грунт земляного полотна",conc:"Цементобетон"}},
 fr:{tab:"Accompagnement",h:"Accompagnement",hint:"Te guide dans l'essai étape par étape avec des mots simples, rappelle le matériel, chronomètre et fait tous les calculs. Tout est gardé en brouillon sur cet appareil.",
  start1:"Choisir un essai",start1d:"Je sais quel essai je dois faire",start2:"J'ai un matériau",start2d:"Donne tous les essais du СТ РК pour ce matériau",start3:"Créer une recette",start3d:"Pourcentages des matériaux et du bitume, poids pour la centrale",
  drafts:"En cours",noDrafts:"Aucun essai en cours.",resume:"Reprendre",del:"Supprimer",delQ:"Vraiment supprimer ?",back:"Retour",home:"Accompagnement",
  pickTest:"Quel essai fait-on ?",search:"Chercher un essai…",pickMat:"Quel matériau as-tu ?",purpose:"Pour quoi teste-t-on ?",
  pDesign:"Formulation (recette)",pLot:"Contrôle d'un lot à la centrale",pSite:"Contrôle sur chantier",
  prog:"Programme d'essais",progHint:"Ce qu'il faut faire pour que le matériau respecte le СТ РК. Clique sur un essai pour commencer.",must:"obligatoire",period:"périodique",
  doneOf:"faits",startT:"Commencer",contT:"Continuer",doneT:"Fait ✓",
  step:"Étape",of:"sur",eqH:"Prépare le matériel",eqHint:"Coche ce que tu as déjà devant toi.",prepH:"Préparation",runH:"Exécution",measH:"Vérifie toutes les valeurs",measHint:"Tous les chiffres saisis au fur et à mesure. Tu peux corriger.",
  resH:"Résultat avec tes chiffres",noCalc:"Le calcul automatique de cet essai n'est pas encore fait — calcule avec la formule ci-dessous ; un exemple est dans la méthode.",
  prev:"← Retour",next:"C'est fait →",finish:"Terminer",fullFig:"Schéma général",stepFig:"Schéma de l'étape",showFig:"Voir le schéma",zoom:"Touche pour agrandir",hideFig:"Cacher le schéma",method:"Ouvrir la méthode",
  enter:"Note :",sample:"Éprouvette",ex:"exemple",timer:"Minuteur",tStart:"Lancer",tStop:"Arrêter",tLeft:"Reste",tDone:"C'est l'heure !",tOk:"OK",
  tKeep:"L'écran reste allumé tant que le minuteur tourne. Garde le téléphone à côté.",tNoWake:"Ne verrouille pas le téléphone : verrouillé, le site ne peut pas sonner.",
  transfer:"Envoyer dans le calcul",transferD:"Les chiffres vont dans l'onglet de calcul — de là, tu peux enregistrer au journal.",transferred:"Envoyé ✓",journal:"Au journal",journalD:"Le brouillon ne va au journal que si tu l'envoies toi-même depuis l'onglet de calcul.",
  next2:"Essai suivant",skip:"Passer cette étape (je la ferai plus tard)",later:"Faire cet essai plus tard",backSkip:"Revenir aux étapes passées",skipped:"Étape passée : reviens la faire quand tu peux.",allDone:"Tous les essais du programme sont faits.",keepDraft:"Brouillon gardé sur cet appareil.",
  helpOff:"Ne plus afficher",helpOn:"Aide sur les cases : activée",helpOffS:"Aide sur les cases : désactivée",
  why:"Pourquoi",when:"Quand",param:"Données de départ",
  rec:"Recette de l'enrobé",recHint:"Choisis le type de mélange et vérifie la granulométrie de tes matériaux (reprise de l'onglet « Formulation »). Le site calcule les pourcentages pour que la courbe soit au plus près du milieu du fuseau.",
  mixT:"Type de mélange",auto:"Calculer les pourcentages",bit:"Bitume",bitMode:"Comment compter le bitume",bitOver:"en plus de 100 % de minéraux",bitMix:"% de la masse de l'enrobé",bitNote:"Valeur de départ selon le type. À confirmer par les essais sur éprouvettes (densité, vides, résistance).",
  plant:"Centrale",plantT:"Type de centrale",batchP:"Discontinue (gâchées)",contP:"Continue",batch:"Gâchée, kg",rate:"Débit, t/h",order:"Commande, t",
  recRes:"Recette",mat:"Matériau",share:"Part, %",perBatch:"par gâchée, kg",perHour:"t/h",perOrder:"commande, t",total:"Total",curve:"Courbe dans le fuseau sur tous les tamis",curveBad:"Tamis hors fuseau :",
  apply:"Écrire les parts dans l'onglet « Formulation »",applied:"Écrit ✓",fracName:"Matériau",
  mats:{hot:"Enrobé à chaud (СТ РК 1225)",cold:"Enrobé à froid (Бх, Вх, Гх, Дх)",black:"Gravillon noir et mélanges noirs (СТ РК 1215, 1216)",emul:"Émulsion de bitume (СТ РК 1274)",shgps:"Grave-sable ЩГПС (СТ РК 1549)",pma:"Enrobé aux polymères (СТ РК 1223)",sma:"SMA polymère — ЩМПА (СТ РК 2373)",bitum:"Bitume routier (БНД, ПБВ)",crushed:"Gravillons / gravier",sand:"Sable",powder:"Filler (poudre minérale)",soil:"Sol de plateforme",conc:"Béton de ciment"}},
 en:{tab:"Guided mode",h:"Guided mode",hint:"Walks you through a test step by step in plain words, reminds you of the equipment, times the waits and does all the maths. Everything is kept as a draft on this device.",
  start1:"Pick a test",start1d:"I know which test to do",start2:"I have a material",start2d:"Lists every СТ РК test for this material",start3:"Create a recipe",start3d:"Material and bitumen shares, weights for the plant",
  drafts:"In progress",noDrafts:"No tests in progress.",resume:"Resume",del:"Delete",delQ:"Delete for sure?",back:"Back",home:"Guided mode",
  pickTest:"Which test?",search:"Find a test…",pickMat:"Which material do you have?",purpose:"What is the test for?",
  pDesign:"Mix design (recipe)",pLot:"Lot control at the plant",pSite:"Site control",
  prog:"Test programme",progHint:"What to do so the material meets СТ РК. Tap a test to start.",must:"required",period:"periodic",
  doneOf:"done",startT:"Start",contT:"Continue",doneT:"Done ✓",
  step:"Step",of:"of",eqH:"Get the equipment ready",eqHint:"Tick what is already in front of you.",prepH:"Preparation",runH:"Procedure",measH:"Check all readings",measHint:"Every number you entered along the way. You can correct them.",
  resH:"Result with your numbers",noCalc:"Automatic calculation for this test is not built yet — use the formula below; a worked example is in the method.",
  prev:"← Back",next:"Done →",finish:"Finish",fullFig:"Whole-test diagram",stepFig:"Step diagram",showFig:"Show diagram",zoom:"Tap to enlarge",hideFig:"Hide diagram",method:"Open the method",
  enter:"Record:",sample:"Specimen",ex:"example",timer:"Timer",tStart:"Start",tStop:"Stop",tLeft:"Left",tDone:"Time is up!",tOk:"OK",
  tKeep:"The screen stays on while the timer runs. Keep the phone nearby.",tNoWake:"Don't lock the phone: a locked phone can't ring from a website.",
  transfer:"Send to calculation",transferD:"The numbers go to the calculation tab — save to the log from there.",transferred:"Sent ✓",journal:"To the log",journalD:"The draft only goes to the log if you send it yourself from the calculation tab.",
  next2:"Next test",skip:"Skip this step (I will do it later)",later:"Do this test later",backSkip:"Back to skipped steps",skipped:"Step skipped: come back to it when you can.",allDone:"Every test in the programme is done.",keepDraft:"Draft kept on this device.",
  helpOff:"Don't show again",helpOn:"Field help: on",helpOffS:"Field help: off",
  why:"Why",when:"When",param:"Input data",
  rec:"Mix recipe",recHint:"Pick the mix type and check your materials' gradings (taken from the Mix design tab). The site finds the shares that put the curve closest to the middle of the envelope.",
  mixT:"Mix type",auto:"Find the shares",bit:"Bitumen",bitMode:"How bitumen is counted",bitOver:"over 100 % mineral",bitMix:"% of mix mass",bitNote:"Starting value by mix type. Confirm with specimen tests (density, voids, strength).",
  plant:"Plant",plantT:"Plant type",batchP:"Batch plant",contP:"Continuous plant",batch:"Batch size, kg",rate:"Output, t/h",order:"Order, t",
  recRes:"Recipe",mat:"Material",share:"Share, %",perBatch:"per batch, kg",perHour:"t/h",perOrder:"order, t",total:"Total",curve:"Curve inside the envelope on every sieve",curveBad:"Sieves outside:",
  apply:"Write the shares to the Mix design tab",applied:"Written ✓",fracName:"Material",
  mats:{hot:"Hot-mix asphalt (ST RK 1225)",cold:"Cold-mix asphalt (Бх, Вх, Гх, Дх)",black:"Coated chippings and coated mixes (ST RK 1215, 1216)",emul:"Bitumen emulsion (ST RK 1274)",shgps:"Crushed stone–gravel–sand mix ЩГПС (ST RK 1549)",pma:"Polymer asphalt (ST RK 1223)",sma:"Polymer SMA — ЩМПА (ST RK 2373)",bitum:"Road bitumen (БНД, ПБВ)",crushed:"Crushed stone / gravel",sand:"Sand",powder:"Mineral filler",soil:"Subgrade soil",conc:"Cement concrete"}},
 kk:{tab:"Тәлімгер",h:"Тәлімгер",hint:"Сынақты қадам бойынша жүргізеді. Мәтіндер әзірге орыс тілінде."},
 zh:{tab:"向导",h:"向导",hint:"逐步指导完成试验。正文暂为俄文。"}
};
function L(){var b=G[LANG]||G.ru,r={};for(var k in G.ru)r[k]=G.ru[k];for(k in b)r[k]=b[k];return r}

/* ---------------- field help ---------------- */
function H3(ru,fr,en,test){return{ru:ru,fr:fr,en:en,t:test}}
var HELP={
 ab_type:H3("Тип смеси по рецепту (А, Б, В…, ЩМА). От него зависят требования в таблице результатов.","Type de mélange de la recette (А, Б, В…, SMA). Il fixe les exigences du tableau de résultats.","Mix type from the recipe (А, Б, В…, SMA). It sets the requirements in the results table."),
 ab_rw:H3("Плотность воды при температуре взвешивания. При 20 °C ставьте 1,000. Измерьте термометром температуру воды.","Masse volumique de l'eau à la température de pesée. À 20 °C mets 1,000. Mesure la température de l'eau au thermomètre.","Water density at the weighing temperature. At 20 °C enter 1.000. Check the water temperature with a thermometer."),
 ab_rho:H3("Истинная плотность смеси (без пор). Берётся из испытания «Истинная плотность» или расчётом по составу.","Masse volumique réelle du mélange (sans vides). Vient de l'essai « Masse volumique réelle » ou du calcul par la composition.","True density of the mix (no voids). From the true density test or calculated from the recipe.","a_true"),
 ab_rhom:H3("Истинная плотность минеральной части (щебень + песок + порошок). Нужна для пористости минеральной части.","Masse volumique réelle de la partie minérale. Sert pour les vides du squelette minéral.","True density of the mineral part. Used for voids in the mineral aggregate.","a_true"),
 ab_q:H3("Сколько битума добавлено сверх 100 % минеральной части — по рецепту или по выжиганию.","Bitume ajouté en plus de 100 % de minéraux — selon la recette ou l'essai de teneur en liant.","Bitumen added over 100 % mineral — from the recipe or the binder content test.","a_bind"),
 ab_d:H3("Диаметр образца: измерьте штангенциркулем в двух местах и возьмите среднее (обычно 71,4 мм; 50,5 или 101 мм для мелких/крупных смесей).","Diamètre de l'éprouvette : mesure au pied à coulisse à deux endroits, prends la moyenne (souvent 71,4 mm ; 50,5 ou 101 mm).","Specimen diameter: measure with calipers in two places and average (usually 71.4 mm; 50.5 or 101 mm).","a_form"),
 abw0:H3("m — масса сухого образца, взвешенного на воздухе. Это первое взвешивание.","m — masse de l'éprouvette sèche pesée à l'air. C'est la première pesée.","m — dry specimen weighed in air. This is the first weighing.","a_dens"),
 abw1:H3("m₁ — масса после 30 минут в воде: достаньте, промокните влажной тканью и сразу взвесьте на воздухе.","m₁ — masse après 30 min dans l'eau : sortir, essuyer au chiffon humide et peser aussitôt à l'air.","m₁ — after 30 min in water: take out, blot with a damp cloth and weigh in air at once.","a_dens"),
 abw2:H3("m₂ — масса образца в воде, в корзинке гидростатических весов (корзинка не касается стенок).","m₂ — masse de l'éprouvette dans l'eau, dans le panier de la balance hydrostatique.","m₂ — specimen weighed in water, in the hydrostatic balance basket.","a_dens"),
 abw3:H3("m₃ — масса после водонасыщения под вакуумом, промокнуть и взвесить на воздухе.","m₃ — masse après saturation sous vide, essuyer et peser à l'air.","m₃ — after vacuum saturation, blot and weigh in air.","a_wsat"),
 abp0:H3("Разрушающая нагрузка при 50 °C — образец выдержан в воде при 50 °C, затем сразу под пресс.","Charge de rupture à 50 °C — éprouvette conditionnée dans l'eau à 50 °C puis aussitôt sous presse.","Failure load at 50 °C — specimen conditioned in water at 50 °C, then straight into the press.","a_comp"),
 abp1:H3("Разрушающая нагрузка при 20 °C (сухие образцы после термостатирования).","Charge de rupture à 20 °C (éprouvettes sèches conditionnées).","Failure load at 20 °C (dry, conditioned specimens).","a_comp"),
 abp2:H3("Разрушающая нагрузка при 0 °C (образцы выдержаны в воде со льдом).","Charge de rupture à 0 °C (éprouvettes dans l'eau glacée).","Failure load at 0 °C (specimens in ice water).","a_comp"),
 abp3:H3("Нагрузка при 20 °C для образцов после водонасыщения — нужна для коэффициента водостойкости.","Charge à 20 °C des éprouvettes saturées — sert au coefficient de résistance à l'eau.","Load at 20 °C for saturated specimens — gives the water resistance coefficient.","a_wres"),
 bit_grade:H3("Марка битума из паспорта поставщика. По ней берутся требования.","Grade du bitume (certificat du fournisseur). Il fixe les exigences.","Bitumen grade from the supplier certificate. It sets the requirements."),
 bitpen:H3("Глубина погружения иглы при 25 °C, в десятых долях мм. Три замера в разных точках одного образца.","Enfoncement de l'aiguille à 25 °C, en 1/10 mm. Trois mesures à des endroits différents.","Needle penetration at 25 °C, in 0.1 mm. Three readings at different points.","b_pen"),
 bitkish:H3("Температура, при которой шарик коснулся нижней пластины — отдельно для каждого кольца.","Température à laquelle la bille touche la plaque du bas — pour chaque anneau.","Temperature when the ball touches the bottom plate — for each ring.","b_rb"),
 bitduct:H3("Длина нити битума в момент разрыва, см — для каждого из трёх образцов.","Longueur du fil de bitume à la rupture, cm — pour chacune des trois éprouvettes.","Thread length at break, cm — for each of the three specimens.","b_duct"),
 gr_total:H3("Масса всей пробы минеральной части, которую просеиваете (после выжигания или экстрагирования).","Masse totale de la prise d'essai minérale tamisée (après extraction du liant).","Total mass of the mineral sample you sieve (after binder removal).","a_grad"),
 grr:H3("Частный остаток — сколько осталось на этом сите. Взвесьте содержимое каждого сита отдельно.","Refus partiel — ce qui reste sur ce tamis. Pèse le contenu de chaque tamis séparément.","Partial residue — what stays on this sieve. Weigh each sieve's content separately.","a_grad"),
 grmin:H3("Нижняя граница прохода по норме для вашего типа смеси. Уже заполнено — сверьте со своей редакцией СТ РК.","Limite basse du passant pour ton type de mélange. Déjà rempli — vérifie dans ton СТ РК.","Lower passing limit for your mix type. Pre-filled — check against your СТ РК.","a_grad"),
 grmax:H3("Верхняя граница прохода по норме.","Limite haute du passant.","Upper passing limit.","a_grad"),
 bc_m0:H3("Масса пробы смеси до выжигания (или экстрагирования), г.","Masse de l'enrobé avant calcination (ou extraction), g.","Mix sample mass before burning (or extraction), g.","a_bind"),
 bc_m1:H3("Масса минеральной части после выжигания и охлаждения, г.","Masse minérale après calcination et refroidissement, g.","Mineral mass after burning and cooling, g.","a_bind"),
 bc_target:H3("Содержание битума по рецепту — с чем сравниваем.","Teneur en bitume de la recette — la valeur de référence.","Bitumen content in the recipe — the reference value."),
 bc_tol:H3("Допустимое отклонение от рецепта, например 0,3 %.","Écart admis par rapport à la recette, ex. 0,3 %.","Allowed deviation from the recipe, e.g. 0.3 %."),
 dr_m:H3("Масса пробы ЩМА, положенной в корзинку, г.","Masse de SMA mise dans le panier, g.","SMA mass placed in the basket, g.","a_drain"),
 dr_m1:H3("Масса пустого стакана (поддона) до испытания, г.","Masse du récipient vide avant l'essai, g.","Empty container mass before the test, g.","a_drain"),
 dr_m2:H3("Масса стакана со стёкшим битумом после испытания, г.","Masse du récipient avec le liant égoutté, g.","Container mass with drained binder, g.","a_drain"),
 dr_max:H3("Предельное стекание по норме (обычно не более 0,20 %).","Égouttage maximal admis (souvent 0,20 %).","Maximum allowed drainage (often 0.20 %)."),
 mxn:H3("Название материала (фракция): например 5-10 мм, 0-5 мм, МП.","Nom du matériau (fraction) : ex. 5-10 mm, 0-5 mm, filler.","Material (fraction) name: e.g. 5-10 mm, 0-5 mm, filler."),
 mxp:H3("Доля этого материала в смеси, %. Сумма всех долей = 100. Можно подобрать автоматически в «Наставнике → Создать рецепт».","Part de ce matériau, %. Total = 100. Calcul automatique dans « Accompagnement → Créer une recette ».","Share of this material, %. Total = 100. Automatic in Guided mode → Create a recipe."),
 mxv:H3("Полный проход этого материала через сито, % — из рассева материала (зерновой состав щебня или песка).","Passant de ce matériau à ce tamis, % — selon l'analyse granulométrique du matériau.","This material's passing at this sieve, % — from its sieve analysis.","g_sieve"),
 mxmin:H3("Нижняя граница прохода смеси по норме.","Limite basse du fuseau.","Lower envelope limit."),
 mxmax:H3("Верхняя граница прохода смеси по норме.","Limite haute du fuseau.","Upper envelope limit.")
};
function helpKey(id){if(!id)return null;if(HELP[id])return id;var m;
 if((m=/^abw\d(\d)$/.exec(id)))return"abw"+m[1];if((m=/^abp\d(\d)$/.exec(id)))return"abp"+m[1];
 if((m=/^bit(pen|kish|duct)\d$/.exec(id)))return"bit"+m[1];if((m=/^(grr|grmin|grmax)\d+$/.exec(id)))return m[1];
 if((m=/^(mxn|mxp|mxmin|mxmax)\d+$/.exec(id)))return m[1];if(/^mxv\d+_\d+$/.test(id))return"mxv";return null}
var HELPON=true;try{HELPON=localStorage.getItem("dorlab-help")!=="off"}catch(e){}
var bub=null,bubT=null;
function hideBub(){if(bub){bub.remove();bub=null}}
function showBub(inp,key){hideBub();var gi=key==="g",h=gi?{t:ST.view.t}:HELP[key],l=L(),txt=gi?(inp.getAttribute("placeholder")?l.ex+": "+inp.getAttribute("placeholder"):""):(h[LANG]||h.ru);
 var lab=inp.closest("label");var title=gi&&inp.getAttribute("aria-label")?inp.getAttribute("aria-label"):lab?(lab.childNodes[0]&&lab.childNodes[0].textContent||"").trim():"";
 if(!title){var td=inp.closest("td"),tr=inp.closest("tr"),tb=inp.closest("table");if(td&&tb){var i=Array.prototype.indexOf.call(tr.children,td),th=tb.querySelectorAll("thead th")[i];title=th?th.textContent:""}}
 bub=document.createElement("div");bub.className="g-bub";bub.setAttribute("role","note");
 bub.innerHTML=(title?'<b>'+esc(title)+'</b>':'')+(txt?'<p>'+esc(txt)+'</p>':'')+'<div class="g-bub-b">'+(h.t&&window.DorLib?'<button type="button" class="b sm" data-gm="'+esc(h.t)+'">'+esc(l.method)+'</button>':'')+'<button type="button" class="link" data-goff="1">'+esc(l.helpOff)+'</button></div>';
 document.body.appendChild(bub);var r=inp.getBoundingClientRect(),w=Math.min(320,window.innerWidth-24);bub.style.width=w+"px";
 var x=Math.max(12,Math.min(r.left+window.scrollX,window.scrollX+window.innerWidth-w-12));bub.style.left=x+"px";bub.style.top=(r.bottom+window.scrollY+6)+"px";
 bub.addEventListener("mousedown",function(e){e.preventDefault()});
 bub.onclick=function(e){var b=e.target.closest("button");if(!b)return;if(b.dataset.gm){hideBub();DorLib.popup(b.dataset.gm,LANG,VK)}else if(b.dataset.goff){HELPON=false;try{localStorage.setItem("dorlab-help","off")}catch(_){}hideBub()}}}
function attach(root,lang){if(!root)return;LANG=lang||"ru";css();
 if(root._gh)return;root._gh=1;
 root.addEventListener("focusin",function(e){var t=e.target;if(HELPON&&t&&!t.id&&t.dataset&&(t.dataset.v!=null||t.dataset.p!=null)&&ROOT&&ROOT.contains(t)&&ST&&ST.view&&ST.view.v==="run"&&ST.view.t){clearTimeout(bubT);showBub(t,"g");return}if(!HELPON||!t||!t.id)return;var k=helpKey(t.id);if(!k)return;clearTimeout(bubT);showBub(t,k)});
 root.addEventListener("focusout",function(){clearTimeout(bubT);bubT=setTimeout(hideBub,150)});
 window.addEventListener("scroll",function(){if(bub&&document.activeElement){var ae=document.activeElement,k=helpKey(ae.id);if(!k&&!(ae.dataset&&(ae.dataset.v!=null||ae.dataset.p!=null)))hideBub()}},{passive:true})}

/* ---------------- material programmes ---------------- */
var MAT=["hot","cold","pma","sma","black","bitum","emul","crushed","sand","powder","shgps","soil","conc"];
var PROG={
 hot:{design:["b_pen","b_rb","b_duct","b_adh","g_sieve","g_crush","s_sieve","p_grain","a_form","a_dens","a_true","a_por","a_wsat","a_comp","a_wres","a_shear","a_split"],
      lot:["a_sample","a_form","a_dens","a_true","a_por","a_wsat","a_comp","a_wres","a_bind","a_grad"],
      site:["a_sample","f_core","a_dens","a_wsat","f_ruler"]},
 sma:{design:["b_pen","b_rb","b_duct","b_adh","g_sieve","g_crush","g_flaky","s_sieve","p_grain","a_form","a_dens","a_true","a_por","a_wsat","a_comp","a_wres","a_drain","a_shear","a_rut"],
      lot:["a_sample","a_form","a_dens","a_true","a_por","a_wsat","a_comp","a_wres","a_bind","a_grad","a_drain"],
      site:["a_sample","f_core","a_dens","a_wsat","f_ruler"]},
 bitum:["b_sample","b_pen","b_rb","b_duct","b_pi","b_fraass","b_rtfot","b_flash","b_adh","b_elast","b_visck","b_solub","b_water","b_adhms"],
 crushed:["g_sample","g_sieve","g_wash","g_flaky","g_bulk","g_crush","g_la","g_dens","g_frost","g_crushed","g_clay","g_soft","g_drum","g_true","g_moist"],
 sand:["s_sample","s_sieve","s_wash","s_se","s_true","s_bulk","s_moist","s_frost"],
 powder:["p_sample","p_grain","p_true","p_por","p_swell","p_bitcap","p_wres","p_hydro","p_moist","p_act","p_wsol","p_bulk","p_void"],
 soil:["so_grad","so_atter","so_proctor","so_moist","so_ring","so_kcomp","f_plate"],
 conc:["c_slump","c_cube","c_beam"]};
var PERIODIC={a_shear:1,a_split:1,a_swell:1,a_rut:1,a_wlong:1,a_adhmix:1,a_homog:1,a_marsh:1,a_frost:1,b_fraass:1,b_rtfot:1,b_flash:1,g_crush:1,g_la:1,g_dens:1,g_frost:1,p_por:1,p_swell:1,p_bitcap:1,b_visck:1,b_solub:1,b_water:1,b_adhms:1,b_cvisc:1,b_viscc:1,b_solv:1,g_drum:1,g_soft:1,g_filter:1,s_frost:1,p_wres:1,p_act:1,p_wsol:1,p_hydro:1,m_look:1,m_wabs:1,m_heat:1,m_flex:1,m_tens:1,m_bond:1,m_shear:1,m_dens:1,m_layer:1};

/* ---------------- calculations with the user's numbers ---------------- */
/* g(r,c) = number in row r, column c of the readings table (same shape as the method's example table) */
function avg(a){a=a.filter(isFinite);return a.length?a.reduce(function(s,x){return s+x},0)/a.length:NaN}
var SWK=[0.10,0.12,0.15,0.20,0.25,0.30,0.35,0.40,0.45,0.50,0.55,0.60,0.65,0.70,0.75,0.80,0.85,0.90,0.95,1.00,1.05,1.10,1.15,1.20,1.25,1.30,1.35,1.40,1.45,1.50],SWG=[1.13,1.36,1.70,2.26,2.83,3.39,3.96,4.53,5.09,5.66,6.23,6.80,7.36,7.93,8.50,9.06,9.63,10.20,10.76,11.33,11.90,12.46,13.03,13.85,14.17,14.74,15.35,15.87,16.43,17.0];
function swellTab(k){if(!isFinite(k))return NaN;if(k<=SWK[0])return SWG[0]*k/SWK[0];for(var i=1;i<SWK.length;i++)if(k<=SWK[i])return SWG[i-1]+(SWG[i]-SWG[i-1])*(k-SWK[i-1])/(SWK[i]-SWK[i-1]);return SWG[SWG.length-1]}
function rowAvg(g,r){var v=[1,2,3].map(function(c){return g(r,c)}).filter(isFinite);return v.length?avg(v):g(r,4)}
function kRatio(g,lab,key){var a=rowAvg(g,0),b=rowAvg(g,1),k=b/a,o=[[String(g.lab(0)).split(",")[0],"= "+fmt(a,2)+" MPa"],[String(g.lab(1)).split(",")[0],"= "+fmt(b,2)+" MPa"],[lab,fmt(b,2)+" / "+fmt(a,2)+" = "+fmt(k,2),1]];if(key){o.v={};o.v[key]=k}return o}
function col(g,c){var a=[];for(var r=0;r<g.R;r++)a.push(g(r,c));return a}
function rowv(g,r){var a=[];for(var c=1;c<g.C;c++)a.push(g(r,c));return a}
var CALC={
 a_form:function(g){var d=g(0,1),rho=g(1,1),pp=g(2,1),g0=g(3,1),h0=g(4,1),A=Math.PI*d*d/4,m=A/100*(d/10)*rho,F=pp*A,o=[],tol=d<60?1:d<90?1.5:2;
  if(!isFinite(A)||!isFinite(rho)||!isFinite(pp))return[["d · ρ · p","—"]];
  o.push(["A","π · "+fmt(d/10,2)+"² / 4 = "+fmt(A/100,2)+" cm²"]);o.push(["m","A · h · ρ = "+fmt(A/100,2)+" · "+fmt(d/10,2)+" · "+fmt(rho,2)+" = "+fmt(m,1)+" g",1]);
  o.push(["F","p · A = "+fmt(pp,0)+" · "+fmt(A,0)+" = "+fmt(F/1000,1)+" kN = "+fmt(F/9807,2)+" tf",1]);
  if(isFinite(g0)&&isFinite(h0)){var dh=h0-d,gc=g0*d/h0;o.push(["Δh",fmt(dh,1)+" mm "+(Math.abs(dh)<=tol?"≤ ±"+fmt(tol,1)+" ✓":"> ±"+fmt(tol,1)+" ✕")]);o.push(["g","g₀ · d / h₀ = "+fmt(g0,1)+" · "+fmt(d,1)+" / "+fmt(h0,1)+" = "+fmt(gc,1)+" g",1])}
  return o},
 a_dens:function(g,p){var rw=num(p.rw)||0.9982,o=[],v=[];for(var r=0;r<g.R;r++){var x=g(r,1)*rw/(g(r,3)-g(r,2));if(isFinite(x)){v.push(x);o.push(["№"+(r+1),"ρm = "+fmt(g(r,1),1)+" · "+fmt(rw,4)+" / ("+fmt(g(r,3),1)+" − "+fmt(g(r,2),1)+") = "+fmt(x,3)+" g/cm³"])}}
  if(!v.length){o.push(["Ø","ρm = —",1]);return o}
  var s=Math.max.apply(null,v)-Math.min.apply(null,v),res=avg(v);
  if(v.length>=3){o.push(["Δ max−min",fmt(s,3)+(s<=0.03?" ≤ 0,030 ✓":" > 0,030 ✕ → n = 6")]);if(s>0.03&&v.length<6){o.push(["Ø","ρm = —",1]);return o}}
  else if(v.length<2){o.push(["!","n ≥ 2 (carottes) / 3 (éprouvettes)"])}
  o.push(["Ø","ρm = "+fmt(res,3)+" g/cm³",1]);o.v={rm:res};return o},
 a_true:function(g,p){var rw=num(p.rw)||0.9982,mm=num(p.mmin)||1500,o=[],v=[],mo=[];
  for(var r=0;r<g.R;r++){var m=g(r,1)-g(r,2),x=m*rw/(m+g(r,3)-g(r,4));
   if(isFinite(x)){v.push(x);mo.push(m);o.push(["№"+(r+1),"ρ = "+fmt(m,1)+" · "+fmt(rw,4)+" / ("+fmt(m,1)+" + "+fmt(g(r,3),1)+" − "+fmt(g(r,4),1)+") = "+fmt(x,3)+" g/cm³"+(m<mm?"  ⚠ m < "+fmt(mm,0)+" g":"")])}}
  if(v.length<2){o.push(["Ø","ρ = —",1]);return o}
  var d=Math.abs(v[0]-v[1]),res;
  if(d<=0.02){res=(v[0]+v[1])/2;o.push(["Δ 1–2",fmt(d,3)+" ≤ 0,020 ✓"])}
  else if(v.length>=4){res=avg(v.slice(0,4));o.push(["Δ 1–2",fmt(d,3)+" > 0,020 ✕ → n = 4"])}
  else{o.push(["Δ 1–2",fmt(d,3)+" > 0,020 ✕ → n = 4"]);o.push(["Ø","ρ = —",1]);return o}
  o.push(["Ø","ρ = "+fmt(res,3)+" g/cm³",1]);o.v={rho:res};return o},
 a_wsat:function(g){var o=[],w=[],h=[];for(var r=0;r<g.R;r++){var V=g(r,2)-g(r,3),W=(g(r,4)-g(r,1))/V*100,H=((g(r,4)-g(r,5))-V)/V*100;if(isFinite(W)){w.push(W);o.push(["№"+(r+1),"V = "+fmt(V,1)+" cm³ · W = "+fmt(W,2)+" %"+(isFinite(H)?" · H = "+fmt(H,2)+" %":"")]);if(isFinite(H))h.push(H)}}
  if(!w.length){o.push(["Ø","W = —",1]);return o}
  o.push(["Ø","W = "+fmt(avg(w),1)+" %",1]);o.v={W:avg(w)};if(h.length){o.push(["Ø","H = "+fmt(avg(h),1)+" %",1]);o.v.H=avg(h)}return o},
 a_swell:function(g){var o=[],v=[];for(var r=0;r<g.R;r++){var v0=g(r,1)-g(r,2),x=((g(r,3)-g(r,4))-v0)/v0*100;v.push(x);o.push(["№"+(r+1),"Н = "+fmt(x,2)+" %"])}o.push(["Ø","Н = "+fmt(avg(v),1)+" %",1]);return o},
 a_comp:function(g,p){var d=num(p.d)/10,F=Math.PI*d*d/4,o=[["F","π·"+fmt(d,2)+"²/4 = "+fmt(F,2)+" cm²"]];for(var r=0;r<g.R;r++){var R=rowv(g,r).map(function(P){return P*1000/F/100});o.push([String(g.lab(r)),R.map(function(x){return fmt(x,2)}).join(" · ")+" → R = "+fmt(avg(R),1)+" MPa",1]);var tl=parseInt(String(g.lab(r)),10);if(tl===50||tl===20||tl===0){o.v=o.v||{};o.v["R"+tl]=avg(R)}}return o},
 a_wres:function(g,p){var d=num(p.d)/10,F=Math.PI*d*d/4,R=[];for(var r=0;r<g.R;r++)R.push(avg(rowv(g,r).map(function(P){return P*1000/F/100})));
  var o=[["R20",fmt(R[0],2)+" MPa"],["Rw",fmt(R[1],2)+" MPa"],["R15",fmt(R[2],2)+" MPa"],["Kw","Rw / R20 = "+fmt(R[1]/R[0],2),1],["Kw.дл","R15 / R20 = "+fmt(R[2]/R[0],2),1]];o.v={Kw:R[1]/R[0],Kwl:R[2]/R[0],R20:R[0],Rw:R[1],Rl:R[2]};return o},
 a_split:function(g){var o=[],v=[];for(var r=0;r<g.R;r++){var x=g(r,1)*1000/(g(r,2)*g(r,3))/100;v.push(x);o.push(["№"+(r+1),"Rp = "+fmt(x,2)+" MPa"])}o.push(["Ø","Rp = "+fmt(avg(v),1)+" MPa",1]);o.v={Rp:avg(v)};return o},
 a_bind:function(g,p){var mt=p.opt||"calc",o=[],a=[],b=[];
  for(var r=0;r<g.R;r++){var q,qs,ok=true;
   if(mt==="cent"){var M=g(r,1)-g(r,2),mn=(g(r,6)-g(r,5))+(g(r,4)-g(r,3));q=(M-mn)/mn*100;qs=(M-mn)/M*100}
   else if(mt==="wash"){var x=g(r,4)-g(r,5),gb=g(r,2)*(x)/(g(r,3)-x);q=gb/(g(r,1)-gb)*100;qs=gb/g(r,1)*100}
   else{q=(g(r,1)-g(r,2))/g(r,2)*100;qs=(g(r,1)-g(r,2))/g(r,1)*100}
   if(isFinite(q)&&isFinite(qs)){a.push(q);b.push(qs);var dd=mt==="calc"?2:1;o.push(["№"+(r+1),"q′ = "+fmt(q,dd)+" % · q = "+fmt(qs,dd)+" %"])}}
  if(!a.length){o.push(["Ø","q′ = —",1]);return o}
  var dg=mt==="calc"?2:1;
  if(a.length>=2){var df=Math.abs(a[0]-a[1]);o.push(["Δ 1–2",fmt(df,2)+(df<=0.2?" ≤ 0,2 ✓":" > 0,2 ✕")])}
  o.push(["Ø","q′ = "+fmt(avg(a),dg)+" % (sur partie minérale) · q = "+fmt(avg(b),dg)+" % (sur mélange)",1]);o.v={qb:avg(a)};return o},
 a_marsh:function(g){var o=(function(g){var S=[],F=[];for(var r=0;r<g.R;r++){S.push(g(r,2)*g(r,3));F.push(g(r,4))}var s=avg(S),f=avg(F);return[["S'",S.map(function(x){return fmt(x,2)}).join(" · ")],["S","= "+fmt(s,1)+" kN",1],["F","= "+fmt(f,1)+" mm",1],["MQ","= "+fmt(s/f,2)+" kN/mm",1]]})(g),S=[],F=[];for(var r=0;r<g.R;r++){S.push(g(r,2)*g(r,3));F.push(g(r,4))}o.v={MS:avg(S),MF:avg(F),MQ:avg(S)/avg(F)};return o},
 a_drain:function(g){if(g.C<4){var y=(g(2,1)-g(0,1))/g(1,1)*100,o1=[["Д","("+fmt(g(2,1),2)+" − "+fmt(g(0,1),2)+") / "+fmt(g(1,1),1)+" · 100 = "+fmt(y,2)+" %",1]];o1.v={B:y};return o1}
  var o=[],v=[];for(var r=0;r<g.R;r++){var x=(g(r,3)-g(r,1))/(g(r,2)-g(r,1))*100;if(!isFinite(x))continue;v.push(x);o.push(["№"+(r+1),"B = ("+fmt(g(r,3),2)+" − "+fmt(g(r,1),2)+") / ("+fmt(g(r,2),2)+" − "+fmt(g(r,1),2)+") · 100 = "+fmt(x,2)+" %"])}
  var sp=v.length>1?Math.max.apply(null,v)-Math.min.apply(null,v):NaN;o.push(["Ø","B = "+fmt(avg(v),2)+" %",1]);if(isFinite(sp))o.push(["Δ",fmt(sp,2)+" %"+(sp<=0.05?" ≤ 0,05 ✓":" > 0,05 ✕")]);o.v={B:avg(v)};return o},
 b_pen:function(g){var o=[];o.v={};for(var r=0;r<g.R;r++){var v=rowv(g,r).filter(isFinite);if(!v.length)continue;var a=avg(v),tl=parseInt(String(g.lab(r)),10);o.push([String(g.lab(r)),"П = "+fmt(a,0)+" · Δ = "+fmt(Math.max.apply(null,v)-Math.min.apply(null,v),0),1]);if(tl===25||tl===0)o.v["P"+tl]=a}return o},
 b_rb:function(g){var v=col(g,1).filter(isFinite),sp=Math.max.apply(null,v)-Math.min.apply(null,v),o=[["T","= "+fmt(avg(v),1)+" °C",1],["Δ",fmt(sp,1)+" °C"+(sp<=1?" ≤ 1 ✓":" > 1 ✕")]];o.v={KiSh:avg(v)};return o},
 b_duct:function(g){var o=[];o.v={};for(var r=0;r<g.R;r++){var v=rowv(g,r).filter(isFinite);if(!v.length)continue;var tl=parseInt(String(g.lab(r)),10);o.push([String(g.lab(r)),"D = "+fmt(avg(v),1)+" cm",1]);if(tl===25||tl===0)o.v["D"+tl]=avg(v)}return o},
 b_elast:function(g){var v=[];for(var r=0;r<g.R;r++){var D=g(r,1),Lc=g(r,2);if(isFinite(D)&&isFinite(Lc)&&D>0)v.push((D+3-Lc)/D*100)}var o=[["Э",v.map(function(x){return fmt(x,0)}).join(" · ")+" → "+fmt(avg(v),0)+" %",1]];o.v={Elast:avg(v)};return o},
 b_adh:function(g){var v=col(g,1).filter(isFinite);if(g.C===2&&!/балл|point/i.test(String(g.lab(0)))&&v.length===1&&g.R===1&&isFinite(g(0,0))&&g(0,0)>5)return[["S",fmt(g(0,1)/g(0,0)*100,0)+" %",1]];
  var c={},best=null;v.forEach(function(x){c[x]=(c[x]||0)+1});Object.keys(c).forEach(function(k){if(best==null||c[k]>c[best]||c[k]===c[best]&&+k>+best)best=k});var same=Object.keys(c).length===1,r=best==null?NaN:+best;
  var o=[["n",String(v.length)],[same?"=":"≠",Object.keys(c).sort().map(function(k){return k+"×"+c[k]}).join(" · ")],["→",fmt(r,0)+(same?"":" (12 · ?)"),1]];o.v={adh:r};return o},
 b_fraass:function(g){var v=col(g,1).filter(isFinite),o=[["Tхр",v.map(function(x){return fmt(x,0)}).join(" · ")+" → "+fmt(avg(v),1)+" °C",1]];o.v={Fr:avg(v)};return o},
 b_flash:function(g){var t=g(0,1),p=g(1,1),T=isFinite(p)?t+0.25*(101.3-p):t,o=[["Tвсп",fmt(t,0)+" + 0,25 · (101,3 − "+fmt(p,1)+") = "+fmt(T,0)+" °C",1]];o.v={flash:T};return o},
 b_rtfot:function(g){var dm=(g(0,2)-g(0,1))/g(0,1)*100,pr=g(1,2)/g(1,1)*100,dt=g(2,2)-g(2,1),o=[["Δm",fmt(dm,2)+" %",1],["Пост",fmt(pr,0)+" %",1],["ΔTразм",fmt(dt,1)+" °C",1]];o.v={dm:Math.abs(dm),Pres:pr,dKiSh:dt};return o},
 b_pi:function(g){var P=g(0,1),T=g(1,1),A=(Math.log10(800)-Math.log10(P))/(T-25),I=30/(1+50*A)-10,o=[["A",fmt(A,5)],["ИП","30 / (1 + 50 · "+fmt(A,5)+") − 10 = "+fmt(I,2),1]];o.v={PI:I};return o},
 b_visc:function(g){var v=[];for(var r=0;r<g.R;r++){var x=g(r,1)*g(r,2);if(isFinite(x))v.push(x)}var a=avg(v),sp=v.length>1?Math.abs(v[0]-v[1])/a*100:NaN,o=[["η",v.map(function(x){return fmt(x,1)}).join(" · ")+" → "+fmt(a,1)+" Pa·s",1]];if(isFinite(sp))o.push(["Δ",fmt(sp,1)+" %"+(sp<=6?" ≤ 6 ✓":" > 6 ✕")]);o.v={visc:a};return o},
 e_break:function(g){var v=[];for(var r=0;r<g.R;r++){var x=(g(r,3)-g(r,2))/(g(r,2)-g(r,1))*100;if(isFinite(x))v.push(x)}var a=avg(v),o=[["Ир",v.map(function(x){return fmt(x,0)}).join(" · ")+" → "+fmt(a,0),1]];o.v={idx:a};return o},
 e_bind:function(g){var v=[];for(var r=0;r<g.R;r++){var x=(g(r,3)-g(r,1))/(g(r,2)-g(r,1))*100;if(isFinite(x))v.push(x)}var a=avg(v),sp=v.length>1?Math.max.apply(null,v)-Math.min.apply(null,v):NaN,o=[["Мб",v.map(function(x){return fmt(x,1)}).join(" · ")+" → "+fmt(a,1)+" %",1]];if(isFinite(sp))o.push(["Δ",fmt(sp,1)+(sp<=0.5?" ≤ 0,5 ✓":" > 0,5 ✕")]);o.v={Bind:a};return o},
 e_sieve:function(g){var A=[],B=[];for(var r=0;r<g.R;r++){var x=(g(r,2)-g(r,1))/g(r,3)*100;if(!isFinite(x))continue;(/7/.test(String(g.lab(r)))?B:A).push(x)}var o=[];o.v={};if(A.length){o.push(["H",A.map(function(x){return fmt(x,2)}).join(" · ")+" → "+fmt(avg(A),2)+" %",1]);o.v.H=avg(A)}if(B.length){o.push(["H₇",B.map(function(x){return fmt(x,2)}).join(" · ")+" → "+fmt(avg(B),2)+" %",1]);o.v.H7=avg(B)}return o},
 e_strat:function(g,p){var V=num(p.V)||100,S=0;for(var r=0;r<g.R;r++){var x=g(r,1);if(isFinite(x))S+=x}var a=S/(7*V)*100,o=[["РА",fmt(S,1)+" / (7 · "+fmt(V,0)+") · 100 = "+fmt(a,1)+" %",1]];o.v={PA:a};return o},
 e_adh:function(g){var x=g(0,1),o=[["S",fmt(x,0)+" %",1]];o.v={adhE:x};return o},
 e_ph:function(g){var v=col(g,1).filter(isFinite),o=[["pH",v.map(function(x){return fmt(x,1)}).join(" · ")+" → "+fmt(avg(v),1),1]];o.v={pH:avg(v)};return o},
 s_swell:function(g,p){var K=[];for(var r=0;r<g.R;r++){var x=(g(r,2)-g(r,1))/g(r,1);if(isFinite(x))K.push(x)}var k=avg(K),G=swellTab(k),A=num(p.A),P=A*G/100,o=[["K",K.map(function(x){return fmt(x,2)}).join(" · ")+" → "+fmt(k,2)],["Г","= "+fmt(G,2)+" %"],["Пгл",fmt(A,1)+" · "+fmt(G,2)+" / 100 = "+fmt(P,2)+" %",1]];o.v={clay:P};return o},
 g_mixgrad:function(g,p){var m=num(p.m),S=0,o=[];o.v={};for(var r=0;r<g.R;r++){var x=g(r,1);if(!isFinite(x))continue;S+=x;var A=S/m*100,lab=String(g.lab(r)).replace(".",",");o.push([lab,"a = "+fmt(x/m*100,1)+" % · A = "+fmt(A,1)+" %"]);o.v["A"+lab]=A}return o},
 p_grain:function(g,p){var m=num(p.m),S=0,o=[];o.v={};for(var r=0;r<g.R;r++){var x=g(r,1);if(!isFinite(x))continue;S+=x;var P=(m-S)/m*100,lab=String(g.lab(r)).replace(".",",");o.push([lab,"П = "+fmt(P,1)+" %",1]);var k={"1,25":"p125","0,315":"p0315","0,071":"p0071"}[lab];if(k)o.v[k]=P}return o},
 p_por:function(g){var m=g(0,1),d=g(1,1),h=g(2,1),rho=g(3,1),V=Math.PI*d*d/4*h,rm=m/V,P=(1-rm/rho)*100,o=[["V","= "+fmt(V,2)+" cm³"],["ρm","= "+fmt(rm,3)+" g/cm³"],["Vпор","= "+fmt(P,1)+" %",1]];o.v={por:P};return o},
 p_swell:function(g){var v=[];for(var r=0;r<g.R;r++){var x=((g(r,3)-g(r,4))-(g(r,1)-g(r,2)))/(g(r,1)-g(r,2))*100;if(isFinite(x))v.push(x)}var o=[["Н",v.map(function(x){return fmt(x,2)}).join(" · ")+" → "+fmt(avg(v),1)+" %",1]];o.v={sw:avg(v)};return o},
 p_bitcap:function(g){var V=g(0,1),M=g(1,1),B=M/V*100,o=[["Бе",fmt(M,2)+" / "+fmt(V,1)+" · 100 = "+fmt(B,0),1]];o.v={bc:B};return o},
 g_wash:function(g){return[["Пот",fmt((g(0,1)-g(1,1))/g(0,1)*100,2)+" %",1]]},
 s_wash:function(g){return[["Пот",fmt((g(0,1)-g(1,1))/g(0,1)*100,2)+" %",1]]},
 g_flaky:function(g){var x=g(1,1)/g(0,1)*100,o=[["Л",fmt(x,1)+" %",1]];o.v={flaky:x};return o},
 g_la:function(g){return[["LA",fmt((g(0,1)-g(1,1))/g(0,1)*100,1)+" %",1]]},
 g_crush:function(g){var v=[];for(var r=0;r<g.R;r++)v.push((g(r,1)-g(r,2))/g(r,1)*100);return[["Др",v.map(function(x){return fmt(x,1)}).join(" · ")+" → "+fmt(avg(v),1)+" %",1]]},
 g_bulk:function(g){var v=[];for(var r=0;r<g.R;r++)v.push((g(r,2)-g(r,1))/g(r,3)*1000);return[["ρн",v.map(function(x){return fmt(x,0)}).join(" · ")+" → "+fmt(avg(v),0)+" kg/m³",1]]},
 s_se:function(g){var v=[];for(var r=0;r<g.R;r++)v.push(g(r,2)/g(r,1)*100);return[["SE",v.map(function(x){return fmt(x,1)}).join(" · ")+" → "+fmt(avg(v),0),1]]},
 so_moist:function(g){var v=[];for(var r=0;r<g.R;r++)v.push((g(r,2)-g(r,3))/(g(r,3)-g(r,1))*100);return[["W",v.map(function(x){return fmt(x,2)}).join(" · ")+" → "+fmt(avg(v),1)+" %",1]]},
 so_kcomp:function(g){var o=[];for(var r=0;r<g.R;r++){var k=g(r,1)/g(r,2);o.push(["№"+(r+1),"Ky = "+fmt(k,2)+(k>=0.95?" ✓":" ✕ (< 0,95)")])}return o},
 c_cube:function(g,p){var a=num(p.alpha)||1,v=[];for(var r=0;r<g.R;r++)v.push(a*g(r,1)*1000/(g(r,2)*g(r,2)));return[["R",v.map(function(x){return fmt(x,1)}).join(" · ")+" → "+fmt(avg(v),1)+" MPa",1]]},
 c_slump:function(g){return[["ОК",fmt(Math.round(avg(col(g,1))),0)+" cm",1]]},
 f_core:function(g,p){var rl=num(p.rlab),hp=num(p.hpr),o=[],K=[];for(var r=0;r<g.R;r++){var k=g(r,1)/rl;if(isFinite(k))K.push(k);o.push(["№"+(r+1),"Ky = "+fmt(k,2)+" · Δh = "+fmt(g(r,2)-hp,0)+" mm"])}if(K.length){o.push(["min","Ky = "+fmt(Math.min.apply(null,K),2),1]);o.v={Ky:Math.min.apply(null,K)}}return o},
 a_por:function(g,p,R){R=R||{};var P=function(r,k){var x=g(r,1);return isFinite(x)?x:R[k]},rm=P(0,"rm"),rt=P(1,"rho"),q=P(2,"qb"),rb=num(p.rb)||1,rmin=g(3,1),o=[],inv=false;
  if(!isFinite(rm)||!isFinite(rt)||!isFinite(q))return[["ρm · ρ · qб","—"]];
  if(!isFinite(rmin)){rmin=100/((100+q)/rt-q/rb);inv=true}
  var V=(1-rm/rt)*100,mm=rm/(1+0.01*q),VM=(1-mm/rmin)*100;
  o.push(["Vост (13)","(1 − "+fmt(rm,3)+" / "+fmt(rt,3)+") · 100 = "+fmt(V,1)+" %",1]);o.push(["ρmᵐ (5)",fmt(rm,3)+" / (1 + 0,01 · "+fmt(q,2)+") = "+fmt(mm,3)+" g/cm³"]);
  o.push(["ρм"+(inv?" (8)":" (9)"),inv?"100 / ((100 + "+fmt(q,2)+") / "+fmt(rt,3)+" − "+fmt(q,2)+" / "+fmt(rb,2)+") = "+fmt(rmin,3)+" g/cm³":fmt(rmin,3)+" g/cm³"]);
  o.push(["Vмин (12)","(1 − "+fmt(mm,3)+" / "+fmt(rmin,3)+") · 100 = "+fmt(VM,1)+" %",1]);
  if(rm>=rt||rt>=rmin)o.push(["⚠","ρm < ρ < ρм ?"]);
  o.v={Vres:V,VMA:VM};return o},
 a_shear:function(g,p){var d=num(p.d)/10,F=Math.PI*d*d/4,Ac=[],Am=[],Pc=[],n=g.R/2;for(var r=0;r<g.R;r++){var A=g(r,1)*g(r,2)/2;if(!isFinite(A))continue;if(r<n){Ac.push(A);Pc.push(g(r,1))}else Am.push(A)}
  var ac=avg(Ac),am=avg(Am),tg=3*(am-ac)/(3*am-2*ac),Rc=avg(Pc)*1000/F/100,C=(3-2*tg)*Rc/6;
  var o=[["Ac",Ac.map(function(x){return fmt(x,2)}).join(" · ")+" → "+fmt(ac,2)+" J"],["Am",Am.map(function(x){return fmt(x,2)}).join(" · ")+" → "+fmt(am,2)+" J"],["tg φ","3·("+fmt(am,2)+" − "+fmt(ac,2)+") / (3·"+fmt(am,2)+" − 2·"+fmt(ac,2)+") = "+fmt(tg,2),1],["Rс","P / F = "+fmt(Rc,2)+" MPa"],["Cл","(1/6)·(3 − 2·"+fmt(tg,3)+")·"+fmt(Rc,2)+" = "+fmt(C,2)+" MPa",1]];o.v={tg:tg,C:C};return o},
 a_wlong:function(g){return kRatio(g,"Kвд","Kwl")},a_wacc:function(g){return kRatio(g,"Kву",null)},a_wacc60:function(g){return kRatio(g,"Kву'","Kwl")},
 a_frost:function(g){var a=rowAvg(g,0),b=rowAvg(g,1),x=(a-b)/a*100;return[["Rв","= "+fmt(a,2)+" MPa"],["Rм","= "+fmt(b,2)+" MPa"],["ΔR","("+fmt(a,2)+" − "+fmt(b,2)+") / "+fmt(a,2)+" · 100 = "+fmt(x,1)+" %",1]]},
 a_cake:function(g){var v=rowv(g,0).filter(isFinite),sp=Math.max.apply(null,v)-Math.min.apply(null,v),o=[["N",v.map(function(x){return fmt(x,0)}).join(" · ")+" → "+fmt(avg(v),0),1],["Δ",fmt(sp,0)+(sp<=4?" ≤ 4 ✓":" > 4 ✕")]];o.v={N:avg(v)};return o},
 a_homog:function(g){var v=col(g,1).filter(isFinite),n=v.length,m=avg(v),q=0;v.forEach(function(x){q+=(x-m)*(x-m)});var sd=Math.sqrt(q/(n-1)),cv=sd/m;
  var o=[["n",String(n)+(n<20?" (< 20!)":"")],["X̄","= "+fmt(m,3)],["Sn","= "+fmt(sd,3)],["Cv","Sn / X̄ = "+fmt(cv,2),1]];o.v={Cv:cv};return o},
 a_mixtemp:function(g){var v=[];for(var r=0;r<g.R;r++)v=v.concat(rowv(g,r).filter(isFinite));var o=[["T","= "+fmt(avg(v),0)+" °C",1],["min / max",fmt(Math.min.apply(null,v),0)+" / "+fmt(Math.max.apply(null,v),0)+" °C"]];o.v={T:avg(v)};return o},
 a_pavtemp:function(g){var v=rowv(g,0).filter(isFinite);return[["T",v.map(function(x){return fmt(x,1)}).join(" · ")+" → "+fmt(avg(v),1)+" °C",1]]},
 a_grad:function(g,p){var tot=g(0,1),o=[],sum=0,cum=0,n=0;
  for(var r=1;r<g.R;r++){var x=g(r,1);if(isFinite(x)){sum+=x;n++}}
  if(!n){o.push(["—","…"]);return o}
  var T=isFinite(tot)&&tot>0?tot:sum,w=function(a,b,c){return LANG==="ru"?a:LANG==="en"?b:c};
  for(var r=1;r<g.R;r++){var x=g(r,1);if(!isFinite(x))continue;var c=x/T*100;cum+=c;if(isNaN(g(r,0)))continue;o.push([String(g.lab(r)),w("частный ","partial ","partiel ")+fmt(c,1)+" % · "+w("полный ","cumulative ","cumulé ")+fmt(cum,1)+" % · "+w("проход ","passing ","passant ")+fmt(Math.abs(100-cum)<0.05?0:100-cum,1)+" %"])}
  o.push([w("Потери","Loss","Perte au tamisage"),fmt((T-sum)/T*100,2)+" %",1]);return o},
 a_tsr:function(g,p){var d=num(p.d),G={};for(var r=0;r<g.R;r++){var S=2000*g(r,3)/(Math.PI*g(r,2)*d);if(!isFinite(S))continue;var k=String(g(r,1));(G[k]=G[k]||[]).push(S)}
  var s1=avg(G["1"]||[]),s2=avg(G["2"]||[]);return[["S₁","= "+fmt(s1,1)+" kPa"],["S₂","= "+fmt(s2,1)+" kPa"],["TSR","S₂ / S₁ = "+fmt(s2/s1,2),1]]},
 a_bend:function(g,p){var b=num(p.b),h=num(p.h),l=num(p.l),o=[],R=[],e=[],E=[];for(var r=0;r<g.R;r++){var P=g(r,1),f=g(r,2);if(!isFinite(P))continue;R.push(3*P*l/(2*b*h*h)/100);e.push(6*f*h/(l*l));E.push(P*l*l*l/100/(4*f*b*h*h*h))}
  return[["Rизг",R.map(function(x){return fmt(x,2)}).join(" · ")+" → "+fmt(avg(R),2)+" MPa",1],["εпр",fmt(avg(e),4),1],["E",fmt(avg(E),0)+" MPa",1]]}
};
var PARAMS={a_dens:[["rw","ρw, g/cm³","0.9982"]],a_true:[["rw","ρw, g/cm³","0.9982"],["mmin","m min, g","1500"]],a_por:[["rb","ρб, g/cm³","1.00"]],a_comp:[["d","d, mm","71.4"]],a_wres:[["d","d, mm","71.4"]],a_shear:[["d","d, mm","71.4"]],e_strat:[["V","V, ml","100"]],s_swell:[["A","A (< 0,16 mm), %","8.0"]],g_mixgrad:[["m","m, g","10000"]],p_grain:[["m","m, g","50"]],a_tsr:[["d","d, mm","150"]],a_bend:[["b","b, cm","4"],["h","h, cm","4"],["l","l, cm","12"]],c_cube:[["alpha","α","0.95"]],f_core:[["rlab","ρm.lab, g/cm³","2.36"],["hpr","h proj., mm","50"]]};
/* send to calculation tabs */
var XFER={
 a_grad:["gr",function(S,g){var t=g.s(0,1);if(isFinite(num(t)))S.gr.total=t;S.gr.mu="g";for(var r=1;r<Math.min(13,g.R);r++){S.gr.ret[r-1]=g.s(r,1)}}],
 a_dens:["ab",function(S,g,p){for(var r=0;r<Math.min(3,g.R);r++){S.ab.w[r][0]=g.s(r,1);S.ab.w[r][2]=g.s(r,2);S.ab.w[r][1]=g.s(r,3)}if(p.rw)S.ab.rw=dot(p.rw);S.ab.mu="g"}],
 a_wsat:["ab",function(S,g){for(var r=0;r<Math.min(3,g.R);r++){S.ab.w[r]=[g.s(r,1),g.s(r,2),g.s(r,3),g.s(r,4)]}S.ab.mu="g"}],
 a_comp:["ab",function(S,g,p){for(var s=0;s<3;s++)for(var r=0;r<Math.min(3,g.R);r++)S.ab.p[s][r]=g.s(r,s+1);if(p.d)S.ab.d=dot(p.d);S.ab.lu="kN"}],
 a_wres:["ab",function(S,g,p){for(var s=0;s<3;s++){S.ab.p[s][1]=g.s(0,s+1);S.ab.p[s][3]=g.s(1,s+1)}if(p.d)S.ab.d=dot(p.d);S.ab.lu="kN"}],
 a_bind:["gr",function(S,g,p){if(p&&p.opt&&p.opt!=="calc")return;S.bc.m0=g.s(0,1);S.bc.m1=g.s(0,2)}],
 a_drain:["gr",function(S,g){if(g.C<4){S.dr.m1=g.s(0,1);S.dr.m=g.s(1,1);S.dr.m2=g.s(2,1);return}var a=num(g.s(0,1)),b=num(g.s(0,2));S.dr.m1=g.s(0,1);S.dr.m=isFinite(a)&&isFinite(b)?String(Math.round((b-a)*100)/100):"";S.dr.m2=g.s(0,3)}],
 b_pen:["bit",function(S,g){S.bit.pen=[g.s(0,1),g.s(0,2),g.s(0,3)]}],
 b_rb:["bit",function(S,g){S.bit.kish=[g.s(0,1),g.s(1,1)]}],
 b_duct:["bit",function(S,g){S.bit.duct=[g.s(0,1),g.s(0,2),g.s(0,3)]}],
 a_true:["ab",function(S,g,p){var o=CALC.a_true(g,p),x=o&&o.v&&o.v.rho;if(isFinite(x))S.ab.rho=x.toFixed(3);if(p.rw)S.ab.rw=dot(p.rw)}]
};

/* ---------------- exact material: selection, programmes, limits ---------------- */
var ASPHM={hot:1,cold:1,pma:1,sma:1};
var T2={
 ru:{selH:"Уточните материал",selHint:"Выберите как в рецепте или проекте — по этому подбираются испытания и нормы для проверки.",limH:"Нормы для вашего материала",limHint:"Результаты ваших испытаний будут сравниваться с этими значениями.",
  chkH:"Проверка по норме",ok:"соответствует",bad:"не соответствует",min:"не менее",max:"не более",noSpecs:"Таблицы норм ещё не загружены в базу — проверка появится после обновления методик.",change:"Изменить материал",ph0:"Отбор проб и температура",ph1:"Материалы",ph2:"Образцы",ph3:"Смесь в рыхлом виде и расчёты",ph4:"На покрытии",genH:"Общая подготовка: что приготовить до начала",genHint:"По каждому испытанию — оборудование и условия, которые нужно подготовить заранее (вода, температуры, количества). Здесь ничего вводить не нужно.",
  f:{kind:"Вид",type:"Тип",mark:"Марка",size:"Крупность",zone:"Дорожно-климатическая зона",bit:"Битум",bin:"Вяжущее"},
  kind:{hd:"высокоплотный",dense:"плотный",por:"пористый",hpc:"высокопористый щебёночный",hps:"высокопористый песчаный"},
  size:{coarse:"крупнозернистый",fine:"мелкозернистый",sand:"песчаный"},zone:{"3":"III","45":"IV, V"},
  bit:{"35-50":"БНД, П25 35–50","51-70":"БНД, П25 51–70","71-100":"БНД, П25 71–100","101-130":"БНД, П25 101–130","131-200":"БНД, П25 131–200","mg131-200":"СГ/МГ, вязкость 131–200 с","70-130":"жидкий, вязкость 70–130 с","c131-200":"жидкий, вязкость 131–200 с"},
  bmp:{"35-50":"БМП, П25 35–50","51-70":"БМП, П25 51–70","71-100":"БМП, П25 71–100","101-130":"БМП, П25 101–130"},
  type:"тип",mark:"марка",zoneW:"зона",smaW:"ЩМПА",after:"После прогрева, R20 не менее (МПа): сухие {0}; водонасыщенные {1}; после длительного водонасыщения {2}.",
  k:{R50:"Прочность R50, МПа",R20:"Прочность R20, МПа",R0:"Прочность R0, МПа",Rw:"R20 водонасыщенных, МПа",Rl:"R20 после длит. водонасыщения, МПа",Kw:"Водостойкость",Kwl:"Водостойкость при длит. водонасыщении",tg:"tg φ",C:"Сцепление при сдвиге Cл, МПа",Rp:"Трещиностойкость Rр (0 °C), МПа",W:"Водонасыщение, %",Vres:"Остаточная пористость, %",VMA:"Пористость минеральной части, %",MS:"Устойчивость по Маршаллу, кН",MF:"Текучесть, мм",MQ:"Условная жёсткость, кН/мм",B:"Стекание вяжущего, %",Cv:"Коэффициент вариации Cv",T:"Температура смеси, °C",Ky:"Коэффициент уплотнения Ky",N:"Слеживаемость, ударов",rut:"Глубина колеи, мм",adh:"Сцепление битума со щебнем, балл",flaky:"Лещадность щебня, %"},
  kSite:{W:"Водонасыщение кернов, %",Vres:"Остаточная пористость кернов, %",T:"Температура в начале уплотнения, °C"}},
 fr:{selH:"Précise le matériau",selHint:"Choisis comme dans la recette ou le projet — cela fixe les essais et les normes de contrôle.",limH:"Normes pour ton matériau",limHint:"Les résultats de tes essais seront comparés à ces valeurs.",
  chkH:"Contrôle par rapport à la norme",ok:"conforme",bad:"non conforme",min:"au moins",max:"au plus",noSpecs:"Les tableaux de normes ne sont pas encore dans la base — le contrôle apparaîtra après la mise à jour des méthodes.",change:"Changer de matériau",ph0:"Prélèvement et température",ph1:"Matériaux",ph2:"Éprouvettes",ph3:"Mélange en vrac et calculs",ph4:"Sur la chaussée",genH:"Préparation générale : à préparer avant de commencer",genHint:"Essai par essai, le matériel et les conditions à prévoir à l'avance (eau, températures, quantités). Rien à saisir ici.",
  f:{kind:"Catégorie",type:"Type",mark:"Grade (марка)",size:"Granularité",zone:"Zone climatique routière",bit:"Bitume",bin:"Liant"},
  kind:{hd:"très dense",dense:"dense",por:"poreux",hpc:"très poreux à gravillons",hps:"très poreux sableux"},
  size:{coarse:"gros grains",fine:"grains fins",sand:"sableux"},zone:{"3":"III","45":"IV, V"},
  bit:{"35-50":"БНД, pén. 35–50","51-70":"БНД, pén. 51–70","71-100":"БНД, pén. 71–100","101-130":"БНД, pén. 101–130","131-200":"БНД, pén. 131–200","mg131-200":"СГ/МГ, viscosité 131–200 s","70-130":"fluide, viscosité 70–130 s","c131-200":"fluide, viscosité 131–200 s"},
  bmp:{"35-50":"БМП, pén. 35–50","51-70":"БМП, pén. 51–70","71-100":"БМП, pén. 71–100","101-130":"БМП, pén. 101–130"},
  type:"type",mark:"grade",zoneW:"zone",smaW:"SMA polymère",after:"Après réchauffage, R20 au moins (MPa) : secs {0} ; saturés {1} ; après saturation longue {2}.",
  k:{R50:"Résistance R50, MPa",R20:"Résistance R20, MPa",R0:"Résistance R0, MPa",Rw:"R20 saturés, MPa",Rl:"R20 après saturation longue, MPa",Kw:"Tenue à l'eau",Kwl:"Tenue à l'eau (saturation longue)",tg:"tg φ",C:"Cohésion au cisaillement C, MPa",Rp:"Fendage Rр (0 °C), MPa",W:"Absorption d'eau, %",Vres:"Porosité résiduelle, %",VMA:"Vides du squelette minéral, %",MS:"Stabilité Marshall, kN",MF:"Fluage, mm",MQ:"Rigidité conventionnelle, kN/mm",B:"Égouttage du liant, %",Cv:"Coefficient de variation Cv",T:"Température du mélange, °C",Ky:"Coefficient de compactage Ky",N:"Mottage, coups",rut:"Profondeur d'ornière, mm",adh:"Adhésivité bitume–gravillon, points",flaky:"Gravillons plats, %"},
  kSite:{W:"Absorption d'eau des carottes, %",Vres:"Porosité résiduelle des carottes, %",T:"Température au début du compactage, °C"}},
 en:{selH:"Specify the material",selHint:"Choose as in the recipe or design — this sets the tests and the limits to check against.",limH:"Limits for your material",limHint:"Your test results will be compared with these values.",
  chkH:"Check against the standard",ok:"complies",bad:"does not comply",min:"at least",max:"at most",noSpecs:"The limit tables are not in the database yet — the check will appear after the methods update.",change:"Change material",ph0:"Sampling and temperature",ph1:"Materials",ph2:"Specimens",ph3:"Loose mix and calculations",ph4:"On the pavement",genH:"General preparation: get ready before you start",genHint:"Test by test, the equipment and conditions to prepare in advance (water, temperatures, quantities). Nothing to enter here.",
  f:{kind:"Kind",type:"Type",mark:"Grade (марка)",size:"Grain size",zone:"Road-climatic zone",bit:"Bitumen",bin:"Binder"},
  kind:{hd:"high-density",dense:"dense",por:"porous",hpc:"highly porous, crushed-stone",hps:"highly porous, sand"},
  size:{coarse:"coarse-grained",fine:"fine-grained",sand:"sand"},zone:{"3":"III","45":"IV, V"},
  bit:{"35-50":"БНД, pen 35–50","51-70":"БНД, pen 51–70","71-100":"БНД, pen 71–100","101-130":"БНД, pen 101–130","131-200":"БНД, pen 131–200","mg131-200":"СГ/МГ, viscosity 131–200 s","70-130":"liquid, viscosity 70–130 s","c131-200":"liquid, viscosity 131–200 s"},
  bmp:{"35-50":"БМП, pen 35–50","51-70":"БМП, pen 51–70","71-100":"БМП, pen 71–100","101-130":"БМП, pen 101–130"},
  type:"type",mark:"grade",zoneW:"zone",smaW:"Polymer SMA",after:"After reheating, R20 at least (MPa): dry {0}; saturated {1}; after long saturation {2}.",
  k:{R50:"Strength R50, MPa",R20:"Strength R20, MPa",R0:"Strength R0, MPa",Rw:"R20 saturated, MPa",Rl:"R20 after long saturation, MPa",Kw:"Water resistance",Kwl:"Water resistance (long saturation)",tg:"tan φ",C:"Shear cohesion C, MPa",Rp:"Splitting Rр (0 °C), MPa",W:"Water absorption, %",Vres:"Residual voids, %",VMA:"Voids in mineral aggregate, %",MS:"Marshall stability, kN",MF:"Flow, mm",MQ:"Marshall quotient, kN/mm",B:"Binder drainage, %",Cv:"Coefficient of variation Cv",T:"Mix temperature, °C",Ky:"Compaction coefficient Ky",N:"Caking, blows",rut:"Rut depth, mm",adh:"Bitumen–stone adhesion, points",flaky:"Flaky particles, %"},
  kSite:{W:"Water absorption of cores, %",Vres:"Residual voids of cores, %",T:"Temperature at start of compaction, °C"}}
};
function L2(){return T2[LANG]||T2.ru}
var MARKS={hd:["I"],A:["I","II"],"Б":["I","II","III"],"В":["II","III"],"Г":["I","II","III"],"Д":["II","III"],por:["I","II"],hpc:["I"],hps:["II"],
 "Бх":["I","II"],"Вх":["I","II"],"Гх":["I","II"],"Дх":["II"]};
var SIZES={hd:["fine"],A:["coarse","fine"],"Б":["coarse","fine"],"В":["fine"],"Г":["sand"],"Д":["sand"],por:["coarse","fine"],hpc:["coarse"],hps:["sand"]};
var BINS=["БНД 70/100","БНД 100/130","БНД 130/200","БМП 35/50","БМП 50/70","БМП 70/100","БМП 100/130"];
var SMAK=["8 (10)","11 (15)","16 (20)","22 (30)"];
function selDef(m){return m==="hot"?{kind:"dense",type:"Б",mark:"I",size:"fine",zone:"3",bit:"71-100"}:m==="cold"?{type:"Бх",mark:"I",bit:"70-130"}:m==="pma"?{type:"Б",size:"fine",bin:"БМП 70/100"}:{kind:"16 (20)",bit:"71-100"}}
function hotKey(x){return x.kind==="dense"?x.type:x.kind}
function selFix(m,x){if(SEL1[m])return sel2Fix(m,x);var d=selDef(m);x=x||{};for(var k in d)if(x[k]==null)x[k]=d[k];
 if(m==="hot"){var t=hotKey(x),mk=MARKS[t],sz=SIZES[t];if(mk.indexOf(x.mark)<0)x.mark=mk[0];if(sz.indexOf(x.size)<0)x.size=sz[0]}
 if(m==="cold"){if(MARKS[x.type].indexOf(x.mark)<0)x.mark=MARKS[x.type][0]}
 return x}
/* fields shown for each material: [field, options] */
function selFields(m,x){if(SEL1[m])return sel2Fields(m,x);var t=L2();
 if(m==="hot"){var k=hotKey(x),f=[["kind",["hd","dense","por","hpc","hps"].map(function(v){return[v,t.kind[v]]})]];
  if(x.kind==="dense")f.push(["type",["A","Б","В","Г","Д"].map(function(v){return[v,v==="A"?"А":v]})]);
  f.push(["mark",MARKS[k].map(function(v){return[v,v]})]);f.push(["size",SIZES[k].map(function(v){return[v,t.size[v]]})]);
  f.push(["zone",[["3",t.zone["3"]],["45",t.zone["45"]]]]);f.push(["bit",["35-50","51-70","71-100","101-130","131-200","mg131-200"].map(function(v){return[v,t.bit[v]]})]);return f}
 if(m==="cold")return[["type",["Бх","Вх","Гх","Дх"].map(function(v){return[v,v]})],["mark",MARKS[x.type].map(function(v){return[v,v]})],["bit",[["70-130",t.bit["70-130"]],["131-200",t.bit["c131-200"]]]]];
 if(m==="pma")return[["type",[["A","А"],["Б","Б"]]],["size",[["coarse",t.size.coarse],["fine",t.size.fine]]],["bin",BINS.map(function(v){return[v,v]})]];
 return[["kind",SMAK.map(function(v){return[v,t.smaW+"-"+v]})],["bit",["35-50","51-70","71-100","101-130"].map(function(v){return[v,t.bmp[v]]})]]}
function selDesc(m,x){if(x&&SEL1[m])return sel2Desc(m,x);if(!x||!ASPHM[m])return"";var t=L2(),a=[];
 if(m==="hot"){a.push(t.kind[x.kind]+(x.kind==="dense"?", "+t.type+" "+(x.type==="A"?"А":x.type):""));a.push(t.mark+" "+x.mark);a.push(t.size[x.size]);a.push(t.zoneW+" "+t.zone[x.zone]);a.push(t.bit[x.bit])}
 else if(m==="cold"){a.push(t.type+" "+x.type);a.push(t.mark+" "+x.mark);a.push(t.bit[x.bit==="131-200"?"c131-200":x.bit])}
 else if(m==="pma"){a.push(t.type+" "+(x.type==="A"?"А":x.type));a.push(t.size[x.size]);a.push(x.bin)}
 else{a.push(t.smaW+"-"+x.kind);a.push(t.bmp[x.bit])}
 return a.join(" · ")}
function progFor(m,p,x){var dense=m!=="hot"||x.kind==="hd"||x.kind==="dense",B=["b_pen","b_rb","b_duct","b_adh"],BP=["b_pen","b_rb","b_duct","b_elast","b_adh"],AG=["g_sieve","g_crush","g_flaky","s_sieve","p_grain"],TD=["g_true","s_true","p_true"],
 /* ordre du labo : 1) matériaux, 2) TOUT sur les éprouvettes, 3) mélange en vrac, puis calculs */
 SPEC=["a_form","a_dens","a_wsat","a_comp"],
 SITE=["a_sample","a_mixtemp","f_core","a_dens","a_wsat","a_true","a_por","f_ruler"];
 if(m==="hot"){if(p==="design")return B.concat(AG,TD,SPEC,["a_wres","a_wlong"],dense?["a_shear","a_split"]:[],dense&&x.mark==="I"&&x.size!=="coarse"?["a_marsh"]:[],["a_true","a_por","a_adhmix"]);
  if(p==="lot")return["a_sample","a_mixtemp"].concat(SPEC,["a_wres","a_wlong"],dense?["a_shear","a_split"]:[],["a_true","a_por","a_bind","a_grad","a_adhmix","a_homog"]);return SITE}
 if(m==="cold"){if(p==="design")return["b_cvisc","b_viscc","b_solv","g_sieve","s_sieve","p_grain"].concat(TD,SPEC,["a_wres","a_true","a_por","a_cake"]);
  if(p==="lot")return["a_sample","a_mixtemp","a_form","a_dens","a_wsat","a_comp","a_true","a_por","a_bind","a_grad","a_cake","a_homog"];return["a_sample","f_core","a_dens","a_wsat","a_true","a_por","f_ruler"]}
 if(m==="pma"){if(p==="design")return BP.concat(AG,TD,SPEC,["a_shear","a_split","a_wlong","a_marsh","a_rut","a_true","a_por","a_adhmix"]);
  if(p==="lot")return["a_sample","a_mixtemp"].concat(SPEC,["a_shear","a_split","a_wlong","a_true","a_por","a_bind","a_grad","a_adhmix","a_homog"]);return SITE}
 if(p==="design")return BP.concat(AG,TD,SPEC,["a_shear","a_split","a_wlong","a_rut","a_true","a_por","a_drain"]);
 if(p==="lot")return["a_sample","a_mixtemp"].concat(SPEC,["a_shear","a_split","a_wlong","a_true","a_por","a_bind","a_grad","a_drain","a_homog"]);return SITE}
/* phases of a programme (headers in the list) */
var PH_SAMPLE={a_sample:1,a_mixtemp:1,a_pavtemp:1},PH_SPEC={a_form:1,a_dens:1,a_wsat:1,a_swell:1,a_comp:1,a_wres:1,a_wlong:1,a_wacc:1,a_wacc60:1,a_shear:1,a_split:1,a_bend:1,a_marsh:1,a_rut:1,a_frost:1,a_tsr:1,f_core:1},PH_LOOSE={a_true:1,a_por:1,a_bind:1,a_grad:1,a_adhmix:1,a_drain:1,a_homog:1,a_cake:1};
var QQ={
 ru:{fin:"В этом испытании есть пропущенные шаги или не введены числа. Всё равно отметить как выполненное?",opt:"При смене варианта введённые числа этого испытания будут стёрты. Продолжить?",xfer:"Числа заменят то, что сейчас открыто во вкладке расчёта. Продолжить?",tmr:"Уже идёт другой таймер. Заменить его?",upd:"Обновить из «Средней плотности»",ex1:"Это испытание использует числа из:",ex2:"Открыть"},
 fr:{fin:"Cet essai a des étapes sautées ou aucun chiffre saisi. Le marquer quand même comme terminé ?",opt:"Changer de variante efface les chiffres saisis pour cet essai. Continuer ?",xfer:"Les chiffres vont remplacer ce qui est ouvert dans l'onglet de calcul. Continuer ?",tmr:"Un autre minuteur tourne déjà. Le remplacer ?",upd:"Mettre à jour depuis la masse volumique",ex1:"Cet essai utilise des chiffres de :",ex2:"Ouvrir"},
 en:{fin:"This test has skipped steps or no values entered. Mark it as done anyway?",opt:"Changing the option erases the values entered for this test. Continue?",xfer:"The values will replace what is currently open in the calculation tab. Continue?",tmr:"Another timer is already running. Replace it?",upd:"Update from density test",ex1:"This test uses values from:",ex2:"Open"},
 kk:{fin:"Бұл сынақта өткізіп жіберілген қадамдар бар немесе сандар енгізілмеген. Бәрібір орындалды деп белгілеу керек пе?",opt:"Нұсқаны ауыстырғанда осы сынаққа енгізілген сандар өшіріледі. Жалғастыру керек пе?",xfer:"Сандар есептеу қойындысында қазір ашық тұрғанды алмастырады. Жалғастыру керек пе?",tmr:"Басқа таймер жұмыс істеп тұр. Оны ауыстыру керек пе?",upd:"Тығыздық сынағынан жаңарту",ex1:"Бұл сынақ мына сынақтардағы сандарды қолданады:",ex2:"Ашу"},
 zh:{fin:"该试验有跳过的步骤或未输入数据。仍然标记为已完成吗？",opt:"更换方案会清除该试验已输入的数据。继续吗？",xfer:"这些数据将替换计算页中当前打开的内容。继续吗？",tmr:"已有计时器在运行。要替换它吗？",upd:"从密度试验更新",ex1:"该试验使用以下试验的数据：",ex2:"打开"}};
function qq(k){return(QQ[LANG]||QQ.ru)[k]}
function orderOf(s){return s.tests.map(function(id,i){return{id:id,i:i}}).sort(function(a,b){return phaseOf(a.id)-phaseOf(b.id)||a.i-b.i}).map(function(o){return o.id})}
function phaseOf(id){return PH_SAMPLE[id]?0:PH_SPEC[id]?2:PH_LOOSE[id]?3:id==="f_ruler"?4:1}
/* limits for a programme session: {key:{min,max}} (+ _note) */
function LIM(s){if(s&&s.sel&&SEL1[s.mat])return DATA&&DATA.specs?LIM2(s):null;var SP=DATA&&DATA.specs;if(!SP||!s||!s.sel||!ASPHM[s.mat])return null;var x=s.sel,m=s.mat,site=s.purpose==="site",o={},z=x.zone==="45"?1:0;
 function set(k,a,b){if(a==null&&b==null)return;o[k]={min:a==null?null:a,max:b==null?null:b}}
 function pick(t,k){return t&&t[k]}
 if(m==="hot"){var H=SP.hot,t=hotKey(x),mk=x.mark,hd=x.kind==="hd",dense=hd||x.kind==="dense";
  if(dense){var r=pick(H.R50[t],mk);if(r)set("R50",r[z]);set("R20",H.R20[mk]);r=H.R0[mk];if(r)set("R0",null,r[z]);
   r=pick(hd?H.Kw.hd:H.Kw.dense,mk);if(r)set("Kw",r[z]);r=pick(hd?H.Kwl.hd:H.Kwl.dense,mk);if(r)set("Kwl",r[z]);
   r=pick(H.tg[t],mk);if(r)set("tg",r[z]);r=pick(H.C[t],mk);if(r)set("C",r[z]);r=H.Rp0[mk];if(r)set("Rp",r[z][0],r[z][1]);
   if(mk==="I"&&x.size!=="coarse"){set("MS",H.marsh.S[0],H.marsh.S[1]);set("MF",H.marsh.F[0],H.marsh.F[1]);set("MQ",H.marsh.MQ)}}
  else{var Q=H.porous;if(x.size!=="coarse"){set("R50",Q.R50[mk]);set("Kw",Q.Kw[mk])}set("Kwl",Q.Kwl[mk])}
  var w=H.W[t];if(w){if(site)set("W",null,w[2]!=null?w[2]:w[1]);else set("W",w[0],w[1])}
  var v=H.Vres[hd?"hd":x.kind==="dense"?"dense":x.kind==="por"?"por":"hp"];if(v){if(site)set("Vres",null,v[2]);else set("Vres",v[0],v[1])}
  if(!site){var vm=H.VMA[t];if(vm)set("VMA",vm[0],vm[1]);set("Cv",null,H.Cv[mk]);set("adh",H.adhB)}
  set("Ky",H.Ky[t]);var tt=H.T[x.bit];if(tt){tt=site?tt[1]:tt[0];set("T",tt[0],tt[1])}}
 else if(m==="cold"){var C=SP.cold,a=pick(C.R20[x.mark],x.type);if(a){set("R20",a[0]);set("Rw",a[1]);set("Rl",a[2]);o._note=L2().after.replace("{0}",fmt(a[3],1)).replace("{1}",fmt(a[4],1)).replace("{2}",fmt(a[5],1))}
  if(site)set("W",null,C.W[2]);else{set("W",C.W[0],C.W[1]);set("Vres",C.Vres[0],C.Vres[1]);set("VMA",null,C.VMA[x.type]);set("N",null,C.cake);set("Cv",null,C.CvW)}
  set("Ky",C.Ky);if(site)set("T",C.Tlay);else{var ct=C.T[x.bit];if(ct)set("T",ct[0],ct[1])}}
 else if(m==="pma"){var P=SP.pma,ty=x.type;set("R50",P.R50[ty]);set("Rp",P.Rp0[0],P.Rp0[1]);set("tg",P.tg[ty]);set("C",P.C[ty]);set("Kwl",P.Kwl);set("rut",null,P.rut);
  set("MS",P.marsh.S[0],P.marsh.S[1]);set("MF",P.marsh.F[0],P.marsh.F[1]);set("MQ",P.marsh.MQ);var pw=P.W[ty];if(site)set("W",null,pw[2]);else{set("W",pw[0],pw[1]);set("Vres",P.Vres[0],P.Vres[1]);set("VMA",null,P.VMA);set("flaky",null,P.flaky[ty]);set("adh",P.adhB);var pt=P.T[x.bin];if(pt)set("T",pt[0],pt[1])}}
 else{var M=SP.sma;if(site){set("W",null,M.W[2]);set("Vres",null,M.Vres[2]);var st=M.T[x.bit];if(st)set("T",st[1])}
  else{set("VMA",M.VMA[0],M.VMA[1]);set("Vres",M.Vres[0],M.Vres[1]);set("W",M.W[0],M.W[1]);set("R20",M.R20);set("R50",M.R50);set("tg",M.tg);set("C",M.C);set("Rp",M.Rp0[0],M.Rp0[1]);set("Kwl",M.Kwl);set("rut",null,M.rut);set("B",null,M.drain);set("Cv",null,M.Cv);set("flaky",null,M.flaky);set("adh",M.adhB);var mt=M.T[x.bit];if(mt)set("T",mt[0][0],mt[0][1])}}
 return o}
var KTEST={P25:["b_pen"],P0:["b_pen"],KiSh:["b_rb"],D25:["b_duct"],D0:["b_duct"],visc:["b_visc"],Fr:["b_fraass"],flash:["b_flash"],PI:["b_pi"],dm:["b_rtfot"],Pres:["b_rtfot"],dKiSh:["b_rtfot"],Elast:["b_elast"],Bind:["e_bind"],H:["e_sieve"],H7:["e_sieve"],PA:["e_strat"],adhE:["e_adh"],pH:["e_ph"],idx:["e_break"],clay:["s_swell"],p125:["p_grain"],p0315:["p_grain"],p0071:["p_grain"],por:["p_por"],sw:["p_swell"],bc:["p_bitcap"],R50:["a_comp"],R20:["a_comp","a_wres"],R0:["a_comp"],Rw:["a_wres"],Rl:["a_wres"],Kw:["a_wres"],Kwl:["a_wres","a_wlong","a_wacc60"],tg:["a_shear"],C:["a_shear"],Rp:["a_split"],W:["a_wsat"],Vres:["a_por"],VMA:["a_por"],MS:["a_marsh"],MF:["a_marsh"],MQ:["a_marsh"],B:["a_drain"],Cv:["a_homog"],T:["a_mixtemp"],Ky:["f_core"],N:["a_cake"],rut:["a_rut"],adh:["b_adh"],flaky:["g_flaky"]};
var KDISP={T:0,N:0,adh:0,P25:0,P0:0,KiSh:1,D25:0,D0:1,visc:0,Fr:0,flash:0,PI:2,dm:2,Pres:0,dKiSh:1,Elast:0,Bind:1,H:2,H7:2,PA:1,adhE:0,pH:1,idx:0,clay:2,p125:1,p0315:1,p0071:1,por:1,sw:2,bc:0};
var KDEC={P25:0,P0:0,KiSh:0,D25:0,D0:1,visc:0,Fr:0,flash:0,PI:1,dm:1,Pres:0,dKiSh:0,Elast:0,Bind:1,H:2,H7:2,PA:1,adhE:0,pH:1,idx:0,clay:1,p125:0,p0315:0,p0071:0,por:0,sw:1,bc:0,R50:1,R20:1,R0:0,Rw:1,Rl:1,Kw:2,Kwl:2,tg:2,C:2,Rp:1,W:1,Vres:1,VMA:0,MS:0,MF:0,MQ:2,B:2,Cv:2,T:0,Ky:2,N:0,rut:1,adh:0,flaky:0};
function dec(n,k){var s=String(n),i=s.indexOf("."),d=i<0?0:s.length-i-1;return Math.max(d,KDEC[k]||0)}
function limTxt(q,k){if(q.min!=null&&q.max!=null)return fmt(q.min,dec(q.min,k))+" – "+fmt(q.max,dec(q.max,k));return q.min!=null?"≥ "+fmt(q.min,dec(q.min,k)):"≤ "+fmt(q.max,dec(q.max,k))}
function keyLab(k,site){var t=L2(),t3=L3();if(/^A\d/.test(k))return t3.k.A.replace("{0}",k.slice(1));return site&&t.kSite[k]||t.k[k]||t3.k[k]||k}
function limCard(s){var t=L2(),o=LIM(s);if(!o)return'<div class="card"><h3>'+esc(t.limH)+'</h3><p class="hint">'+esc(t.noSpecs)+'</p></div>';
 var ks=Object.keys(o).filter(function(k){return k.charAt(0)!=="_"&&(KTEST[k]||(/^A\d/.test(k)?["g_mixgrad"]:[])).some(function(id){return s.tests.indexOf(id)>=0})}),site=s.purpose==="site";if(!ks.length)return"";
 return'<div class="card"><h3>'+esc(t.limH)+'</h3><p class="hint">'+esc(t.limHint)+'</p><ul class="g-res g-lim">'+ks.map(function(k){return'<li><span>'+esc(keyLab(k,site))+'</span><span>'+esc(limTxt(o[k],k))+'</span></li>'}).join("")+'</ul>'+
  (o._note?'<p class="hint">'+esc(o._note)+'</p>':'')+'<p class="hint ln">'+esc(o._norm||(DATA.specs[s.mat]&&typeof DATA.specs[s.mat].norm==="string"?DATA.specs[s.mat].norm:""))+'</p></div>'}
function checks(s,out){var t=L2();if(!out||!out.v||!s||!s.sel)return"";var o=LIM(s);if(!o)return hasSel(s.mat)?'<p class="hint">'+esc(t.noSpecs)+'</p>':"";var site=s.purpose==="site",rows=[];
 Object.keys(out.v).forEach(function(k){var q=o[k],v=out.v[k];if(!q||!isFinite(v))return;var d=Math.max(q.min!=null?dec(q.min,k):0,q.max!=null?dec(q.max,k):0),r=Math.round(v*Math.pow(10,d))/Math.pow(10,d);
  var ok=(q.min==null||r>=q.min-1e-9)&&(q.max==null||r<=q.max+1e-9);rows.push('<li class="'+(ok?"ok":"bad")+'"><span>'+esc(keyLab(k,site))+'</span><span>'+esc(fmt(v,KDISP[k]!=null?KDISP[k]:/^A\d/.test(k)?1:Math.max(d,1)))+'</span><span>'+esc(limTxt(q,k))+'</span><b>'+(ok?"✓ "+esc(t.ok):"✕ "+esc(t.bad))+'</b></li>')});
 return rows.length?'<h3>'+esc(t.chkH)+'</h3><ul class="g-chk2">'+rows.join("")+'</ul>':""}

/* ---------------- stage 2: binders, emulsions, aggregates ---------------- */
var SEL1={bitum:1,emul:1,crushed:1,sand:1,powder:1,shgps:1,black:1};
function hasSel(m){return!!(ASPHM[m]||SEL1[m])}
var T3={
 ru:{start:"Начать программу испытаний",f:{bk:"Вид вяжущего",grade:"Марка",ek:"Вид эмульсии",et:"Тип и назначение",use:"Для чего применяется",rock:"Порода",clim:"Самый холодный месяц",pm:"Марка порошка",mix:"Номер смеси",blk:"Материал"},
  bk:{bnd:"БНД — битум нефтяной дорожный (СТ РК 1373)",bmp:"БМП — битум модифицированный полимером (СТ РК 2534)",mastic:"Мастика битумная (СТ РК 2367)"},ek:{an:"анионная (ЭБА, ЭБПА)",cat:"катионная (ЭБК, ЭБПК)"},
  rock:{ig:"изверженная / метаморфическая",sed:"осадочная",slag:"шлак",grav:"щебень из гравия"},clim:{lt30:"ниже −30 °C",m30m20:"от −30 до −20 °C",gt20:"выше −20 °C"},
  blk:{sh:"Щебень чёрный горячий",sc:"Щебень чёрный холодный",mhc:"Смесь чёрная горячая крупнозернистая",mhf:"Смесь чёрная горячая мелкозернистая",mc:"Смесь чёрная холодная"},
  noteCr:"Марка по дробимости не ниже {0}; потеря при истирании не более {1} %; морозостойкость не ниже {2}. Перевод дробимости Др в марку — по СТ РК 1284 / ГОСТ 8267.",noteSand:"Марка по прочности песка из отсевов дробления не ниже {0}.",
  noteBmp:"Эластичность после старения — не менее 50 %; падение КиШ после старения — не более 5 °C; стабильность к расслаиванию — не более 2 °C.",noteEm:"Смешиваемость: тип 1 — не смешивается; тип 2 — только с пористой смесью; тип 3 — с пористой и плотной. Остаточный битум — по марке исходного вяжущего (П25 отличается не более чем на 15 %).",
  noteSh:"Глина в комках — не более 20 % (основания) / 10 % (покрытия) от пылевидных и глинистых частиц; щебень из осадочных пород — марка по дробимости не ниже 300.",noteBc:"После прогрева: R20 не менее 1,2 МПа; Kw не менее 0,65; Kw длит. не менее 0,50.",noteStone:"Битума {0} %; все зёрна покрыты сплошной плёнкой; сцепление щебня с битумом — не ниже «удовлетворительно».",
  k:{P25:"Пенетрация при 25 °C, 0,1 мм",P0:"Пенетрация при 0 °C, 0,1 мм",KiSh:"Температура размягчения КиШ, °C",D25:"Растяжимость при 25 °C, см",D0:"Растяжимость при 0 °C, см",visc:"Динамическая вязкость 60 °C, Па·с",Fr:"Температура хрупкости, °C",flash:"Температура вспышки, °C",PI:"Индекс пенетрации",dm:"Изменение массы после прогрева, %",Pres:"Остаточная пенетрация, %",dKiSh:"Изменение КиШ после прогрева, °C",Elast:"Эластичность при 25 °C, %",
   Bind:"Вяжущее с эмульгатором, %",H:"Остаток на сите 0,63, %",H7:"Остаток на сите 0,63 через 7 сут, %",PA:"Расслоение за 7 сут, %",adhE:"Адгезия, % поверхности",pH:"pH",idx:"Индекс распада",clay:"Глинистые частицы (набухание), %",
   p125:"Мельче 1,25 мм, %",p0315:"Мельче 0,315 мм, %",p0071:"Мельче 0,071 мм, %",por:"Пористость порошка, %",sw:"Набухание с битумом, %",bc:"Битумоёмкость, г",A:"Полный остаток на сите {0} мм, %"}},
 fr:{start:"Lancer le programme d'essais",f:{bk:"Type de liant",grade:"Classe",ek:"Type d'émulsion",et:"Type et usage",use:"Utilisation",rock:"Roche",clim:"Mois le plus froid",pm:"Classe de filler",mix:"Numéro du mélange",blk:"Matériau"},
  bk:{bnd:"БНД — bitume routier (СТ РК 1373)",bmp:"БМП — bitume modifié polymère (СТ РК 2534)",mastic:"Mastic bitumineux (СТ РК 2367)"},ek:{an:"anionique (ЭБА, ЭБПА)",cat:"cationique (ЭБК, ЭБПК)"},
  rock:{ig:"éruptive / métamorphique",sed:"sédimentaire",slag:"laitier",grav:"concassé de gravier"},clim:{lt30:"sous −30 °C",m30m20:"de −30 à −20 °C",gt20:"au-dessus de −20 °C"},
  blk:{sh:"Gravillon noir à chaud",sc:"Gravillon noir à froid",mhc:"Mélange noir à chaud, gros grains",mhf:"Mélange noir à chaud, grains fins",mc:"Mélange noir à froid"},
  noteCr:"Grade de concassage au moins {0} ; perte d'usure au plus {1} % ; gel au moins {2}. Conversion de Др en grade — СТ РК 1284 / ГОСТ 8267.",noteSand:"Grade de résistance du sable de concassage au moins {0}.",
  noteBmp:"Élasticité après vieillissement — au moins 50 % ; baisse TBA après vieillissement — au plus 5 °C ; stabilité au stockage — au plus 2 °C.",noteEm:"Miscibilité : type 1 — ne se mélange pas ; type 2 — seulement au poreux ; type 3 — poreux et dense. Liant résiduel — selon la classe d'origine (pénétrabilité à ±15 %).",
  noteSh:"Argile en mottes — au plus 20 % (fondations) / 10 % (roulement) des fines ; gravillons sédimentaires — grade de concassage au moins 300.",noteBc:"Après réchauffage : R20 au moins 1,2 MPa ; Kw au moins 0,65 ; Kw long au moins 0,50.",noteStone:"Bitume {0} % ; tous les grains enrobés ; adhésivité au moins « satisfaisante ».",
  k:{P25:"Pénétrabilité à 25 °C, 0,1 mm",P0:"Pénétrabilité à 0 °C, 0,1 mm",KiSh:"Point de ramollissement TBA, °C",D25:"Ductilité à 25 °C, cm",D0:"Ductilité à 0 °C, cm",visc:"Viscosité dynamique 60 °C, Pa·s",Fr:"Point de fragilité Fraass, °C",flash:"Point d'éclair, °C",PI:"Indice de pénétrabilité",dm:"Variation de masse après chauffage, %",Pres:"Pénétrabilité résiduelle, %",dKiSh:"Variation TBA après chauffage, °C",Elast:"Retour élastique à 25 °C, %",
   Bind:"Liant avec émulsifiant, %",H:"Refus au tamis 0,63, %",H7:"Refus 0,63 après 7 j, %",PA:"Décantation 7 j, %",adhE:"Adhésivité, % de surface",pH:"pH",idx:"Indice de rupture",clay:"Argile (gonflement), %",
   p125:"Passant 1,25 mm, %",p0315:"Passant 0,315 mm, %",p0071:"Passant 0,071 mm, %",por:"Porosité du filler, %",sw:"Gonflement avec bitume, %",bc:"Capacité bitume, g",A:"Refus cumulé au tamis {0} mm, %"}},
 en:{start:"Start the test programme",f:{bk:"Binder type",grade:"Grade",ek:"Emulsion kind",et:"Type and use",use:"Used for",rock:"Rock",clim:"Coldest month",pm:"Filler grade",mix:"Mix number",blk:"Material"},
  bk:{bnd:"БНД — paving bitumen (ST RK 1373)",bmp:"БМП — polymer-modified bitumen (ST RK 2534)",mastic:"Bitumen mastic (ST RK 2367)"},ek:{an:"anionic (ЭБА, ЭБПА)",cat:"cationic (ЭБК, ЭБПК)"},
  rock:{ig:"igneous / metamorphic",sed:"sedimentary",slag:"slag",grav:"crushed gravel"},clim:{lt30:"below −30 °C",m30m20:"−30 to −20 °C",gt20:"above −20 °C"},
  blk:{sh:"Hot coated chippings",sc:"Cold coated chippings",mhc:"Hot coated mix, coarse",mhf:"Hot coated mix, fine",mc:"Cold coated mix"},
  noteCr:"Crushing grade at least {0}; abrasion loss at most {1} %; frost grade at least {2}. Converting Др to a grade — ST RK 1284 / GOST 8267.",noteSand:"Strength grade of crushed sand at least {0}.",
  noteBmp:"Elastic recovery after ageing — at least 50 %; softening point drop after ageing — at most 5 °C; storage stability — at most 2 °C.",noteEm:"Mixing: type 1 — does not mix; type 2 — open grading only; type 3 — open and dense. Residual binder — per the base grade (penetration within 15 %).",
  noteSh:"Clay lumps — at most 20 % (bases) / 10 % (surfacing) of the fines; sedimentary stone — crushing grade at least 300.",noteBc:"After reheating: R20 at least 1.2 MPa; Kw at least 0.65; long Kw at least 0.50.",noteStone:"Bitumen {0} %; all grains fully coated; stone–bitumen adhesion at least “satisfactory”.",
  k:{P25:"Penetration at 25 °C, 0.1 mm",P0:"Penetration at 0 °C, 0.1 mm",KiSh:"Softening point R&B, °C",D25:"Ductility at 25 °C, cm",D0:"Ductility at 0 °C, cm",visc:"Dynamic viscosity 60 °C, Pa·s",Fr:"Fraass breaking point, °C",flash:"Flash point, °C",PI:"Penetration index",dm:"Mass change after heating, %",Pres:"Retained penetration, %",dKiSh:"Softening point change after heating, °C",Elast:"Elastic recovery at 25 °C, %",
   Bind:"Binder with emulsifier, %",H:"Residue on 0.63 sieve, %",H7:"Residue on 0.63 after 7 d, %",PA:"Settlement over 7 d, %",adhE:"Adhesion, % of surface",pH:"pH",idx:"Breaking index",clay:"Clay (swelling), %",
   p125:"Finer than 1.25 mm, %",p0315:"Finer than 0.315 mm, %",p0071:"Finer than 0.071 mm, %",por:"Filler porosity, %",sw:"Swelling with bitumen, %",bc:"Bitumen capacity, g",A:"Cumulative residue on {0} mm sieve, %"}}
};
function L3(){return T3[LANG]||T3.ru}
var BND=["130/200","100/130","70/100","50/70","35/50","20/35"],BMPG=["35/50","50/70","70/100 I","70/100 II","100/130 I","100/130 II","130/150"],MAST=["МБГР","МБГПг","МБГЭ","МБГПх","МБПх","МБПг","МБППх","МБППг"];
var EMA=["ЭБА-1","ЭБПА-1","ЭБА-2","ЭБПА-2","ЭБА-3","ЭБПА-3"],EMC=["ЭБК-1 · подгрунтовка","ЭБК-1 · ямочный ремонт","ЭБПК-1 · ямочный ремонт","ЭБК-1 · ШПО","ЭБПК-1 · ШПО","ЭБК-2 · пропитка щебня","ЭБК-2 · подгрунтовка","ЭБК-2 · ямочный ремонт","ЭБПК-2 · ямочный ремонт","ЭБК-2 · ШПО","ЭБПК-2 · ШПО","ЭБК-3 · ЛЭМС","ЭБПК-3 · ЛЭМС","ЭБК-3 · ресайклинг","ЭБПК-3 · ресайклинг"];
var CRU=["I · А, высокоплотный","I · Б","I · Бх","I · Вх","I · пористый","I · высокопористый","II · А","II · Б","II · В","II · Бх","II · Вх","II · пористый","II · высокопористый","III · Б","III · В","ПМА · А","ПМА · Б","ЩМПА","Чёрный щебень · ШПО","Чёрный щебень · покрытие","Чёрный щебень · основание"];
var SNU=["I · А, Б, Бх, Вх, высокоплотный","I · Г, Гх","I · пористый, высокопористый","II · А, Б, Бх, В, Вх","II · Г, Д, Дх","II · пористый, высокопористый","III · Б, В","III · Г, Д","ЩМПА"];
var SHM=["С1","С2","С3","С4","С5","С6","С7","С8","С9","С10","С11","С12","С13"],SHSV=["120","80","40","20","10","5","2,5","0,63","0,16","0,05"];
function sel2Def(m){return m==="bitum"?{bk:"bnd",grade:"70/100"}:m==="emul"?{ek:"cat",et:"ЭБК-1 · ямочный ремонт"}:m==="crushed"?{use:"I · Б",rock:"ig",clim:"m30m20"}:m==="sand"?{use:"I · А, Б, Бх, Вх, высокоплотный"}:m==="powder"?{pm:"МП-1"}:m==="shgps"?{mix:"С6"}:{blk:"mhf"}}
function sel2Fix(m,x){var d=sel2Def(m);x=x||{};for(var k in d)if(x[k]==null)x[k]=d[k];
 if(m==="crushed"&&CRU.indexOf(x.use)<0)x.use=String(x.use).replace(", высокопористый","");
 if(m==="bitum"){var g=x.bk==="bnd"?BND:x.bk==="bmp"?BMPG:MAST;if(g.indexOf(x.grade)<0)x.grade=g[x.bk==="bnd"?2:x.bk==="bmp"?2:0]}
 if(m==="emul"){var e=x.ek==="an"?EMA:EMC;if(e.indexOf(x.et)<0)x.et=e[0]}return x}
function o2(a){return a.map(function(v){return[v,v]})}
function sel2Fields(m,x){var t=L3();
 if(m==="bitum")return[["bk",["bnd","bmp","mastic"].map(function(v){return[v,t.bk[v]]})],["grade",o2(x.bk==="bnd"?BND:x.bk==="bmp"?BMPG:MAST)]];
 if(m==="emul")return[["ek",["an","cat"].map(function(v){return[v,t.ek[v]]})],["et",o2(x.ek==="an"?EMA:EMC)]];
 if(m==="crushed")return[["use",o2(CRU)],["rock",["ig","sed","slag","grav"].map(function(v){return[v,t.rock[v]]})],["clim",["lt30","m30m20","gt20"].map(function(v){return[v,t.clim[v]]})]];
 if(m==="sand")return[["use",o2(SNU)]];if(m==="powder")return[["pm",o2(["МП-1","МП-2","МП-3"])]];if(m==="shgps")return[["mix",o2(SHM)]];
 return[["blk",["sh","sc","mhc","mhf","mc"].map(function(v){return[v,t.blk[v]]})]]}
function sel2Desc(m,x){var t=L3();if(m==="bitum")return(x.bk==="bnd"?"БНД ":x.bk==="bmp"?"БМП ":"")+x.grade;if(m==="emul")return x.et;
 if(m==="crushed")return x.use+" · "+t.rock[x.rock]+" · "+t.clim[x.clim];if(m==="sand")return x.use;if(m==="powder")return x.pm;if(m==="shgps")return x.mix;return t.blk[x.blk]}
function prog2(m,x){if(m==="bitum")return x.bk==="bnd"?["b_sample","b_pen","b_rb","b_duct","b_visc","b_visck","b_fraass","b_flash","b_pi","b_rtfot","b_solub","b_water","b_adh","b_adhms"]:x.bk==="bmp"?["b_sample","b_pen","b_rb","b_duct","b_elast","b_fraass","b_flash","b_rtfot","b_solub","b_adh","b_adhms"]:["b_sample","b_pen","b_rb","b_fraass","b_elast","b_adh","m_look","m_wabs","m_heat","m_flex","m_tens","m_bond","m_shear","m_dens","m_layer"];
 if(m==="emul")return["b_sample","e_mix"].concat(x.ek==="cat"?["e_break"]:[],["e_bind","e_sieve","e_strat","e_adh","e_transp","e_ph","b_pen","b_rb"]);
 if(m==="crushed")return["g_sample","g_sieve","g_wash","g_flaky","g_crushed","g_clay","g_soft","g_crush","g_drum","g_la","g_frost","g_bulk","g_dens","g_true","g_moist","b_adh"];
 if(m==="sand")return["s_sample","s_sieve","s_wash","s_swell","s_se","s_true","s_bulk","s_moist","s_frost"];if(m==="powder")return["p_sample","p_grain","p_true","p_por","p_swell","p_bitcap","p_wres","p_hydro","p_moist","p_act","p_wsol","p_bulk","p_void"];
 if(m==="shgps")return["g_sample","g_mixgrad","g_wash","g_crush","g_frost","g_flaky","so_atter","g_bulk","g_filter"];
 if(x.blk==="sh"||x.blk==="sc")return["a_sample","a_mixtemp","a_bind","g_flaky","g_wash","b_adh"];
 return["a_sample","a_mixtemp","a_form","a_dens","a_wsat","a_comp","a_wres","a_adhmix","a_bind","a_grad"].concat(x.blk==="mc"?["a_cake"]:["a_wlong"])}
function LIM2(s){var SP=DATA&&DATA.specs,x=s.sel,m=s.mat,o={},t=L3();if(!SP||!SP[m]&&m!=="black")return null;
 function set(k,a,b){if(a==null&&b==null)return;o[k]={min:a==null?null:a,max:b==null?null:b}}
 if(m==="bitum"){var B=SP.bitum;o._norm=B.norm[x.bk];
  if(x.bk==="bnd"){var b=B.bnd,g=x.grade;set("P25",b.P25[g][0],b.P25[g][1]);set("P0",b.P0[g]);set("KiSh",b.KiSh[g]);set("D25",b.D25[g]);set("D0",b.D0[g]);set("visc",b.visc[g]);set("Fr",null,b.Fr[g]);set("flash",b.flash[g]);set("PI",b.PI[0],b.PI[1]);set("dm",null,b.dm[g]);set("Pres",b.Pres[g]);set("dKiSh",null,b.dKiSh[g])}
  else if(x.bk==="bmp"){var p=B.bmp,i=p.grades.indexOf(x.grade);set("P25",p.P25[i][0],p.P25[i][1]);set("KiSh",p.KiSh[i]);set("D25",p.D25[i]);set("Elast",p.E);set("Fr",null,p.Fr[i]);set("flash",p.flash[i]);set("dm",null,p.dm[i]);set("dKiSh",-p.dKiShDown,p.dKiShUp[i]);o._note=t.noteBmp}
  else{var q=B.mastic,j=q.grades.indexOf(x.grade);set("P25",q.P25[j]);set("P0",q.P0[j]);set("KiSh",q.KiSh[j]);set("Elast",q.E[j]);set("Fr",null,q.Fr[j])}
  set("adh",B.adhB)}
 else if(m==="emul"){var E=SP.emul,r=(x.ek==="an"?E.an:E.cat)[x.et];o._norm=E.norm;if(r){set("Bind",r[0][0],r[0][1]);set("H",null,r[2]);set("H7",null,r[3]);set("adhE",r[4])}set("PA",null,E.strat);var ph=E.pH[x.ek];set("pH",ph[0],ph[1]);
  if(x.ek==="cat"){var n=(/-(\d)/.exec(x.et)||[])[1],ix=E.idx[n];if(ix)set("idx",ix[0],ix[1])}o._note=t.noteEm}
 else if(m==="crushed"){var C=SP.crushed,u=C.use[x.use];o._norm=C.norm;if(u){set("flaky",null,u.fl);var ri={ig:0,sed:1,slag:2,grav:3}[x.rock],cr=u.cr[ri],ab=u.ab?{ig:u.ab[0],sed:u.ab[1],grav:u.ab[2],slag:null}[x.rock]:null;
  o._note=t.noteCr.replace("{0}",cr!=null?cr:"—").replace("{1}",ab!=null?ab:"—").replace("{2}",C.frost[x.clim])}}
 else if(m==="sand"){var S=SP.sand,v=S.use[x.use];o._norm=S.norm;if(v){set("clay",null,v[1]);o._note=t.noteSand.replace("{0}",v[0])}}
 else if(m==="powder"){var P=SP.powder[x.pm];o._norm=SP.powder.norm;set("p125",P.p125);set("p0315",P.p0315);set("p0071",P.p0071);set("por",P.por[0],P.por[1]);set("sw",null,P.sw);set("bc",null,P.bc)}
 else if(m==="shgps"){var G=SP.shgps,rr=G.mix[x.mix];o._norm=G.norm;(rr||[]).forEach(function(q,i){if(q)set("A"+SHSV[i],q[0],q[1])});o._note=t.noteSh}
 else{var K=SP.black;if(!K)return null;if(x.blk==="sh"||x.blk==="sc"){var st=K.stone[x.blk==="sh"?"hot":"cold"];o._norm=K.norm.stone;set("T",st.T[0],st.T[1]);set("flaky",null,K.flaky);set("adh",3);o._note=t.noteStone.replace("{0}",fmt(st.bit[0],1)+"–"+fmt(st.bit[1],0))}
  else if(x.blk==="mc"){var cm=K.coldmix;o._norm=K.norm.mix;set("W",cm.W[0],cm.W[1]);set("R20",cm.R20);set("Kw",cm.Kw);set("Kwl",cm.Kwl);set("N",null,cm.cake);set("T",cm.T[0],cm.T[1]);o._note=t.noteBc}
  else{var hm=K.hotmix,w=hm.W[x.blk==="mhc"?"coarse":"fine"];o._norm=K.norm.mix;set("R50",hm.R50);set("R20",hm.R20);set("R0",null,hm.R0);set("Kw",hm.Kw);set("Kwl",hm.Kwl);set("W",w[0],w[1]);set("T",hm.T[0],hm.T[1])}}
 return o}

/* ---------------- storage ---------------- */
var SK="dorlab-guide-v1",ST;
try{ST=JSON.parse(localStorage.getItem(SK))}catch(e){ST=null}
if(!ST||!ST.list)ST={list:[],view:{v:"home"}};
function store(){try{localStorage.setItem(SK,JSON.stringify(ST))}catch(e){}}
function sess(id){return ST.list.filter(function(s){return s.id===id})[0]}
function newSess(kind,o){var s={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),kind:kind,at:Date.now()};for(var k in o)s[k]=o[k];s.st={};ST.list.unshift(s);store();return s}
function tstate(s,tid){if(!s.st[tid])s.st[tid]={step:0,chk:{},v:{},p:{},done:false};return s.st[tid]}

/* ---------------- timer with wake lock + alarm ---------------- */
var TM=null,tick=null,wake=null,ac=null,ring=null;
try{TM=JSON.parse(localStorage.getItem("dorlab-timer"))}catch(e){}
function tsave(){try{if(TM)localStorage.setItem("dorlab-timer",JSON.stringify(TM));else localStorage.removeItem("dorlab-timer")}catch(e){}}
function getWake(){try{if(navigator.wakeLock&&!wake)navigator.wakeLock.request("screen").then(function(w){wake=w;w.addEventListener("release",function(){wake=null})}).catch(function(){})}catch(e){}}
function dropWake(){try{if(wake)wake.release()}catch(e){}wake=null}
function audio(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume()}catch(e){}}
["pointerdown","keydown"].forEach(function(e){document.addEventListener(e,function(){if(TM)audio()},{once:true,capture:true})});
function beep(){if(!ac)return;try{var t=ac.currentTime;[0,0.25,0.5].forEach(function(d){var o=ac.createOscillator(),gn=ac.createGain();o.type="square";o.frequency.value=d===0.5?1320:880;gn.gain.setValueAtTime(0.0001,t+d);gn.gain.exponentialRampToValueAtTime(0.5,t+d+0.02);gn.gain.exponentialRampToValueAtTime(0.0001,t+d+0.2);o.connect(gn);gn.connect(ac.destination);o.start(t+d);o.stop(t+d+0.22)})}catch(e){}}
function startTimer(sec,label){if(TM&&!TM.rang&&TM.end>Date.now()&&!confirm(qq("tmr")))return;audio();TM={end:Date.now()+sec*1000,sec:sec,label:label};tsave();getWake();loop();bar()}
function stopTimer(){TM=null;tsave();dropWake();clearInterval(tick);tick=null;if(ring){clearInterval(ring);ring=null}try{navigator.vibrate&&navigator.vibrate(0)}catch(e){}bar()}
function loop(){clearInterval(tick);tick=setInterval(function(){if(!TM){clearInterval(tick);return}var left=TM.end-Date.now();if(left<=0&&!TM.rang){TM.rang=1;tsave();alarm()}bar()},500)}
function alarm(){beep();try{navigator.vibrate&&navigator.vibrate([600,250,600,250,900])}catch(e){}if(ring)clearInterval(ring);ring=setInterval(function(){beep();try{navigator.vibrate&&navigator.vibrate([600,250,600])}catch(e){}},2200);
 try{if(window.Notification&&Notification.permission==="granted"&&navigator.serviceWorker&&navigator.serviceWorker.ready)navigator.serviceWorker.ready.then(function(r){r.showNotification("DorLabKZ — "+L().tDone,{body:TM&&TM.label||"",tag:"dorlab-timer",renotify:true,requireInteraction:true})}).catch(function(){})}catch(e){}bar()}
function mmss(ms){var s=Math.max(0,Math.round(ms/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+":"+(m<10?"0":""):"")+m+":"+(x<10?"0":"")+x}
function bar(){var b=$("g_timer"),l=L();if(!TM){if(b)b.remove();document.body.classList.remove("g-tm");return}
 if(!b){b=document.createElement("div");b.id="g_timer";b.className="g-timer";b.setAttribute("role","timer");
  b.innerHTML='<div><b></b><span></span><small></small></div><button type="button" class="b"></button>';document.body.appendChild(b);
  b.querySelector("button").onclick=stopTimer}
 var left=TM.end-Date.now(),done=left<=0;b.classList.toggle("ring",done);
 var q=function(sel,t){var e=b.querySelector(sel);if(e.textContent!==t)e.textContent=t};
 q("b",done?l.tDone:l.tLeft+" "+mmss(left));q("span",TM.label||"");q("small",wake?l.tKeep:l.tNoWake);q("button",done?l.tOk:l.tStop);
 document.body.classList.add("g-tm");document.body.style.setProperty("--g-tmh",(b.offsetHeight+24)+"px")}
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible"&&TM){getWake();if(TM.end<=Date.now()&&!TM.rang){TM.rang=1;tsave();alarm()}else if(TM.rang&&!ring)alarm();loop();bar()}});
/* durations in a step text: "30 мин", "1 ч", "2 h", "5 с" */
function durations(txt){var out=[],re=/(\d+(?:[.,]\d+)?)\s*(ч|h|мин|min|с|s)(?![\wа-яё])/gi,m;
 while((m=re.exec(txt))){var v=num(m[1]),u=m[2].toLowerCase(),sec=u==="ч"||u==="h"?v*3600:u==="мин"||u==="min"?v*60:v;
  if((u==="с"||u==="s")&&(v>120||v<1))continue;if(sec>0&&sec<=86400&&out.every(function(o){return o[0]!==sec}))out.push([sec,m[0]])}
 return out}

/* ---------------- views ---------------- */
var ROOT=null,DATA=null,FIGON={},FIGFULL={};
var CURS=null;
var MINEON={a_shear:1,a_wlong:1,a_wacc:1,a_wacc60:1,a_frost:1,a_swell:1,a_wsat:1,a_sample:1,a_bind:1,a_marsh:1,a_mixtemp:1,a_tsr:1};
var MINEX={a_sample:1,a_bind:1,a_marsh:1,a_mixtemp:1,a_tsr:1};
var MY={
 ru:{t:"Для вашего материала",tShip:"Температура смеси при отгрузке, °C",tComp:"Температура начала уплотнения, °C",smp:"Минимальная масса пробы с места, кг",ext:"Навеска для экстракции, г",mar:"Масса смеси на один замес Маршалла, г",tSrc:"по таблице нормы для вашего битума",grain:"Крупность зерна до {0} мм",d:"Форма ⌀ d, мм",h:"Высота образца h, мм (= d)",A:"Площадь A, см²",F40:"Нагрузка пресса при 40 МПа, кН",F20:"При 20 МПа, кН (комбинированный способ)",rho:"Ожидаемая плотность ρ, г/см³ (по рецепту)",m:"Навеска на один образец, г",tm:"Температура смеси, °C",
  line:"Для вашего материала (зерно до {0} мм): d = {1} мм, h = {1} мм.",lineF:"Для вашего материала (форма ⌀ {0} мм): F = {1} кН при 40 МПа.",lineM:"Для вашего материала: навеска m ≈ {0} г (при ρ = {1} г/см³ — укажите плотность по рецепту в карточке «Для вашего материала» на первом шаге).",note:"Расчёт по формулам карточки «Изготовление образцов»: A = π·d²/4, m = A·h·ρ, F = p·A."},
 fr:{t:"Pour ton matériau",tShip:"Température du mélange à la livraison, °C",tComp:"Température de début de compactage, °C",smp:"Masse minimale de l'échantillon prélevé, kg",ext:"Prise d'essai pour l'extraction, g",mar:"Masse de mélange par éprouvette Marshall, g",tSrc:"selon le tableau de la norme pour ton bitume",grain:"Grain maximal : {0} mm",d:"Moule ⌀ d, mm",h:"Hauteur de l'éprouvette h, mm (= d)",A:"Section A, cm²",F40:"Charge de presse à 40 MPa, kN",F20:"À 20 MPa, kN (méthode combinée)",rho:"Masse volumique attendue ρ, g/cm³ (selon la formule)",m:"Masse à peser par éprouvette, g",tm:"Température du mélange, °C",
  line:"Pour ton matériau (grain jusqu'à {0} mm) : d = {1} mm, h = {1} mm.",lineF:"Pour ton matériau (moule ⌀ {0} mm) : F = {1} kN à 40 MPa.",lineM:"Pour ton matériau : masse m ≈ {0} g (avec ρ = {1} g/cm³ — indique la masse volumique de ta formule dans la carte « Pour ton matériau » à la première étape).",note:"Calcul avec les formules de la fiche « Confection des éprouvettes » : A = π·d²/4, m = A·h·ρ, F = p·A."},
 en:{t:"For your material",tShip:"Mix temperature at delivery, °C",tComp:"Temperature at start of compaction, °C",smp:"Minimum field sample mass, kg",ext:"Test portion for extraction, g",mar:"Mix mass per Marshall specimen, g",tSrc:"from the standard table for your bitumen",grain:"Maximum grain size: {0} mm",d:"Mould ⌀ d, mm",h:"Specimen height h, mm (= d)",A:"Area A, cm²",F40:"Press load at 40 MPa, kN",F20:"At 20 MPa, kN (combined method)",rho:"Expected density ρ, g/cm³ (from the job mix)",m:"Mass to weigh per specimen, g",tm:"Mix temperature, °C",
  line:"For your material (grain up to {0} mm): d = {1} mm, h = {1} mm.",lineF:"For your material (mould ⌀ {0} mm): F = {1} kN at 40 MPa.",lineM:"For your material: mass m ≈ {0} g (at ρ = {1} g/cm³ — enter the job-mix density in the “For your material” card at step 1).",note:"Calculated with the formulas of the “Specimen preparation” method: A = π·d²/4, m = A·h·ρ, F = p·A."}
};
function mgrain(m,x){if(m==="hot"){if(x.kind==="hps"||x.size==="sand")return 5;return x.size==="coarse"?40:20}
 if(m==="cold")return(x.type==="Гх"||x.type==="Дх")?5:20;
 if(m==="pma")return x.size==="coarse"?20:15;
 if(m==="sma"){var q=/\((\d+)\)/.exec(x.kind||"");return q?+q[1]:null}return null}
var TH={"35-50":["155–165","140–160"],"51-70":["150–160","130–150"],"71-100":["145–150","130–140"],"101-130":["140–150","120–130"],"131-200":["130–140","80–120"]};
var TS={"35-50":["180–185","180"],"51-70":["180–185","175"],"71-100":["175–180","170"],"101-130":["170–175","165"]};
var TP={"БНД 70/100":"165–180","БНД 100/130":"160–175","БНД 130/200":"160–170","БМП 35/50":"175–185","БМП 50/70":"170–180","БМП 70/100":"165–180","БМП 100/130":"160–175"};
function mtemp(s){var x=s.sel,m=s.mat;
 if(m==="hot")return TH[x.bit]?{a:TH[x.bit][0],c:TH[x.bit][1]}:null;
 if(m==="sma")return TS[x.bit]?{a:TS[x.bit][0],c:"≥ "+TS[x.bit][1]}:null;
 if(m==="pma")return TP[x.bin]?{a:TP[x.bin],c:null}:null;
 if(m==="cold")return{a:x.bit==="70-130"?"80–100":"100–120",c:null};return null}
function mine(s){if(!s||s.kind!=="prog"||!s.sel||!ASPHM[s.mat])return null;var D=mgrain(s.mat,s.sel);if(D==null)return null;
 var d=D<=5?50.5:D<=20?71.4:101.0,rho=num(s.rho!=null?s.rho:"2.36");if(!isFinite(rho)||rho<=0)rho=2.36;
 var A=Math.PI*d*d/4/100,T=null,TT=mtemp(s);try{var o=LIM(s);if(o&&o.T)T=limTxt(o.T,"T")}catch(e){}
 return{D:D,d:d,A:A,F40:A*100*40/1000,F20:A*100*20/1000,rho:rho,m:A*(d/10)*rho,T:T,TT:TT,cls:D<=5?0:D<=20?1:2}}
function pdef(x){if(x[0]==="d"&&x[2]==="71.4"){var M=mine(CURS);if(M)return M.d.toFixed(1)}return x[2]}
function mineCard(s,t,tid){var M=mine(s);if(!M)return"";var all=(t.eq||[]).concat(t.prep||[]).join(" ");if(!/50[.,]5/.test(all)&&!MINEON[tid])return"";
 var T=MY[LANG]||MY.ru,r=function(a,b){return'<tr><td>'+esc(a)+'</td><td class="n">'+b+'</td></tr>'};
 return'<div class="g-mine"><b>'+esc(T.t)+' — '+esc(selDesc(s.mat,s.sel))+'</b><p class="hint">'+esc(T.grain.replace("{0}",M.D))+'</p><table><tbody>'+(MINEX[tid]?'':r(T.d,fmt(M.d,1))+r(T.h,fmt(M.d,1))+r(T.A,fmt(M.A,2))+r(T.F40,fmt(M.F40,1))+r(T.F20,fmt(M.F20,1)))+(tid==='a_sample'?r(T.smp,[1,2,6][M.cls]):'')+(tid==='a_bind'?r(T.ext,M.cls===2?'1000–2000':'500–1000'):'')+(tid==='a_marsh'?r(T.mar,'≈ 1200'):'')+(M.TT?r(T.tShip,esc(M.TT.a))+(M.TT.c?r(T.tComp,esc(M.TT.c)):''):'')+
  (MINEX[tid]?'':r(T.rho,'<input class="num" inputmode="decimal" data-rho="1" value="'+esc(s.rho!=null?s.rho:(LANG==="en"?"2.36":"2,36"))+'">')+r(T.m,fmt(M.m,0)))+(M.T&&!M.TT?r(T.tm,esc(M.T)):"")+'</tbody></table><p class="hint">'+esc(MINEX[tid]?T.tSrc:T.note)+'</p></div>'}
function mineLine(s,tid,x){var M=mine(s);if(!M)return"";var T=MY[LANG]||MY.ru,ln=function(z){return'<p class="g-mineline">→ '+esc(z)+'</p>'};
 if(/50[.,]5/.test(x)&&/101[.,]0/.test(x))return ln(T.line.replace("{0}",M.D).split("{1}").join(fmt(M.d,1)));
 if(tid==="a_form"&&/`F`/.test(x))return ln(T.lineF.replace("{0}",fmt(M.d,1)).replace("{1}",fmt(M.F40,1)).replace(/(кН|kN)/,"$1 (≈ "+fmt(M.F40/9.80665,2)+" "+(LANG==="ru"?"тс":"tf")+" = "+fmt(M.F40*101.972,0)+" "+(LANG==="ru"?"кгс":"kgf")+")"));
 if(tid==="a_form"&&x.indexOf("π·d²/4 · h · ρ")>=0)return ln(T.lineM.replace("{0}",fmt(M.m,0)).replace("{1}",fmt(M.rho,2)));
 return""}

/* variantes par matériau : t.mv["hot"], t.mv["bitum:bnd"]… ne remplacent que les champs qui diffèrent (СТ РК propre à chaque matériau) */
var VK=[];
function vkeys(s){if(!s||!s.mat)return[];var k=[],x=s.sel||{};k.push(s.mat);if(s.mat==="bitum")k.push("bitum:"+(x.bk==="bnd"?"bnd":x.bk==="bmp"?"bmp":"mast"));return k}
function withV(t,vk){if(!t||!t.mv)return t;var r=null;for(var i=0;i<vk.length;i++){var o=t.mv[vk[i]];if(!o)continue;if(!r){r={};for(var k in t)if(k!=="mv")r[k]=t[k]}for(k in o)r[k]=o[k]}return r||t}
var BTMP={"35-50":"155–165","51-70":"150–160","71-100":"145–155","101-130":"140–150","131-200":"130–140","mg131-200":"130–140"},
 MOLDS={sand:{d:"50,5",g:"220–240",tol:"±1,0",D:5},fine:{d:"71,4",g:"640–670",tol:"±1,5",D:20},coarse:{d:"101,0",g:"1900–2000",tol:"±2,0",D:40}},
 MASSG={sand:"500",fine:"1000",coarse:"2000"};
function selNow(){var s=typeof CURS!=="undefined"&&CURS;return s&&s.sel?s:null}
function nstr(x,s){var m=s.mat,e=s.sel||{},sz=(m==="hot"||m==="pma")&&MOLDS[e.size]?e.size:null,lg=typeof LANG!=="undefined"?LANG:"fr",
 u=lg==="ru"?{g:"г",mm:"мм",mix:"ваша смесь: зёрна до "}:lg==="en"?{g:"g",mm:"mm",mix:"your mix: grains up to "}:{g:"g",mm:"mm",mix:"ton mélange : grains jusqu'à "},cm=lg==="en"?".":",";
 if(m==="hot"&&BTMP[e.bit]){var T="**"+BTMP[e.bit]+" °C**";
  x=x.replace(/130–165 ?°C [^(;]{0,60}\(\s*36–50\D{1,6}\*{0,2}155–165[\s\S]{0,260}?131–200\D{1,6}\*{0,2}130–140(?: ?°C)?\*{0,2}\s*\)/g,T)
   .replace(/36–50\D{1,6}\*{0,2}155–165[\s\S]{0,260}?131–200\D{1,6}\*{0,2}130–140(?: ?°C)?\*{0,2}/g,T)
   .replace(/130–165 ?°C (?:selon la pénétration du bitume|по пенетрации битума|depending on bitumen penetration|по пенетрации|by penetration|selon la pénétration)/g,T)}
 if(sz){var M=MOLDS[sz],N="\\*{0,2}\\d+ ?(?:g|г)\\*{0,2}(?: ?\\([^)]*\\))?";
  x=x.replace(new RegExp("(?:[^:—;(]{0,40}5 \\(4\\) ?(?:mm|мм) ?— ?)?"+N+"[^.]{0,80}?"+N+"[^.]{0,80}?"+N,"g"),function(a){return a.indexOf("500")<0||a.indexOf("2000")<0?a:(a.charAt(0)===" "?" ":"")+"**"+MASSG[sz]+" "+u.g+"** ("+u.mix+M.D+" "+u.mm+")"})
   .replace(/⌀ 50,5 — \*{0,2}220–240 ?(?:g|г)\*{0,2} ?; ?⌀ 71,4 — \*{0,2}640–670 ?(?:g|г)\*{0,2} ?; ?⌀ 101,0 — \*{0,2}1900–2000 ?(?:g|г)\*{0,2}/g,"⌀ "+M.d+" "+u.mm+" — **"+M.g+" "+u.g+"** ("+u.mix+M.D+" "+u.mm+")")
   .replace(/⌀ 50[,.]5 — \*{0,2}220–240 ?(?:g|г)\*{0,2}; ⌀ 71[,.]4 — \*{0,2}640–670 ?(?:g|г)\*{0,2}; ⌀ 101[,.]0 — \*{0,2}1900–2000 ?(?:g|г)\*{0,2}/g,"⌀ "+M.d+" "+u.mm+" — **"+M.g+" "+u.g+"** ("+u.mix+M.D+" "+u.mm+")")
   .replace(/(?:[^:;]{0,40}?)5 (?:mm|мм) — `d = 50[,.]5 (?:mm|мм)`[\s\S]{0,80}?`d = 101[,.]0 (?:mm|мм)`/g,function(a){return(a.charAt(0)===" "?" ":"")+"`d = "+M.d+" "+u.mm+"` ("+u.mix+M.D+" "+u.mm+")"})
   .replace(/220–240 \/ 640–670 \/ 1900–2000 ?(?:g|г)/g,M.g+" "+u.g)
   .replace(/\(±1,0 \/ ±1,5 \/ ±2,0 (?:mm|мм)\)/g,"("+M.tol+" "+u.mm+")")
   .replace(/\(±1,0 \/ ±1,5 \/ ±2,0 (?:mm|мм) (?:pour|для) ⌀ 50,5 \/ 71,4 \/ 101,0\)|\(±1\.0 \/ ±1\.5 \/ ±2\.0 mm for ⌀ 50\.5 \/ 71\.4 \/ 101\.0\)/g,"("+M.tol+" "+u.mm+")")}
 return x}
function nwalk(o,s){if(typeof o==="string")return nstr(o,s);if(Array.isArray(o))return o.map(function(v){return nwalk(v,s)});return o}
function nadapt(t){var s=selNow();if(!t||!s||!s.sel)return t;var m={},q;for(q in t)m[q]=(q==="prep"||q==="eq"||q==="steps"||q==="when")?nwalk(t[q],s):t[q];return m}
function testById(id){var t=withV(DATA&&DATA.tests.filter(function(t){return t.id===id})[0],VK);if(t&&t.opt){var cs=typeof CURS!=="undefined"&&CURS&&CURS.st&&CURS.st[id],k=(cs&&cs.p&&cs.p.opt)||"calc",o=t.opt[k]||t.opt.calc,m={},q;for(q in t)m[q]=t[q];for(q in o)if(q!=="t")m[q]=o[q];t=m}return nadapt(t)}
function optPick(t,st){if(!t.opt)return"";var k=(st.p&&st.p.opt)||"calc";return'<div class="g-opt card"><p class="g-k">'+esc(t.optQ||"")+'</p><div class="g-row">'+Object.keys(t.opt).map(function(x){return'<button type="button" class="b'+(x===k?'':' ghost')+'" data-opt="'+x+'">'+(x===k?"● ":"○ ")+esc(t.opt[x].t)+'</button>'}).join("")+'</div></div>'}
function idxOf(id){var i=-1;DATA.tests.forEach(function(t,k){if(t.id===id)i=k});return i}
function go(v){ST.view=v;store();draw();try{ROOT.scrollIntoView({block:"start"})}catch(e){}}
function draw(){if(!ROOT)return;var l=L();if(!window.DorLib){ROOT.innerHTML='<div class="card"><p class="hint">…</p></div>';return}
 DorLib.data(LANG,function(d){DATA=d;if(!d){ROOT.innerHTML='<div class="card"><p class="err">'+esc(DorLib.failMsg?DorLib.failMsg(LANG):DorLib.ui(LANG).fail)+'</p></div>';return}
  var v=ST.view||{v:"home"},h;VK=vkeys((v.v==="prog"||v.v==="run")&&sess(v.s)?sess(v.s):null);
  if(v.v==="pick")h=vPick();else if(v.v==="mat")h=vMat();else if(v.v==="prog"&&sess(v.s))h=vProg(sess(v.s));else if(v.v==="run"&&sess(v.s))h=vRun(sess(v.s),v.t);else if(v.v==="rec")h=vRec();else{ST.view={v:"home"};h=vHome()}
  ROOT.innerHTML='<div class="g-wrap">'+h+'</div>';wire();try{termify()}catch(e){}try{refLinks()}catch(e){}})}
function crumbs(){var l=L();return'<button class="lib-back" data-go="home">← '+esc(l.home)+'</button>'}
function vHome(){var l=L();
 var cards=[["pick","⚗",l.start1,l.start1d],["mat","▤",l.start2,l.start2d],["rec","⚖",l.start3,l.start3d]];
 var h='<div class="card"><h2>'+esc(l.h)+'</h2><p class="hint" style="max-width:68ch">'+esc(l.hint)+'</p><div class="g-start">'+cards.map(function(c){return'<button class="g-big" data-go="'+c[0]+'"><span class="g-ic" aria-hidden="true">'+c[1]+'</span><b>'+esc(c[2])+'</b><span>'+esc(c[3])+'</span></button>'}).join("")+'</div>'+
  '<p style="margin:12px 0 0"><button class="link" id="g_help">'+esc(HELPON?l.helpOn:l.helpOffS)+'</button></p></div>';
 h+='<div class="card"><h3>'+esc(l.drafts)+'</h3>'+(ST.list.length?'<ul class="g-drafts">'+ST.list.map(function(s){
   var title=s.kind==="prog"?l.mats[s.mat]+(s.sel?" — "+selDesc(s.mat,s.sel):"")+(s.purpose?" · "+l["p"+s.purpose.charAt(0).toUpperCase()+s.purpose.slice(1)]:""):(testById(s.test)||{}).t||s.test;
   var ids=s.kind==="prog"?s.tests:[s.test],dn=ids.filter(function(t){return s.st[t]&&s.st[t].done}).length;
   return'<li><div><b>'+esc(title)+'</b><span class="hint">'+new Date(s.at).toLocaleString()+' · '+dn+'/'+ids.length+' '+esc(l.doneOf)+'</span></div><span class="g-row"><button class="b sm" data-res="'+s.id+'">'+esc(l.resume)+'</button><button class="b sm ghost" data-dels="'+s.id+'">'+esc(l.del)+'</button></span></li>'}).join("")+'</ul>':'<p class="hint">'+esc(l.noDrafts)+'</p>')+'</div>';
 return h}
function vPick(){var l=L(),q=(ST.view.q||"").toLowerCase();
 var h=crumbs()+'<div class="card"><h2>'+esc(l.pickTest)+'</h2><input id="g_q" type="search" placeholder="'+esc(l.search)+'" value="'+esc(ST.view.q||"")+'" aria-label="'+esc(l.search)+'" style="width:100%;margin-top:6px"></div>';
 DATA.fams.forEach(function(f){var ts=DATA.tests.filter(function(t){return t.fam===f[0]&&(!q||(t.t+" "+t.norm+" "+(t.kw||"")).toLowerCase().indexOf(q)>=0)});if(!ts.length)return;
  h+='<div class="card"><h3>'+esc(f[1])+'</h3><ul class="lib-list">'+ts.map(function(t){return'<li><a href="#" data-pt="'+t.id+'"><span class="lt">'+esc(t.t)+'</span><span class="ln">'+esc(t.norm.split(" / ")[0])+'</span><span class="lg">'+esc(t.short||"")+'</span></a></li>'}).join("")+'</ul></div>'});
 return h}
function vMat(){var l=L(),t2=L2(),m=ST.view.m;
 var h=crumbs()+'<div class="card"><h2>'+esc(l.pickMat)+'</h2><div class="g-chips">'+MAT.map(function(k){return'<button class="g-chip" data-mat="'+k+'" aria-pressed="'+(m===k)+'">'+esc(l.mats[k])+'</button>'}).join("")+'</div></div>';
 if(m&&hasSel(m)){var x=ST.view.sel=selFix(m,ST.view.sel);
  h+='<div class="card"><h3>'+esc(t2.selH)+'</h3><p class="hint">'+esc(t2.selHint)+'</p><div class="fields">'+selFields(m,x).map(function(f){return'<label class="f">'+esc(t2.f[f[0]]||L3().f[f[0]])+'<select data-sel="'+f[0]+'">'+f[1].map(function(o){return'<option value="'+esc(o[0])+'"'+(x[f[0]]===o[0]?" selected":"")+'>'+esc(o[1])+'</option>'}).join("")+'</select></label>'}).join("")+'</div><p class="g-desc"><b>'+esc(selDesc(m,x))+'</b></p></div>'}
 if(m&&SEL1[m])h+='<div class="card"><button class="b" data-purp="all">'+esc(L3().start)+' →</button></div>';
 else if(m&&(ASPHM[m]||PROG[m]&&!Array.isArray(PROG[m])))h+='<div class="card"><h3>'+esc(l.purpose)+'</h3><div class="g-chips">'+["design","lot","site"].map(function(p){return'<button class="g-chip" data-purp="'+p+'">'+esc(l["p"+p.charAt(0).toUpperCase()+p.slice(1)])+'</button>'}).join("")+'</div></div>';
 return h}
function vProg(s){var l=L(),dn=s.tests.filter(function(t){return s.st[t]&&s.st[t].done}).length,pc=Math.round(dn/s.tests.length*100);
 var h=crumbs()+'<div class="card"><h2>'+esc(l.prog)+'</h2><p><b>'+esc(l.mats[s.mat])+'</b>'+(s.purpose?' · '+esc(l["p"+s.purpose.charAt(0).toUpperCase()+s.purpose.slice(1)]):'')+'</p>'+(s.sel?'<p class="g-desc">'+esc(selDesc(s.mat,s.sel))+' <button class="link" data-chg="'+s.id+'">'+esc(L2().change)+'</button></p>':'')+'<p class="hint">'+esc(l.progHint)+'</p>'+
  '<div class="g-prog" role="progressbar" aria-valuenow="'+pc+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+pc+'%"></i></div><p class="hint">'+dn+' / '+s.tests.length+' '+esc(l.doneOf)+'</p></div>';
 var l2=L2(),gen="",lastPh=-1;
 [0,1,2,3,4].forEach(function(ph){var items=s.tests.filter(function(id){return phaseOf(id)===ph&&testById(id)});if(!items.length)return;
  gen+='<h4>'+esc(l2["ph"+ph])+'</h4>'+items.map(function(id){var t=testById(id);return'<p><b>'+esc(t.t)+'</b></p><ul>'+(t.eq||[]).map(function(x){return'<li>'+DorLib.md(x)+'</li>'}).join("")+'</ul>'+(function(pr){return pr.length?'<p class="hint">'+esc(l.prepH)+'</p><ul>'+pr.map(function(x){return'<li>'+(DorLib.mdf||DorLib.md)(x)+'</li>'}).join("")+'</ul>':''})((CURS=s,prepOf(t)))}).join("")});
 if(gen)h+='<details class="card g-gen"><summary><b>'+esc(l2.genH)+'</b></summary><p class="hint">'+esc(l2.genHint)+'</p>'+gen+'</details>';
 var order=orderOf(s);
 h+='<ol class="g-plist">'+order.map(function(id,i){var t=testById(id);if(!t)return"";var st=s.st[id],state=st&&st.done?"done":st&&(st.step||Object.keys(st.v).length)?"go":"";
  var ph=phaseOf(id),head=ph!==lastPh?'<li style="list-style:none;margin:18px 0 6px;font-weight:700;font-size:1.05em">'+esc(l2["ph"+ph])+'</li>':"";lastPh=ph;
  return head+'<li class="card '+state+'"><div class="g-pn">'+(i+1)+'</div><div class="g-pb"><b>'+esc(t.t)+'</b> <span class="g-tag '+(PERIODIC[id]?"per":"must")+'">'+esc(PERIODIC[id]?l.period:l.must)+'</span>'+
   '<p><span class="g-k">'+esc(l.why)+':</span> '+DorLib.md(t.goal||"")+'</p><p><span class="g-k">'+esc(l.when)+':</span> '+DorLib.md(t.when||"")+'</p><p class="ln hint">'+esc(t.norm)+'</p></div>'+
   '<button class="b'+(state==="done"?' ghost':'')+'" data-run="'+id+'">'+esc(state==="done"?l.doneT:state==="go"?l.contT:l.startT)+'</button></li>'}).join("")+'</ol>';
 if(s.sel&&hasSel(s.mat))h+=limCard(s);
 return h}
/* one drawing per action */
function figStep(t,cur,pos,A,idx){if(cur.k==="eq"||FIGFULL[t.id]||!DorLib.stepFig)return DorLib.fig(t,idx,LANG);
 var pp=prepOf(t);if(pp!==t.prep){var t2={};for(var kk in t)t2[kk]=t[kk];t2.prep=pp;t=t2}
 var np=(t.prep||[]).length,i=cur.k==="prep"?pos-1:cur.k==="run"?pos-1-np:0;
 return DorLib.stepFig(t,cur.k,i,A.length,pos+1,cur.x||"",LANG)}
/* steps of a test */
function prepOf(t){var c=typeof CURS!=="undefined"?CURS:null,i0=c&&c.kind==="prog"&&c.tests?c.tests.indexOf("a_form"):-1,i1=c&&c.tests&&t?c.tests.indexOf(t.id):-1;
 return t&&t.prepProg&&i0>=0&&i1>i0?t.prepProg:(t&&t.prep)||[]}
function steps(t){var l=L(),a=[];a.push({k:"eq"});prepOf(t).forEach(function(x){a.push({k:"prep",x:x})});(t.steps||[]).forEach(function(x){a.push({k:"run",x:x})});
 if(t.ex&&t.ex.inp)a.push({k:"meas"});a.push({k:"res"});return a}
var SRC={
 a_form:{fr:["d : diamètre du moule choisi (gravé sur le moule).","ρ : masse volumique attendue de la recette (fiche « Masse volumique apparente » d'une gâchée précédente, sinon 2,36).","g₀ et h₀ : pesez la prise sur la balance, puis mesurez la hauteur de la 1re éprouvette au pied à coulisse après démoulage."],ru:["d: диаметр выбранной формы (выбит на форме).","ρ: ожидаемая плотность по рецепту (из карточки «Средняя плотность» прошлого замеса, иначе 2,36).","g₀ и h₀: взвесьте навеску на весах, затем измерьте высоту 1-го образца штангенциркулем после распалубки."],en:["d: diameter of the chosen mould (engraved on it).","ρ: expected density from the recipe (from an earlier batch’s “bulk density” sheet, otherwise 2.36).","g₀ and h₀: weigh the portion on the balance, then measure the height of the 1st specimen with a caliper after ejecting."]},
 a_dens:{fr:["Éprouvettes : celles faites dans la fiche « Confection des éprouvettes d'enrobé ».","m (à l'air) : balance, éprouvette sèche. Pesée dans l'eau et pesée après essuyage : balance hydrostatique, eau à 20 °C.","Écrire les masses dans l'ordre des colonnes du tableau."],ru:["Образцы: изготовленные в карточке «Изготовление образцов асфальтобетона».","m (на воздухе): весы, сухой образец. Взвешивание в воде и после обтирания: гидростатические весы, вода 20 °C.","Массы записывайте в порядке столбцов таблицы."],en:["Specimens: those made in the “Making asphalt specimens” sheet.","m (in air): balance, dry specimen. Weighing in water and after wiping: hydrostatic balance, water at 20 °C.","Enter the masses in the order of the table columns."]},
 a_wsat:{fr:["Mêmes éprouvettes que dans la fiche « Masse volumique apparente » : reprendre m, m₁, m₂ de cette fiche.","m₃ : après saturation sous vide (balance, éprouvette essuyée). m₄ : pesée dans l'eau après saturation."],ru:["Те же образцы, что в карточке «Средняя плотность»: m, m₁, m₂ возьмите оттуда.","m₃: после вакуумного насыщения (весы, образец обтерт). m₄: взвешивание в воде после насыщения."],en:["Same specimens as the “Bulk density” sheet: take m, m₁, m₂ from there.","m₃: after vacuum saturation (balance, wiped specimen). m₄: weighing in water after saturation."]},
 a_true:{fr:["Toutes les pesées : balance classe II, au 0,1 g.","g₁ : fiole vide (faite avant de commencer). g : fiole + mélange. g₃ : fiole + mélange + eau, après le vide. g₂ : fiole lavée + eau seule.","Échantillon : le mélange en vrac mis de côté au prélèvement (fiche « Prélèvement »)."],ru:["Все взвешивания: весы класса II, до 0,1 г.","g₁: пустая колба (до начала). g: колба + смесь. g₃: колба + смесь + вода, после вакуума. g₂: промытая колба + вода.","Проба: рыхлая смесь, отложенная при отборе (карточка «Отбор проб»)."],en:["All weighings: class II balance, to 0.1 g.","g₁: empty flask (before starting). g: flask + mix. g₃: flask + mix + water, after vacuum. g₂: washed flask + water only.","Sample: the loose mix set aside at sampling (“Sampling” sheet)."]},
 a_por:{fr:["Rien à mesurer : les valeurs viennent des fiches terminées.","ρm ← fiche « Masse volumique apparente » ; ρ ← fiche « Masse volumique réelle (pycnomètre) » ; qб ← fiche « Teneur en liant ».","Une case vide = la valeur est reprise automatiquement (affichée au-dessus)."],ru:["Измерять ничего не нужно: значения берутся из завершённых карточек.","ρm ← «Средняя плотность»; ρ ← «Истинная плотность (пикнометр)»; qб ← «Содержание вяжущего».","Пустая ячейка = значение берётся автоматически (показано выше)."],en:["Nothing to measure: values come from the finished sheets.","ρm ← “Bulk density”; ρ ← “True density (pycnometer)”; qб ← “Binder content”.","An empty cell = the value is taken automatically (shown above)."]},
 a_comp:{fr:["Éprouvettes faites dans « Confection des éprouvettes », conditionnées à chaque température.","P : effort de rupture lu sur le cadran/écran de la presse (kN), une valeur par éprouvette."],ru:["Образцы из карточки «Изготовление образцов», выдержанные при каждой температуре.","P: разрушающая нагрузка по шкале/экрану пресса (кН), по одному значению на образец."],en:["Specimens from “Making asphalt specimens”, conditioned at each temperature.","P: failure load read on the press dial/screen (kN), one value per specimen."]},
 a_split:{fr:["Éprouvettes de « Confection des éprouvettes », 1 h dans l'eau glacée.","P : effort de rupture lu sur la presse (N) ; h et d : pied à coulisse sur chaque éprouvette."],ru:["Образцы из «Изготовления образцов», 1 ч в ледяной воде.","P: разрушающая нагрузка по прессу (Н); h и d: штангенциркулем на каждом образце."],en:["Specimens from “Making asphalt specimens”, 1 h in ice water.","P: failure load read on the press (N); h and d: caliper on each specimen."]},
 a_bind:{fr:["Prise de mélange en vrac mise de côté au prélèvement.","Toutes les pesées : balance au 0,01 g (calcination) ; ce résultat alimente la fiche « Porosité »."],ru:["Проба рыхлой смеси, отложенная при отборе.","Взвешивания: весы с точностью 0,01 г (прокаливание); результат идёт в карточку «Пористость»."],en:["Loose-mix portion set aside at sampling.","Weighings: balance to 0.01 g (burn-off); this result feeds the “Porosity” sheet."]}
};
function srcCard(tid){var a=SRC[tid]&&SRC[tid][LANG];if(!a)return"";var h={fr:"Où prendre les valeurs",ru:"Где взять значения",en:"Where to get the values"}[LANG]||"";return'<div class="g-src"><p class="g-k">'+esc(h)+'</p><ul>'+a.map(function(x){return'<li>'+esc(x)+'</li>'}).join("")+'</ul></div>'}
function resBag(s){var R={};if(!s||!s.st)return R;(s.tests||[]).forEach(function(id){var st=s.st[id],f=CALC[id],t=testById(id),T=t&&inpTable(t);if(!st||!f||!T||id==="a_por")return;try{var o=f(grid(st,T),paramsOf(st,id),{});if(o&&o.v)for(var k in o.v)if(isFinite(o.v[k]))R[k]=o.v[k]}catch(e){}});return R}
function preCard(s,tid){if(tid!=="a_por")return"";var R=resBag(s),a=[["ρm",R.rm],["ρ",R.rho],["qб",R.qb]].map(function(x){return x[0]+" = "+(isFinite(x[1])?fmt(x[1],x[0]==="qб"?2:3):"—")});return'<p class="hint g-pre">'+esc(a.join("  ·  "))+'</p>'}
function inpTable(t){var e=t.ex&&t.ex.inp;if(!e)return null;var rows=e.r.map(function(r){return r.c||r});
 var kv=e.h.length===2&&rows.every(function(r){return!isFinite(num(r[0]))});
 return{h:e.h,rows:rows,kv:kv}}
function keyOf(h){return String(h).split(",")[0].trim()}
function grid(st,T){var g=function(r,c){return T.kv?num(st.v[r+"_1"]):c===0&&!isFinite(num(st.v[r+"_0"]))?num(T.rows[r][0]):num(st.v[r+"_"+c])};
 g.R=T.rows.length;g.C=T.h.length;g.lab=function(r){return T.rows[r][0]};g.s=function(r,c){return dot(st.v[r+"_"+c])};return g}
function cell(st,T,r,c){var ph=T.rows[r][c];return'<input class="num" inputmode="decimal" data-v="'+r+'_'+c+'" value="'+esc(st.v[r+"_"+c]||"")+'" placeholder="'+esc(ph)+'" aria-label="'+esc(T.h[c]+" "+T.rows[r][0])+'">'}
function fullTable(st,T){var editable=function(c){return T.kv?c===1:c>0};
 return'<div class="tbl"><table><thead><tr>'+T.h.map(function(c,i){return'<th'+(i?' class="n"':'')+'>'+esc(c)+'</th>'}).join("")+'</tr></thead><tbody>'+
  T.rows.map(function(r,ri){return'<tr>'+r.map(function(v,ci){return editable(ci)?'<td>'+cell(st,T,ri,ci)+'</td>':'<td>'+esc(v)+'</td>'}).join("")+'</tr>'}).join("")+'</tbody></table></div><p class="hint">'+esc(L().ex)+': '+esc(T.rows.map(function(r){return r.slice(1).join(" / ")}).join(" · "))+'</p>'}
function stepInputs(st,T,txt){if(!T)return"";var chips=[],re=/`([^`]+)`/g,m;while((m=re.exec(txt)))chips.push(m[1]);if(!chips.length)return"";var l=L(),h="";
 chips.forEach(function(ch){
  if(T.kv){T.rows.forEach(function(r,ri){if(String(r[0]).trim()===ch)h+='<label class="f">'+esc(ch)+cell(st,T,ri,1)+'</label>'})}
  else{var c=-1;T.h.forEach(function(x,i){if(i&&keyOf(x)===ch)c=i});if(c<0){T.rows.forEach(function(r,ri){if(String(r[0]).indexOf("("+ch+")")>=0)h+='<label class="f">'+esc(r[0])+cell(st,T,ri,1)+'</label>'});return}h+='<div class="g-in"><b>'+esc(T.h[c])+'</b><div class="fields">'+T.rows.map(function(r,ri){return/\(g₁\)/.test(String(r[0]))?"":'<label class="f">'+esc(isFinite(num(r[0]))?(/^[A-Za-zÀ-ÿА-Яа-я]{3,}/.test(T.h[0])?keyOf(T.h[0]):l.sample)+" "+r[0]:r[0])+cell(st,T,ri,c)+'</label>'}).join("")+'</div></div>'}});
 return h?'<div class="g-rec"><p class="g-k">'+esc(l.enter)+'</p>'+h+'</div>':""}
var DEPS={a_wsat:["a_dens"],a_grad:["a_bind"],a_por:["a_dens","a_true","a_bind"]};
var WS_MAP=[[1,1],[2,3],[3,2]];
function wsStale(s,st){var sd=s.st.a_dens,n=0;if(sd&&sd.v)WS_MAP.forEach(function(p){for(var r=0;r<6;r++){var src=sd.v[r+"_"+p[1]];if(src!=null&&src!==""&&st.v[r+"_"+p[0]]!==src)n++}});return n}
function vRun(s,tid){CURS=s;var l=L(),t=testById(tid);if(!t){ST.view={v:"home"};return vHome()}CURS=s;var st=tstate(s,tid);if(tid==="a_grad"&&(st.v["0_1"]==null||st.v["0_1"]==="")){var sb=s.st.a_bind;if(sb&&sb.v&&sb.v["0_2"]!=null&&sb.v["0_2"]!==""&&(!sb.p||!sb.p.opt||sb.p.opt==="calc"))st.v["0_1"]=sb.v["0_2"]}if(tid==="a_wsat"){var sd=s.st.a_dens;if(sd&&sd.v)[[1,1],[2,3],[3,2]].forEach(function(p){for(var r=0;r<6;r++){var src=sd.v[r+"_"+p[1]];if(src!=null&&src!==""&&(st.v[r+"_"+p[0]]==null||st.v[r+"_"+p[0]]===""))st.v[r+"_"+p[0]]=src}})}var A=steps(t),n=A.length;if(st.step>=n)st.step=n-1;var cur=A[st.step],T=inpTable(t),idx=idxOf(tid);var dep=s.kind==="test"&&DEPS[tid]?(function(a){return a.length?'<div class="card g-dep"><p class="hint">'+esc(qq("ex1"))+' '+a.map(function(d){return esc(testById(d).t)}).join(", ")+'</p><div class="g-row">'+a.map(function(d){return'<button class="b sm ghost" data-pt="'+esc(d)+'">'+esc(qq("ex2"))+': '+esc(testById(d).t)+'</button>'}).join("")+'</div></div>':""})(DEPS[tid].filter(function(d){return testById(d)})):"";var pre=tid==="a_wsat"&&(cur.k==="run"||cur.k==="meas")&&wsStale(s,st)?'<div class="g-row"><button class="b sm" id="g_upd">'+esc(qq("upd"))+'</button></div>':"";
 var h=(s.kind==="prog"?'<button class="lib-back" data-go2="'+s.id+'">← '+esc(l.prog)+'</button>':crumbs())+dep+
  '<div class="card g-head"><h2>'+esc(t.t)+'</h2><p class="lib-norm">'+esc(t.norm)+'</p><div class="g-prog"><i style="width:'+Math.round((st.step+1)/n*100)+'%"></i></div><p class="hint">'+esc(l.step)+' '+(st.step+1)+' '+esc(l.of)+' '+n+'</p>'+
  '<div class="g-row"><button class="b sm ghost" id="g_fig">'+esc(FIGON[tid]!==false?l.hideFig:l.showFig)+'</button>'+(cur.k!=="eq"&&FIGON[tid]!==false?'<button class="b sm ghost" id="g_full">'+esc(FIGFULL[tid]?l.stepFig:l.fullFig)+'</button>':'')+'<button class="b sm ghost" data-gm="'+tid+'">'+esc(l.method)+'</button></div></div>'+
  (FIGON[tid]!==false?'<div class="card lib-fig g-fig" id="g_figbox" role="button" tabindex="0" title="'+esc(l.zoom)+'">'+figStep(t,cur,st.step,A,idx)+'<p class="hint g-zh">⤢ '+esc(l.zoom)+'</p></div>':'');
 var body="";
 if(cur.k==="eq"){body=optPick(t,st)+'<h3>'+esc(l.eqH)+'</h3><p class="hint">'+esc(l.eqHint)+'</p><ul class="g-chk">'+(t.eq||[]).map(function(e,i){return'<li><label><input type="checkbox" data-chk="'+i+'"'+(st.chk[i]?" checked":"")+'> <span>'+(DorLib.mdf||DorLib.md)(e,LANG)+'</span></label></li>'}).join("")+'</ul>'+
   mineCard(s,t,tid)+'<div class="g-ww"><p><span class="g-k">'+esc(l.why)+':</span> '+DorLib.md(t.goal||"")+'</p><p><span class="g-k">'+esc(l.when)+':</span> '+DorLib.md(t.when||"")+'</p></div>'+
   (PARAMS[tid]?'<h3>'+esc(l.param)+'</h3><div class="fields">'+PARAMS[tid].map(function(p){return'<label class="f">'+esc(p[0]==="d"?p[1]:p[1])+'<input class="num" inputmode="decimal" data-p="'+p[0]+'" value="'+esc(st.p[p[0]]!=null?st.p[p[0]]:pdef(p).replace(".",LANG==="en"?".":","))+'"></label>'}).join("")+'</div>':'')}
 else if(cur.k==="prep"||cur.k==="run"){var ti=durations(cur.x);
  body='<p class="g-k">'+esc(cur.k==="prep"?l.prepH:l.runH)+'</p><div class="g-step">'+stepHtml(cur.x)+'</div>'+mineLine(s,tid,cur.x)+
   (ti.length?'<div class="g-row">'+ti.map(function(d){return'<button class="b g-tbtn" data-tm="'+d[0]+'">⏱ '+esc(l.timer)+' '+esc(d[1])+'</button>'}).join("")+'</div>':'')+stepInputs(st,T,cur.x)}
 else if(cur.k==="meas"){body='<h3>'+esc(l.measH)+'</h3><p class="hint">'+esc(l.measHint)+'</p>'+srcCard(tid)+preCard(s,tid)+fullTable(st,T)}
 else{var f=CALC[tid],out=null;if(f&&T){try{out=f(grid(st,T),paramsOf(st,tid),resBag(s))}catch(e){out=null}}
  body='<h3>'+esc(l.resH)+'</h3>'+(out?'<ul class="g-res">'+out.map(function(o){return'<li'+(o[2]?' class="b"':'')+'><span>'+esc(o[0]==="Ø"?({ru:"Среднее",fr:"Moyenne",en:"Mean"}[LANG]):o[0])+'</span><span>'+esc(o[1])+'</span></li>'}).join("")+'</ul>'+(out.some(function(o){return/(^|= )—$/.test(String(o[1]))})?'<p class="hint"><b>'+esc({ru:"Результата пока нет: заполните таблицу на шаге «Запись результатов» (все нужные взвешивания).",fr:"Pas encore de résultat : remplis d'abord le tableau de l'étape « Relevé des valeurs » (toutes les pesées demandées).",en:"No result yet: first fill the table in the “Recording the values” step (all the weighings asked)."}[LANG])+'</b></p>':''):'<p class="hint">'+esc(l.noCalc)+'</p>')+(s.kind==="prog"?checks(s,out):"")+
   (t.f?'<div class="g-f">'+t.f.map(function(x){return'<div class="lib-f">'+esc(x)+'</div>'}).join("")+'</div>':'')+
   (t.req?'<ul class="g-req">'+t.req.map(function(x){return'<li>'+DorLib.md(x)+'</li>'}).join("")+'</ul>':'')+
   (XFER[tid]&&T?'<div class="g-xf"><button class="b" id="g_xfer">'+esc(st.xf?l.transferred:l.transfer)+'</button><p class="hint">'+esc(l.transferD)+'</p></div>':'<p class="hint">'+esc(l.journalD)+'</p>')+
   '<p class="hint">'+esc(l.keepDraft)+'</p>'}
 var last=st.step===n-1,nxt=null;if(last&&s.kind==="prog"){var O=orderOf(s),k=O.indexOf(tid);for(var i=1;i<=O.length;i++){var c=O[(k+i)%O.length];if(!(s.st[c]&&s.st[c].done)&&c!==tid){nxt=c;break}}}
 h+='<div class="card g-body">'+pre+body+'</div><div class="g-nav">'+(st.step>0?'<button class="b ghost" id="g_prev">'+esc(l.prev)+'</button>':'<span></span>')+
  (last?(nxt?'<button class="b" id="g_fin" data-next="'+nxt+'">'+esc(l.next2)+' →</button>':'<button class="b" id="g_fin">'+esc(l.finish)+'</button>'):'<button class="b" id="g_next">'+esc(l.next)+'</button>')+'</div>'+(function(){var sk=st.skip||{},ks=Object.keys(sk).filter(function(k){return sk[k]&&+k!==st.step}),b='';if(!last)b+='<button class="b ghost sm" id="g_skip">⏭ '+esc(l.skip)+'</button>';if(s.kind==="prog"&&!st.done)b+='<button class="b ghost sm" id="g_later">⏳ '+esc(l.later)+'</button>';if(ks.length)b+='<button class="b ghost sm" id="g_bks">↩ '+esc(l.backSkip)+' ('+ks.length+')</button>';return(sk[st.step]?'<p class="hint">'+esc(l.skipped)+'</p>':'')+(b?'<div class="g-row g-later">'+b+'</div>':'')})();
 return h}
function paramsOf(st,tid){var p={opt:(st.p&&st.p.opt)||"calc"};(PARAMS[tid]||[]).forEach(function(x){p[x[0]]=st.p[x[0]]!=null?st.p[x[0]]:pdef(x)});return p}

/* ---------------- recipe ---------------- */
var BIT_DEF={"КЗтипА":5.0,"КЗтипБ":5.5,"МЗтипА":5.0,"МЗтипБ":5.5,"МЗтипВ":6.5,"МЗтипГ":7.0,"МЗтипД":8.0,"МЗтипБх":5.5,"МЗтипВх":6.5,"МЗтипГхДх":7.5,"КЗпористый":4.0,"КЗвысокопористый":3.0,"Высокопористый песчаный":3.5,"ЩМА10":6.5,"ЩМА15":6.2,"ЩМА20":6.0,"ПМА5":8.0,"ПМА10":7.0,"ПМА15":6.5};
function recState(){var A=window.DorApp,S=A&&A.S;if(!ST.rec){var mx=S&&S.mx;ST.rec={mx:mx?JSON.parse(JSON.stringify(mx)):null,bit:"",mode:"over",plant:"batch",batch:"2000",rate:"160",order:"500"}}
 if(!ST.rec.mx&&S)ST.rec.mx=JSON.parse(JSON.stringify(S.mx));return ST.rec}
function blendOf(mx,pct){return mx.sieves.map(function(_,j){return mx.fr.reduce(function(a,fr,i){var v=num(fr.pass[j]);return a+(isFinite(v)?pct[i]*v/100:0)},0)})}
function cost(mx,pct){var b=blendOf(mx,pct),c=0;mx.sieves.forEach(function(_,j){var lo=num(mx.min[j]),hi=num(mx.max[j]);if(!isFinite(lo)&&!isFinite(hi))return;if(!isFinite(lo))lo=0;if(!isFinite(hi))hi=100;var mid=(lo+hi)/2,w=Math.max(2,(hi-lo)/2),e=(b[j]-mid)/w;c+=e*e;if(b[j]<lo)c+=50*(lo-b[j])*(lo-b[j]);if(b[j]>hi)c+=50*(b[j]-hi)*(b[j]-hi)});return c}
function optimise(mx){var n=mx.fr.length,p=mx.fr.map(function(f){var v=num(f.pct);return isFinite(v)&&v>=0?v:0}),s=p.reduce(function(a,b){return a+b},0);
 if(s<=0)p=p.map(function(){return 100/n});else p=p.map(function(v){return v*100/s});
 var best=cost(mx,p);[10,5,2,1,0.5].forEach(function(d){var imp=true,guard=0;while(imp&&guard++<400){imp=false;for(var i=0;i<n;i++)for(var j=0;j<n;j++){if(i===j||p[i]<d)continue;p[i]-=d;p[j]+=d;var c=cost(mx,p);if(c<best-1e-9){best=c;imp=true}else{p[i]+=d;p[j]-=d}}}});
 return p.map(function(v){return Math.round(v*2)/2})}
function vRec(){var l=L(),R=recState(),mx=R.mx;if(!mx)return crumbs()+'<div class="card"><p class="hint">—</p></div>';
 var M=(window.DorApp&&DorApp.MIXES)||[];if(R.bit==="")R.bit=String(BIT_DEF[mx.id]!=null?BIT_DEF[mx.id]:5.5).replace(".",LANG==="en"?".":",");
 var pct=mx.fr.map(function(f){return num(f.pct)||0}),b=blendOf(mx,pct),bad=[];mx.sieves.forEach(function(s,j){var lo=num(mx.min[j]),hi=num(mx.max[j]);if((isFinite(lo)&&b[j]<lo-0.05)||(isFinite(hi)&&b[j]>hi+0.05))bad.push(s)});
 var sum=pct.reduce(function(a,c){return a+c},0),q=num(R.bit),bm=R.mode==="over"?q/(100+q)*100:q,minShare=(100-bm)/100;
 var batch=num(R.batch),rate=num(R.rate),order=num(R.order),plant=R.plant;
 var rows=mx.fr.map(function(f,i){var sh=pct[i]/Math.max(sum,1e-9)*minShare;return[f.name,pct[i],sh]});rows.push([l.bit,null,bm/100]);
 var h=crumbs()+'<div class="card"><h2>'+esc(l.rec)+'</h2><p class="hint" style="max-width:68ch">'+esc(l.recHint)+'</p><div class="fields">'+
  '<label class="f">'+esc(l.mixT)+'<select id="r_mix">'+M.map(function(m){return'<option value="'+esc(m.id)+'"'+(m.id===mx.id?" selected":"")+'>'+esc(m.title)+' — '+esc(m.norm)+'</option>'}).join("")+'</select></label></div></div>';
 h+='<div class="card"><div class="tbl mxt"><table><thead><tr><th>'+esc(l.fracName)+'</th><th class="n">'+esc(l.share)+'</th>'+mx.sieves.map(function(s){return'<th class="n">'+s+'</th>'}).join("")+'</tr></thead><tbody>'+
  mx.fr.map(function(f,i){return'<tr><td>'+esc(f.name)+'</td><td><input class="num" inputmode="decimal" data-rp="'+i+'" value="'+esc(f.pct)+'"></td>'+f.pass.map(function(v,j){return'<td><input class="num" inputmode="decimal" data-rv="'+i+'_'+j+'" value="'+esc(v)+'"></td>'}).join("")+'</tr>'}).join("")+
  '<tr><td><b>Σ</b></td><td class="n res">'+fmt(sum,1)+'</td>'+b.map(function(x,j){var lo=num(mx.min[j]),hi=num(mx.max[j]),ok=!((isFinite(lo)&&x<lo-0.05)||(isFinite(hi)&&x>hi+0.05));return'<td class="n res" style="color:'+(ok?"var(--ok)":"var(--bad)")+'">'+fmt(x,1)+'</td>'}).join("")+'</tr>'+
  '<tr><td class="hint">min–max</td><td></td>'+mx.sieves.map(function(_,j){return'<td class="n hint">'+esc(mx.min[j])+'–'+esc(mx.max[j])+'</td>'}).join("")+'</tr></tbody></table></div>'+
  '<div class="g-row" style="margin-top:10px"><button class="b" id="r_auto">'+esc(l.auto)+'</button><span class="pill '+(bad.length||Math.abs(sum-100)>0.05?"bad":"ok")+'">'+(bad.length?esc(l.curveBad)+" "+bad.join(", "):esc(l.curve))+'</span></div></div>';
 h+='<div class="card"><h3>'+esc(l.bit)+'</h3><div class="fields"><label class="f">'+esc(l.bit)+', %<input id="r_bit" class="num" inputmode="decimal" value="'+esc(R.bit)+'"></label>'+
  '<label class="f">'+esc(l.bitMode)+'<select id="r_mode"><option value="over"'+(R.mode==="over"?" selected":"")+'>'+esc(l.bitOver)+'</option><option value="mix"'+(R.mode==="mix"?" selected":"")+'>'+esc(l.bitMix)+'</option></select></label></div><p class="hint">'+esc(l.bitNote)+'</p></div>';
 h+='<div class="card"><h3>'+esc(l.plant)+'</h3><div class="fields"><label class="f">'+esc(l.plantT)+'<select id="r_plant"><option value="batch"'+(plant==="batch"?" selected":"")+'>'+esc(l.batchP)+'</option><option value="cont"'+(plant==="cont"?" selected":"")+'>'+esc(l.contP)+'</option></select></label>'+
  (plant==="batch"?'<label class="f">'+esc(l.batch)+'<input id="r_batch" class="num" inputmode="decimal" value="'+esc(R.batch)+'"></label>':'<label class="f">'+esc(l.rate)+'<input id="r_rate" class="num" inputmode="decimal" value="'+esc(R.rate)+'"></label>')+
  '<label class="f">'+esc(l.order)+'<input id="r_order" class="num" inputmode="decimal" value="'+esc(R.order)+'"></label></div></div>';
 var c2=plant==="batch"?l.perBatch:l.perHour,base=plant==="batch"?batch:rate,d2=plant==="batch"?0:2;
 h+='<div class="card"><h2>'+esc(l.recRes)+' · '+esc(mx.title)+'</h2><div class="tbl"><table><thead><tr><th>'+esc(l.mat)+'</th><th class="n">'+esc(l.share)+' ('+esc(l.bitMix)+')</th><th class="n">'+esc(c2)+'</th><th class="n">'+esc(l.perOrder)+'</th></tr></thead><tbody>'+
  rows.map(function(r){return'<tr><td>'+esc(r[0])+'</td><td class="n">'+fmt(r[2]*100,2)+'</td><td class="n res">'+fmt(r[2]*base,d2)+'</td><td class="n">'+fmt(r[2]*order,1)+'</td></tr>'}).join("")+
  '<tr style="font-weight:600"><td>'+esc(l.total)+'</td><td class="n">'+fmt(100,2)+'</td><td class="n">'+fmt(base,d2)+'</td><td class="n">'+fmt(order,1)+'</td></tr></tbody></table></div>'+
  '<div class="g-row" style="margin-top:10px"><button class="b" id="r_apply">'+esc(R.applied?l.applied:l.apply)+'</button></div></div>';
 return h}

/* ---------------- wiring ---------------- */
function wire(){var l=L(),v=ST.view;
 ROOT.querySelectorAll("[data-go]").forEach(function(b){b.onclick=function(){go({v:b.dataset.go})}});
 ROOT.querySelectorAll("[data-go2]").forEach(function(b){b.onclick=function(){go({v:"prog",s:b.dataset.go2})}});
 ROOT.querySelectorAll("[data-gm]").forEach(function(b){b.onclick=function(){DorLib.popup(b.dataset.gm,LANG,VK)}});
 var hp=$("g_help");if(hp)hp.onclick=function(){HELPON=!HELPON;try{localStorage.setItem("dorlab-help",HELPON?"on":"off")}catch(e){}draw()};
 ROOT.querySelectorAll("[data-res]").forEach(function(b){b.onclick=function(){var s=sess(b.dataset.res);if(!s)return;go(s.kind==="prog"?{v:"prog",s:s.id}:{v:"run",s:s.id,t:s.test})}});
 ROOT.querySelectorAll("[data-dels]").forEach(function(b){b.onclick=function(){if(b.dataset.armed){ST.list=ST.list.filter(function(s){return s.id!==b.dataset.dels});store();draw();return}b.dataset.armed=1;b.textContent=l.delQ}});
 var q=$("g_q");if(q)q.oninput=function(){ST.view.q=q.value;var pos=q.selectionStart;draw();var n=$("g_q");if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}}};
 ROOT.querySelectorAll("[data-pt]").forEach(function(a){a.onclick=function(e){e.preventDefault();var s=newSess("test",{test:a.dataset.pt});go({v:"run",s:s.id,t:a.dataset.pt})}});
 ROOT.querySelectorAll("[data-mat]").forEach(function(b){b.onclick=function(){var m=b.dataset.mat;if(!hasSel(m)&&Array.isArray(PROG[m])){var s=newSess("prog",{mat:m,tests:PROG[m].slice()});go({v:"prog",s:s.id})}else go({v:"mat",m:m,sel:hasSel(m)?selFix(m,v.m===m?v.sel:null):null})}});
 ROOT.querySelectorAll("[data-sel]").forEach(function(e){e.onchange=function(){v.sel[e.dataset.sel]=e.value;v.sel=selFix(v.m,v.sel);store();draw()}});
 ROOT.querySelectorAll("[data-purp]").forEach(function(b){b.onclick=function(){var m=v.m,p=b.dataset.purp,o={mat:m};if(p!=="all")o.purpose=p;if(SEL1[m]){o.sel=JSON.parse(JSON.stringify(selFix(m,v.sel)));o.tests=prog2(m,o.sel).filter(function(id){return!!testById(id)})}else if(ASPHM[m]){o.sel=JSON.parse(JSON.stringify(selFix(m,v.sel)));o.tests=progFor(m,p,o.sel).filter(function(id){return!!testById(id)})}else o.tests=PROG[m][p].slice();var s=newSess("prog",o);go({v:"prog",s:s.id})}});
 ROOT.querySelectorAll("[data-chg]").forEach(function(b){b.onclick=function(){var s=sess(b.dataset.chg);if(s)go({v:"mat",m:s.mat,sel:JSON.parse(JSON.stringify(s.sel))})}});
 ROOT.querySelectorAll("[data-run]").forEach(function(b){b.onclick=function(){go({v:"run",s:v.s,t:b.dataset.run})}});
 if(v.v==="run"){var s=sess(v.s),st=tstate(s,v.t),A=steps(testById(v.t));
  function touch(){s.at=Date.now();store()}
  ROOT.querySelectorAll("[data-chk]").forEach(function(c){c.onchange=function(){st.chk[c.dataset.chk]=c.checked;touch()}});
  ROOT.querySelectorAll("[data-v]").forEach(function(i){i.oninput=function(){st.v[i.dataset.v]=i.value;st.xf=false;touch()}});
  ROOT.querySelectorAll("[data-p]").forEach(function(i){i.oninput=function(){st.p[i.dataset.p]=i.value;st.xf=false;touch()}});ROOT.querySelectorAll("[data-rho]").forEach(function(i){i.onchange=function(){s.rho=i.value;touch();draw()}});
  ROOT.querySelectorAll("[data-tm]").forEach(function(b){b.onclick=function(){var t=testById(v.t);startTimer(+b.dataset.tm,t.t+" · "+l.step+" "+(st.step+1))}});
  var f=$("g_fig");if(f)f.onclick=function(){FIGON[v.t]=FIGON[v.t]===false;draw()};var gf=$("g_full");if(gf)gf.onclick=function(){FIGFULL[v.t]=!FIGFULL[v.t];draw()};
  var fb=$("g_figbox");if(fb){var zo=function(){var o=document.createElement("div");o.className="g-zoom";o.innerHTML='<button class="b sm" aria-label="×">✕</button><div class="g-zi">'+fb.querySelector("svg").outerHTML+'</div>';o.onclick=function(e){if(e.target===o||e.target.tagName==="BUTTON")o.remove()};document.body.appendChild(o)};fb.onclick=zo;fb.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();zo()}}}
  var pv=$("g_prev");if(pv)pv.onclick=function(){st.step=Math.max(0,st.step-1);touch();draw();ROOT.scrollIntoView()};
  var nx=$("g_next");if(nx)nx.onclick=function(){if(st.skip)delete st.skip[st.step];st.step=Math.min(A.length-1,st.step+1);touch();draw();ROOT.scrollIntoView()};
  ROOT.querySelectorAll("[data-opt]").forEach(function(b){b.onclick=function(){if(b.dataset.opt===st.p.opt)return;if(Object.keys(st.v||{}).length&&!confirm(qq("opt")))return;st.p.opt=b.dataset.opt;st.step=0;st.v={};touch();draw()}});
  var sp=$("g_skip");if(sp)sp.onclick=function(){st.skip=st.skip||{};st.skip[st.step]=1;st.step=Math.min(A.length-1,st.step+1);touch();draw();ROOT.scrollIntoView()};
  var lt=$("g_later");if(lt)lt.onclick=function(){var k=s.tests.indexOf(v.t);if(k>=0){s.tests.splice(k,1);s.tests.push(v.t)}touch();var n2=null,O=orderOf(s);for(var i=0;i<O.length;i++){var c=O[i];if(c!==v.t&&!(s.st[c]&&s.st[c].done)){n2=c;break}}go(n2?{v:"run",s:s.id,t:n2}:{v:"prog",s:s.id})};
  var bk=$("g_bks");if(bk)bk.onclick=function(){var sk=st.skip||{},ks=Object.keys(sk).filter(function(k){return sk[k]&&+k!==st.step}).map(Number).sort(function(a,b){return a-b});if(ks.length){st.step=ks[0];touch();draw();ROOT.scrollIntoView()}};
  var fi=$("g_fin");if(fi)fi.onclick=function(){var sk=st.skip||{},Tf=inpTable(testById(v.t));if((Object.keys(sk).some(function(k){return sk[k]})||(Tf&&!Object.keys(st.v||{}).some(function(k){return st.v[k]!=null&&st.v[k]!==""})))&&!confirm(qq("fin")))return;st.done=true;touch();if(fi.dataset.next)go({v:"run",s:s.id,t:fi.dataset.next});else go(s.kind==="prog"?{v:"prog",s:s.id}:{v:"home"})};
  var ub=$("g_upd");if(ub)ub.onclick=function(){var sd=s.st.a_dens;if(!sd||!sd.v)return;WS_MAP.forEach(function(p){for(var r=0;r<6;r++){var src=sd.v[r+"_"+p[1]];if(src!=null&&src!==""&&st.v[r+"_"+p[0]]!==src)st.v[r+"_"+p[0]]=src}});touch();draw()};
  var xf=$("g_xfer");if(xf)xf.onclick=function(){var A2=window.DorApp,x=XFER[v.t],T=inpTable(testById(v.t));if(!A2||!x||!T)return;if(!confirm(qq("xfer")))return;x[1](A2.S,grid(st,T),paramsOf(st,v.t));st.xf=true;touch();A2.save();A2.go(x[0])}}
 if(v.v==="rec"){var R=recState(),A3=window.DorApp;
  function rr(){store();draw()}
  var mxs=$("r_mix");if(mxs)mxs.onchange=function(){if(A3&&A3.preset){R.mx=A3.preset(mxs.value);R.bit="";R.applied=false;rr()}};
  ROOT.querySelectorAll("[data-rp]").forEach(function(i){i.onchange=function(){R.mx.fr[+i.dataset.rp].pct=dot(i.value);R.applied=false;rr()}});
  ROOT.querySelectorAll("[data-rv]").forEach(function(i){i.onchange=function(){var a=i.dataset.rv.split("_");R.mx.fr[+a[0]].pass[+a[1]]=dot(i.value);R.applied=false;rr()}});
  var au=$("r_auto");if(au)au.onclick=function(){var p=optimise(R.mx);R.mx.fr.forEach(function(f,i){f.pct=String(p[i])});R.applied=false;rr()};
  [["r_bit","bit"],["r_batch","batch"],["r_rate","rate"],["r_order","order"]].forEach(function(x){var e=$(x[0]);if(e)e.onchange=function(){R[x[1]]=e.value;rr()}});
  [["r_mode","mode"],["r_plant","plant"]].forEach(function(x){var e=$(x[0]);if(e)e.onchange=function(){R[x[1]]=e.value;rr()}});
  var ap=$("r_apply");if(ap)ap.onclick=function(){if(!A3)return;A3.S.mx=JSON.parse(JSON.stringify(R.mx));R.applied=true;store();A3.save();A3.go("mx")}}}

/* ---------------- css ---------------- */
var CSS=".g-fig{cursor:zoom-in}.g-fig .lsvg{min-width:0!important;width:100%}.g-fig{overflow:hidden!important}.g-zh{margin:6px 0 0;text-align:center}.g-zoom{position:fixed;inset:0;z-index:999;background:rgba(0,0,0,.82);display:flex;flex-direction:column;align-items:flex-end;justify-content:center;padding:10px;gap:8px}.g-zi{flex:0 1 auto;max-height:90%;width:100%;overflow:auto;background:#fff;border-radius:8px;-webkit-overflow-scrolling:touch}.g-zi .lsvg{min-width:900px;width:100%;height:auto}"+
".g-wrap{display:grid;gap:16px}.g-start{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:12px}"+
".g-big{display:grid;gap:4px;text-align:left;padding:16px;border-radius:12px;border:1px solid var(--line);background:var(--sheet,transparent);color:var(--ink);cursor:pointer;font:inherit}.g-big b{font:600 17px var(--display)}.g-big span{color:var(--muted);font-size:14px}.g-big:hover,.g-big:focus-visible{border-color:var(--accent)}"+
".g-ic{font-size:22px;color:var(--accent)!important}.g-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.b.ghost{background:none;border:1px solid var(--line);color:var(--ink)}"+
".g-drafts{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:8px}.g-drafts li{display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap;padding:10px 0;border-top:1px solid var(--line)}.g-drafts li div{display:grid}"+
".g-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.g-chip{padding:10px 14px;border-radius:10px;border:1px solid var(--line);background:none;color:var(--ink);font:inherit;cursor:pointer;text-align:left}.g-chip[aria-pressed=true],.g-chip:hover{border-color:var(--accent);color:var(--accent)}"+
".g-prog{height:8px;border-radius:4px;background:var(--line);overflow:hidden;margin-top:10px}.g-prog i{display:block;height:100%;background:var(--accent)}"+
".g-plist{list-style:none;margin:0;padding:0;display:grid;gap:12px}.g-plist li{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:start}.g-plist li.done{opacity:.75}.g-plist li.done .g-pn{background:var(--ok);color:#fff;border-color:var(--ok)}"+
".g-pn{width:32px;height:32px;border-radius:50%;border:1px solid var(--accent);color:var(--accent);display:flex;align-items:center;justify-content:center;font:600 14px var(--display)}.g-pb p{margin:4px 0 0;max-width:70ch}"+
".g-tag{font-size:12px;padding:2px 8px;border-radius:10px;border:1px solid var(--line);white-space:nowrap}.g-tag.must{border-color:var(--accent);color:var(--accent)}"+
".g-k{color:var(--muted);font-size:13px;font-weight:600}.g-step{font-size:19px;line-height:1.5;margin:6px 0 12px;max-width:62ch}"+
".g-chk{list-style:none;margin:8px 0;padding:0;display:grid;gap:10px}.g-chk label{display:flex;gap:10px;align-items:flex-start;cursor:pointer;font-size:16px}.g-chk input{width:22px;height:22px;flex:none;margin-top:1px;accent-color:var(--accent)}"+
".g-ww{margin-top:12px;padding-top:10px;border-top:1px solid var(--line)}.g-ww p{margin:4px 0;max-width:70ch}"+
".g-rec{margin-top:10px;padding:12px;border:1px dashed var(--accent);border-radius:10px}.g-rec .g-in{margin-top:6px}.g-tbtn{margin:4px 0}"+
".g-res{list-style:none;margin:8px 0;padding:0;display:grid;gap:6px}.g-res li{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid var(--line);font-family:var(--mono);font-size:14px;flex-wrap:wrap}.g-res li.b{font-weight:700;color:var(--accent)}"+
".g-desc{margin:8px 0 0}.g-lim li span:last-child{font-weight:600}.g-chk2{list-style:none;margin:8px 0;padding:0;display:grid;gap:6px}.g-chk2 li{display:grid;grid-template-columns:1fr auto auto auto;gap:4px 12px;align-items:center;padding:8px 10px;border-radius:8px;border:1px solid var(--line);font-size:14px}.g-chk2 li span:nth-child(2){font-family:var(--mono);font-weight:700}.g-chk2 li span:nth-child(3){color:var(--muted);font-family:var(--mono)}.g-chk2 li.ok{border-color:var(--ok)}.g-chk2 li.ok b{color:var(--ok)}.g-chk2 li.bad{border-color:var(--bad)}.g-chk2 li.bad b{color:var(--bad)}@media (max-width:560px){.g-chk2 li{grid-template-columns:1fr auto}}"+
".g-f{margin:10px 0}.g-req{margin:8px 0;padding-left:18px;color:var(--muted)}.g-xf{margin-top:12px}"+
"body.g-tm{padding-bottom:var(--g-tmh,110px)}body.g-tm .g-nav{bottom:var(--g-tmh,110px)}.g-nav{position:sticky;bottom:0;display:flex;justify-content:space-between;gap:10px;padding:10px 0;background:var(--bg);z-index:5}.g-nav .b{min-height:46px;padding:0 18px;font-size:16px}"+
".g-timer{position:fixed;left:12px;right:12px;bottom:12px;z-index:900;display:flex;gap:12px;align-items:center;justify-content:space-between;padding:12px 14px;border-radius:12px;background:var(--ink);color:var(--bg);box-shadow:0 8px 30px rgba(0,0,0,.35);max-width:560px;margin:0 auto}"+
".g-timer div{display:grid}.g-timer b{font:700 22px var(--mono)}.g-timer span{font-size:13px;opacity:.85}.g-timer small{font-size:12px;opacity:.7}.g-timer.ring{background:var(--bad);color:#fff;animation:gpulse 1s steps(2) infinite}"+
"@keyframes gpulse{50%{background:#7a1010}}@media (prefers-reduced-motion:reduce){.g-timer.ring{animation:none}}"+
".g-bub{position:absolute;z-index:950;background:var(--ink);color:var(--bg);padding:10px 12px;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.35);font-size:14px}.g-bub p{margin:4px 0 8px}.g-bub b{font-size:13px}.g-bub .g-bub-b{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.g-bub .link{color:inherit;opacity:.75;background:none;border:0;text-decoration:underline;cursor:pointer;font:inherit;font-size:12px}"+
".g-mine{margin:12px 0;padding:12px;border:1px solid var(--accent);border-radius:10px}.g-mine table{width:100%;font-size:14px;border-collapse:collapse}.g-mine td{padding:5px 0;border-bottom:1px solid var(--line)}.g-mine td.n{text-align:right;font-family:var(--mono);font-weight:600}.g-mine input{width:90px}.g-mineline{margin:6px 0 10px;padding:8px 10px;border-left:3px solid var(--accent);background:var(--soft);font-weight:600}";
/* ---------------- glossary: tap a symbol to learn what it is, how to get it, where to take it ---------------- */
var GH={fr:["C'est quoi","Comment l'obtenir, pas à pas","Où le prendre","Exemple avec des chiffres","Fermer"],ru:["Что это","Как получить, шаг за шагом","Где взять","Пример с цифрами","Закрыть"],en:["What it is","How to get it, step by step","Where to take it","Example with numbers","Close"]};
var GL={
 rho_m:{a:["ρm"],fr:["ρm — masse volumique apparente de l'éprouvette","C'est le poids de 1 cm³ de ton éprouvette, avec ses petits vides d'air compris. Plus l'enrobé est bien compacté, plus le chiffre est grand (environ 2,3 à 2,4 g/cm³).","1) Pèse l'éprouvette sèche à l'air : m. 2) Plonge-la 30 min dans l'eau à 20 °C, puis pèse-la DANS l'eau (dans le panier de la balance) : m₂. 3) Sors-la, essuie-la avec un chiffon humide (10 s maximum) et pèse-la à l'air : m₁. 4) ρm = m · ρw / (m₁ − m₂). Fais-le pour 3 éprouvettes, prends la moyenne.","Fiche « Masse volumique apparente » : saisis m, m₂, m₁ dans le tableau, l'app calcule seule. Matériel : balance hydrostatique, bac d'eau à 20 °C.","m = 1198,0 g ; m₂ = 691,5 g ; m₁ = 1199,0 g → ρm = 1198,0 × 0,9982 / (1199,0 − 691,5) = 2,356 g/cm³."],
  ru:["ρm — средняя плотность образца","Это масса 1 см³ вашего образца вместе с мелкими воздушными порами. Чем лучше уплотнена смесь, тем число больше (примерно 2,3–2,4 г/см³).","1) Взвесьте сухой образец на воздухе: m. 2) Выдержите 30 мин в воде при 20 °C и взвесьте В ВОДЕ (в корзинке весов): m₂. 3) Достаньте, оботрите влажной тканью (не более 10 с) и взвесьте на воздухе: m₁. 4) ρm = m · ρw / (m₁ − m₂). Сделайте для 3 образцов, возьмите среднее.","Карточка «Средняя плотность»: введите m, m₂, m₁ в таблицу — приложение посчитает само. Нужны гидростатические весы и ванна с водой 20 °C.","m = 1198,0 г; m₂ = 691,5 г; m₁ = 1199,0 г → ρm = 1198,0 × 0,9982 / (1199,0 − 691,5) = 2,356 г/см³."],
  en:["ρm — bulk density of the specimen","The weight of 1 cm³ of your specimen, tiny air voids included. The better the compaction, the larger the number (about 2.3–2.4 g/cm³).","1) Weigh the dry specimen in air: m. 2) Soak it 30 min in water at 20 °C and weigh it IN the water (in the balance basket): m₂. 3) Take it out, wipe with a damp cloth (10 s max) and weigh in air: m₁. 4) ρm = m · ρw / (m₁ − m₂). Do 3 specimens and average.","“Bulk density” sheet: type m, m₂, m₁ in the table and the app calculates. You need a hydrostatic balance and a water tank at 20 °C.","m = 1198.0 g; m₂ = 691.5 g; m₁ = 1199.0 g → ρm = 1198.0 × 0.9982 / (1199.0 − 691.5) = 2.356 g/cm³."]},
 rho:{a:["ρ"],fr:["ρ — masse volumique réelle du mélange","C'est le poids de 1 cm³ de mélange SANS aucun vide d'air, comme si on l'avait écrasé en un bloc plein. Toujours un peu plus grand que ρm (environ 2,40 à 2,50).","On le mesure au pycnomètre (fiole) : 1) pèse la fiole vide : g₁. 2) mets le mélange émietté dedans (au moins 1500 g) et pèse : g. 3) remplis d'eau, fais le vide 15 min, complète, essuie et pèse : g₃. 4) vide et lave la fiole, remplis d'eau seule, pèse : g₂. 5) ρ = (g − g₁) · ρw / (g − g₁ + g₂ − g₃). Refais avec une 2e prise : si l'écart dépasse 0,020, fais 4 déterminations.","Fiche « Masse volumique réelle (pycnomètre) ». Matériel : fiole 2000–5000 cm³, pompe à vide (3,7 kPa), balance, eau distillée à 20 °C.","g₁ = 900,0 ; g = 2400,0 ; g₂ = 2896,4 ; g₃ = 3783,3 → ρ = 1500,0 × 0,9982 / 613,1 = 2,442 g/cm³."],
  ru:["ρ — истинная плотность смеси","Это масса 1 см³ смеси БЕЗ воздушных пор, как если бы её раздавили в сплошной блок. Всегда немного больше ρm (примерно 2,40–2,50).","Измеряют пикнометром (колбой): 1) взвесьте пустую колбу: g₁. 2) насыпьте рассыпанную смесь (не менее 1500 г) и взвесьте: g. 3) залейте водой, 15 мин вакуум, долейте, оботрите и взвесьте: g₃. 4) опорожните и вымойте колбу, наполните только водой, взвесьте: g₂. 5) ρ = (g − g₁) · ρw / (g − g₁ + g₂ − g₃). Повторите со 2-й навеской: если расхождение больше 0,020 — сделайте 4 определения.","Карточка «Истинная плотность (пикнометр)». Нужны колба 2000–5000 см³, вакуум-насос (3,7 кПа), весы, дистиллированная вода 20 °C.","g₁ = 900,0; g = 2400,0; g₂ = 2896,4; g₃ = 3783,3 → ρ = 1500,0 × 0,9982 / 613,1 = 2,442 г/см³."],
  en:["ρ — true density of the mix","The weight of 1 cm³ of mix with NO air voids, as if crushed into a solid block. Always slightly larger than ρm (about 2.40–2.50).","It is measured with a pycnometer (flask): 1) weigh the empty flask: g₁. 2) put in the loosened mix (at least 1500 g) and weigh: g. 3) fill with water, 15 min vacuum, top up, wipe and weigh: g₃. 4) empty and wash the flask, fill with water only, weigh: g₂. 5) ρ = (g − g₁) · ρw / (g − g₁ + g₂ − g₃). Repeat with a 2nd portion: if the difference exceeds 0.020, do 4 determinations.","“True density (pycnometer)” sheet. You need a 2000–5000 cm³ flask, a vacuum pump (3.7 kPa), a balance, distilled water at 20 °C.","g₁ = 900.0; g = 2400.0; g₂ = 2896.4; g₃ = 3783.3 → ρ = 1500.0 × 0.9982 / 613.1 = 2.442 g/cm³."]},
 rho_min:{a:["ρмин","ρм"],fr:["ρм — masse volumique réelle de la partie minérale","Le poids de 1 cm³ des cailloux + sable + filler seuls, sans bitume ni vide.","Méthode de la norme (section 9) : il faut la masse volumique de chaque matériau (cailloux, sable, filler) et leurs proportions. Si tu n'as pas ces fiches, l'app le déduit du pycnomètre : ρм = 100 / [(100 + qб)/ρ − qб/ρб]. C'est une valeur « effective » à faire confirmer par le chef de labo.","Calculé tout seul dans la fiche « Porosité ». Si tu connais ρм (section 9), saisis-le dans la dernière case.","ρ = 2,442 ; qб = 5,5 ; ρб = 1,00 → ρм = 100 / (105,5 / 2,442 − 5,5 / 1,00) = 2,652 g/cm³."],
  ru:["ρм — истинная плотность минеральной части","Масса 1 см³ щебня + песка + порошка без битума и без пор.","По норме (раздел 9): нужна плотность каждого материала и их доли. Если таких данных нет, приложение выводит значение из пикнометра: ρм = 100 / [(100 + qб)/ρ − qб/ρб]. Это «эффективное» значение — подтвердите у заведующего лабораторией.","Считается само в карточке «Пористость». Если знаете ρм (раздел 9) — введите в последней ячейке.","ρ = 2,442; qб = 5,5; ρб = 1,00 → ρм = 100 / (105,5 / 2,442 − 5,5 / 1,00) = 2,652 г/см³."],
  en:["ρм — true density of the mineral part","The weight of 1 cm³ of stones + sand + filler alone, without bitumen or voids.","Standard method (section 9): you need the density of each material and their proportions. Without those sheets the app derives it from the pycnometer: ρм = 100 / [(100 + qб)/ρ − qб/ρб]. It is an “effective” value — have the lab head confirm.","Calculated automatically in the “Porosity” sheet. If you know ρм (section 9), type it in the last cell.","ρ = 2.442; qб = 5.5; ρб = 1.00 → ρм = 100 / (105.5 / 2.442 − 5.5 / 1.00) = 2.652 g/cm³."]},
 rho_mm:{a:["ρmᵐⁱⁿ","ρmᵐ"],fr:["ρmᵐ — masse volumique de l'éprouvette sans le bitume","C'est ρm « rapportée à la partie minérale » : on enlève mentalement le bitume pour comparer avec ρм.","ρmᵐ = ρm / (1 + 0,01 · qб) — formule (5) de la norme.","Calculé tout seul dans la fiche « Porosité ».","ρm = 2,356 ; qб = 5,5 → 2,356 / (1 + 0,055) = 2,233 g/cm³."],
  ru:["ρmᵐ — плотность образца без битума","Это ρm, «приведённая к минеральной части»: мысленно убираем битум, чтобы сравнить с ρм.","ρmᵐ = ρm / (1 + 0,01 · qб) — формула (5) нормы.","Считается само в карточке «Пористость».","ρm = 2,356; qб = 5,5 → 2,356 / (1 + 0,055) = 2,233 г/см³."],
  en:["ρmᵐ — specimen density without the bitumen","It is ρm “brought back to the mineral part”: mentally remove the bitumen to compare with ρм.","ρmᵐ = ρm / (1 + 0.01 · qб) — formula (5) of the standard.","Calculated automatically in the “Porosity” sheet.","ρm = 2.356; qб = 5.5 → 2.356 / (1 + 0.055) = 2.233 g/cm³."]},
 rho_b:{a:["ρб"],fr:["ρб — masse volumique du bitume","Le poids de 1 cm³ de bitume : environ 1,00 g/cm³ (la norme prend 1,00 par convention).","Prends la valeur du certificat (passeport) du bitume ; si tu ne l'as pas, laisse 1,00.","Paramètre « ρб » dans la fiche « Porosité » (1,00 par défaut).","Bitume 70/100 : 1,00 à 1,03 g/cm³."],
  ru:["ρб — плотность битума","Масса 1 см³ битума: около 1,00 г/см³ (норма условно принимает 1,00).","Возьмите значение из паспорта битума; если его нет — оставьте 1,00.","Параметр «ρб» в карточке «Пористость» (по умолчанию 1,00).","Битум 70/100: 1,00–1,03 г/см³."],
  en:["ρб — density of the bitumen","The weight of 1 cm³ of bitumen: about 1.00 g/cm³ (the standard takes 1.00 by convention).","Take the value from the bitumen certificate; if you do not have it, leave 1.00.","“ρб” parameter in the “Porosity” sheet (1.00 by default).","Bitumen 70/100: 1.00–1.03 g/cm³."]},
 rho_w:{a:["ρw","ρв"],fr:["ρw — masse volumique de l'eau","Le poids de 1 cm³ d'eau. À 20 °C c'est 0,9982 g/cm³ (pas exactement 1). Sert à transformer les pesées d'eau en volume.","1) Mesure la température de l'eau avec un thermomètre. 2) À 20 °C garde 0,9982. 3) Autre température : tableau Б.1 de la norme (ex. 18 °C → 0,9986 ; 22 °C → 0,9978).","Paramètre « ρw » en haut de la fiche ; thermomètre dans le bac.","Eau à 20 °C → ρw = 0,9982."],
  ru:["ρw — плотность воды","Масса 1 см³ воды. При 20 °C это 0,9982 г/см³ (не ровно 1). Нужна, чтобы пересчитать взвешивания воды в объём.","1) Измерьте температуру воды термометром. 2) При 20 °C оставьте 0,9982. 3) Другая температура — таблица Б.1 нормы (напр. 18 °C → 0,9986; 22 °C → 0,9978).","Параметр «ρw» вверху карточки; термометр в ванне.","Вода 20 °C → ρw = 0,9982."],
  en:["ρw — density of water","The weight of 1 cm³ of water. At 20 °C it is 0.9982 g/cm³ (not exactly 1). It converts water weighings into volume.","1) Measure the water temperature with a thermometer. 2) At 20 °C keep 0.9982. 3) Other temperature: table Б.1 of the standard (e.g. 18 °C → 0.9986; 22 °C → 0.9978).","“ρw” parameter at the top of the sheet; thermometer in the tank.","Water at 20 °C → ρw = 0.9982."]},
 vres:{a:["Vост"],fr:["Vост — porosité résiduelle (air dans l'enrobé)","Le % du volume de l'enrobé occupé par de l'air. Trop peu : l'enrobé fluera/ressuera ; trop : l'eau entre et il vieillit vite. Enrobé dense : 2,5 à 5,0 %.","Formule (13) : Vост = (1 − ρm / ρ) · 100. Il te faut seulement ρm (fiche masse volumique apparente) et ρ (fiche pycnomètre).","Fiche « Porosité » : elle reprend toute seule ρm et ρ des essais déjà faits.","ρm = 2,356 ; ρ = 2,442 → (1 − 2,356/2,442) × 100 = 3,5 %."],
  ru:["Vост — остаточная пористость (воздух в смеси)","Доля объёма смеси, занятая воздухом. Мало — смесь будет «плыть»; много — вода проникает, быстро стареет. Плотный асфальтобетон: 2,5–5,0 %.","Формула (13): Vост = (1 − ρm / ρ) · 100. Нужны только ρm (карточка средней плотности) и ρ (карточка пикнометра).","Карточка «Пористость»: сама берёт ρm и ρ из уже выполненных испытаний.","ρm = 2,356; ρ = 2,442 → (1 − 2,356/2,442) × 100 = 3,5 %."],
  en:["Vост — residual porosity (air in the mix)","The % of the mix volume occupied by air. Too little: the mix will flow/bleed; too much: water gets in and it ages quickly. Dense mix: 2.5 to 5.0 %.","Formula (13): Vост = (1 − ρm / ρ) · 100. You only need ρm (bulk density sheet) and ρ (pycnometer sheet).","“Porosity” sheet: it takes ρm and ρ from the tests already done.","ρm = 2.356; ρ = 2.442 → (1 − 2.356/2.442) × 100 = 3.5 %."]},
 vmin:{a:["Vмин","ПМК"],fr:["Vмин — vides du squelette minéral (VMA)","Le % de volume entre les grains minéraux : il contient le bitume ET l'air. Il faut assez de place pour le bitume (enrobé dense : 19 % maximum).","Formule (12) : Vмин = (1 − ρmᵐ / ρм) · 100. D'abord ρmᵐ avec la formule (5), puis ρм (section 9, ou déduit du pycnomètre).","Fiche « Porosité » : calcul automatique.","ρmᵐ = 2,233 ; ρм = 2,652 → (1 − 2,233/2,652) × 100 = 15,8 %."],
  ru:["Vмин — пористость минерального остова (ПМК)","Доля объёма между минеральными зёрнами: там и битум, и воздух. Нужно достаточно места для битума (плотный: не более 19 %).","Формула (12): Vмин = (1 − ρmᵐ / ρм) · 100. Сначала ρmᵐ по формуле (5), затем ρм (раздел 9 или из пикнометра).","Карточка «Пористость»: автоматический расчёт.","ρmᵐ = 2,233; ρм = 2,652 → (1 − 2,233/2,652) × 100 = 15,8 %."],
  en:["Vмин — mineral skeleton voids (VMA)","The % of volume between the mineral grains: it holds the bitumen AND the air. There must be enough room for the bitumen (dense mix: 19 % maximum).","Formula (12): Vмин = (1 − ρmᵐ / ρм) · 100. First ρmᵐ with formula (5), then ρм (section 9, or derived from the pycnometer).","“Porosity” sheet: automatic calculation.","ρmᵐ = 2.233; ρм = 2.652 → (1 − 2.233/2.652) × 100 = 15.8 %."]},
 qb:{a:["qб","q′б"],fr:["qб — teneur en bitume (en sus de 100 % de minéral)","Combien de kg de bitume pour 100 kg de cailloux + sable + filler. Ex. 5,5 = 5,5 kg de bitume pour 100 kg de minéral. Attention : ce n'est PAS le % du mélange total (Бсм).","Fiche « Teneur en liant » (calcination ou extraction) ou la recette : qб = 100 × bitume / minéral. Si on te donne le % du mélange total q : qб = q · 100 / (100 − q).","Fiche « Teneur en liant » ; l'app le reprend automatiquement dans « Porosité ».","Bitume 5,2 % du mélange → qб = 5,2 · 100 / 94,8 = 5,5."],
  ru:["qб — содержание битума (сверх 100 % минеральной части)","Сколько кг битума на 100 кг щебня + песка + порошка. Напр. 5,5 = 5,5 кг битума на 100 кг минеральной части. Внимание: это НЕ % от всей смеси (Бсм).","Карточка «Содержание вяжущего» (прокаливание или экстракция) или рецепт: qб = 100 × битум / минеральная часть. Если дан % от всей смеси q: qб = q · 100 / (100 − q).","Карточка «Содержание вяжущего»; приложение само берёт значение в «Пористость».","Битум 5,2 % от смеси → qб = 5,2 · 100 / 94,8 = 5,5."],
  en:["qб — bitumen content (in excess of 100 % mineral)","How many kg of bitumen per 100 kg of stones + sand + filler. E.g. 5.5 = 5.5 kg of bitumen per 100 kg of mineral. Careful: this is NOT the % of the total mix (Бсм).","“Binder content” sheet (burn-off or extraction) or the recipe: qб = 100 × bitumen / mineral. If you are given the % of the total mix q: qб = q · 100 / (100 − q).","“Binder content” sheet; the app picks it up automatically in “Porosity”.","Bitumen 5.2 % of the mix → qб = 5.2 · 100 / 94.8 = 5.5."]},
 force:{a:["F","p"],fr:["F, p, A — effort, pression, section","A = surface du disque de l'éprouvette ; p = pression à donner (40 MPa = 40 N par mm²) ; F = effort total que la presse doit afficher.","1) A = π · d² / 4 (d en mm → A en mm²). 2) F = p · A. 3) Divise par 1000 pour avoir des kN ; 1 tf = 9,807 kN si ta presse est en tonnes-force.","Le tableau de la fiche « Confection des éprouvettes » calcule A et F tout seul. Tu règles ensuite le cadran de la presse.","d = 71,4 mm → A = 4004 mm² ; F = 40 × 4004 = 160 157 N = 160,2 kN = 16,3 tf."],
  ru:["F, p, A — усилие, давление, площадь","A — площадь круга образца; p — давление (40 МПа = 40 Н на мм²); F — полное усилие, которое должен показать пресс.","1) A = π · d² / 4 (d в мм → A в мм²). 2) F = p · A. 3) Разделите на 1000 — получите кН; 1 тс = 9,807 кН, если пресс в тоннах-силы.","Таблица карточки «Изготовление образцов» сама считает A и F. Затем выставьте шкалу пресса.","d = 71,4 мм → A = 4004 мм²; F = 40 × 4004 = 160 157 Н = 160,2 кН = 16,3 тс."],
  en:["F, p, A — load, pressure, area","A = area of the specimen disc; p = pressure to apply (40 MPa = 40 N per mm²); F = total load the press must show.","1) A = π · d² / 4 (d in mm → A in mm²). 2) F = p · A. 3) Divide by 1000 for kN; 1 tf = 9.807 kN if your press reads in tonnes-force.","The table in the “Making asphalt specimens” sheet calculates A and F. Then set the press dial.","d = 71.4 mm → A = 4004 mm²; F = 40 × 4004 = 160 157 N = 160.2 kN = 16.3 tf."]},
 g0:{a:["g₀","h₀"],fr:["g₀ et h₀ — 1er essai de moulage","g₀ = masse de mélange versée dans le moule pour la 1re éprouvette ; h₀ = hauteur réelle de cette éprouvette après pressage.","La hauteur doit être égale au diamètre (± 1,0 / 1,5 / 2,0 mm). Sinon la masse corrigée est g = g₀ · d / h₀ (formule 2) : utilise-la pour les éprouvettes suivantes.","g₀ : balance. h₀ : pied à coulisse, après démoulage.","g₀ = 674,7 g ; h₀ = 73,1 mm ; d = 71,4 mm → g = 674,7 × 71,4 / 73,1 = 659,0 g."],
  ru:["g₀ и h₀ — первый пробный образец","g₀ — масса смеси, засыпанная в форму для 1-го образца; h₀ — реальная высота образца после прессования.","Высота должна равняться диаметру (± 1,0 / 1,5 / 2,0 мм). Иначе скорректированная масса g = g₀ · d / h₀ (формула 2) — берите её для следующих образцов.","g₀ — весы. h₀ — штангенциркуль после распалубки.","g₀ = 674,7 г; h₀ = 73,1 мм; d = 71,4 мм → g = 674,7 × 71,4 / 73,1 = 659,0 г."],
  en:["g₀ and h₀ — first trial specimen","g₀ = mass of mix poured into the mould for the 1st specimen; h₀ = actual height of that specimen after pressing.","The height must equal the diameter (± 1.0 / 1.5 / 2.0 mm). Otherwise the corrected mass is g = g₀ · d / h₀ (formula 2): use it for the next specimens.","g₀: balance. h₀: caliper, after ejecting.","g₀ = 674.7 g; h₀ = 73.1 mm; d = 71.4 mm → g = 674.7 × 71.4 / 73.1 = 659.0 g."]},
 kw:{a:["Kвд","Kw.дл","Kw"],fr:["Kw — coefficient de résistance à l'eau","Le rapport entre la résistance après l'eau et la résistance à sec. 0,90 veut dire qu'on a perdu 10 % de résistance à cause de l'eau. Plus il est proche de 1, mieux c'est.","Kw = Rw / R20 (après saturation sous vide) ; Kw.дл = R15 / R20 (après 15 jours dans l'eau). Il faut donc d'abord les trois groupes d'éprouvettes écrasés.","Fiches « Résistance à l'eau » et « Résistance à l'eau à long terme » : calcul automatique.","Rw = 3,0 MPa ; R20 = 3,4 MPa → Kw = 3,0 / 3,4 = 0,88."],
  ru:["Kw — коэффициент водостойкости","Отношение прочности после воды к прочности сухого образца. 0,90 — потеряли 10 % прочности из-за воды. Чем ближе к 1, тем лучше.","Kw = Rw / R20 (после вакуумного насыщения); Kw.дл = R15 / R20 (после 15 суток в воде). Сначала нужно испытать три группы образцов.","Карточки «Водостойкость» и «Длительная водостойкость»: автоматический расчёт.","Rw = 3,0 МПа; R20 = 3,4 МПа → Kw = 3,0 / 3,4 = 0,88."],
  en:["Kw — water-resistance coefficient","The ratio of strength after water to dry strength. 0.90 means 10 % of strength was lost to water. The closer to 1, the better.","Kw = Rw / R20 (after vacuum saturation); Kw.дл = R15 / R20 (after 15 days in water). So the three groups of specimens must be crushed first.","“Water resistance” and “Long-term water resistance” sheets: automatic calculation.","Rw = 3.0 MPa; R20 = 3.4 MPa → Kw = 3.0 / 3.4 = 0.88."]},
 rr:{a:["R20","R50","R15","Rw","R0","Rp","Rс"],fr:["R — résistance (à la compression, au fendage…)","La force qu'il faut pour casser l'éprouvette, rapportée à sa surface. R20 = à 20 °C, R50 = à 50 °C, R0 = à 0 °C, Rw = après eau sous vide, R15 = après 15 jours d'eau, Rp = au fendage.","1) Place l'éprouvette sur la presse, charge jusqu'à la rupture. 2) Lis l'effort maximal P. 3) R = P / A (P en N, A = π·d²/4 en mm² → R en MPa). L'app le fait quand tu saisis P.","Presse : cadran ou écran (kN, kgf ou tf — l'app aide pour la conversion).","P = 18,0 kN = 18 000 N ; A = 4004 mm² → R = 18 000 / 4004 = 4,5 MPa."],
  ru:["R — прочность (на сжатие, раскалывание…)","Сила, нужная для разрушения образца, делённая на его площадь. R20 — при 20 °C, R50 — при 50 °C, R0 — при 0 °C, Rw — после воды под вакуумом, R15 — после 15 суток в воде, Rp — при раскалывании.","1) Поставьте образец в пресс, нагружайте до разрушения. 2) Считайте максимальное усилие P. 3) R = P / A (P в Н, A = π·d²/4 в мм² → R в МПа). Приложение считает само при вводе P.","Пресс: шкала или экран (кН, кгс или тс — приложение поможет с переводом).","P = 18,0 кН = 18 000 Н; A = 4004 мм² → R = 18 000 / 4004 = 4,5 МПа."],
  en:["R — strength (compression, splitting…)","The force needed to break the specimen divided by its area. R20 = at 20 °C, R50 = at 50 °C, R0 = at 0 °C, Rw = after vacuum water, R15 = after 15 days in water, Rp = splitting.","1) Put the specimen in the press, load until it breaks. 2) Read the maximum load P. 3) R = P / A (P in N, A = π·d²/4 in mm² → R in MPa). The app does it when you type P.","Press: dial or screen (kN, kgf or tf — the app helps with conversion).","P = 18.0 kN = 18 000 N; A = 4004 mm² → R = 18 000 / 4004 = 4.5 MPa."]},
 wh:{a:["W","H"],fr:["W et H — absorption d'eau et gonflement","W = quelle part du volume se remplit d'eau (en %). H = de combien l'éprouvette gonfle (en %).","V = m₁ − m₂ (volume en cm³). W = (m₃ − m) / V · 100. H = ((m₃ − m₄) − V) / V · 100. Il faut m, m₁, m₂ (fiche masse volumique) puis m₃ (pesée à l'air après vide) et m₄ (pesée dans l'eau après vide).","Fiche « Absorption d'eau » : saisis m, m₁, m₂, m₃, m₄.","m = 1198,0 ; m₁ = 1199,0 ; m₂ = 691,5 ; m₃ = 1210,0 → V = 507,5 ; W = 12,0 / 507,5 · 100 = 2,4 %."],
  ru:["W и H — водонасыщение и набухание","W — какая часть объёма заполняется водой (%). H — насколько образец разбухает (%).","V = m₁ − m₂ (объём в см³). W = (m₃ − m) / V · 100. H = ((m₃ − m₄) − V) / V · 100. Нужны m, m₁, m₂ (карточка плотности), затем m₃ (на воздухе после вакуума) и m₄ (в воде после вакуума).","Карточка «Водонасыщение»: введите m, m₁, m₂, m₃, m₄.","m = 1198,0; m₁ = 1199,0; m₂ = 691,5; m₃ = 1210,0 → V = 507,5; W = 12,0 / 507,5 · 100 = 2,4 %."],
  en:["W and H — water absorption and swelling","W = what share of the volume fills with water (%). H = how much the specimen swells (%).","V = m₁ − m₂ (volume in cm³). W = (m₃ − m) / V · 100. H = ((m₃ − m₄) − V) / V · 100. You need m, m₁, m₂ (density sheet), then m₃ (in air after vacuum) and m₄ (in water after vacuum).","“Water absorption” sheet: enter m, m₁, m₂, m₃, m₄.","m = 1198.0; m₁ = 1199.0; m₂ = 691.5; m₃ = 1210.0 → V = 507.5; W = 12.0 / 507.5 · 100 = 2.4 %."]},
 dlt:{a:["Δ"],fr:["Δ — écart entre mesures","La différence entre la plus grande et la plus petite valeur. Elle montre si tes mesures se ressemblent. Si elle est trop grande, il faut refaire des mesures.","Δ = valeur max − valeur min. Pycnomètre ρ : Δ ≤ 0,020 (sinon 4 déterminations). Masse volumique ρm : Δ ≤ 0,030 (sinon 6 éprouvettes).","Calculé tout seul à l'écran « Résultat ».","ρ₁ = 2,442 ; ρ₂ = 2,450 → Δ = 0,008 ≤ 0,020 : OK."],
  ru:["Δ — расхождение между измерениями","Разница между наибольшим и наименьшим значением. Показывает, похожи ли ваши измерения. Если слишком большая — измерения надо повторить.","Δ = макс − мин. Пикнометр ρ: Δ ≤ 0,020 (иначе 4 определения). Плотность ρm: Δ ≤ 0,030 (иначе 6 образцов).","Считается само на экране «Результат».","ρ₁ = 2,442; ρ₂ = 2,450 → Δ = 0,008 ≤ 0,020: хорошо."],
  en:["Δ — difference between measurements","The difference between the largest and smallest value. It shows whether your measurements agree. If too large, repeat measurements.","Δ = max − min. Pycnometer ρ: Δ ≤ 0.020 (else 4 determinations). Density ρm: Δ ≤ 0.030 (else 6 specimens).","Calculated automatically on the “Result” screen.","ρ₁ = 2.442; ρ₂ = 2.450 → Δ = 0.008 ≤ 0.020: OK."]}
};
/* per-test meaning of the weighings */
var GLT={
 a_true:{g1:{a:["g₁"],fr:["g₁ — fiole vide","Le poids de la fiole propre et sèche, avant de mettre quoi que ce soit dedans.","Pose la fiole vide sur la balance et note la masse (au 0,1 g).","Balance classe II.","Ex. g₁ = 900,0 g."],ru:["g₁ — пустая колба","Масса чистой сухой колбы, пока в ней ничего нет.","Поставьте пустую колбу на весы и запишите массу (до 0,1 г).","Весы класса II.","Напр. g₁ = 900,0 г."],en:["g₁ — empty flask","The weight of the clean, dry flask with nothing in it.","Put the empty flask on the balance and note the mass (to 0.1 g).","Class II balance.","E.g. g₁ = 900.0 g."]},
  g:{a:["g"],fr:["g — fiole + mélange","Le poids de la fiole avec le mélange sec émietté dedans (au moins 1500 g de mélange).","Verse le mélange dans la fiole, pose-la sur la balance, note la masse. Le mélange pèse g − g₁.","Balance.","g = 2400,0 g → mélange = 2400,0 − 900,0 = 1500,0 g."],ru:["g — колба + смесь","Масса колбы с сухой рассыпанной смесью (не менее 1500 г смеси).","Засыпьте смесь в колбу, поставьте на весы, запишите массу. Масса смеси = g − g₁.","Весы.","g = 2400,0 г → смесь = 2400,0 − 900,0 = 1500,0 г."],en:["g — flask + mix","The weight of the flask with the loosened dry mix in it (at least 1500 g of mix).","Pour the mix into the flask, put it on the balance, note the mass. The mix weighs g − g₁.","Balance.","g = 2400.0 g → mix = 2400.0 − 900.0 = 1500.0 g."]},
  g2:{a:["g₂"],fr:["g₂ — fiole + eau seule","Le poids de la fiole remplie d'eau, sans mélange. Sert à savoir quel volume d'eau tient dans la fiole.","Après la mesure de g₃, vide et lave la fiole, remplis-la d'eau à 20 °C jusqu'au trait, essuie, pèse.","Balance, eau distillée à 20 °C.","g₂ = 2896,4 g."],ru:["g₂ — колба + только вода","Масса колбы, полностью заполненной водой, без смеси. Нужна, чтобы знать объём воды в колбе.","После g₃ опорожните и вымойте колбу, залейте водой 20 °C до метки, оботрите, взвесьте.","Весы, дистиллированная вода 20 °C.","g₂ = 2896,4 г."],en:["g₂ — flask + water only","The weight of the flask filled with water, no mix. It tells you how much water the flask holds.","After g₃, empty and wash the flask, fill with water at 20 °C to the mark, wipe, weigh.","Balance, distilled water at 20 °C.","g₂ = 2896.4 g."]},
  g3:{a:["g₃"],fr:["g₃ — fiole + mélange + eau","Le poids de la fiole avec le mélange ET l'eau (après le vide qui chasse les bulles d'air).","Verse l'eau, fais le vide 15 min, ajoute le mouillant, chasse les bulles, complète jusqu'au trait, amène à 20 °C, essuie au papier filtre, pèse.","Balance, pompe à vide.","g₃ = 3783,3 g. La différence g₂ − g₃ + (g − g₁) donne le volume du mélange."],ru:["g₃ — колба + смесь + вода","Масса колбы со смесью И водой (после вакуума, который убирает пузырьки воздуха).","Залейте воду, 15 мин вакуум, добавьте смачиватель, уберите пузырьки, долейте до метки, доведите до 20 °C, оботрите фильтровальной бумагой, взвесьте.","Весы, вакуум-насос.","g₃ = 3783,3 г."],en:["g₃ — flask + mix + water","The weight of the flask with mix AND water (after vacuum has removed the air bubbles).","Pour in water, 15 min vacuum, add wetting agent, remove bubbles, top up to the mark, bring to 20 °C, wipe with filter paper, weigh.","Balance, vacuum pump.","g₃ = 3783.3 g."]}},
 dens:{m:{a:["m"],fr:["m — masse à l'air","Le poids de l'éprouvette sèche, pesée dans l'air.","Pose l'éprouvette sèche sur la balance, note la masse (0,1 g). C'est la 1re pesée.","Balance.","m = 1198,0 g."],ru:["m — масса на воздухе","Масса сухого образца, взвешенного на воздухе.","Поставьте сухой образец на весы, запишите массу (0,1 г). Это 1-е взвешивание.","Весы.","m = 1198,0 г."],en:["m — mass in air","The weight of the dry specimen weighed in air.","Put the dry specimen on the balance, note the mass (0.1 g). This is the 1st weighing.","Balance.","m = 1198.0 g."]},
  m1:{a:["m₁"],fr:["m₁ — masse à l'air après l'eau","Le poids de l'éprouvette sortie de l'eau et essuyée, pesée dans l'air.","Sors l'éprouvette, essuie-la avec un chiffon humide (10 s maximum), pèse-la tout de suite à l'air.","Balance.","m₁ = 1199,0 g."],ru:["m₁ — масса на воздухе после воды","Масса образца, вынутого из воды и обтёртого, на воздухе.","Достаньте образец, оботрите влажной тканью (не более 10 с), сразу взвесьте на воздухе.","Весы.","m₁ = 1199,0 г."],en:["m₁ — mass in air after water","The weight of the specimen taken out of the water and wiped, weighed in air.","Take the specimen out, wipe with a damp cloth (10 s max), weigh in air right away.","Balance.","m₁ = 1199.0 g."]},
  m2:{a:["m₂"],fr:["m₂ — masse dans l'eau","Le poids de l'éprouvette quand elle est plongée dans l'eau (elle paraît plus légère).","Place l'éprouvette dans le panier de la balance hydrostatique, sous l'eau à 20 °C, sans bulle d'air, et lis la masse.","Balance hydrostatique, bac d'eau à 20 °C.","m₂ = 691,5 g."],ru:["m₂ — масса в воде","Масса образца, погружённого в воду (он кажется легче).","Положите образец в корзинку гидростатических весов под водой 20 °C, без пузырьков, и считайте массу.","Гидростатические весы, ванна 20 °C.","m₂ = 691,5 г."],en:["m₂ — mass in water","The weight of the specimen when immersed in water (it seems lighter).","Put the specimen in the hydrostatic balance basket under water at 20 °C, no air bubbles, and read the mass.","Hydrostatic balance, water tank at 20 °C.","m₂ = 691.5 g."]}},
 wsat:{m3:{a:["m₃"],fr:["m₃ — masse à l'air après le vide","Le poids à l'air de l'éprouvette après saturation sous vide, essuyée.","Après le vide, sors l'éprouvette, essuie-la au chiffon humide, pèse-la à l'air.","Balance.","m₃ = 1210,0 g (plus lourd que m car l'eau est entrée)."],ru:["m₃ — масса на воздухе после вакуума","Масса образца на воздухе после вакуумного насыщения, обтёртого.","После вакуума достаньте образец, оботрите влажной тканью, взвесьте на воздухе.","Весы.","m₃ = 1210,0 г (тяжелее m, так как вошла вода)."],en:["m₃ — mass in air after vacuum","The weight in air of the specimen after vacuum saturation, wiped.","After vacuum, take the specimen out, wipe with a damp cloth, weigh in air.","Balance.","m₃ = 1210.0 g (heavier than m because water got in)."]},
  m4:{a:["m₄"],fr:["m₄ — masse dans l'eau après le vide","Le poids de l'éprouvette dans l'eau, après saturation (sert au gonflement H).","Remets l'éprouvette dans le panier sous l'eau et lis la masse avant de l'essuyer.","Balance hydrostatique.","m₄ = 693,0 g."],ru:["m₄ — масса в воде после вакуума","Масса образца в воде после насыщения (нужна для набухания H).","Опустите образец в корзинку под воду и считайте массу до обтирания.","Гидростатические весы.","m₄ = 693,0 г."],en:["m₄ — mass in water after vacuum","The weight of the specimen in water after saturation (used for swelling H).","Put the specimen back in the basket under water and read the mass before wiping.","Hydrostatic balance.","m₄ = 693.0 g."]}}
};
GLT.a_dens=GLT.dens;GLT.a_wsat=GLT.wsat;GLT.a_swell=GLT.wsat;
function glEntries(tid){var e=[],k,o=GLT[tid];for(k in GL)e.push(GL[k]);if(o)for(k in o)e.push(o[k]);return e}
function glSymMap(tid){var m={},list=[];glEntries(tid).forEach(function(en){en.a.forEach(function(a){m[a]=en;list.push(a)})});list.sort(function(a,b){return b.length-a.length});return{m:m,list:list}}
function gEsc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}
function termify(){var v=ST.view,tid=v&&v.t;if(!ROOT||!tid)return;var sm=glSymMap(tid),t=testById(tid),fm=(t&&t.f)||[];
 var re=new RegExp("(?<![A-Za-zА-Яа-яЁё_₀-₉]|\\d\\s?)("+sm.list.map(gEsc).join("|")+")(?![A-Za-zА-Яа-яЁё0-9₀-₉ᵐⁱⁿ′])|\\((\\d{1,2})\\)","g");
 var skip={BUTTON:1,INPUT:1,TEXTAREA:1,SCRIPT:1,STYLE:1,SVG:1,svg:1,SELECT:1};
 ROOT.querySelectorAll(".g-step,.g-res,.g-f,.hint,.g-req,.g-body h3,.g-src li,.g-pre").forEach(function(box){var w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT,null),ns=[],n;while((n=w.nextNode())){var p=n.parentNode;if(p&&!skip[p.nodeName]&&!(p.closest&&p.closest(".g-term,svg,button,input")))ns.push(n)}
  ns.forEach(function(n){var s=n.nodeValue,last=0,frag=null,m;re.lastIndex=0;
   while((m=re.exec(s))){var key=m[1],num=m[2];
    if(num&&!fm.some(function(x){return x.indexOf("("+num+")")===0}))continue;
    if(key&&/^[Vqp]$/.test(key))continue;
    if(!frag)frag=document.createDocumentFragment();frag.appendChild(document.createTextNode(s.slice(last,m.index)));
    var b=document.createElement("button");b.type="button";b.className="g-term";b.textContent=m[0];b.setAttribute("data-gt",key||("#"+num));frag.appendChild(b);last=m.index+m[0].length}
   if(frag){frag.appendChild(document.createTextNode(s.slice(last)));n.parentNode.replaceChild(frag,n)}})});
 ROOT.querySelectorAll(".g-term").forEach(function(b){b.onclick=function(e){e.preventDefault();e.stopPropagation();glOpen(b.getAttribute("data-gt"),tid)}});
 /* chips like `g` rendered as <code> */
 ROOT.querySelectorAll(".g-step code,.g-step .chip,.g-step kbd").forEach(function(c){var tx=c.textContent.trim(),en=sm.m[tx];if(en&&!c.classList.contains("g-term")&&!c.querySelector(".g-term")){c.classList.add("g-term");c.setAttribute("data-gt",tx);c.onclick=function(e){e.preventDefault();glOpen(tx,tid)}}})}
function glOpen(key,tid){var h=GH[LANG]||GH.fr,li=LANG==="ru"?"ru":LANG==="en"?"en":"fr",sm=glSymMap(tid),en,body="";
 if(key.charAt(0)==="#"){var n=key.slice(1),t=testById(tid),f=((t&&t.f)||[]).filter(function(x){return x.indexOf("("+n+")")===0})[0]||"";
  var syms=[];Object.keys(sm.m).forEach(function(k){if(f.indexOf(k)>=0&&syms.indexOf(sm.m[k])<0&&k!=="Δ")syms.push(sm.m[k])});
  body='<h3>'+esc(LANG==="ru"?"Формула ("+n+") нормы":LANG==="en"?"Formula ("+n+") of the standard":"Formule ("+n+") de la norme")+'</h3><p class="g-pf">'+esc(f)+'</p><p>'+esc(LANG==="ru"?"Это просто номер формулы в стандарте. Нажмите на каждый символ ниже, чтобы узнать, что это и откуда взять число.":LANG==="en"?"This is just the formula number in the standard. Tap each symbol below to learn what it is and where to get the number.":"C'est seulement le numéro de la formule dans la norme. Touche chaque symbole ci-dessous pour savoir ce que c'est et où prendre le chiffre.")+'</p><ul class="g-pl">'+syms.map(function(s){return'<li><b>'+esc(s[li][0])+'</b><br>'+esc(s[li][1])+'</li>'}).join("")+'</ul>'}
 else{en=sm.m[key];if(!en)return;var x=en[li];body='<h3>'+esc(x[0])+'</h3>'+[1,2,3,4].map(function(i){return'<p class="g-pk">'+esc(h[i-1])+'</p><p>'+esc(x[i])+'</p>'}).join("")}
 var old=document.getElementById("g_pop");if(old)old.remove();var d=document.createElement("div");d.id="g_pop";d.className="g-pop";d.innerHTML='<div class="g-popc card">'+body+'<button type="button" class="b" id="g_popx">'+esc(h[4])+'</button></div>';document.body.appendChild(d);
 d.onclick=function(e){if(e.target===d)d.remove()};document.getElementById("g_popx").onclick=function(){d.remove()}}
var GLCSS=".g-term{background:none;border:0;border-bottom:2px dotted var(--accent,#A65B12);color:inherit;font:inherit;padding:0 1px;cursor:pointer}.g-term:hover{background:rgba(166,91,18,.12)}.g-pop{position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:14px}.g-popc{max-width:620px;max-height:86vh;overflow:auto;width:100%}.g-lines{margin:8px 0 0;padding-left:22px}.g-lines li{margin:9px 0;line-height:1.55}.g-lines li::marker{color:var(--accent,#A65B12);font-weight:700}.g-sh{margin:0 0 4px;font-weight:600}.g-pk{font-weight:700;margin:10px 0 2px;color:var(--accent,#A65B12)}.g-pf{font-family:var(--mono,monospace);background:var(--soft,#F6F5F1);padding:8px;border-radius:6px}.g-pl{padding-left:18px}.g-pl li{margin:8px 0}";


var REFRE=/([«“"])\s*(Prélèvement|Отбор проб|Sampling)\s*([»”"])/;
function refId(){var v=ST.view,t=v&&v.t,p=t?String(t).charAt(0):"a",id=p+"_sample";return DATA&&DATA.tests.some(function(x){return x.id===id})?id:"a_sample"}
function refLinks(){if(!ROOT)return;var w=document.createTreeWalker(ROOT,NodeFilter.SHOW_TEXT,null),n,list=[];while(n=w.nextNode()){if(REFRE.test(n.nodeValue)&&!/^(BUTTON|A|TEXTAREA|SCRIPT|STYLE)$/.test(n.parentNode.nodeName)&&!(n.parentNode.closest&&n.parentNode.closest("button,a")))list.push(n)}
 list.forEach(function(n){var m=REFRE.exec(n.nodeValue),i=m.index,a=document.createElement("a");a.href="#";a.className="g-ref";a.setAttribute("data-ref",refId());a.title="↗";a.textContent=m[0]+" ↗";a.style.cssText="color:var(--accent,#A65B12);text-decoration:underline;cursor:pointer;font-weight:600";
  var after=n.splitText(i);after.nodeValue=after.nodeValue.slice(m[0].length);n.parentNode.insertBefore(a,after)});
 ROOT.querySelectorAll("a.g-ref").forEach(function(a){a.onclick=function(e){e.preventDefault();openRef(a.getAttribute("data-ref"))}})}
function openRef(id){var t=testById(id);if(!t)return;var w=window.open("","_blank");if(!w)return;var m=function(x){return DorLib.md(x)},ul=function(h,arr){return arr&&arr.length?"<h2>"+esc(h)+"</h2><ul>"+arr.map(function(x){return"<li>"+m(x)+"</li>"}).join("")+"</ul>":""},lg=LANG,
 H=lg==="ru"?["Оборудование","Подготовка","Порядок выполнения","Требования"]:lg==="en"?["Equipment","Preparation","Procedure","Requirements"]:["Matériel","Préparation","Déroulement","Exigences"];
 var css="body{font:16px/1.55 system-ui,Segoe UI,Arial,sans-serif;max-width:760px;margin:0 auto;padding:18px 16px 60px;color:#222;background:#fbfaf7}h1{font-size:22px}h2{font-size:17px;margin:22px 0 6px;color:#A65B12}li{margin:6px 0}.lib-chip{font-family:monospace;background:#f0eee8;padding:1px 5px;border-radius:4px}.n{color:#777;font-size:13px}";
 w.document.open();w.document.write('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t.t)+'</title><style>'+css+'</style><h1>'+esc(t.t)+'</h1><p class="n">'+esc(t.norm||"")+'</p>'+(t.goal?'<p>'+m(t.goal)+'</p>':'')+ul(H[0],t.eq)+ul(H[1],t.prep)+ul(H[2],t.steps)+ul(H[3],t.req));w.document.close()}

function stepHtml(x){var f=DorLib.mdf||DorLib.md,t=String(x==null?"":x),num=/\s*\((\d{1,2})\)\s+(?=\S)/g,hd="",parts,ol=false;
 var ms=t.match(/\(\d{1,2}\)\s/g);
 if(ms&&ms.length>=2&&/\(1\)\s/.test(t)){var i1=t.search(/\(1\)\s/);hd=t.slice(0,i1).trim();parts=t.slice(i1).split(/\s*\(\d{1,2}\)\s+/).filter(function(p){return p.trim()});ol=true}
 else{parts=t.split(/(?<=[.!?])\s+(?=[A-ZА-ЯÉÈÊÀÂÎÔÛÇ*`«“"(])/).filter(function(p){return p.trim()});var mg=[];parts.forEach(function(p){if(mg.length&&(/^[`*(]*[^\s`]{1,12}[`*)]*[.;]?$/.test(p.trim())||p.trim().length<9))mg[mg.length-1]+=" "+p;else mg.push(p)});parts=mg;if(parts.length<2)return f(t,LANG)}
 return(hd?'<p class="g-sh">'+f(hd,LANG)+'</p>':'')+'<'+(ol?'ol':'ul')+' class="g-lines">'+parts.map(function(p){return'<li>'+f(p.trim(),LANG)+'</li>'}).join("")+'</'+(ol?'ol':'ul')+'>'}
function css(){if(!document.getElementById("guide_css")){var s=document.createElement("style");s.id="guide_css";s.textContent=CSS+GLCSS;document.head.appendChild(s)}}

function render(el,lang){css();LANG=lang||"ru";ROOT=el;draw()}
if(TM){getWake();loop();setTimeout(bar,0)}
window.DorGuide={_start:startTimer,render:render,attach:attach,tab:function(lang){return(G[lang]||G.ru).tab},_calc:CALC,_grid:grid,_inp:inpTable,_opt:optimise,_dur:durations};
})();
