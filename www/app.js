"use strict";
/* اتطمن (Ittammen) — Diabetes & BP companion (offline, localStorage, on-device accounts) */
const I18N = {
ar:{appName:"رفيق السكري والضغط",pinTitle:"أدخل الرقم السري",unlock:"فتح",pinWrong:"الرقم السري مش صحيح، حاول تاني",
demoBanner:"دي بيانات تجريبية عشان تشوف شكل التطبيق.",clearDemo:"امسحها وابدأ بقياساتي",
lastGlucose:"آخر قياس سكر",lastBp:"آخر قياس ضغط",logGlucose:"سجّل السكر",logBp:"سجّل الضغط",
summary:"ملخص سريع",todayMeds:"أدوية النهاردة",weekly:"ملخص الأسبوع",
glucose:"السكر",bp:"الضغط",glucoseValue:"قيمة السكر",context:"وقت القياس",fasting:"صايم",afterMeal:"بعد الأكل",random:"عشوائي",
quickNote:"ملحوظة سريعة",notePh:"اكتب ملحوظة (اختياري)",save:"حفظ",sessionMode:"جلسة قياسين (الأدق)",
systolic:"الانقباضي (الأعلى)",diastolic:"الانبساطي (الأقل)",pulse:"النبض",systolic2:"الانقباضي — القياس التاني",diastolic2:"الانبساطي — القياس التاني",average:"المتوسط",
bpHint:"اقعد وارتاح 5 دقايق قبل القياس، وخد قياسين بينهم دقيقة وخد المتوسط. متوسط 3–7 أيام هو الأهم لمتابعة الضغط في البيت.",
glucoseTrend:"اتجاه السكر",bpTrend:"اتجاه الضغط",history:"السجل",myMeds:"أدويتي",addMed:"ضيف دواء",
medNamePh:"اسم الدواء",medDosePh:"الجرعة (مثال: قرص واحد)",medTimes:"مواعيد التذكير (افصل بينها بفاصلة)",medStock:"عدد الأقراص المتبقية",add:"إضافة",
quietHours:"أوقات الهدوء",from:"من",to:"إلى",
pushNote:"التذكيرات داخل التطبيق دلوقتي. الإشعارات الحقيقية اللي توصل والتطبيق مقفول هتيجي مع خطوة الإشعارات الأصلية في نسخة أندرويد.",
habits:"عادات النهاردة",water:"كوبايات مية",steps:"خطوات",weight:"الوزن (كجم)",
profiles:"ملفات العيلة",profilePh:"اسم جديد (مثال: ماما)",doctorReport:"تقرير الدكتور",showReport:"عرض التقرير",print:"طباعة",whatsapp:"إرسال واتساب",csv:"تصدير CSV",
reportFree:"التقرير والتصدير مجانًا دايمًا، عمرهم ما هيبقوا باشتراك.",
settings:"الإعدادات والخصوصية",largeFont:"خط كبير",hideReadings:"إخفاء القياسات",pinPh:"رقم سري جديد",setPin:"تعيين القفل",removePin:"إلغاء القفل",
backup:"نسخة احتياطية",restore:"استيراد نسخة",
navHome:"الرئيسية",navLog:"تسجيل",navTrends:"الاتجاهات",navMeds:"الأدوية",navMore:"المزيد",
disclaimer:"تنبيه مهم: التطبيق ده بيساعدك تتابع قياساتك وتنظمها، لكنه مش بيشخّص ومش بديل عن الدكتور. لو حسيت بأعراض خطيرة أو قياسك في منطقة خطر، اطلب مساعدة طبية فورًا.",
startTimer:"ابدأ مؤقت إعادة القياس",emergency:"اتصال طوارئ",close:"إغلاق",
lowSource:"إرشاد عام مبني على توصيات الجمعية الأمريكية للسكري (ADA). خطتك الشخصية مع دكتورك هي المرجع الأول.",
avg7:"متوسط سكر 7 أيام",avg30:"متوسط سكر 30 يوم",tir:"الوقت في النطاق (70–180)",bpAvg7:"متوسط ضغط 7 أيام",
morning:"متوسط ضغط الصباح",evening:"متوسط ضغط المساء",fastingAvg:"متوسط الصايم",afterAvg:"متوسط بعد الأكل",
noData:"لسه مفيش قياسات. سجّل أول قياس وهتلاقي ملخصك هنا.",noMeds:"لسه مفيش أدوية. ضيف أدويتك من تبويب الأدوية.",
saved:"اتحفظ، أحسنت",deleted:"اتحذف",edit:"تعديل",del:"حذف",taken:"أخدتها",snooze:"أجّل 15 دقيقة",skip:"تخطي",skipped:"تم التخطي",snoozedTo:"مؤجلة لحد",
lowStock:"الدواء قرب يخلص، فكّر تجيب علبة جديدة",stockLeft:"متبقي",tablets:"قرص",
bpNormal:"طبيعي",bpElevated:"مرتفع شوية",bpHigh1:"مرتفع — مرحلة أولى",bpHigh2:"مرتفع — مرحلة تانية",bpCrisis:"مرتفع جدًا — اطلب مساعدة طبية",
gLow:"منخفض",gOk:"في النطاق",gHigh:"مرتفع",
invalidGlucose:"دخّل قيمة سكر صحيحة بين 20 و 600",invalidBp:"دخّل قيم ضغط صحيحة (الأعلى أكبر من الأقل)",
medNameRequired:"اكتب اسم الدواء على الأقل",profileRequired:"اكتب اسم الملف",
lowTitle:"سكرك منخفض — خلينا نتصرف بهدوء",veryLowTitle:"سكرك منخفض جدًا — اتصرف دلوقتي",
lowBody:"<ol><li>خد 15 جرام كربوهيدرات سريعة: نص كوباية عصير أو 3–4 أقراص جلوكوز أو معلقة عسل كبيرة.</li><li>استنى 15 دقيقة وقيس تاني (شغّل المؤقت تحت).</li><li>لو لسه أقل من 70، كرر الخطوة الأولى.</li><li>لما يرجع فوق 70، كل وجبة خفيفة فيها كربوهيدرات وبروتين لو معاد أكلك بعيد.</li></ol>",
veryLowBody:"<p>القياس ده منخفض جدًا. خد كربوهيدرات سريعة فورًا، ولو حاسس بدوخة شديدة أو تشوش أو مش قادر تبلع، اطلب مساعدة من اللي حواليك واتصل بالطوارئ. لو عندك جلوكاجون وحد يعرف يستخدمه، ده وقته.</p>",
recheckIn:"إعادة القياس بعد",minutes:"دقيقة",
weeklyText:(n,g,b)=>`الأسبوع ده سجلت ${n} قياس. ${g} ${b} كل قياس بتسجله بيقرّبك من صورة أوضح لصحتك، حتى لو فات يوم أو اتنين.`,
weeklyG:(v)=>`متوسط سكرك ${v}.`,weeklyB:(v)=>`ومتوسط ضغطك ${v}.`,weeklyNone:"ابدأ بقياس واحد النهاردة، وهنبني الملخص مع بعض خطوة بخطوة.",
streak:(n)=>`سلسلة المتابعة: ${n} يوم. يوم يفوت مش بيبوّظ حاجة، المهم ترجع.`,
tags:["قبل الدواء","بعد الدواء","حاسس بدوخة","بعد رياضة","وجبة كبيرة","نوم قليل"],
reportTitle:"تقرير متابعة السكري وضغط الدم",reportDays:(d)=>`آخر ${d} يوم`,reportProfile:"الاسم",
reportGlucose:"قياسات السكر",reportBp:"قياسات الضغط",reportMeds:"الأدوية",date:"التاريخ",value:"القيمة",note:"ملحوظة",
pinSetOk:"اتعيّن القفل بالرقم السري",pinRemoved:"اتلغى القفل",backupOk:"اتنزّلت النسخة الاحتياطية",restoreOk:"اتستوردت النسخة بنجاح",restoreBad:"الملف مش نسخة احتياطية صحيحة",
activeProfile:"الملف الحالي",switchTo:"تبديل",demo:"تجريبي",session:"جلسة قياسين",hidden:"مخفي"},
en:{appName:"Diabetes & BP Companion",pinTitle:"Enter your PIN",unlock:"Unlock",pinWrong:"Wrong PIN, try again",
demoBanner:"This is demo data so you can see how the app looks.",clearDemo:"Clear it and start with my readings",
lastGlucose:"Latest glucose",lastBp:"Latest blood pressure",logGlucose:"Log glucose",logBp:"Log BP",
summary:"Quick summary",todayMeds:"Today's medications",weekly:"Weekly summary",
glucose:"Glucose",bp:"Blood pressure",glucoseValue:"Glucose value",context:"When",fasting:"Fasting",afterMeal:"After meal",random:"Random",
quickNote:"Quick note",notePh:"Write a note (optional)",save:"Save",sessionMode:"Two-reading session (more accurate)",
systolic:"Systolic (top)",diastolic:"Diastolic (bottom)",pulse:"Pulse",systolic2:"Systolic — 2nd reading",diastolic2:"Diastolic — 2nd reading",average:"Average",
bpHint:"Sit and rest 5 minutes first, take two readings a minute apart and use the average. A 3–7 day average matters most for home BP follow-up.",
glucoseTrend:"Glucose trend",bpTrend:"Blood pressure trend",history:"History",myMeds:"My medications",addMed:"Add a medication",
medNamePh:"Medication name",medDosePh:"Dose (e.g. one tablet)",medTimes:"Reminder times (comma separated)",medStock:"Tablets remaining",add:"Add",
quietHours:"Quiet hours",from:"From",to:"To",
pushNote:"Reminders are in-app for now. Real push notifications while the app is closed come with the native notifications step in the Android version.",
habits:"Today's habits",water:"Glasses of water",steps:"Steps",weight:"Weight (kg)",
profiles:"Family profiles",profilePh:"New name (e.g. Mum)",doctorReport:"Doctor report",showReport:"Show report",print:"Print",whatsapp:"Send on WhatsApp",csv:"Export CSV",
reportFree:"The report and export are always free, never behind a subscription.",
settings:"Settings & privacy",largeFont:"Large font",hideReadings:"Hide readings",pinPh:"New PIN",setPin:"Set lock",removePin:"Remove lock",
backup:"Backup",restore:"Import backup",
navHome:"Home",navLog:"Log",navTrends:"Trends",navMeds:"Meds",navMore:"More",
disclaimer:"Important: this app helps you track and organise your readings. It does not diagnose and is not a replacement for your doctor. If you feel seriously unwell or a reading is in a danger zone, seek medical help immediately.",
startTimer:"Start recheck timer",emergency:"Call emergency",close:"Close",
lowSource:"General guidance based on American Diabetes Association (ADA) recommendations. Your personal plan with your doctor comes first.",
avg7:"7-day glucose avg",avg30:"30-day glucose avg",tir:"Time in range (70–180)",bpAvg7:"7-day BP avg",
morning:"Morning BP avg",evening:"Evening BP avg",fastingAvg:"Fasting avg",afterAvg:"After-meal avg",
noData:"No readings yet. Log your first one and your summary will appear here.",noMeds:"No medications yet. Add them in the Meds tab.",
saved:"Saved, well done",deleted:"Deleted",edit:"Edit",del:"Delete",taken:"Taken",snooze:"Snooze 15 min",skip:"Skip",skipped:"Skipped",snoozedTo:"Snoozed until",
lowStock:"Running low — time to get a new pack",stockLeft:"left",tablets:"tablets",
bpNormal:"Normal",bpElevated:"Slightly elevated",bpHigh1:"High — stage 1",bpHigh2:"High — stage 2",bpCrisis:"Very high — seek medical help",
gLow:"Low",gOk:"In range",gHigh:"High",
invalidGlucose:"Enter a valid glucose value between 20 and 600",invalidBp:"Enter valid BP values (top number higher than bottom)",
medNameRequired:"Enter at least the medication name",profileRequired:"Enter a profile name",
lowTitle:"Your glucose is low — let's act calmly",veryLowTitle:"Your glucose is very low — act now",
lowBody:"<ol><li>Take 15g of fast carbs: half a glass of juice, 3–4 glucose tablets, or a tablespoon of honey.</li><li>Wait 15 minutes and recheck (start the timer below).</li><li>If still below 70, repeat step one.</li><li>Once above 70, eat a small snack with carbs and protein if your next meal is far away.</li></ol>",
veryLowBody:"<p>This reading is very low. Take fast carbs immediately. If you feel very dizzy or confused or cannot swallow, ask people around you for help and call emergency services. If you have glucagon and someone knows how to use it, now is the time.</p>",
recheckIn:"Recheck in",minutes:"min",
weeklyText:(n,g,b)=>`This week you logged ${n} readings. ${g} ${b} Every reading gives a clearer picture of your health, even if a day or two was missed.`,
weeklyG:(v)=>`Your average glucose is ${v}.`,weeklyB:(v)=>`Your average BP is ${v}.`,weeklyNone:"Start with one reading today and we will build your summary step by step.",
streak:(n)=>`Tracking streak: ${n} days. A missed day ruins nothing — coming back is what counts.`,
tags:["Before meds","After meds","Feeling dizzy","After exercise","Big meal","Poor sleep"],
reportTitle:"Diabetes & blood pressure follow-up report",reportDays:(d)=>`Last ${d} days`,reportProfile:"Name",
reportGlucose:"Glucose readings",reportBp:"Blood pressure readings",reportMeds:"Medications",date:"Date",value:"Value",note:"Note",
pinSetOk:"PIN lock set",pinRemoved:"Lock removed",backupOk:"Backup downloaded",restoreOk:"Backup imported",restoreBad:"That file is not a valid backup",
activeProfile:"Current profile",switchTo:"Switch",demo:"Demo",session:"Two-reading session",hidden:"Hidden"},
fr:{appName:"Compagnon Diabète & Tension",pinTitle:"Entrez votre code PIN",unlock:"Ouvrir",pinWrong:"Code incorrect, réessayez",
demoBanner:"Données de démonstration pour voir l'application.",clearDemo:"Effacer et commencer avec mes mesures",
lastGlucose:"Dernière glycémie",lastBp:"Dernière tension",logGlucose:"Noter la glycémie",logBp:"Noter la tension",
summary:"Résumé rapide",todayMeds:"Médicaments du jour",weekly:"Résumé de la semaine",
glucose:"Glycémie",bp:"Tension",glucoseValue:"Valeur de glycémie",context:"Moment",fasting:"À jeun",afterMeal:"Après repas",random:"Aléatoire",
quickNote:"Note rapide",notePh:"Écrire une note (optionnel)",save:"Enregistrer",sessionMode:"Session de 2 mesures (plus précis)",
systolic:"Systolique (haut)",diastolic:"Diastolique (bas)",pulse:"Pouls",systolic2:"Systolique — 2e mesure",diastolic2:"Diastolique — 2e mesure",average:"Moyenne",
bpHint:"Asseyez-vous 5 minutes, prenez deux mesures à une minute d'intervalle et gardez la moyenne. La moyenne sur 3 à 7 jours compte le plus à domicile.",
glucoseTrend:"Tendance glycémie",bpTrend:"Tendance tension",history:"Historique",myMeds:"Mes médicaments",addMed:"Ajouter un médicament",
medNamePh:"Nom du médicament",medDosePh:"Dose (ex. un comprimé)",medTimes:"Heures de rappel (séparées par des virgules)",medStock:"Comprimés restants",add:"Ajouter",
quietHours:"Heures de silence",from:"De",to:"À",
pushNote:"Rappels dans l'application pour l'instant. Les vraies notifications push arriveront avec l'étape native Android.",
habits:"Habitudes du jour",water:"Verres d'eau",steps:"Pas",weight:"Poids (kg)",
profiles:"Profils familiaux",profilePh:"Nouveau nom (ex. Maman)",doctorReport:"Rapport médecin",showReport:"Afficher le rapport",print:"Imprimer",whatsapp:"Envoyer sur WhatsApp",csv:"Exporter CSV",
reportFree:"Le rapport et l'export sont toujours gratuits, jamais derrière un abonnement.",
settings:"Réglages et confidentialité",largeFont:"Grande police",hideReadings:"Masquer les mesures",pinPh:"Nouveau code PIN",setPin:"Activer le verrou",removePin:"Retirer le verrou",
backup:"Sauvegarde",restore:"Importer une sauvegarde",
navHome:"Accueil",navLog:"Noter",navTrends:"Tendances",navMeds:"Médicaments",navMore:"Plus",
disclaimer:"Important : cette application aide à suivre vos mesures. Elle ne diagnostique pas et ne remplace pas votre médecin. En cas de malaise grave ou de mesure dangereuse, demandez une aide médicale immédiatement.",
startTimer:"Démarrer le minuteur",emergency:"Appeler les urgences",close:"Fermer",
lowSource:"Conseils généraux basés sur les recommandations de l'ADA. Votre plan personnel avec votre médecin passe d'abord.",
avg7:"Glycémie moy. 7 j",avg30:"Glycémie moy. 30 j",tir:"Temps dans la cible (70–180)",bpAvg7:"Tension moy. 7 j",
morning:"Tension matin moy.",evening:"Tension soir moy.",fastingAvg:"Moy. à jeun",afterAvg:"Moy. après repas",
noData:"Aucune mesure pour l'instant. Notez la première et votre résumé apparaîtra ici.",noMeds:"Aucun médicament. Ajoutez-les dans l'onglet Médicaments.",
saved:"Enregistré, bravo",deleted:"Supprimé",edit:"Modifier",del:"Supprimer",taken:"Pris",snooze:"Reporter 15 min",skip:"Passer",skipped:"Passé",snoozedTo:"Reporté à",
lowStock:"Stock faible — pensez à renouveler",stockLeft:"restants",tablets:"comprimés",
bpNormal:"Normale",bpElevated:"Légèrement élevée",bpHigh1:"Élevée — stade 1",bpHigh2:"Élevée — stade 2",bpCrisis:"Très élevée — aide médicale",
gLow:"Basse",gOk:"Dans la cible",gHigh:"Élevée",
invalidGlucose:"Entrez une glycémie valide entre 20 et 600",invalidBp:"Entrez une tension valide (haut supérieur au bas)",
medNameRequired:"Entrez au moins le nom du médicament",profileRequired:"Entrez un nom de profil",
lowTitle:"Glycémie basse — agissons calmement",veryLowTitle:"Glycémie très basse — agissez maintenant",
lowBody:"<ol><li>Prenez 15 g de glucides rapides : un demi-verre de jus, 3–4 comprimés de glucose ou une cuillère de miel.</li><li>Attendez 15 minutes et remesurez (minuteur ci-dessous).</li><li>Si toujours sous 70, répétez.</li><li>Au-dessus de 70, prenez une collation si le prochain repas est loin.</li></ol>",
veryLowBody:"<p>Mesure très basse. Prenez des glucides rapides immédiatement. En cas de vertige grave, confusion ou difficulté à avaler, demandez de l'aide et appelez les urgences.</p>",
recheckIn:"Remesurer dans",minutes:"min",
weeklyText:(n,g,b)=>`Cette semaine : ${n} mesures. ${g} ${b} Chaque mesure clarifie votre santé, même avec un jour manqué.`,
weeklyG:(v)=>`Glycémie moyenne : ${v}.`,weeklyB:(v)=>`Tension moyenne : ${v}.`,weeklyNone:"Commencez par une mesure aujourd'hui.",
streak:(n)=>`Série de suivi : ${n} jours. Un jour manqué ne ruine rien.`,
tags:["Avant médicaments","Après médicaments","Vertiges","Après sport","Gros repas","Mauvais sommeil"],
reportTitle:"Rapport de suivi diabète et tension",reportDays:(d)=>`${d} derniers jours`,reportProfile:"Nom",
reportGlucose:"Mesures de glycémie",reportBp:"Mesures de tension",reportMeds:"Médicaments",date:"Date",value:"Valeur",note:"Note",
pinSetOk:"Verrou PIN activé",pinRemoved:"Verrou retiré",backupOk:"Sauvegarde téléchargée",restoreOk:"Sauvegarde importée",restoreBad:"Fichier de sauvegarde invalide",
activeProfile:"Profil actuel",switchTo:"Changer",demo:"Démo",session:"Session 2 mesures",hidden:"Masqué"},
es:{appName:"Compañero Diabetes y Presión",pinTitle:"Ingresa tu PIN",unlock:"Abrir",pinWrong:"PIN incorrecto, inténtalo de nuevo",
demoBanner:"Datos de demostración para ver la aplicación.",clearDemo:"Borrar y empezar con mis mediciones",
lastGlucose:"Última glucosa",lastBp:"Última presión",logGlucose:"Registrar glucosa",logBp:"Registrar presión",
summary:"Resumen rápido",todayMeds:"Medicamentos de hoy",weekly:"Resumen semanal",
glucose:"Glucosa",bp:"Presión",glucoseValue:"Valor de glucosa",context:"Momento",fasting:"En ayunas",afterMeal:"Después de comer",random:"Aleatoria",
quickNote:"Nota rápida",notePh:"Escribe una nota (opcional)",save:"Guardar",sessionMode:"Sesión de 2 mediciones (más precisa)",
systolic:"Sistólica (alta)",diastolic:"Diastólica (baja)",pulse:"Pulso",systolic2:"Sistólica — 2ª medición",diastolic2:"Diastólica — 2ª medición",average:"Promedio",
bpHint:"Siéntate 5 minutos, toma dos mediciones con un minuto de diferencia y usa el promedio. El promedio de 3 a 7 días es lo más importante en casa.",
glucoseTrend:"Tendencia de glucosa",bpTrend:"Tendencia de presión",history:"Historial",myMeds:"Mis medicamentos",addMed:"Añadir medicamento",
medNamePh:"Nombre del medicamento",medDosePh:"Dosis (ej. una tableta)",medTimes:"Horarios de recordatorio (separados por comas)",medStock:"Tabletas restantes",add:"Añadir",
quietHours:"Horas de silencio",from:"Desde",to:"Hasta",
pushNote:"Recordatorios dentro de la app por ahora. Las notificaciones push reales llegarán con el paso nativo de Android.",
habits:"Hábitos de hoy",water:"Vasos de agua",steps:"Pasos",weight:"Peso (kg)",
profiles:"Perfiles familiares",profilePh:"Nombre nuevo (ej. Mamá)",doctorReport:"Informe para el médico",showReport:"Ver informe",print:"Imprimir",whatsapp:"Enviar por WhatsApp",csv:"Exportar CSV",
reportFree:"El informe y la exportación son siempre gratuitos, nunca tras una suscripción.",
settings:"Ajustes y privacidad",largeFont:"Letra grande",hideReadings:"Ocultar mediciones",pinPh:"Nuevo PIN",setPin:"Activar bloqueo",removePin:"Quitar bloqueo",
backup:"Copia de seguridad",restore:"Importar copia",
navHome:"Inicio",navLog:"Registrar",navTrends:"Tendencias",navMeds:"Medicamentos",navMore:"Más",
disclaimer:"Importante: esta aplicación ayuda a seguir tus mediciones. No diagnostica ni reemplaza a tu médico. Si te sientes muy mal o una medición es peligrosa, busca ayuda médica de inmediato.",
startTimer:"Iniciar temporizador",emergency:"Llamar a emergencias",close:"Cerrar",
lowSource:"Guía general basada en recomendaciones de la ADA. Tu plan personal con tu médico es lo primero.",
avg7:"Glucosa prom. 7 días",avg30:"Glucosa prom. 30 días",tir:"Tiempo en rango (70–180)",bpAvg7:"Presión prom. 7 días",
morning:"Presión mañana prom.",evening:"Presión noche prom.",fastingAvg:"Prom. en ayunas",afterAvg:"Prom. tras comer",
noData:"Aún no hay mediciones. Registra la primera y tu resumen aparecerá aquí.",noMeds:"Sin medicamentos. Añádelos en la pestaña Medicamentos.",
saved:"Guardado, muy bien",deleted:"Eliminado",edit:"Editar",del:"Eliminar",taken:"Tomada",snooze:"Posponer 15 min",skip:"Omitir",skipped:"Omitida",snoozedTo:"Pospuesta hasta",
lowStock:"Queda poco — consigue una caja nueva",stockLeft:"restantes",tablets:"tabletas",
bpNormal:"Normal",bpElevated:"Ligeramente alta",bpHigh1:"Alta — etapa 1",bpHigh2:"Alta — etapa 2",bpCrisis:"Muy alta — busca ayuda médica",
gLow:"Baja",gOk:"En rango",gHigh:"Alta",
invalidGlucose:"Ingresa una glucosa válida entre 20 y 600",invalidBp:"Ingresa una presión válida (alta mayor que baja)",
medNameRequired:"Ingresa al menos el nombre del medicamento",profileRequired:"Ingresa un nombre de perfil",
lowTitle:"Tu glucosa está baja — actuemos con calma",veryLowTitle:"Tu glucosa está muy baja — actúa ahora",
lowBody:"<ol><li>Toma 15 g de carbohidratos rápidos: medio vaso de jugo, 3–4 tabletas de glucosa o una cucharada de miel.</li><li>Espera 15 minutos y vuelve a medir (temporizador abajo).</li><li>Si sigue bajo 70, repite.</li><li>Al pasar de 70, come un snack si tu próxima comida está lejos.</li></ol>",
veryLowBody:"<p>Medición muy baja. Toma carbohidratos rápidos de inmediato. Si hay mareo fuerte, confusión o no puedes tragar, pide ayuda y llama a emergencias.</p>",
recheckIn:"Volver a medir en",minutes:"min",
weeklyText:(n,g,b)=>`Esta semana registraste ${n} mediciones. ${g} ${b} Cada medición aclara tu salud, aunque falte un día.`,
weeklyG:(v)=>`Tu glucosa promedio es ${v}.`,weeklyB:(v)=>`Tu presión promedio es ${v}.`,weeklyNone:"Empieza con una medición hoy.",
streak:(n)=>`Racha de seguimiento: ${n} días. Un día perdido no arruina nada.`,
tags:["Antes de medicamentos","Después de medicamentos","Mareo","Tras ejercicio","Comida grande","Mal sueño"],
reportTitle:"Informe de seguimiento de diabetes y presión",reportDays:(d)=>`Últimos ${d} días`,reportProfile:"Nombre",
reportGlucose:"Mediciones de glucosa",reportBp:"Mediciones de presión",reportMeds:"Medicamentos",date:"Fecha",value:"Valor",note:"Nota",
pinSetOk:"Bloqueo PIN activado",pinRemoved:"Bloqueo retirado",backupOk:"Copia descargada",restoreOk:"Copia importada",restoreBad:"Archivo de copia no válido",
activeProfile:"Perfil actual",switchTo:"Cambiar",demo:"Demo",session:"Sesión de 2 mediciones",hidden:"Oculto"},
tr:{appName:"Diyabet ve Tansiyon Arkadaşı",pinTitle:"PIN kodunuzu girin",unlock:"Aç",pinWrong:"Yanlış PIN, tekrar deneyin",
demoBanner:"Uygulamayı görmeniz için demo veriler.",clearDemo:"Sil ve kendi ölçümlerimle başla",
lastGlucose:"Son şeker ölçümü",lastBp:"Son tansiyon",logGlucose:"Şeker kaydet",logBp:"Tansiyon kaydet",
summary:"Hızlı özet",todayMeds:"Bugünkü ilaçlar",weekly:"Haftalık özet",
glucose:"Şeker",bp:"Tansiyon",glucoseValue:"Şeker değeri",context:"Zaman",fasting:"Açlık",afterMeal:"Yemek sonrası",random:"Rastgele",
quickNote:"Hızlı not",notePh:"Not yazın (isteğe bağlı)",save:"Kaydet",sessionMode:"İki ölçümlü oturum (daha doğru)",
systolic:"Sistolik (büyük)",diastolic:"Diastolik (küçük)",pulse:"Nabız",systolic2:"Sistolik — 2. ölçüm",diastolic2:"Diastolik — 2. ölçüm",average:"Ortalama",
bpHint:"5 dakika oturun, bir dakika arayla iki ölçüm alın ve ortalamayı kullanın. Evde 3–7 günlük ortalama en önemlisidir.",
glucoseTrend:"Şeker eğilimi",bpTrend:"Tansiyon eğilimi",history:"Geçmiş",myMeds:"İlaçlarım",addMed:"İlaç ekle",
medNamePh:"İlaç adı",medDosePh:"Doz (örn. bir tablet)",medTimes:"Hatırlatma saatleri (virgülle ayırın)",medStock:"Kalan tablet sayısı",add:"Ekle",
quietHours:"Sessiz saatler",from:"Başlangıç",to:"Bitiş",
pushNote:"Hatırlatmalar şimdilik uygulama içinde. Gerçek push bildirimleri Android yerel adımıyla gelecek.",
habits:"Bugünkü alışkanlıklar",water:"Bardak su",steps:"Adım",weight:"Kilo (kg)",
profiles:"Aile profilleri",profilePh:"Yeni ad (örn. Anne)",doctorReport:"Doktor raporu",showReport:"Raporu göster",print:"Yazdır",whatsapp:"WhatsApp ile gönder",csv:"CSV dışa aktar",
reportFree:"Rapor ve dışa aktarma her zaman ücretsizdir, asla abonelik arkasında değildir.",
settings:"Ayarlar ve gizlilik",largeFont:"Büyük yazı",hideReadings:"Ölçümleri gizle",pinPh:"Yeni PIN",setPin:"Kilidi ayarla",removePin:"Kilidi kaldır",
backup:"Yedek",restore:"Yedek içe aktar",
navHome:"Ana sayfa",navLog:"Kaydet",navTrends:"Eğilimler",navMeds:"İlaçlar",navMore:"Diğer",
disclaimer:"Önemli: Bu uygulama ölçümlerinizi takip etmenize yardım eder. Tanı koymaz ve doktorunuzun yerini almaz. Kendinizi çok kötü hissederseniz veya ölçüm tehlikeli bölgedeyse hemen tıbbi yardım alın.",
startTimer:"Tekrar ölçüm sayacını başlat",emergency:"Acili ara",close:"Kapat",
lowSource:"ADA önerilerine dayalı genel rehber. Doktorunuzla kişisel planınız önceliklidir.",
avg7:"7 günlük şeker ort.",avg30:"30 günlük şeker ort.",tir:"Aralıkta geçen süre (70–180)",bpAvg7:"7 günlük tansiyon ort.",
morning:"Sabah tansiyon ort.",evening:"Akşam tansiyon ort.",fastingAvg:"Açlık ort.",afterAvg:"Yemek sonrası ort.",
noData:"Henüz ölçüm yok. İlkini kaydedin, özetiniz burada görünsün.",noMeds:"Henüz ilaç yok. İlaçlar sekmesinden ekleyin.",
saved:"Kaydedildi, aferin",deleted:"Silindi",edit:"Düzenle",del:"Sil",taken:"Alındı",snooze:"15 dk ertele",skip:"Atla",skipped:"Atlandı",snoozedTo:"Ertelendi:",
lowStock:"Azalıyor — yeni kutu alın",stockLeft:"kaldı",tablets:"tablet",
bpNormal:"Normal",bpElevated:"Biraz yüksek",bpHigh1:"Yüksek — evre 1",bpHigh2:"Yüksek — evre 2",bpCrisis:"Çok yüksek — tıbbi yardım alın",
gLow:"Düşük",gOk:"Aralıkta",gHigh:"Yüksek",
invalidGlucose:"20 ile 600 arasında geçerli bir şeker değeri girin",invalidBp:"Geçerli tansiyon girin (büyük sayı küçükten büyük olmalı)",
medNameRequired:"En az ilaç adını girin",profileRequired:"Profil adı girin",
lowTitle:"Şekeriniz düşük — sakince davranalım",veryLowTitle:"Şekeriniz çok düşük — hemen davranın",
lowBody:"<ol><li>15 g hızlı karbonhidrat alın: yarım bardak meyve suyu, 3–4 glikoz tableti veya bir kaşık bal.</li><li>15 dakika bekleyip tekrar ölçün (aşağıdaki sayaç).</li><li>Hâlâ 70'in altındaysa tekrarlayın.</li><li>70'in üstüne çıkınca, sonraki öğün uzaksa küçük bir ara öğün yiyin.</li></ol>",
veryLowBody:"<p>Bu ölçüm çok düşük. Hemen hızlı karbonhidrat alın. Şiddetli baş dönmesi, kafa karışıklığı veya yutamama varsa yardım isteyin ve acili arayın.</p>",
recheckIn:"Tekrar ölçüm:",minutes:"dk",
weeklyText:(n,g,b)=>`Bu hafta ${n} ölçüm kaydettiniz. ${g} ${b} Her ölçüm sağlığınızı netleştirir, bir gün kaçsa bile.`,
weeklyG:(v)=>`Ortalama şekeriniz ${v}.`,weeklyB:(v)=>`Ortalama tansiyonunuz ${v}.`,weeklyNone:"Bugün bir ölçümle başlayın.",
streak:(n)=>`Takip serisi: ${n} gün. Kaçan bir gün hiçbir şeyi bozmaz.`,
tags:["İlaçtan önce","İlaçtan sonra","Baş dönmesi","Egzersiz sonrası","Büyük öğün","Kötü uyku"],
reportTitle:"Diyabet ve tansiyon takip raporu",reportDays:(d)=>`Son ${d} gün`,reportProfile:"Ad",
reportGlucose:"Şeker ölçümleri",reportBp:"Tansiyon ölçümleri",reportMeds:"İlaçlar",date:"Tarih",value:"Değer",note:"Not",
pinSetOk:"PIN kilidi ayarlandı",pinRemoved:"Kilit kaldırıldı",backupOk:"Yedek indirildi",restoreOk:"Yedek içe aktarıldı",restoreBad:"Geçersiz yedek dosyası",
activeProfile:"Geçerli profil",switchTo:"Değiştir",demo:"Demo",session:"İki ölçümlü oturum",hidden:"Gizli"},
ur:{appName:"ذیابیطس اور بلڈ پریشر ساتھی",pinTitle:"اپنا PIN درج کریں",unlock:"کھولیں",pinWrong:"غلط PIN، دوبارہ کوشش کریں",
demoBanner:"یہ ڈیمو ڈیٹا ہے تاکہ آپ ایپ دیکھ سکیں۔",clearDemo:"مٹا کر اپنی پیمائشوں سے شروع کریں",
lastGlucose:"آخری شوگر",lastBp:"آخری بلڈ پریشر",logGlucose:"شوگر درج کریں",logBp:"بلڈ پریشر درج کریں",
summary:"مختصر خلاصہ",todayMeds:"آج کی دوائیں",weekly:"ہفتہ وار خلاصہ",
glucose:"شوگر",bp:"بلڈ پریشر",glucoseValue:"شوگر کی قدر",context:"وقت",fasting:"خالی پیٹ",afterMeal:"کھانے کے بعد",random:"بے ترتیب",
quickNote:"فوری نوٹ",notePh:"نوٹ لکھیں (اختیاری)",save:"محفوظ کریں",sessionMode:"دو پیمائشوں کا سیشن (زیادہ درست)",
systolic:"سسٹولک (اوپر والا)",diastolic:"ڈائیسٹولک (نیچے والا)",pulse:"نبض",systolic2:"سسٹولک — دوسری پیمائش",diastolic2:"ڈائیسٹولک — دوسری پیمائش",average:"اوسط",
bpHint:"5 منٹ بیٹھ کر آرام کریں، ایک منٹ کے وقفے سے دو پیمائشیں لیں اور اوسط استعمال کریں۔ گھر پر 3–7 دن کی اوسط سب سے اہم ہے۔",
glucoseTrend:"شوگر کا رجحان",bpTrend:"بلڈ پریشر کا رجحان",history:"ریکارڈ",myMeds:"میری دوائیں",addMed:"دوائی شامل کریں",
medNamePh:"دوائی کا نام",medDosePh:"خوراک (مثلاً ایک گولی)",medTimes:"یاد دہانی کے اوقات (کوما سے الگ کریں)",medStock:"باقی گولیاں",add:"شامل کریں",
quietHours:"خاموش اوقات",from:"سے",to:"تک",
pushNote:"یاد دہانیاں فی الحال ایپ کے اندر ہیں۔ اصل پش نوٹیفکیشن اینڈرائیڈ کے مقامی مرحلے کے ساتھ آئیں گی۔",
habits:"آج کی عادات",water:"پانی کے گلاس",steps:"قدم",weight:"وزن (کلو)",
profiles:"خاندانی پروفائل",profilePh:"نیا نام (مثلاً امی)",doctorReport:"ڈاکٹر کی رپورٹ",showReport:"رپورٹ دکھائیں",print:"پرنٹ",whatsapp:"واٹس ایپ پر بھیجیں",csv:"CSV برآمد",
reportFree:"رپورٹ اور برآمد ہمیشہ مفت ہیں، کبھی سبسکرپشن کے پیچھے نہیں۔",
settings:"ترتیبات اور رازداری",largeFont:"بڑا فونٹ",hideReadings:"پیمائشیں چھپائیں",pinPh:"نیا PIN",setPin:"لاک لگائیں",removePin:"لاک ہٹائیں",
backup:"بیک اپ",restore:"بیک اپ درآمد کریں",
navHome:"ہوم",navLog:"درج کریں",navTrends:"رجحانات",navMeds:"دوائیں",navMore:"مزید",
disclaimer:"اہم: یہ ایپ آپ کی پیمائشوں کو ٹریک کرنے میں مدد دیتی ہے۔ یہ تشخیص نہیں کرتی اور ڈاکٹر کا متبادل نہیں۔ اگر طبیعت بہت خراب ہو یا پیمائش خطرناک ہو تو فوراً طبی مدد لیں۔",
startTimer:"دوبارہ پیمائش کا ٹائمر شروع کریں",emergency:"ایمرجنسی کال",close:"بند کریں",
lowSource:"ADA کی سفارشات پر مبنی عمومی رہنمائی۔ آپ کے ڈاکٹر کے ساتھ ذاتی منصوبہ سب سے پہلے ہے۔",
avg7:"7 دن شوگر اوسط",avg30:"30 دن شوگر اوسط",tir:"رینج میں وقت (70–180)",bpAvg7:"7 دن بلڈ پریشر اوسط",
morning:"صبح بلڈ پریشر اوسط",evening:"شام بلڈ پریشر اوسط",fastingAvg:"خالی پیٹ اوسط",afterAvg:"کھانے کے بعد اوسط",
noData:"ابھی کوئی پیمائش نہیں۔ پہلی درج کریں اور خلاصہ یہاں نظر آئے گا۔",noMeds:"ابھی دوائیں نہیں۔ دوائیوں کے ٹیب سے شامل کریں۔",
saved:"محفوظ ہو گیا، شاباش",deleted:"حذف ہو گیا",edit:"ترمیم",del:"حذف",taken:"لے لی",snooze:"15 منٹ مؤخر",skip:"چھوڑیں",skipped:"چھوڑ دیا",snoozedTo:"مؤخر تا",
lowStock:"دوائی ختم ہونے والی ہے — نیا پیک لیں",stockLeft:"باقی",tablets:"گولیاں",
bpNormal:"نارمل",bpElevated:"تھوڑا زیادہ",bpHigh1:"زیادہ — مرحلہ 1",bpHigh2:"زیادہ — مرحلہ 2",bpCrisis:"بہت زیادہ — طبی مدد لیں",
gLow:"کم",gOk:"رینج میں",gHigh:"زیادہ",
invalidGlucose:"20 سے 600 کے درمیان درست شوگر درج کریں",invalidBp:"درست بلڈ پریشر درج کریں (اوپر والا نیچے سے بڑا ہو)",
medNameRequired:"کم از کم دوائی کا نام درج کریں",profileRequired:"پروفائل کا نام درج کریں",
lowTitle:"آپ کی شوگر کم ہے — سکون سے عمل کریں",veryLowTitle:"آپ کی شوگر بہت کم ہے — ابھی عمل کریں",
lowBody:"<ol><li>15 گرام تیز کاربوہائیڈریٹ لیں: آدھا گلاس جوس، 3–4 گلوکوز گولیاں یا ایک چمچ شہد۔</li><li>15 منٹ انتظار کر کے دوبارہ پیمائش کریں (نیچے ٹائمر)۔</li><li>اگر اب بھی 70 سے کم ہو تو دہرائیں۔</li><li>70 سے اوپر آنے پر، اگر اگلا کھانا دور ہے تو ہلکا ناشتہ کریں۔</li></ol>",
veryLowBody:"<p>یہ پیمائش بہت کم ہے۔ فوراً تیز کاربوہائیڈریٹ لیں۔ شدید چکر، الجھن یا نگلنے میں دشواری ہو تو مدد مانگیں اور ایمرجنسی کال کریں۔</p>",
recheckIn:"دوبارہ پیمائش",minutes:"منٹ",
weeklyText:(n,g,b)=>`اس ہفتے آپ نے ${n} پیمائشیں درج کیں۔ ${g} ${b} ہر پیمائش صحت کی تصویر واضح کرتی ہے، چاہے ایک دن رہ جائے۔`,
weeklyG:(v)=>`آپ کی اوسط شوگر ${v} ہے۔`,weeklyB:(v)=>`آپ کا اوسط بلڈ پریشر ${v} ہے۔`,weeklyNone:"آج ایک پیمائش سے شروع کریں۔",
streak:(n)=>`ٹریکنگ سلسلہ: ${n} دن۔ ایک دن رہ جانے سے کچھ نہیں بگڑتا۔`,
tags:["دوائی سے پہلے","دوائی کے بعد","چکر","ورزش کے بعد","بڑا کھانا","خراب نیند"],
reportTitle:"ذیابیطس اور بلڈ پریشر فالو اپ رپورٹ",reportDays:(d)=>`آخری ${d} دن`,reportProfile:"نام",
reportGlucose:"شوگر پیمائشیں",reportBp:"بلڈ پریشر پیمائشیں",reportMeds:"دوائیں",date:"تاریخ",value:"قدر",note:"نوٹ",
pinSetOk:"PIN لاک لگ گیا",pinRemoved:"لاک ہٹ گیا",backupOk:"بیک اپ ڈاؤن لوڈ ہو گیا",restoreOk:"بیک اپ درآمد ہو گیا",restoreBad:"درست بیک اپ فائل نہیں",
activeProfile:"موجودہ پروفائل",switchTo:"تبدیل کریں",demo:"ڈیمو",session:"دو پیمائشوں کا سیشن",hidden:"چھپا ہوا"}
};

/* ---- اتطمن: name + accounts/notifications strings (all 6 languages) ---- */
const EXTRA_I18N = {
ar:{appName:"اتطمن",authWelcome:"أهلًا بيك. سجّل بحسابك عشان قياساتك تبقى ليك لوحدك، أو كمّل كضيف.",
signIn:"تسجيل الدخول",createAccount:"حساب جديد",yourName:"اسمك",email:"البريد الإلكتروني (Gmail)",password:"كلمة السر",
continueGuest:"المتابعة كضيف",account:"الحساب",logout:"تسجيل الخروج / تبديل الحساب",guest:"ضيف",
authNote:"الحساب ده بيتحفظ على تليفونك بس، وبيفصل بيانات كل شخص عن التاني. تسجيل الدخول الحقيقي بحساب Google هييجي في خطوة جاية.",
authBadEmail:"اكتب بريد إلكتروني صحيح",authShortPass:"كلمة السر لازم تكون 6 حروف على الأقل",authNameRequired:"اكتب اسمك",
authExists:"في حساب مسجل بالبريد ده، سجّل دخول بدل كده",authNoAccount:"مفيش حساب بالبريد ده، اعمل حساب جديد",
authWrongPass:"كلمة السر مش صحيحة",welcomeBack:(n)=>`أهلًا بيك يا ${n}`,accountCreated:"اتعمل حسابك، أهلًا بيك في اتطمن",
loggedInAs:(n,e)=>`مسجل دخول: ${n} (${e})`,guestLine:"انت بتستخدم التطبيق كضيف. اعمل حساب عشان بياناتك تبقى منفصلة ومحفوظة باسمك.",
notifications:"الإشعارات",enableNotif:"تفعيل الإشعارات",testNotif:"إشعار تجريبي",exactAlarm:"السماح بالتنبيه في المعاد بالظبط",
notifExplain:"عشان تذكير الدواء يوصلك في معاده بالظبط حتى والتطبيق مقفول، فعّل الإشعارات ووافق على إذن التنبيهات. أندرويد 13 وأحدث بيطلب الإذن ده منك.",
notifOn:"الإشعارات مفعّلة، والتذكيرات هتوصلك في معادها.",notifOff:"الإشعارات مش مفعّلة لسه، فعّلها عشان ما يفوتكش معاد دواء.",
notifDenied:"الإشعارات مرفوضة من إعدادات التليفون. افتح إعدادات التطبيق واسمح بالإشعارات.",
notifTestTitle:"اتطمن — إشعار تجريبي",notifTestBody:"تمام، الإشعارات شغالة وهتوصلك في معادها.",
medReminderTitle:"معاد الدواء",medReminderBody:(n,d)=>`خد ${n}${d?" — "+d:""} دلوقتي. صحتك بالدنيا.`,
notifScheduled:"اتظبطت تذكيرات أدويتك في مواعيدها",exactAlarmNote:"عشان التنبيه ييجي في الدقيقة بالظبط، اسمح بـ«المنبهات والتذكيرات» للتطبيق من الإعدادات.",
pushNote:"تذكيرات الدواء بتوصل كإشعارات في معادها حتى والتطبيق مقفول، بعد تفعيل الإشعارات من فوق. أوقات الهدوء مش بتلغي تذكير الدواء."},
en:{appName:"Ittammen — Rest Assured",authWelcome:"Welcome. Sign in so your readings are yours alone, or continue as a guest.",
signIn:"Sign in",createAccount:"Create account",yourName:"Your name",email:"Email (Gmail)",password:"Password",
continueGuest:"Continue as guest",account:"Account",logout:"Log out / switch account",guest:"Guest",
authNote:"This account is stored only on your phone and keeps each person's data separate. Real Sign in with Google is coming in a later step.",
authBadEmail:"Enter a valid email address",authShortPass:"Password must be at least 6 characters",authNameRequired:"Enter your name",
authExists:"An account with this email exists — sign in instead",authNoAccount:"No account with this email — create one",
authWrongPass:"Wrong password",welcomeBack:(n)=>`Welcome back, ${n}`,accountCreated:"Account created — welcome to Ittammen",
loggedInAs:(n,e)=>`Signed in: ${n} (${e})`,guestLine:"You are using the app as a guest. Create an account so your data stays separate under your name.",
notifications:"Notifications",enableNotif:"Enable notifications",testNotif:"Test notification",exactAlarm:"Allow exact-time alarms",
notifExplain:"So medication reminders arrive exactly on time even when the app is closed, enable notifications and allow the permission. Android 13+ asks for this permission.",
notifOn:"Notifications are on — reminders will arrive on time.",notifOff:"Notifications are not enabled yet — turn them on so you never miss a dose.",
notifDenied:"Notifications are blocked in phone settings. Open the app settings and allow notifications.",
notifTestTitle:"Ittammen — test notification",notifTestBody:"Great, notifications work and will arrive on time.",
medReminderTitle:"Medication time",medReminderBody:(n,d)=>`Take ${n}${d?" — "+d:""} now. Take care.`,
notifScheduled:"Your medication reminders are scheduled",exactAlarmNote:"For minute-exact alerts, allow “Alarms & reminders” for the app in Settings.",
pushNote:"Medication reminders arrive as notifications on time, even when the app is closed, once notifications are enabled above. Quiet hours never cancel a medication reminder."},
fr:{appName:"Ittammen — Rassurez-vous",authWelcome:"Bienvenue. Connectez-vous pour que vos mesures restent les vôtres, ou continuez en invité.",
signIn:"Se connecter",createAccount:"Créer un compte",yourName:"Votre nom",email:"E-mail (Gmail)",password:"Mot de passe",
continueGuest:"Continuer en invité",account:"Compte",logout:"Se déconnecter / changer de compte",guest:"Invité",
authNote:"Ce compte est stocké uniquement sur votre téléphone et sépare les données de chacun. La vraie connexion Google arrivera plus tard.",
authBadEmail:"Entrez un e-mail valide",authShortPass:"Le mot de passe doit faire au moins 6 caractères",authNameRequired:"Entrez votre nom",
authExists:"Un compte existe déjà avec cet e-mail — connectez-vous",authNoAccount:"Aucun compte avec cet e-mail — créez-en un",
authWrongPass:"Mot de passe incorrect",welcomeBack:(n)=>`Bon retour, ${n}`,accountCreated:"Compte créé — bienvenue sur Ittammen",
loggedInAs:(n,e)=>`Connecté : ${n} (${e})`,guestLine:"Vous utilisez l'application en invité. Créez un compte pour garder vos données séparées.",
notifications:"Notifications",enableNotif:"Activer les notifications",testNotif:"Notification de test",exactAlarm:"Autoriser les alarmes exactes",
notifExplain:"Pour recevoir les rappels de médicaments à l'heure exacte même application fermée, activez les notifications. Android 13+ demande cette autorisation.",
notifOn:"Notifications activées — les rappels arriveront à l'heure.",notifOff:"Notifications pas encore activées — activez-les pour ne manquer aucune dose.",
notifDenied:"Notifications bloquées dans les réglages du téléphone. Autorisez-les dans les réglages de l'application.",
notifTestTitle:"Ittammen — test",notifTestBody:"Parfait, les notifications fonctionnent.",
medReminderTitle:"Heure du médicament",medReminderBody:(n,d)=>`Prenez ${n}${d?" — "+d:""} maintenant. Prenez soin de vous.`,
notifScheduled:"Vos rappels de médicaments sont programmés",exactAlarmNote:"Pour des alertes à la minute près, autorisez « Alarmes et rappels » dans les Réglages.",
pushNote:"Les rappels arrivent en notification à l'heure, même application fermée, une fois les notifications activées. Les heures de silence n'annulent jamais un rappel."},
es:{appName:"Ittammen — Tranquilo",authWelcome:"Bienvenido. Inicia sesión para que tus mediciones sean solo tuyas, o continúa como invitado.",
signIn:"Iniciar sesión",createAccount:"Crear cuenta",yourName:"Tu nombre",email:"Correo (Gmail)",password:"Contraseña",
continueGuest:"Continuar como invitado",account:"Cuenta",logout:"Cerrar sesión / cambiar de cuenta",guest:"Invitado",
authNote:"Esta cuenta se guarda solo en tu teléfono y separa los datos de cada persona. El inicio real con Google llegará después.",
authBadEmail:"Ingresa un correo válido",authShortPass:"La contraseña debe tener al menos 6 caracteres",authNameRequired:"Ingresa tu nombre",
authExists:"Ya hay una cuenta con este correo — inicia sesión",authNoAccount:"No hay cuenta con este correo — crea una",
authWrongPass:"Contraseña incorrecta",welcomeBack:(n)=>`Hola de nuevo, ${n}`,accountCreated:"Cuenta creada — bienvenido a Ittammen",
loggedInAs:(n,e)=>`Sesión: ${n} (${e})`,guestLine:"Usas la app como invitado. Crea una cuenta para mantener tus datos separados.",
notifications:"Notificaciones",enableNotif:"Activar notificaciones",testNotif:"Notificación de prueba",exactAlarm:"Permitir alarmas exactas",
notifExplain:"Para que los recordatorios lleguen a la hora exacta incluso con la app cerrada, activa las notificaciones. Android 13+ pide este permiso.",
notifOn:"Notificaciones activadas — los recordatorios llegarán a tiempo.",notifOff:"Notificaciones aún no activadas — actívalas para no perder ninguna dosis.",
notifDenied:"Notificaciones bloqueadas en ajustes del teléfono. Permítelas en los ajustes de la app.",
notifTestTitle:"Ittammen — prueba",notifTestBody:"Perfecto, las notificaciones funcionan.",
medReminderTitle:"Hora del medicamento",medReminderBody:(n,d)=>`Toma ${n}${d?" — "+d:""} ahora. Cuídate.`,
notifScheduled:"Tus recordatorios están programados",exactAlarmNote:"Para alertas al minuto exacto, permite «Alarmas y recordatorios» en Ajustes.",
pushNote:"Los recordatorios llegan como notificación a tiempo, incluso con la app cerrada, al activar las notificaciones. Las horas de silencio nunca cancelan un recordatorio."},
tr:{appName:"Ittammen — İçiniz Rahat Olsun",authWelcome:"Hoş geldiniz. Ölçümleriniz size özel olsun diye giriş yapın veya misafir olarak devam edin.",
signIn:"Giriş yap",createAccount:"Hesap oluştur",yourName:"Adınız",email:"E-posta (Gmail)",password:"Şifre",
continueGuest:"Misafir olarak devam et",account:"Hesap",logout:"Çıkış yap / hesap değiştir",guest:"Misafir",
authNote:"Bu hesap yalnızca telefonunuzda saklanır ve herkesin verisini ayırır. Gerçek Google ile giriş daha sonra gelecek.",
authBadEmail:"Geçerli bir e-posta girin",authShortPass:"Şifre en az 6 karakter olmalı",authNameRequired:"Adınızı girin",
authExists:"Bu e-postayla hesap var — giriş yapın",authNoAccount:"Bu e-postayla hesap yok — oluşturun",
authWrongPass:"Yanlış şifre",welcomeBack:(n)=>`Tekrar hoş geldiniz, ${n}`,accountCreated:"Hesap oluşturuldu — Ittammen'e hoş geldiniz",
loggedInAs:(n,e)=>`Giriş: ${n} (${e})`,guestLine:"Uygulamayı misafir olarak kullanıyorsunuz. Verileriniz ayrı kalsın diye hesap oluşturun.",
notifications:"Bildirimler",enableNotif:"Bildirimleri etkinleştir",testNotif:"Test bildirimi",exactAlarm:"Tam zamanlı alarmlara izin ver",
notifExplain:"İlaç hatırlatmaları uygulama kapalıyken bile tam zamanında gelsin diye bildirimleri etkinleştirin. Android 13+ bu izni ister.",
notifOn:"Bildirimler açık — hatırlatmalar zamanında gelecek.",notifOff:"Bildirimler henüz etkin değil — doz kaçırmamak için açın.",
notifDenied:"Bildirimler telefon ayarlarında engelli. Uygulama ayarlarından izin verin.",
notifTestTitle:"Ittammen — test bildirimi",notifTestBody:"Harika, bildirimler çalışıyor.",
medReminderTitle:"İlaç zamanı",medReminderBody:(n,d)=>`${n}${d?" — "+d:""} şimdi alın. Kendinize iyi bakın.`,
notifScheduled:"İlaç hatırlatmalarınız ayarlandı",exactAlarmNote:"Dakikası dakikasına uyarı için Ayarlar'da «Alarmlar ve hatırlatmalar»a izin verin.",
pushNote:"Bildirimler etkinleştirildiğinde hatırlatmalar uygulama kapalıyken bile zamanında gelir. Sessiz saatler ilaç hatırlatmasını asla iptal etmez."},
ur:{appName:"اتطمن — مطمئن رہیں",authWelcome:"خوش آمدید۔ سائن ان کریں تاکہ آپ کی پیمائشیں صرف آپ کی رہیں، یا مہمان کے طور پر جاری رکھیں۔",
signIn:"سائن ان",createAccount:"اکاؤنٹ بنائیں",yourName:"آپ کا نام",email:"ای میل (Gmail)",password:"پاس ورڈ",
continueGuest:"مہمان کے طور پر جاری رکھیں",account:"اکاؤنٹ",logout:"لاگ آؤٹ / اکاؤنٹ بدلیں",guest:"مہمان",
authNote:"یہ اکاؤنٹ صرف آپ کے فون پر محفوظ ہوتا ہے اور ہر شخص کا ڈیٹا الگ رکھتا ہے۔ اصل Google سائن ان بعد میں آئے گا۔",
authBadEmail:"درست ای میل درج کریں",authShortPass:"پاس ورڈ کم از کم 6 حروف کا ہو",authNameRequired:"اپنا نام درج کریں",
authExists:"اس ای میل سے اکاؤنٹ موجود ہے — سائن ان کریں",authNoAccount:"اس ای میل سے کوئی اکاؤنٹ نہیں — بنائیں",
authWrongPass:"غلط پاس ورڈ",welcomeBack:(n)=>`دوبارہ خوش آمدید، ${n}`,accountCreated:"اکاؤنٹ بن گیا — اتطمن میں خوش آمدید",
loggedInAs:(n,e)=>`سائن ان: ${n} (${e})`,guestLine:"آپ مہمان کے طور پر ایپ استعمال کر رہے ہیں۔ ڈیٹا الگ رکھنے کے لیے اکاؤنٹ بنائیں۔",
notifications:"نوٹیفکیشنز",enableNotif:"نوٹیفکیشنز فعال کریں",testNotif:"ٹیسٹ نوٹیفکیشن",exactAlarm:"عین وقت کے الارم کی اجازت دیں",
notifExplain:"تاکہ دوائی کی یاد دہانی ایپ بند ہونے پر بھی عین وقت پر آئے، نوٹیفکیشنز فعال کریں۔ Android 13+ یہ اجازت مانگتا ہے۔",
notifOn:"نوٹیفکیشنز آن ہیں — یاد دہانیاں وقت پر آئیں گی۔",notifOff:"نوٹیفکیشنز ابھی فعال نہیں — خوراک نہ چھوٹے اس لیے آن کریں۔",
notifDenied:"فون سیٹنگز میں نوٹیفکیشنز بند ہیں۔ ایپ سیٹنگز میں اجازت دیں۔",
notifTestTitle:"اتطمن — ٹیسٹ نوٹیفکیشن",notifTestBody:"بہترین، نوٹیفکیشنز کام کر رہی ہیں۔",
medReminderTitle:"دوائی کا وقت",medReminderBody:(n,d)=>`${n}${d?" — "+d:""} ابھی لیں۔ اپنا خیال رکھیں۔`,
notifScheduled:"آپ کی دوائیوں کی یاد دہانیاں مقرر ہو گئیں",exactAlarmNote:"منٹ کے حساب سے الرٹ کے لیے سیٹنگز میں «الارم اور یاد دہانیاں» کی اجازت دیں۔",
pushNote:"نوٹیفکیشنز فعال ہونے پر یاد دہانیاں ایپ بند ہونے پر بھی وقت پر آتی ہیں۔ خاموش اوقات دوائی کی یاد دہانی کبھی منسوخ نہیں کرتے۔"}
};
for (const k of Object.keys(EXTRA_I18N)) Object.assign(I18N[k], EXTRA_I18N[k]);

const RTL = ["ar","ur"];

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const DAY = 86400000;
const todayKey = (d = new Date()) => d.toISOString().slice(0, 10);

function normalizeDigits(s) {
  return String(s ?? "").replace(/[٠-٩]/g, (c) => "٠١٢٣٤٥٦٧٨٩".indexOf(c))
    .replace(/[۰-۹]/g, (c) => "۰۱۲۳۴۵۶۷۸۹".indexOf(c)).replace(/٫/g, ".").replace(/,/g, ".");
}
const num = (s) => { const v = parseFloat(normalizeDigits(s)); return Number.isFinite(v) ? v : NaN; };

function seedData() {
  const now = Date.now(); const glucose = []; const bp = [];
  const gvals = [[6,142,"fasting"],[6,178,"after"],[5,128,"fasting"],[5,165,"after"],[4,151,"fasting"],[3,119,"fasting"],[3,172,"after"],[2,134,"fasting"],[1,126,"fasting"],[1,158,"after"],[0,131,"fasting"]];
  gvals.forEach(([d,v,c],i)=>glucose.push({id:uid()+i,ts:now-d*DAY-(c==="fasting"?3:0)*3600000,value:v,context:c,note:"",demo:true}));
  const bvals = [[6,138,86,76],[5,132,84,74],[4,141,88,78],[3,128,82,72],[2,134,85,75],[1,130,83,73],[0,127,81,71]];
  bvals.forEach(([d,s,di,p],i)=>bp.push({id:uid()+"b"+i,ts:now-d*DAY-2*3600000,sys:s,dia:di,pulse:p,session:true,demo:true}));
  return { glucose, bp,
    meds:[{id:uid()+"m1",name:"Metformin 500mg",dose:"1",times:["08:00","20:00"],stock:24,demo:true},
          {id:uid()+"m2",name:"Amlodipine 5mg",dose:"1",times:["08:00"],stock:6,demo:true}],
    checks:{}, habits:{}, demo:true };
}
function defaultState(profileName = "Mohamed", demo = true) {
  const pid = uid();
  const data = demo ? seedData() : { glucose:[], bp:[], meds:[], checks:{}, habits:{}, demo:false };
  return { lang:"ar", largeFont:false, unit:"mg", hide:false, pin:"", quietFrom:"23:00", quietTo:"07:00",
    activeProfile:pid, profiles:[{id:pid,name:profileName}], data:{ [pid]: data } };
}

/* ---- On-device accounts (email + password, or guest) ----
   Accounts live only in this phone's localStorage. Passwords are stored as a
   salted SHA-256 hash, never in plain text and never sent anywhere.
   Real "Sign in with Google" needs a Google Cloud OAuth client — future step.
   Each account's app data is partitioned under its own storage key. */
const ACCOUNTS_KEY = "ittammen_accounts_v1";
const SESSION_KEY = "ittammen_session_v1";
const stateKeyFor = (accountId) => "ittammen_state_" + (accountId || "guest");
function loadAccounts() {
  try { return JSON.parse(localStorage.getItem(ACCOUNTS_KEY)) || []; } catch { return []; }
}
function saveAccounts(list) { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list)); }
function currentSession() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY)); } catch { return null; }
}
function setSession(s) {
  if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s));
  else localStorage.removeItem(SESSION_KEY);
}
let session = currentSession(); // {accountId} | {guest:true} | null
function currentAccount() {
  if (!session || session.guest) return null;
  return loadAccounts().find(a => a.id === session.accountId) || null;
}
async function hashPassword(password, salt) {
  const text = salt + ":" + password;
  if (crypto?.subtle) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  }
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57; // fallback (non-secure contexts)
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677);
  }
  return (h2 >>> 0).toString(16) + (h1 >>> 0).toString(16);
}
function loadStateFor(accountId, profileName, demo) {
  try {
    const raw = localStorage.getItem(stateKeyFor(accountId));
    if (raw) { const s = JSON.parse(raw); if (s.data && s.data[s.activeProfile]) return s; }
  } catch {}
  // Migrate pre-account data (dbp_v1) into the guest partition, once.
  if (!accountId) {
    try {
      const legacy = localStorage.getItem("dbp_v1");
      if (legacy) { const s = JSON.parse(legacy);
        if (s.data && s.data[s.activeProfile]) return s; }
    } catch {}
  }
  return defaultState(profileName, demo);
}
let state = loadStateFor(session && !session.guest ? session.accountId : null);
const save = () => localStorage.setItem(
  stateKeyFor(session && !session.guest ? session.accountId : null), JSON.stringify(state));
const D = () => state.data[state.activeProfile];
const t = () => I18N[state.lang] || I18N.ar;
let reportDaysSel = 30, gContextSel = "fasting", gTagSel = "", editingId = null, lowTimerInt = null;

function toast(msg) { const el = $("#toast"); el.textContent = msg; el.classList.remove("hidden");
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.add("hidden"), 2600); }
const fmtDate = (ts) => new Intl.DateTimeFormat(state.lang === "ar" ? "ar-EG-u-nu-latn" : state.lang,
  { day:"numeric", month:"short", hour:"2-digit", minute:"2-digit" }).format(new Date(ts));
const avg = (arr) => arr.length ? arr.reduce((a,b)=>a+b,0)/arr.length : null;
const since = (arr, days) => arr.filter(x => x.ts >= Date.now() - days*DAY);
const dispG = (mg) => state.hide ? "•••" : (state.unit === "mmol" ? (mg/18).toFixed(1) : Math.round(mg));
const unitLabel = () => state.unit === "mmol" ? "mmol/L" : "mg/dL";
function bpCat(sys, dia) { const L = t();
  if (sys >= 180 || dia >= 120) return [L.bpCrisis,"bad"];
  if (sys >= 140 || dia >= 90) return [L.bpHigh2,"bad"];
  if (sys >= 130 || dia >= 80) return [L.bpHigh1,"warn"];
  if (sys >= 120) return [L.bpElevated,"warn"];
  return [L.bpNormal,"ok"]; }
function gCat(v) { const L = t(); return v < 70 ? [L.gLow,"bad"] : v <= 180 ? [L.gOk,"ok"] : [L.gHigh,"warn"]; }

function applyI18n() {
  const L = t();
  document.documentElement.lang = state.lang;
  document.documentElement.dir = RTL.includes(state.lang) ? "rtl" : "ltr";
  document.title = L.appName;
  $$("[data-i18n]").forEach(el => { const k = el.dataset.i18n; if (L[k]) el.textContent = L[k]; });
  $$("[data-i18n-ph]").forEach(el => { const k = el.dataset.i18nPh; if (L[k]) el.placeholder = L[k]; });
  $("#langSelect").value = state.lang;
  document.body.classList.toggle("large", !!state.largeFont);
  $("#largeFont").checked = !!state.largeFont;
  $("#hideReadings").checked = !!state.hide;
  $("#quietFrom").value = state.quietFrom; $("#quietTo").value = state.quietTo;
  $("#unitToggle").textContent = unitLabel();
  renderTags();
}
function renderTags() {
  $("#gTags").innerHTML = t().tags.map(tag =>
    `<button type="button" class="chip ${gTagSel===tag?"sel":""}" data-tag="${tag}">${tag}</button>`).join("");
  $$("#gTags .chip").forEach(b => b.onclick = () => { gTagSel = gTagSel === b.dataset.tag ? "" : b.dataset.tag; renderTags(); });
}

function renderHome() {
  const L = t(), d = D();
  const prof = state.profiles.find(p => p.id === state.activeProfile);
  $("#profileLine").textContent = `${L.activeProfile}: ${prof ? prof.name : ""}`;
  $("#demoBanner").classList.toggle("hidden", !d.demo);
  const g = [...d.glucose].sort((a,b)=>b.ts-a.ts)[0];
  const b = [...d.bp].sort((a,b)=>b.ts-a.ts)[0];
  $("#lastGlucose").textContent = g ? dispG(g.value) : "—";
  $("#lastGlucoseSub").innerHTML = g ? `${unitLabel()} · ${fmtDate(g.ts)} <span class="badge ${gCat(g.value)[1]}">${gCat(g.value)[0]}</span>` : L.noData;
  $("#lastBp").textContent = b ? (state.hide ? "•••/•••" : `${b.sys}/${b.dia}`) : "—";
  $("#lastBpSub").innerHTML = b ? `${fmtDate(b.ts)} <span class="badge ${bpCat(b.sys,b.dia)[1]}">${bpCat(b.sys,b.dia)[0]}</span>` : L.noData;

  const g7 = avg(since(d.glucose,7).map(x=>x.value)), g30 = avg(since(d.glucose,30).map(x=>x.value));
  const g30arr = since(d.glucose,30);
  const tir = g30arr.length ? Math.round(g30arr.filter(x=>x.value>=70&&x.value<=180).length/g30arr.length*100) : null;
  const b7 = since(d.bp,7);
  const b7txt = b7.length ? `${Math.round(avg(b7.map(x=>x.sys)))}/${Math.round(avg(b7.map(x=>x.dia)))}` : "—";
  const morning = b7.filter(x=>new Date(x.ts).getHours()<12), evening = b7.filter(x=>new Date(x.ts).getHours()>=17);
  const bpTxt = (arr) => arr.length ? `${Math.round(avg(arr.map(x=>x.sys)))}/${Math.round(avg(arr.map(x=>x.dia)))}` : "—";
  const fasting = avg(since(d.glucose,30).filter(x=>x.context==="fasting").map(x=>x.value));
  const after = avg(since(d.glucose,30).filter(x=>x.context==="after").map(x=>x.value));
  const cell = (v,label) => `<div class="cell"><b>${state.hide?"•••":v}</b><span>${label}</span></div>`;
  $("#summaryGrid").innerHTML =
    cell(g7?dispG(g7):"—", L.avg7) + cell(g30?dispG(g30):"—", L.avg30) +
    cell(tir===null?"—":tir+"%", L.tir) + cell(b7txt, L.bpAvg7) +
    cell(bpTxt(morning), L.morning) + cell(bpTxt(evening), L.evening) +
    cell(fasting?dispG(fasting):"—", L.fastingAvg) + cell(after?dispG(after):"—", L.afterAvg);

  renderTodayMeds();
  const weekCount = since(d.glucose,7).length + since(d.bp,7).length;
  $("#weeklySummary").textContent = weekCount === 0 ? L.weeklyNone :
    L.weeklyText(weekCount, g7 ? L.weeklyG(dispG(g7)+" "+unitLabel()) : "", b7.length ? L.weeklyB(b7txt) : "");
}
function doseKey(medId, time) { return `${todayKey()}|${medId}|${time}`; }
function renderTodayMeds() {
  const L = t(), d = D();
  if (!d.meds.length) { $("#todayMeds").innerHTML = `<p class="hint">${L.noMeds}</p>`; return; }
  $("#todayMeds").innerHTML = d.meds.flatMap(m => (m.times.length?m.times:["08:00"]).map(time => {
    const st = d.checks[doseKey(m.id,time)] || "";
    return `<div class="list-item"><div><strong>${m.name}</strong> <span class="meta">${m.dose||""} · ${time}</span>
      ${st==="taken"?`<span class="badge ok">${L.taken}</span>`:st==="skipped"?`<span class="badge warn">${L.skipped}</span>`:
        st.startsWith("snooze:")?`<span class="badge warn">${L.snoozedTo} ${st.slice(7)}</span>`:""}
      ${m.stock!==null&&m.stock!==undefined&&m.stock<=7?`<div class="meta" style="color:var(--amber)">${L.lowStock} (${m.stock} ${L.tablets})</div>`:""}
      </div><div class="row">
      <button class="icon-btn" data-dose="taken" data-med="${m.id}" data-time="${time}" title="${L.taken}">✓</button>
      <button class="icon-btn" data-dose="snooze" data-med="${m.id}" data-time="${time}" title="${L.snooze}">◷</button>
      <button class="icon-btn" data-dose="skip" data-med="${m.id}" data-time="${time}" title="${L.skip}">↷</button>
      </div></div>`;
  })).join("");
  $$("#todayMeds [data-dose]").forEach(btn => btn.onclick = () => {
    const d2 = D(), med = d2.meds.find(m=>m.id===btn.dataset.med), key = doseKey(btn.dataset.med, btn.dataset.time);
    if (btn.dataset.dose === "taken") { if (d2.checks[key] !== "taken" && med && med.stock > 0) med.stock--; d2.checks[key] = "taken"; }
    else if (btn.dataset.dose === "skip") d2.checks[key] = "skipped";
    else { const dt = new Date(Date.now()+15*60000);
      d2.checks[key] = "snooze:" + dt.toTimeString().slice(0,5);
      if (med) scheduleSnoozeReminder(med, 15); }
    save(); renderHome(); renderMeds();
  });
}
function chartSVG(points, color, min, max) {
  if (points.length < 2) return `<p class="hint">${t().noData}</p>`;
  const w=640,h=200,p=28;
  const xs = points.map((_,i)=>p+i*(w-2*p)/(points.length-1));
  const ys = points.map(v=>h-p-((v-min)/(max-min))*(h-2*p));
  const line = points.map((_,i)=>`${xs[i].toFixed(1)},${ys[i].toFixed(1)}`).join(" ");
  const dots = points.map((v,i)=>`<circle cx="${xs[i]}" cy="${ys[i]}" r="4" fill="${color}"><title>${Math.round(v)}</title></circle>`).join("");
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img"><polyline points="${line}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${dots}</svg>`;
}
function renderTrends() {
  const L = t(), d = D();
  const g = [...d.glucose].sort((a,b)=>a.ts-b.ts).slice(-30);
  $("#glucoseChart").innerHTML = chartSVG(g.map(x=>x.value), "#0f766e", 40, 260);
  const b = [...d.bp].sort((a,b)=>a.ts-b.ts).slice(-30);
  $("#bpChart").innerHTML = b.length < 2 ? `<p class="hint">${L.noData}</p>` :
    chartSVG(b.map(x=>x.sys), "#0369a1", 60, 190) + chartSVG(b.map(x=>x.dia), "#7dd3fc", 60, 190);
  const items = [
    ...d.glucose.map(x=>({type:"g",...x})), ...d.bp.map(x=>({type:"b",...x}))
  ].sort((a,b2)=>b2.ts-a.ts).slice(0,60);
  $("#history").innerHTML = items.length ? items.map(x => x.type==="g"
    ? `<div class="list-item"><div><strong>${state.hide?"•••":dispG(x.value)+" "+unitLabel()}</strong>
       <span class="badge ${gCat(x.value)[1]}">${gCat(x.value)[0]}</span>
       <div class="meta">${fmtDate(x.ts)} · ${L[x.context==="after"?"afterMeal":x.context]||""} ${x.note?"· "+x.note:""} ${x.demo?"· "+L.demo:""}</div></div>
       <div class="row"><button class="icon-btn" data-edit-g="${x.id}">${L.edit}</button>
       <button class="icon-btn" data-del-g="${x.id}">${L.del}</button></div></div>`
    : `<div class="list-item"><div><strong>${state.hide?"•••/•••":x.sys+"/"+x.dia}</strong>
       <span class="badge ${bpCat(x.sys,x.dia)[1]}">${bpCat(x.sys,x.dia)[0]}</span>
       <div class="meta">${fmtDate(x.ts)}${x.pulse?" · ♥ "+x.pulse:""} ${x.session?"· "+L.session:""} ${x.demo?"· "+L.demo:""}</div></div>
       <div class="row"><button class="icon-btn" data-del-b="${x.id}">${L.del}</button></div></div>`
  ).join("") : `<p class="hint">${L.noData}</p>`;
  $$("#history [data-del-g]").forEach(bn=>bn.onclick=()=>{ D().glucose=D().glucose.filter(x=>x.id!==bn.dataset.delG); $("#authLang").value = state.lang;
save(); renderAll(); switchTab("home");
if (!session) { showAuth(true); setAuthMode("login"); }
else scheduleReminders(); toast(L.deleted); });
  $$("#history [data-del-b]").forEach(bn=>bn.onclick=()=>{ D().bp=D().bp.filter(x=>x.id!==bn.dataset.delB); $("#authLang").value = state.lang;
save(); renderAll(); switchTab("home");
if (!session) { showAuth(true); setAuthMode("login"); }
else scheduleReminders(); toast(L.deleted); });
  $$("#history [data-edit-g]").forEach(bn=>bn.onclick=()=>{
    const rec = D().glucose.find(x=>x.id===bn.dataset.editG); if(!rec) return;
    editingId = rec.id; switchTab("log"); showLogType("glucose");
    $("#gValue").value = state.unit==="mmol" ? (rec.value/18).toFixed(1) : rec.value;
    gContextSel = rec.context; syncContextChips();
  });
}
function renderMeds() {
  const L = t(), d = D();
  $("#medList").innerHTML = d.meds.length ? d.meds.map(m =>
    `<div class="list-item"><div><strong>${m.name}</strong> <span class="meta">${m.dose||""}</span>
     <div class="meta">${(m.times||[]).join(" · ")}${m.stock!==null&&m.stock!==undefined?` · ${L.stockLeft} ${m.stock} ${L.tablets}`:""} ${m.demo?"· "+L.demo:""}</div>
     ${m.stock!==null&&m.stock!==undefined&&m.stock<=7?`<div class="meta" style="color:var(--amber)">${L.lowStock}</div>`:""}</div>
     <button class="icon-btn" data-del-med="${m.id}">${L.del}</button></div>`).join("")
    : `<p class="hint">${L.noMeds}</p>`;
  $$("#medList [data-del-med]").forEach(bn=>bn.onclick=()=>{ D().meds=D().meds.filter(m=>m.id!==bn.dataset.delMed); $("#authLang").value = state.lang;
save(); renderAll(); switchTab("home");
if (!session) { showAuth(true); setAuthMode("login"); }
else scheduleReminders(); toast(L.deleted); scheduleReminders(); });
}
function renderMore() {
  const L = t(), d = D(), h = d.habits[todayKey()] || {water:0,steps:"",weight:""};
  $("#waterVal").textContent = h.water || 0;
  $("#stepsInput").value = h.steps || ""; $("#weightInput").value = h.weight || "";
  let streak = 0, grace = 1;
  for (let i = 0; i < 365; i++) {
    const day = todayKey(new Date(Date.now()-i*DAY));
    const active = d.habits[day] || d.glucose.some(x=>todayKey(new Date(x.ts))===day) || d.bp.some(x=>todayKey(new Date(x.ts))===day);
    if (active) streak++; else if (i>0 && grace>0) grace--; else if (i>0) break;
  }
  $("#streakLine").textContent = L.streak(streak);
  $("#profileList").innerHTML = state.profiles.map(p =>
    `<div class="list-item"><strong>${p.name}</strong>${p.id===state.activeProfile
      ? `<span class="badge ok">${L.activeProfile}</span>`
      : `<button class="btn chip" data-switch="${p.id}">${L.switchTo}</button>`}</div>`).join("");
  $$("#profileList [data-switch]").forEach(bn=>bn.onclick=()=>{ state.activeProfile=bn.dataset.switch; $("#authLang").value = state.lang;
save(); renderAll(); switchTab("home");
if (!session) { showAuth(true); setAuthMode("login"); }
else scheduleReminders(); });
  const acc = currentAccount();
  $("#accountLine").textContent = acc ? L.loggedInAs(acc.name, acc.email) : L.guestLine;
  renderNotifStatus();
  updateWaLink();
}
function buildReport() {
  const L = t(), d = D(), days = reportDaysSel;
  const prof = state.profiles.find(p=>p.id===state.activeProfile);
  const g = since(d.glucose,days).sort((a,b)=>a.ts-b.ts), b = since(d.bp,days).sort((a,b2)=>a.ts-b2.ts);
  const lines = [L.reportTitle, `${L.reportProfile}: ${prof?prof.name:""} · ${L.reportDays(days)}`, ""];
  const gAvg = avg(g.map(x=>x.value));
  lines.push(`${L.reportGlucose} (${g.length})${gAvg?` · ${L.average}: ${Math.round(gAvg)} mg/dL`:""}`);
  g.forEach(x=>lines.push(`- ${fmtDate(x.ts)} · ${x.value} mg/dL · ${L[x.context==="after"?"afterMeal":x.context]||""}${x.note?" · "+x.note:""}`));
  lines.push("");
  const bAvg = b.length ? `${Math.round(avg(b.map(x=>x.sys)))}/${Math.round(avg(b.map(x=>x.dia)))}` : null;
  lines.push(`${L.reportBp} (${b.length})${bAvg?` · ${L.average}: ${bAvg}`:""}`);
  b.forEach(x=>lines.push(`- ${fmtDate(x.ts)} · ${x.sys}/${x.dia}${x.pulse?" · ♥ "+x.pulse:""}`));
  lines.push("", L.reportMeds);
  d.meds.forEach(m=>lines.push(`- ${m.name} ${m.dose||""} · ${(m.times||[]).join(", ")}`));
  lines.push("", L.disclaimer);
  return lines.join("\n");
}
function updateWaLink() { $("#waShare").href = "https://wa.me/?text=" + encodeURIComponent(buildReport()); }
function download(name, content, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([content], {type})); a.download = name; a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href), 2000);
}
function renderAll() { applyI18n(); renderHome(); renderTrends(); renderMeds(); renderMore(); }
function switchTab(name) {
  $("#topbar").classList.toggle("hidden", name !== "home");
  document.body.classList.toggle("no-topbar", name !== "home");
  $$(".tab").forEach(s=>s.classList.toggle("active", s.id==="tab-"+name));
  $$(".bottomnav button").forEach(b=>b.classList.toggle("active", b.dataset.tab===name));
  window.scrollTo({top:0});
}
function showLogType(type) {
  $("#glucoseForm").classList.toggle("hidden", type!=="glucose");
  $("#bpForm").classList.toggle("hidden", type!=="bp");
  $("#segGlucose").classList.toggle("active", type==="glucose");
  $("#segBp").classList.toggle("active", type==="bp");
}
function syncContextChips() { $$("#gContext .chip").forEach(c=>c.classList.toggle("sel", c.dataset.v===gContextSel)); }
function showLowGuidance(valueMg) {
  const L = t(), very = valueMg < 54;
  $("#lowTitle").textContent = very ? L.veryLowTitle : L.lowTitle;
  $("#lowBody").innerHTML = very ? L.veryLowBody : L.lowBody;
  $("#lowTimer").textContent = "";
  $("#lowModal").classList.remove("hidden");
}


/* ---- Notifications: medication reminders exactly on time ----
   Native: @capacitor/local-notifications (daily repeating, allowWhileIdle).
   Web fallback: Notification API + timers while the page is open. */
const LN = () => window.Capacitor?.Plugins?.LocalNotifications || null;
const isNative = () => !!(window.Capacitor?.isNativePlatform?.());
let webTimers = [];
function notifId(str) { let h = 0; for (let i=0;i<str.length;i++) h = (Math.imul(h,31) + str.charCodeAt(i)) | 0;
  return Math.abs(h % 2000000000) + 1; }
async function notifPermission() {
  const ln = LN();
  if (ln) { try { return (await ln.checkPermissions()).display; } catch { return "prompt"; } }
  return ("Notification" in window) ? Notification.permission : "denied";
}
async function requestNotifPermission() {
  const ln = LN();
  if (ln) { try { return (await ln.requestPermissions()).display; } catch { return "denied"; } }
  if ("Notification" in window) return Notification.requestPermission();
  return "denied";
}
async function cancelAllReminders() {
  webTimers.forEach(clearTimeout); webTimers = [];
  const ln = LN();
  if (ln) { try { const pend = await ln.getPending();
    if (pend.notifications.length) await ln.cancel({ notifications: pend.notifications.map(n => ({ id: n.id })) });
  } catch {} }
}
async function scheduleReminders() {
  await cancelAllReminders();
  if (!session) return;
  if ((await notifPermission()) !== "granted") { renderNotifStatus(); return; }
  const L = t(), d = D(), accountKey = session.guest ? "guest" : session.accountId;
  const ln = LN(); const list = [];
  for (const med of d.meds) for (const time of (med.times?.length ? med.times : ["08:00"])) {
    const [hour, minute] = time.split(":").map(Number);
    if (!Number.isFinite(hour) || !Number.isFinite(minute)) continue;
    const title = L.medReminderTitle, body = L.medReminderBody(med.name, med.dose || "");
    if (ln) list.push({ id: notifId(`${accountKey}|${med.id}|${time}`), title, body,
      schedule: { on: { hour, minute }, repeats: true, allowWhileIdle: true },
      extra: { medId: med.id, time } });
    else { // web: timer for the next occurrence while the page stays open
      const next = new Date(); next.setHours(hour, minute, 0, 0);
      if (next <= new Date()) next.setDate(next.getDate() + 1);
      webTimers.push(setTimeout(() => { try { new Notification(title, { body }); } catch {} scheduleReminders(); },
        next - Date.now()));
    }
  }
  if (ln && list.length) { try { await ln.schedule({ notifications: list }); } catch {} }
  renderNotifStatus();
}
async function scheduleSnoozeReminder(med, minutes = 15) {
  if ((await notifPermission()) !== "granted") return;
  const L = t(), at = new Date(Date.now() + minutes * 60000), ln = LN();
  const title = L.medReminderTitle, body = L.medReminderBody(med.name, med.dose || "");
  if (ln) { try { await ln.schedule({ notifications: [{ id: notifId("snooze|" + med.id + "|" + at.getTime()),
    title, body, schedule: { at, allowWhileIdle: true } }] }); } catch {} }
  else webTimers.push(setTimeout(() => { try { new Notification(title, { body }); } catch {} }, minutes * 60000));
}
async function renderNotifStatus() {
  const el = $("#notifStatus"); if (!el) return;
  const perm = await notifPermission(), L = t();
  el.textContent = perm === "granted" ? L.notifOn : perm === "denied" ? L.notifDenied : L.notifOff;
  const ln = LN(), btn = $("#exactAlarmBtn");
  if (ln?.checkExactNotificationSetting && btn) {
    try { const s = await ln.checkExactNotificationSetting();
      btn.classList.toggle("hidden", s.exact_alarm === "granted");
      if (s.exact_alarm !== "granted") el.textContent += " " + L.exactAlarmNote;
    } catch {}
  }
}
async function sendTestNotification() {
  const perm = await requestNotifPermission();
  if (perm !== "granted") { renderNotifStatus(); toast(t().notifDenied); return; }
  const L = t(), ln = LN();
  if (ln) { try { await ln.schedule({ notifications: [{ id: notifId("test|" + Date.now()),
    title: L.notifTestTitle, body: L.notifTestBody,
    schedule: { at: new Date(Date.now() + 2000), allowWhileIdle: true } }] }); } catch {} }
  else { try { new Notification(L.notifTestTitle, { body: L.notifTestBody }); } catch {} }
  toast(L.notifTestBody); scheduleReminders();
}

/* events */
$$(".bottomnav button").forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));
$$("[data-goto]").forEach(b=>b.onclick=()=>{ switchTab(b.dataset.goto); showLogType(b.dataset.logtype); });
$("#segGlucose").onclick=()=>showLogType("glucose");
$("#segBp").onclick=()=>showLogType("bp");
$("#langSelect").onchange=(e)=>{ state.lang=e.target.value; $("#authLang").value = state.lang;
save(); renderAll(); switchTab("home");
if (!session) { showAuth(true); setAuthMode("login"); }
else scheduleReminders(); };
$("#clearDemo").onclick=()=>{ const d=D(); d.glucose=d.glucose.filter(x=>!x.demo); d.bp=d.bp.filter(x=>!x.demo);
  d.meds=d.meds.filter(x=>!x.demo); d.demo=false; $("#authLang").value = state.lang;
save(); renderAll(); switchTab("home");
if (!session) { showAuth(true); setAuthMode("login"); }
else scheduleReminders(); toast(t().saved); };
$("#unitToggle").onclick=()=>{ state.unit = state.unit==="mg" ? "mmol" : "mg"; save(); applyI18n(); renderHome(); renderTrends(); };
$$("#gContext .chip").forEach(c=>c.onclick=()=>{ gContextSel=c.dataset.v; syncContextChips(); });

$("#keypad").innerHTML = ["1","2","3","4","5","6","7","8","9",".","0","⌫"].map(k=>`<button type="button" data-k="${k}">${k}</button>`).join("");
$$("#keypad button").forEach(b=>b.onclick=()=>{ const inp=$("#gValue");
  inp.value = b.dataset.k==="⌫" ? inp.value.slice(0,-1) : (inp.value + b.dataset.k).slice(0,6); });

$("#glucoseForm").onsubmit=(e)=>{ e.preventDefault(); const L=t();
  let v = num($("#gValue").value);
  if (state.unit==="mmol") v = v*18;
  if (!Number.isFinite(v) || v<20 || v>600) { $("#gError").textContent=L.invalidGlucose; return; }
  $("#gError").textContent=""; v=Math.round(v);
  const note = [gTagSel, $("#gNote").value.trim()].filter(Boolean).join(" · ");
  if (editingId) { const rec=D().glucose.find(x=>x.id===editingId);
    if (rec) { rec.value=v; rec.context=gContextSel; rec.note=note; } editingId=null; }
  else D().glucose.push({id:uid(),ts:Date.now(),value:v,context:gContextSel,note});
  $("#gValue").value=""; $("#gNote").value=""; gTagSel="";
  $("#authLang").value = state.lang;
save(); renderAll(); switchTab("home");
if (!session) { showAuth(true); setAuthMode("login"); }
else scheduleReminders(); toast(L.saved); switchTab("home");
  if (v<70) showLowGuidance(v);
};
function bpAvgPreview() {
  const s1=num($("#bpSys1").value),d1=num($("#bpDia1").value),s2=num($("#bpSys2").value),d2=num($("#bpDia2").value);
  $("#bpAvg").textContent = [s1,d1,s2,d2].every(Number.isFinite)
    ? `${Math.round((s1+s2)/2)}/${Math.round((d1+d2)/2)}` : "—";
}
["bpSys1","bpDia1","bpSys2","bpDia2"].forEach(id=>$("#"+id).addEventListener("input",bpAvgPreview));
$("#bpSession").onchange=(e)=>$("#bpSecond").classList.toggle("hidden",!e.target.checked);
$("#bpForm").onsubmit=(e)=>{ e.preventDefault(); const L=t();
  const session=$("#bpSession").checked;
  let sys=num($("#bpSys1").value), dia=num($("#bpDia1").value);
  const pulse=num($("#bpPulse").value);
  if (session) { const s2=num($("#bpSys2").value), d2=num($("#bpDia2").value);
    if ([sys,dia,s2,d2].every(Number.isFinite)) { sys=Math.round((sys+s2)/2); dia=Math.round((dia+d2)/2); }
    else { $("#bpError").textContent=L.invalidBp; return; } }
  if (![sys,dia].every(Number.isFinite) || sys<=dia || sys<60 || sys>280 || dia<30 || dia>180) {
    $("#bpError").textContent=L.invalidBp; return; }
  $("#bpError").textContent="";
  D().bp.push({id:uid(),ts:Date.now(),sys,dia,pulse:Number.isFinite(pulse)?pulse:null,session});
  ["bpSys1","bpDia1","bpSys2","bpDia2","bpPulse"].forEach(id=>$("#"+id).value=""); bpAvgPreview();
  $("#authLang").value = state.lang;
save(); renderAll(); switchTab("home");
if (!session) { showAuth(true); setAuthMode("login"); }
else scheduleReminders(); toast(L.saved); switchTab("home");
};
$("#medForm").onsubmit=(e)=>{ e.preventDefault(); const L=t();
  const name=$("#medName").value.trim();
  if (!name) { $("#medError").textContent=L.medNameRequired; return; }
  $("#medError").textContent="";
  const times=normalizeDigits($("#medTimes").value).split(/[,\s]+/).filter(x=>/^\d{1,2}:\d{2}$/.test(x));
  const stock=num($("#medStock").value);
  D().meds.push({id:uid(),name,dose:$("#medDose").value.trim(),times:times.length?times:["08:00"],
    stock:Number.isFinite(stock)?Math.round(stock):null});
  $("#medName").value="";$("#medDose").value="";$("#medTimes").value="";$("#medStock").value="";
  $("#authLang").value = state.lang;
save(); renderAll(); switchTab("home");
if (!session) { showAuth(true); setAuthMode("login"); }
else scheduleReminders(); toast(L.saved); scheduleReminders();
};
$("#quietFrom").onchange=(e)=>{ state.quietFrom=e.target.value; save(); };
$("#quietTo").onchange=(e)=>{ state.quietTo=e.target.value; save(); };

$("#waterPlus").onclick=()=>{ const d=D(),k=todayKey(); d.habits[k]=d.habits[k]||{water:0}; d.habits[k].water=(d.habits[k].water||0)+1; save(); renderMore(); };
$("#waterMinus").onclick=()=>{ const d=D(),k=todayKey(); d.habits[k]=d.habits[k]||{water:0}; d.habits[k].water=Math.max(0,(d.habits[k].water||0)-1); save(); renderMore(); };
$("#saveHabits").onclick=()=>{ const d=D(),k=todayKey(); d.habits[k]=d.habits[k]||{water:0};
  d.habits[k].steps=$("#stepsInput").value; d.habits[k].weight=$("#weightInput").value;
  save(); renderMore(); toast(t().saved); };
$("#addProfile").onclick=()=>{ const name=$("#newProfile").value.trim();
  if (!name) { toast(t().profileRequired); return; }
  const id=uid(); state.profiles.push({id,name});
  state.data[id]={glucose:[],bp:[],meds:[],checks:{},habits:{},demo:false};
  state.activeProfile=id; $("#newProfile").value=""; $("#authLang").value = state.lang;
save(); renderAll(); switchTab("home");
if (!session) { showAuth(true); setAuthMode("login"); }
else scheduleReminders(); };
$$("#reportDays .chip").forEach(c=>c.onclick=()=>{ reportDaysSel=+c.dataset.v;
  $$("#reportDays .chip").forEach(x=>x.classList.toggle("sel",x===c)); updateWaLink();
  if (!$("#reportText").classList.contains("hidden")) $("#reportText").textContent=buildReport(); });
$("#showReport").onclick=()=>{ const el=$("#reportText"); el.textContent=buildReport(); el.classList.remove("hidden"); updateWaLink(); };
$("#printReport").onclick=()=>{ $("#reportText").textContent=buildReport(); $("#reportText").classList.remove("hidden"); window.print(); };
$("#csvExport").onclick=()=>{ const d=D();
  const rows=[["type","date_iso","value","context_or_pulse","note"]];
  d.glucose.forEach(x=>rows.push(["glucose_mgdl",new Date(x.ts).toISOString(),x.value,x.context,(x.note||"").replace(/,/g,";")]));
  d.bp.forEach(x=>rows.push(["bp",new Date(x.ts).toISOString(),`${x.sys}/${x.dia}`,x.pulse||"",""]));
  download("ittammen.csv", rows.map(r=>r.join(",")).join("\n"), "text/csv"); };
$("#largeFont").onchange=(e)=>{ state.largeFont=e.target.checked; save(); applyI18n(); };
$("#hideReadings").onchange=(e)=>{ state.hide=e.target.checked; $("#authLang").value = state.lang;
save(); renderAll(); switchTab("home");
if (!session) { showAuth(true); setAuthMode("login"); }
else scheduleReminders(); };
$("#savePin").onclick=()=>{ const pin=normalizeDigits($("#pinSet").value).trim();
  if (pin.length<4) { toast(t().pinWrong); return; }
  state.pin=pin; $("#pinSet").value=""; save(); toast(t().pinSetOk); };
$("#removePin").onclick=()=>{ state.pin=""; save(); toast(t().pinRemoved); };
$("#backupExport").onclick=()=>{ download("ittammen-backup.json", JSON.stringify(state,null,2), "application/json"); toast(t().backupOk); };
$("#backupImport").onchange=(e)=>{ const f=e.target.files[0]; if(!f) return;
  f.text().then(txt=>{ try { const parsed=JSON.parse(txt);
      if (!parsed.data || !parsed.profiles) throw new Error("bad");
      state=parsed; $("#authLang").value = state.lang;
save(); renderAll(); switchTab("home");
if (!session) { showAuth(true); setAuthMode("login"); }
else scheduleReminders(); toast(t().restoreOk);
    } catch { toast(t().restoreBad); } }); };
$("#lowClose").onclick=()=>{ $("#lowModal").classList.add("hidden"); clearInterval(lowTimerInt); };
$("#lowStartTimer").onclick=()=>{ let remain=15*60; clearInterval(lowTimerInt);
  const tick=()=>{ $("#lowTimer").textContent=`${t().recheckIn} ${String(Math.floor(remain/60)).padStart(2,"0")}:${String(remain%60).padStart(2,"0")}`;
    if (remain--<=0) { clearInterval(lowTimerInt); $("#lowTimer").textContent="✓"; } };
  tick(); lowTimerInt=setInterval(tick,1000); };


/* ---- Auth screen + account switching ---- */
let authMode = "login";
function showAuth(show) { $("#authOverlay").classList.toggle("hidden", !show); }
function setAuthMode(mode) {
  authMode = mode;
  $("#authTabLogin").classList.toggle("active", mode === "login");
  $("#authTabSignup").classList.toggle("active", mode === "signup");
  $("#authNameRow").classList.toggle("hidden", mode !== "signup");
  $("#authSubmit").textContent = mode === "signup" ? t().createAccount : t().signIn;
  $("#authPassword").autocomplete = mode === "signup" ? "new-password" : "current-password";
  $("#authError").textContent = "";
}
async function enterApp(newSession, profileName, demo) {
  session = newSession; setSession(session);
  state = loadStateFor(session.guest ? null : session.accountId, profileName, demo);
  save(); showAuth(false); switchTab("home"); renderAll();
  await scheduleReminders();
  if ((await notifPermission()) === "prompt") renderNotifStatus();
}
$("#authTabLogin").onclick = () => setAuthMode("login");
$("#authTabSignup").onclick = () => setAuthMode("signup");
$("#authLang").onchange = (e) => { state.lang = e.target.value; save(); applyI18n(); setAuthMode(authMode); };
$("#guestBtn").onclick = async () => { await enterApp({ guest: true }); toast(t().welcomeBack(t().guest)); };
$("#authForm").onsubmit = async (e) => {
  e.preventDefault();
  const L = t(), email = $("#authEmail").value.trim().toLowerCase();
  const password = $("#authPassword").value, name = $("#authName").value.trim();
  const err = (m) => { $("#authError").textContent = m; };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return err(L.authBadEmail);
  if (password.length < 6) return err(L.authShortPass);
  const accounts = loadAccounts(), existing = accounts.find(a => a.email === email);
  if (authMode === "signup") {
    if (!name) return err(L.authNameRequired);
    if (existing) return err(L.authExists);
    const salt = uid() + uid();
    const acc = { id: uid(), name, email, salt, passHash: await hashPassword(password, salt), createdAt: Date.now() };
    accounts.push(acc); saveAccounts(accounts);
    await enterApp({ accountId: acc.id }, name, false);
    toast(L.accountCreated);
  } else {
    if (!existing) return err(L.authNoAccount);
    if ((await hashPassword(password, existing.salt)) !== existing.passHash) return err(L.authWrongPass);
    await enterApp({ accountId: existing.id }, existing.name, false);
    toast(L.welcomeBack(existing.name));
  }
};
$("#logoutBtn").onclick = async () => {
  await cancelAllReminders();
  session = null; setSession(null);
  sessionStorage.removeItem("dbp_unlocked");
  showAuth(true); setAuthMode("login");
};
$("#enableNotif").onclick = async () => {
  const perm = await requestNotifPermission();
  if (perm === "granted") { await scheduleReminders(); toast(t().notifScheduled); }
  else { renderNotifStatus(); toast(t().notifDenied); }
};
$("#testNotif").onclick = sendTestNotification;
$("#exactAlarmBtn").onclick = async () => {
  const ln = LN();
  if (ln?.changeExactNotificationSetting) { try { await ln.changeExactNotificationSetting(); } catch {} }
  setTimeout(renderNotifStatus, 800);
};

/* PIN gate */
if (session && state.pin && sessionStorage.getItem("dbp_unlocked")!=="1") $("#pinOverlay").classList.remove("hidden");
$("#pinUnlock").onclick=()=>{ if (normalizeDigits($("#pinInput").value).trim()===state.pin) {
    sessionStorage.setItem("dbp_unlocked","1"); $("#pinOverlay").classList.add("hidden"); }
  else $("#pinError").textContent=t().pinWrong; };

$("#authLang").value = state.lang;
save(); renderAll(); switchTab("home");
if (!session) { showAuth(true); setAuthMode("login"); }
else scheduleReminders();
