var $=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
$('.rv').forEach(function(e){io.observe(e)});
var t=$('#trk')[0];t.innerHTML+=t.innerHTML;

var tb=$('#tabs button'),pl=$('.pl');tb.forEach(function(b,i){b.onclick=function(){tb.forEach(function(x){x.classList.remove('on')});pl.forEach(function(x){x.classList.remove('on')});b.classList.add('on');void pl[i].offsetWidth;pl[i].classList.add('on')}});
$('.qa').forEach(function(q){q.firstElementChild.onclick=function(){var o=q.classList.contains('open');$('.qa').forEach(function(x){x.classList.remove('open')});if(!o)q.classList.add('open')}});
var hd=$('#hd')[0],px=$('#px')[0];
var qv=true,tk=false,sd=false;
if('IntersectionObserver' in window&&px){qv=false;new IntersectionObserver(function(es){qv=es[0].isIntersecting;req()},{rootMargin:'200px 0px'}).observe(px.parentNode)}
function sc(){tk=false;var y=window.scrollY,s2=y>20;if(s2!==sd){sd=s2;hd.classList.toggle('s',s2)}
var h=document.documentElement.scrollHeight-innerHeight;
if(qv&&px){var r=px.parentNode.getBoundingClientRect();px.style.transform='translate3d(0,'+(-r.top*.25).toFixed(1)+'px,0)'}}
function req(){if(!tk){tk=true;requestAnimationFrame(sc)}}
addEventListener('scroll',req,{passive:true});sc();

var AR={"BPM": "نبضة/د", "Live heartbeat": "نبض مباشر", "Why us": "لماذا نحن", "Clinics": "العيادات", "Procedures": "الإجراءات", "Reviews": "الآراء", "FAQ": "الأسئلة", "Book an appointment": "احجز موعدك", "Ask the doctor": "اسأل الدكتور", "Today at the clinics": "اليوم في العيادات", "Our care stands": "رعايتنا تتجاوز", "beyond the cure": "حدود العلاج", "We listen, understand your condition, and create a clear, personalized care plan for your heart health.": "نسمعك، نفهم حالتك، ونضع لك خطة رعاية واضحة تناسبك لصحة قلبك.", "[4.8] / 5": "[4.8] / 5", "Google rating": "تقييم جوجل", "[20+] yrs": "[20+] سنة", "of experience": "من الخبرة", "Clinic 1 — [Name]": "العيادة 1 — [الاسم]", "Nearest: [day, time]": "أقرب موعد: [اليوم، الوقت]", "Clinic 2 — [Name]": "العيادة 2 — [الاسم]", "Online consultation": "استشارة أونلاين", "Secure video call": "مكالمة فيديو آمنة", "Virtual consultations": "الاستشارات عن بُعد", "Your medical consultation, online": "استشارتك الطبية، أونلاين", "Get an accurate diagnosis and ongoing follow-up over a secure video call — no travel, complete privacy.": "احصل على تشخيص دقيق ومتابعة مستمرة عبر مكالمة فيديو آمنة — بدون سفر وبخصوصية كاملة.", "Book an online consultation": "احجز استشارة أونلاين", "[4.8]/5 Google rating": "[4.8]/5 تقييم جوجل", "One visit, one doctor, and a clear answer": "زيارة واحدة، طبيب واحد، وإجابة واضحة", "Tests interpreted on the spot": "فحوصات تُفسَّر في الحال", "[Describe the ECG / echo or tests done during the visit.]": "[اشرح الفحوصات التي تُجرى أثناء الزيارة.]", "Monitoring booked in advance": "متابعة بحجز مسبق", "[Describe available devices and follow-up.]": "[اشرح الأجهزة المتاحة والمتابعة.]", "An appointment time, not a queue number": "موعد محدد، لا رقم في الطابور", "Confirm on WhatsApp and arrive at your scheduled time.": "أكّد حجزك على واتساب وتعالَ في ميعادك.", "Get a second opinion first": "احصل على رأي ثانٍ أولًا", "Bring your reports and get an honest opinion.": "أحضر تقاريرك واحصل على رأي صريح.", "Where to find us": "أين تجدنا", "Our clinics": "عياداتنا", "Replace with your real clinic details.": "استبدلها ببيانات عياداتك الحقيقية.", "[Clinic 1 name]": "[اسم العيادة 1]", "[Clinic 2 name]": "[اسم العيادة 2]", "[Full address]": "[العنوان بالتفصيل]", "[Day]": "[اليوم]", "[From – To]": "[من – إلى]", "Examination fee: [000] EGP · Follow-up is free": "سعر الكشف: [000] جنيه · المتابعة مجانًا", "Book": "احجز", "Call": "اتصل", "Consultant Cardiologist & Interventional Cardiology": "استشاري القلب والقسطرة التداخلية", "Why Dr. Mohamed Ahmed Maarouf": "لماذا د. محمد أحمد معروف", "[Short bio: board certifications, fellowships, memberships and areas of expertise.]": "[نبذة مختصرة: الشهادات والزمالات والعضويات ومجالات الخبرة.]", "[Degree]": "[الدرجة العلمية]", "[Fellowship]": "[الزمالة]", "[Board]": "[البورد]", "[Membership]": "[العضوية]", "Expertise: [Area 1] · [Area 2] · [Area 3]": "مجالات الخبرة: [مجال 1] · [مجال 2] · [مجال 3]", "Patient reviews": "آراء المرضى", "What our patients say": "ماذا يقول مرضانا", "[Real patient review — add only genuine reviews with permission]": "[رأي مريض حقيقي — أضف آراء حقيقية فقط وبموافقة أصحابها]", "[Real patient review]": "[رأي مريض حقيقي]", "[Patient name]": "[اسم المريض]", "Interventions that restore how the heart works": "إجراءات تعيد للقلب عمله", "Rename the categories to match the doctor's real services.": "عدّل التصنيفات لتناسب خدمات الدكتور الحقيقية.", "[One-line description]": "[وصف في سطر]", "“Because every beat deserves the best care”": "«لأن كل نبضة تستحق أفضل رعاية»", "Where the work happens": "حيث يتم العمل", "The hospitals he works in": "المستشفيات التي يعمل بها", "[Add your real hospitals.]": "[أضف مستشفياتك الحقيقية.]", "[Area]": "[المنطقة]", "Frequently asked questions": "أسئلة شائعة", "Do I need a referral before booking?": "هل أحتاج تحويلًا قبل الحجز؟", "No referral is required. Bringing existing reports helps us prepare.": "لا حاجة لتحويل. إحضار تقاريرك السابقة يساعدنا على التحضير.", "How much does an appointment cost?": "كم سعر الكشف؟", "[Examination fee per clinic]. Follow-up visits are free.": "[سعر الكشف في كل عيادة]. زيارات المتابعة مجانية.", "What should I bring to the first visit?": "ماذا أحضر في أول زيارة؟", "Previous reports, scans, recent blood tests and your current medications.": "التقارير والأشعة السابقة، وتحاليل حديثة، والأدوية التي تتناولها.", "Are online consultations available?": "هل توجد استشارات أونلاين؟", "Yes, over a secure video call after your appointment is confirmed.": "نعم، عبر مكالمة فيديو آمنة بعد تأكيد موعدك.", "Can I get a second opinion?": "هل يمكنني الحصول على رأي ثانٍ؟", "Yes — bring your reports and imaging and we will review them together.": "نعم — أحضر تقاريرك وأشعتك وسنراجعها معًا.", "Ready when you are": "جاهزون متى كنت جاهزًا", "Let’s give your health the attention it deserves.": "لنمنح صحتك الاهتمام الذي تستحقه.", "Cardiology care built around you.": "رعاية القلب مصممة حولك.", "[Phone] · [Email]": "[الهاتف] · [البريد الإلكتروني]", "© 2026 Dr. Mohamed Ahmed Maarouf. All rights reserved.": "© 2026 د. محمد أحمد معروف. جميع الحقوق محفوظة.", "Dr. Mohamed Ahmed Maarouf": "د. محمد أحمد معروف", "[Category 1]": "[التصنيف 1]", "[Category 2]": "[التصنيف 2]", "[Category 3]": "[التصنيف 3]", "[Procedure 1]": "[الإجراء 1]", "[Procedure 2]": "[الإجراء 2]", "[Procedure 3]": "[الإجراء 3]", "[Procedure 4]": "[الإجراء 4]", "[Procedure 5]": "[الإجراء 5]", "[Procedure 6]": "[الإجراء 6]", "[Procedure 7]": "[الإجراء 7]", "[Hospital 1]": "[المستشفى 1]", "[Hospital 2]": "[المستشفى 2]", "[Hospital 3]": "[المستشفى 3]", "[Hospital 4]": "[المستشفى 4]", "Heart catheterization, valves and pacemakers —": "قسطرة القلب والصمامات والمنظمات،", "with one doctor from the first visit": "مع دكتور واحد من أول كشف", "Dr. Mohamed Ahmed Maarouf, PhD in Cardiology with more than 15 years of experience in cardiac catheterization. He sees patients in Sheikh Zayed and Mohandessin, and performs catheterization, TAVI and pacemaker implantation in 11 hospitals.": "د. محمد أحمد معروف، دكتوراه أمراض القلب وأكتر من 15 سنة خبرة في مجال قسطرة القلب. بيكشف في الشيخ زايد والمهندسين، وبيعمل القسطرة والتافي وزراعة المنظمات في 11 مستشفى.", "Sheikh Zayed · Mohandessin": "الشيخ زايد · المهندسين", "Fellowships": "الزمالات", "15 yrs": "15 سنة", "in catheterization": "خبرة في القسطرة", "Sheikh Zayed Clinic": "عيادة الشيخ زايد", "By appointment": "بالحجز المسبق", "Mohandessin Clinic": "عيادة المهندسين", "Tuesday, 8 PM": "يوم الثلاثاء، الساعة 8 مساءً", "11 hospitals": "11 مستشفى", "Across Cairo and Giza": "في القاهرة والجيزة", "Ask on WhatsApp": "اسأل على واتساب", "Have a question about your case?": "عندك سؤال عن حالتك؟", "Send your reports or catheterization images on WhatsApp and the doctor will reply with the next step.": "ابعت تقاريرك أو صور القسطرة على واتساب، والدكتور هيرد عليك ويقولك الخطوة الجاية.", "Chat with us on WhatsApp": "كلّمنا على واتساب", "In the clinic": "في العيادة", "Tests and follow-up": "الفحوصات والمتابعة", "ECG": "رسم القلب", "A painless recording of the heart’s electrical activity in minutes. It shows rhythm regularity and signs of reduced blood supply.": "تسجيل لكهربا القلب في دقايق ومن غير ألم. بيبيّن انتظام النبض وعلامات نقص التروية.", "Echocardiogram": "إيكو على القلب", "A moving picture of the beating heart: pumping strength, valves and chamber size, with no radiation.": "صورة متحركة للقلب وهو شغّال: قوة الانقباض، والصمامات، وحجم الغرف، من غير إشعاع.", "Holter monitor": "الهولتر", "A small device records your heartbeat for 24 to 48 hours during your normal day, to catch rhythm problems that come and go.": "جهاز صغير بيسجّل نبضك 24 لـ 48 ساعة وانت في يومك العادي، عشان يمسك الاضطراب اللي بييجي ويروح.", "Pacemaker and ICD follow-up": "متابعة وبرمجة المنظمات", "Battery and lead checks, and adjusting the device settings to match your activity.": "فحص البطارية والأسلاك وضبط إعدادات المنظّم ومزيل الرجفان على حسب نشاطك.", "Two clinics: Sheikh Zayed and Mohandessin": "عيادتين: الشيخ زايد والمهندسين", "Shabab St., Al Hayah Medical Mall, 4th floor, clinic 405": "شارع الشباب، مول الحياة الطبي، الدور الرابع، عيادة 405", "Saba Modern Center for Heart and Arrhythmia, Gamet El Dowal El Arabia St., Mohandessin, Giza": "مركز سبأ الحديث للقلب واضطراب النبض، شارع جامعة الدول العربية، المهندسين، الجيزة", "Booking": "الحجز", "Floor": "الدور", "4th, clinic 405": "الرابع، عيادة 405", "Day": "اليوم", "Tuesday": "الثلاثاء", "Time": "الساعة", "8:00 PM": "8:00 مساءً", "Next to Global Care Hospital, Sheikh Zayed": "بجوار مستشفى جلوبال كير، الشيخ زايد", "Every Tuesday at 8 PM, by appointment": "كل يوم ثلاثاء الساعة 8 مساءً، بالحجز", "Directions": "الاتجاهات", "Specialized interventional cardiology care, from diagnosis to recovery": "رعاية متخصصة في القسطرة التداخلية، من التشخيص حتى التعافي", "Dr. Mohamed Ahmed Maarouf is a consultant cardiologist specializing in interventional cardiology, with more than 15 years of experience in cardiac catheterization, aortic valve procedures and cardiac rhythm devices. He personally oversees each patient’s care pathway: clinical assessment, diagnostic testing, intervention and long-term follow-up.": "د. محمد أحمد معروف استشاري أمراض القلب والقسطرة التداخلية، بخبرة تزيد عن 15 عامًا في قسطرة القلب وإجراءات الصمام الأورطي وأجهزة اضطراب النبض. يتولى بنفسه الإشراف على مسار رعاية كل مريض: التقييم الإكلينيكي، الفحوصات التشخيصية، التدخل العلاجي، والمتابعة طويلة المدى.", "MSc and PhD in Cardiology": "ماجستير ودكتوراه أمراض القلب", "Egyptian Fellowship, Interventional Cardiology (FEBIC)": "الزمالة المصرية في القلب التداخلي (FEBIC)", "European Fellowship, Therapeutic Catheterization (EAPCI)": "الزمالة الأوروبية في القسطرة العلاجية (EAPCI)", "More than 15 years in cardiac catheterization": "أكتر من 15 سنة خبرة في مجال قسطرة القلب", "Expertise: Catheterization and stents · TAVI · Pacemakers and ICD": "مجالات الخبرة: القسطرة والدعامات · التافي · المنظمات ومزيل الرجفان", "Dr. Mohamed Maarouf is a professional in catheterization with great experience in dealing with patients. I am one of the people he saved twice from blocked coronary arteries. Thank you so much.": "الدكتور محمد معروف دكتور محترف في القسطرة وبخبرة كبيرة في التعامل مع مرضاه، وأنا واحد من الناس اللي أنقذني مرتين من انسداد في الشرايين التاجية. شكرًا جزيلًا لحضرتك.", "Alaa — Facebook comment": "علاء — تعليق على فيسبوك", "The best doctor in his field, not to mention his kind heart. You feel he treats you like a brother and truly feels for the patient.": "أحسن دكتور في تخصصه، وكفاية طيبة قلبه. تحس إنه بيتعامل معاك كأنك أخوه، وبيحس بالمريض جدًا.", "Humaid Ahmed — Facebook comment": "حميس أحمد — تعليق على فيسبوك", "A respectable, skilled, honest and well-mannered doctor. He performed a very difficult procedure for my mother. May God bless you.": "دكتور محترم وشاطر وصادق وخلوق. عمل لأمي عملية صعبة جدًا، ربنا يبارك في حضرتك.", "Rasha — Instagram comment": "رشا — تعليق على إنستجرام", "By God, the greatest doctor I have met in my life — in knowledge, character, respect and selflessness. May God reward you well.": "والله أعظم طبيب قابلته في حياتي، علمًا وخُلقًا واحترامًا وإنكارًا للذات. جزاكم الله عنا خير الجزاء.", "A patient — WhatsApp message": "مريض — رسالة واتساب", "From patients and their families": "من تعليقات المرضى وأهاليهم", "Procedures Dr. Mohamed performs": "العمليات اللي بيعملها الدكتور", "From routine catheterization to calcified cases, valves and pacemakers.": "من القسطرة العادية لحد الحالات المتكلّسة والصمامات والمنظمات.", "Coronary arteries": "شرايين القلب", "Artery calcification": "تكلّسات الشرايين", "Valves": "الصمامات", "Heart electricity": "كهربا القلب", "Diagnostic and Therapeutic Catheterization": "القسطرة التشخيصية والعلاجية", "Imaging the heart arteries from the inside, and opening any narrowing with a balloon and stent if present.": "تصوير شرايين القلب من جوه، وفتح الضيق بالبالونة والدعامة لو موجود.", "Left Main Coronary Artery": "جذع الشريان الأيسر الرئيسي", "Precise catheterization of the most important artery in the heart, guided by ultrasound imaging from inside the artery.": "قسطرة دقيقة لأهم شريان في القلب، بتصوير موجات صوتية من جوه الشريان.", "Rotablation": "الشنيور الطبي", "Breaking up hard calcium inside the artery so the balloon and stent can open properly.": "تفتيت التكلّسات الصلبة جوه الشريان عشان البالونة والدعامة تتفتح صح.", "Shockwave Balloon (IVL)": "البالونة التصادمية", "Sound pressure waves that crack the calcium in the artery wall, without affecting soft tissue.": "موجات ضغط صوتية بتشرخ الكالسيوم في جدار الشريان، والأنسجة الطرية مش بتتأثر.", "TAVI": "التافي TAVI", "Replacing a narrowed aortic valve by catheter, without open-chest surgery.": "تغيير الصمام الأورطي الضيق بالقسطرة، من غير فتح الصدر.", "Pacemaker (single, dual and triple chamber)": "منظّم ضربات القلب", "For a slow heartbeat and weak heart muscle.": "لبطء النبض وضعف عضلة القلب.", "Implantable Defibrillator (ICD)": "مزيل الرجفان ICD", "A device that monitors your rhythm and corrects a dangerous disturbance within seconds.": "جهاز بيراقب النبض، ولو حصل اضطراب خطير بيظبطه في ثواني.", "Leadless Pacemaker": "منظّم بدون أسلاك", "A tiny capsule placed inside the heart itself by catheter — no chest incision and no wires.": "كبسولة صغيرة بتتركّب جوه القلب نفسه بالقسطرة، من غير جرح في الصدر ولا أسلاك.", "“One doctor, from the first visit to the procedure”": "«دكتور واحد، من أول كشف لحد العملية»", "Catheterization and procedures in 11 hospitals": "بيعمل القسطرة والعمليات في 11 مستشفى", "Choose the hospital nearest to you or the one your insurance covers; the doctor follows you up there himself.": "اختار المستشفى الأقرب لك أو اللي تأمينك بيغطيها، والدكتور بيتابعك فيها بنفسه.", "Dar El Fouad Hospital": "مستشفى دار الفؤاد", "6th of October": "6 أكتوبر", "Cleopatra Hospital": "مستشفى كليوباترا", "Nile Badrawy Hospital": "مستشفى النيل بدراوي", "Shifa Hospital": "مستشفى شفا", "Fifth Settlement": "التجمع الخامس", "Town Hospital": "مستشفى تاون", "Shorouk": "الشروق", "Badran Hospital": "مستشفى بدران", "Al Mehwar Hospital": "مستشفى المحور", "Souad Kafafi Hospital": "مستشفى سعاد كفافي", "6th of October University Hospital": "مستشفى جامعة 6 أكتوبر", "Global Care Hospital": "مستشفى جلوبال كير", "Sheikh Zayed": "الشيخ زايد", "Where are the clinics?": "فين العيادات؟", "Sheikh Zayed: Shabab St., Al Hayah Medical Mall, 4th floor, clinic 405, next to Global Care Hospital. Mohandessin: Saba Modern Center for Heart and Arrhythmia, on Tuesdays at 8 PM.": "الشيخ زايد: شارع الشباب، مول الحياة الطبي، الدور الرابع، عيادة 405، بجوار مستشفى جلوبال كير. المهندسين: مركز سبأ الحديث للقلب واضطراب النبض، يوم الثلاثاء الساعة 8 مساءً.", "How do I book an appointment?": "أحجز إزاي؟", "Which procedures does the doctor perform?": "إيه العمليات اللي بيعملها الدكتور؟", "Diagnostic and therapeutic catheterization, stents, rotablation, shockwave balloon, left main artery intervention, TAVI, pacemakers, ICD and leadless pacemakers.": "القسطرة التشخيصية والعلاجية، الدعامات، الشنيور الطبي، البالونة التصادمية، جذع الشريان الأيسر، التافي، منظمات ضربات القلب، مزيل الرجفان، والمنظّم بدون أسلاك.", "Which hospitals does he work in?": "بيشتغل في أنهي مستشفيات؟", "He performs procedures in 11 hospitals in Cairo and Giza. Choose the nearest one or the one your insurance covers.": "بيعمل العمليات في 11 مستشفى في القاهرة والجيزة. اختار الأقرب لك أو اللي تأمينك بيغطيها.", "Can I send my reports before the visit?": "أقدر أبعت تقاريري قبل الكشف؟", "Yes. Send your reports or catheterization images on WhatsApp and the doctor will tell you the next step.": "أيوه. ابعت تقاريرك أو صور القسطرة على واتساب، والدكتور هيقولك الخطوة الجاية.", "Facebook": "فيسبوك", "Instagram": "إنستجرام", "WhatsApp": "واتساب", "Mohandessin": "المهندسين", "Hospitals": "المستشفيات", "Telephone": "الهاتف", "Qualifications": "المؤهلات", "Expertise": "مجالات الخبرة", "Catheterization and stents": "القسطرة والدعامات", "Pacemakers and ICD": "المنظمات ومزيل الرجفان", "Alaa": "علاء", "Humaid Ahmed": "حميس أحمد", "Rasha": "رشا", "A patient": "مريض", "Facebook comment": "تعليق على فيسبوك", "Instagram comment": "تعليق على إنستجرام", "WhatsApp message": "رسالة واتساب", "A": "ع", "H": "ح", "R": "ر", "Which hospital suits you depends on your case and your insurance, and is decided with you after your reports are reviewed.": "المستشفى المناسب بيتحدد حسب حالتك وتأمينك، وبنقرره معاك بعد مراجعة تقاريرك.", "Ask which hospital fits your case": "اسأل أنهي مستشفى تناسب حالتك", "Still have a question?": "لسه عندك سؤال؟", "Send it on WhatsApp and the clinic will reply.": "ابعته على واتساب والعيادة هتردّ عليك.", "Explore": "استكشف", "Contact": "تواصل", "Back to top": "للأعلى", "Book online": "احجز أونلاين", "Videos": "الفيديوهات", "Patient education": "توعية المرضى", "Learn about your heart health": "اعرف أكتر عن صحة قلبك", "Short, clear videos that answer the questions patients ask most.": "فيديوهات قصيرة وواضحة بتجاوب على أكتر الأسئلة اللي المرضى بيسألوها.", "[Category]": "[التصنيف]", "[Video title]": "[عنوان الفيديو]", "Coming soon": "قريبًا", "Open in a new tab ↗": "افتح في تبويب جديد ↗", "The video link will be added soon": "رابط الفيديو هيتضاف قريبًا", "Certified catheterization trainer": "مدرب قسطرة معتمد", "Egyptian Health Council": "المجلس الصحي المصري", "Years of experience": "سنة خبرة", "Years of experience in cardiac catheterization": "سنة خبرة في مجال قسطرة القلب", "Holder of": "حاصل على", "ECHO": "إيكو", "Catheterization": "القسطرة", "Cardiac catheterization": "قسطرة القلب", "IVUS technology": "تقنية الـ IVUS", "Prevention": "الوقاية", "Cholesterol and blood fats": "الدهون في الدم", "Awareness": "توعية", "Chest pain and why it matters": "ألم الصدر وخطورته", "After the procedure": "بعد العملية", "How to look after your stent": "إزاي تحافظ على الدعامة", "Pacemakers": "منظمات القلب", "The leadless pacemaker": "منظم ضربات القلب بدون أسلاك", "Nutrition": "التغذية", "Diet tips for heart patients": "نصائح لنوعية أكل مريض القلب", "Aortic valve replacement by catheter (TAVI)": "تغيير الصمام الأورطي بالقسطرة (TAVI)", "A CRT pacemaker for a weak heart muscle": "حل لضعف عضلة القلب بجهاز منظم ثلاثي CRT", "Send your details and the clinic will confirm by WhatsApp.": "ابعت بياناتك والعيادة هتأكد معاك على واتساب.", "Choose the clinic": "اختار العيادة", "This clinic runs on Tuesdays at 8 PM only.": "العيادة دي يوم الثلاثاء الساعة 8 مساءً بس.", "Full name": "الاسم بالكامل", "Mobile number": "رقم الموبايل", "Age (optional)": "السن (اختياري)", "Preferred date": "اليوم المفضل", "Preferred time": "الوقت المفضل", "Morning": "صباحًا", "Afternoon": "بعد الظهر", "Evening": "مساءً", "Visit type": "نوع الزيارة", "New visit": "كشف جديد", "Follow-up": "متابعة", "Second opinion": "رأي ثانٍ", "Reason for the visit / notes (optional)": "سبب الزيارة / ملاحظات (اختياري)", "Send on WhatsApp": "ابعت على واتساب", "For severe chest pain or any emergency, call 123 immediately.": "في حالة ألم شديد في الصدر أو أي طوارئ، اتصل بالإسعاف 123 فورًا.", "Your details go straight to the clinic’s WhatsApp and are not stored on this website.": "بياناتك بتروح مباشرة لواتساب العيادة ومش بتتخزن على الموقع.", "Please enter your name": "من فضلك اكتب اسمك", "Please enter a valid mobile number": "من فضلك اكتب رقم موبايل صحيح", "Please choose a date from today onward.": "اختار تاريخ من النهاردة وطالع.", "Almost done!": "قربنا نخلّص!", "Opening WhatsApp with your details. Press send there to finish.": "بنفتح واتساب ببياناتك. اضغط إرسال هناك عشان الطلب يوصل.", "Open WhatsApp": "افتح واتساب", "Your request is not confirmed until the clinic replies.": "الحجز مش بيتأكد إلا لما العيادة تردّ عليك.", "Edit details": "عدّل البيانات", "Book in advance with the booking form or on WhatsApp.": "احجز مسبقًا من نموذج الحجز أو على واتساب.", "Use the booking form on this site, or message the clinic on WhatsApp at 0104 216 2613. The Sheikh Zayed clinic works by appointment only.": "من نموذج الحجز في الموقع أو على واتساب العيادة ⁦0104 216 2613⁩. عيادة الشيخ زايد بالحجز المسبق."};
var orig=new Map(),cur='ar';
function setLang(l){cur=l;var h=document.documentElement;h.lang=l;h.dir=l=='ar'?'rtl':'ltr';
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
while(n=w.nextNode()){if(n.parentNode.tagName=='SCRIPT')continue;var k=n.data.trim();if(!k)continue;if(!orig.has(n))orig.set(n,n.data);
n.data=(l=='ar'&&AR[k])?orig.get(n).replace(k,AR[k]):orig.get(n)}
$('[data-l]').forEach(function(e){if(!e.dataset.o)e.dataset.o=e.dataset.l;e.dataset.l=l=='ar'?'ضع الصورة هنا':e.dataset.o});
$('#lg')[0].textContent=l=='ar'?'English':'العربية';
document.title=l=='ar'?'د. محمد أحمد معروف | استشاري القلب والقسطرة التداخلية - الشيخ زايد والمهندسين':'Dr. Mohamed Ahmed Maarouf | Consultant Cardiologist & Interventional Cardiology - Sheikh Zayed & Mohandessin';
var md=document.querySelector('meta[name=description]');if(md)md.setAttribute('content',l=='ar'?'د. محمد أحمد معروف، استشاري القلب والقسطرة التداخلية بخبرة تزيد عن 15 عامًا. قسطرة القلب والدعامات والتافي ومنظمات ضربات القلب. عيادات الشيخ زايد والمهندسين، احجز موعدك الآن.':'Dr. Mohamed Ahmed Maarouf, consultant cardiologist and interventional cardiologist with more than 15 years of experience. Cardiac catheterization, stents, TAVI and pacemakers. Clinics in Sheikh Zayed and Mohandessin.');
try{localStorage.setItem('lang',l)}catch(e){}}
$('#lg')[0].onclick=function(){setLang(cur=='ar'?'en':'ar')};
var sv='ar';try{sv=localStorage.getItem('lang')||'ar'}catch(e){}
setLang(sv);

(function(){var hero=document.querySelector('.hero'),v=document.querySelector('.vis .img');
hero.addEventListener('mousemove',function(e){var r=hero.getBoundingClientRect();hero.style.setProperty('--mx',(e.clientX-r.left)+'px');hero.style.setProperty('--my',(e.clientY-r.top)+'px');
var b=v.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;v.style.transform='perspective(800px) rotateY('+(x*10)+'deg) rotateX('+(-y*10)+'deg)'});
hero.addEventListener('mouseleave',function(){v.style.transform=''});
for(var i=0;i<10;i++){var n=document.createElementNS('http://www.w3.org/2000/svg','svg'),z=10+Math.random()*18;n.setAttribute('viewBox','0 0 24 24');n.setAttribute('class','pt');
n.style.cssText='left:'+Math.random()*100+'%;width:'+z+'px;height:'+z+'px;animation-duration:'+(14+Math.random()*10)+'s;animation-delay:-'+Math.random()*14+'s';
n.innerHTML='<use href="#hrt"/>';hero.appendChild(n)}
})();

(function(){var P={
navy:{l:{bg:'#f7f9fc',card:'#fff',ink:'#0e1b33',mute:'#5a6a85',brand:'#15407f',brand2:'#0c2a57',line:'#dde5f0',soft:'#e8eff9',dark:'#08162e',acc:'#c9a227'},d:{bg:'#0a1220',card:'#121d31',ink:'#eaf0fa',mute:'#a3b3cc',brand:'#5b9bff',brand2:'#2f6fd6',line:'#22314b',soft:'#14233d',dark:'#050b16',acc:'#e2bc4a'}},
emerald:{l:{bg:'#f6fbf8',card:'#fff',ink:'#0f2219',mute:'#54705f',brand:'#0f8a5f',brand2:'#0a5c40',line:'#d9ede4',soft:'#e3f6ee',dark:'#06241a',acc:'#f0a030'},d:{bg:'#08140f',card:'#10211a',ink:'#e8f6ee',mute:'#9cc2ae',brand:'#3ddc97',brand2:'#1fa56e',line:'#1f3a2e',soft:'#0f2b20',dark:'#040d09',acc:'#ffc062'}},
purple:{l:{bg:'#faf8fe',card:'#fff',ink:'#1a1230',mute:'#6a5f85',brand:'#6d3fd1',brand2:'#4a24a0',line:'#e5dcf5',soft:'#efe8fb',dark:'#170a33',acc:'#ff7ab0'},d:{bg:'#0f0a1c',card:'#1a1330',ink:'#f1ecfc',mute:'#b6a9d6',brand:'#a78bfa',brand2:'#7c5ae0',line:'#2d2250',soft:'#211846',dark:'#080413',acc:'#ff9ac4'}},
crimson:{l:{bg:'#fff8f8',card:'#fff',ink:'#1c1220',mute:'#6e5a64',brand:'#d62839',brand2:'#9b1427',line:'#f1dde1',soft:'#fdebee',dark:'#1b0a12',acc:'#ff8a5b'},d:{bg:'#12090d',card:'#1e1118',ink:'#f7ebef',mute:'#c4a8b1',brand:'#ff5a6e',brand2:'#c2243a',line:'#3a222b',soft:'#2b1119',dark:'#0a0407',acc:'#ff9a70'}}};
var cur='navy',h=document.documentElement,mq=matchMedia('(prefers-color-scheme:dark)');
function dk(){return h.dataset.theme?h.dataset.theme=='dark':mq.matches}
function ap(n){cur=n;var o=P[n][dk()?'d':'l'];for(var k in o)h.style.setProperty('--'+k,o[k]);
$('#sw [data-p]').forEach(function(b){b.classList.toggle('on',b.dataset.p==n)});$('#tg')[0].textContent=dk()?'☀':'☾';try{localStorage.setItem('pal',n)}catch(e){}}
$('#sw [data-p]').forEach(function(b){b.onclick=function(){ap(b.dataset.p)}});
$('#tg')[0].onclick=function(){h.dataset.theme=dk()?'light':'dark';try{localStorage.setItem('mode',h.dataset.theme)}catch(e){}ap(cur)};
mq.addEventListener&&mq.addEventListener('change',function(){ap(cur)});
var sp='navy';try{sp=localStorage.getItem('pal')||'navy';var m=localStorage.getItem('mode');if(m)h.dataset.theme=m}catch(e){}
ap(P[sp]?sp:'navy')})();

(function(){var I={a:"images/doctor-portrait-suit.jpg",b:"images/doctor-scrubs.jpg",c:"images/doctor-signing.jpg",d:"images/clinic-reception.jpg"},pos={a:"50% 40%",b:"50% 35%",c:"50% 60%",d:"50% 55%"};
document.querySelectorAll('.img[data-p]').forEach(function(el){var k=el.dataset.p,t=el.querySelector('.kb,.kb2')||el,im=document.createElement('img');
im.src=I[k];im.alt=k=='d'?'استقبال العيادة - Clinic reception':'الدكتور محمد أحمد معروف - Dr. Mohamed Ahmed Maarouf';im.style.objectPosition=pos[k];im.loading='eager';t.appendChild(im);el.classList.add('has')})})();

(function(){
var V=[['circle(0% at 50% 60%)','circle(150% at 50% 60%)'],['inset(0 0 0 100%)','inset(0)'],['inset(100% 0 0 0)','inset(0)'],['inset(0 100% 0 0)','inset(0)']];
function slider(box,srcs,pos,ms,dots){box.querySelectorAll('.kb,.kb2,.img,img').forEach(function(e){e.remove()});box.classList.add('lyr','has');
var L=srcs.map(function(u,i){var l=document.createElement('span'),m=document.createElement('img');l.className='lay'+(i?'':' on');m.src=u;m.alt=u.indexOf('reception')>-1?'استقبال العيادة - Clinic reception':'الدكتور محمد أحمد معروف - Dr. Mohamed Ahmed Maarouf';m.style.objectPosition=pos[i];l.appendChild(m);box.appendChild(l);return l}),cur=0,t,D=[];
if(dots){var d=document.createElement('div');d.className='dots';d.style.setProperty('--d',ms/1000+'s');srcs.forEach(function(_,i){var b=document.createElement('b');b.innerHTML='<i></i>';b.onclick=function(){go(i,1)};d.appendChild(b);D.push(b)});box.appendChild(d)}
function mark(){D.forEach(function(b,i){b.className=i<cur?'done':i==cur?'on':''});}
function go(n,manual){if(n==cur)return;var o=L[cur],w=L[n],v=V[n%V.length];w.style.setProperty('--c0',v[0]);w.style.setProperty('--c1',v[1]);
w.classList.remove('prev');void w.offsetWidth;o.classList.add('prev');o.classList.remove('on');w.classList.add('on');cur=n;mark();
setTimeout(function(){if(L[cur]!==o)o.classList.remove('prev')},1400);if(manual)run()}
function run(){clearTimeout(t);if(!ms)return;mark();t=setTimeout(function(){if(!box.closest('.off'))go((cur+1)%L.length);run()},ms)}
if(dots)mark();run();box.addEventListener('mouseenter',function(){});return{go:function(i){go(i,0)}}}
var a=document.querySelector('.hero .vis .img img'),b=document.querySelector('.pair .b img');if(!a||!b)return;var A=a.src,B=b.src,Cc=document.querySelector('.clinic .img img'),C=Cc?Cc.src:A;
slider(document.querySelector('.hero .vis .img'),[A,B,C],['50% 88%','50% 70%','50% 64%'],5500,true);
slider(document.querySelector('.show'),[B,A,C],['50% 45%','50% 75%','50% 68%'],4200,true);

// magnetic buttons
document.querySelectorAll('.btn').forEach(function(x){x.addEventListener('mousemove',function(e){var r=x.getBoundingClientRect();x.style.setProperty('--bx',((e.clientX-r.left)/r.width-.5)*10+'px');x.style.setProperty('--by',((e.clientY-r.top)/r.height-.5)*8+'px')});x.addEventListener('mouseleave',function(){x.style.setProperty('--bx','0px');x.style.setProperty('--by','0px')})});
// card spotlight
document.querySelectorAll('.clinic,.rev,.hosp .h,.c,.strip,.float').forEach(function(x){x.classList.add('spot');x.addEventListener('mousemove',function(e){var r=x.getBoundingClientRect();x.style.setProperty('--cx',(e.clientX-r.left)+'px');x.style.setProperty('--cy',(e.clientY-r.top)+'px')})});

})();

(function(){
var O=["cardiac-catheterization","left-main-ivus","rotablation","shockwave-ivl","tavi","pacemaker","icd","leadless-pacemaker"];
var HP="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";
var G="https://dr-mohamedmaarouf.com/videos/";
var P={
"cardiac-catheterization":{t:"شرايين القلب",h:"قسطرة القلب التشخيصية والعلاجية",s:"القسطرة التشخيصية والعلاجية",l:"بنشوف الشرايين التاجية بالظبط، ولو فيه ضيق ممكن نفتحه في نفس الجلسة لو الحالة تسمح.",
f:[["مدة الإجراء","من نص ساعة لساعة ونص"],["التخدير","موضعي مكان الدخول"],["الإقامة","يوم واحد في الغالب"],["الرجوع لشغلك","خلال أيام قليلة"]],
wt:"القسطرة التشخيصية والعلاجية ببساطة",
w:["القسطرة التشخيصية أنبوبة رفيعة جدًا بتدخل من شريان الرسغ أو الفخذ لحد شرايين القلب. بيتحقن فيها صبغة بتبيّن الشرايين على شاشة الأشعة، فنعرف مكان الضيق ونسبته بالظبط.","القسطرة العلاجية بتكمّل على نفس الطريق: بالونة صغيرة بتفتح الضيق، وبعدها دعامة معدنية رفيعة بتتركّب مكانه عشان الشريان يفضل مفتوح."],
who:[["ألم أو ضغط في الصدر","مع المجهود أو الانفعال، ويهدى مع الراحة."],["فحوصات بتقول نقص تروية","رسم قلب بالمجهود أو أشعة مقطعية أو مسح ذري."],["جلطة قلب حادة","هنا القسطرة بتبقى عاجلة، وكل دقيقة بتفرق."],["قبل عمليات القلب والصمامات","عشان نطمّن على الشرايين قبل أي عملية."]],
st:[["قبل القسطرة","تحاليل دم ورسم قلب وإيكو. الدكتور بيراجع أدويتك، خصوصًا السيولة وأدوية السكر، وبتصوم كام ساعة قبلها."],["أثناء القسطرة","انت صاحي ومش حاسس بألم. بنخدّر مكان الدخول بس، والقسطرة بتوصل للقلب، وتقدر تشوف الصور على الشاشة لو حابب."],["بعد القسطرة","بنشيل القسطرة ونركّب رباط ضاغط مكان الدخول. أغلب المرضى بيروّحوا تاني يوم، ومعاهم أدوية سيولة لازم تتاخد بانتظام."]],
rk:"القسطرة إجراء آمن في أغلب الحالات. زي أي إجراء ممكن يحصل نزيف أو كدمة مكان الدخول، أو حساسية من الصبغة، أو تأثير على الكلى عند اللي عنده مشكلة فيها. المضاعفات الكبيرة نادرة، والدكتور بيشرحلك نسبتها في حالتك قبل ما تقرر.",
q:[["القسطرة بتوجع؟","مكان الدخول بيتخدّر، فأقصى حاجة هتحسها شكّة البنج، وسخونة خفيفة لحظة الصبغة."],["الدعامة محتاجة تتغيّر بعد كام سنة؟","لا. الدعامة بتفضل مكانها وبتبقى جزء من جدار الشريان. المهم تلتزم بأدوية السيولة في المدة اللي الدكتور يحددها."],["إمتى أرجع أشتغل وأسوق؟","الشغل المكتبي غالبًا بعد يومين أو تلاتة. المجهود الشديد بيستنى أول متابعة مع الدكتور."]],
r:["left-main-ivus","rotablation","shockwave-ivl"]},
"left-main-ivus":{t:"شرايين القلب",h:"علاج ضيق جذع الشريان الأيسر الرئيسي بالقسطرة وتقنية IVUS",s:"جذع الشريان الأيسر الرئيسي",l:"الشريان اللي بيغذّي الجزء الأكبر من القلب، ومحتاج دعامة مقاسها مظبوط بالملّي.",v:G+"ivus.mp4",vc:"فيديو: قسطرة جذع الشريان الأيسر بتقنية IVUS",
f:[["مدة الإجراء","من ساعة لساعتين"],["التخدير","موضعي"],["الإقامة","يوم أو يومين"],["الرجوع لشغلك","خلال أسبوع تقريبًا"]],
wt:"جذع الشريان الأيسر الرئيسي ببساطة",
w:["جذع الشريان الأيسر الرئيسي هو أول جزء من الشريان الأيسر، ومنه بيطلع الفرعين اللي بيغذّوا الجزء الأكبر من عضلة القلب. أي ضيق فيه بيأثر على القلب كله، عشان كده علاجه بالقسطرة محتاج دقة عالية.","في تقنية IVUS بندخّل قسطرة صغيرة فيها مسبار موجات صوتية بيصوّر الشريان من جوه. المسبار بيقيس قطره الحقيقي وطول الضيق ونوع الترسّبات، وبعد الدعامة بيتأكد إنها اتفتحت كاملة ولازقة في الجدار."],
who:[["ضيق في جذع الشريان الأيسر","ظاهر في القسطرة التشخيصية."],["ألم صدر مع المجهود","أو نقص تروية واسع في الفحوصات."],["حالة مناسبة للقسطرة","بعد ما الفريق الطبي يقارنها بجراحة الشرايين."]],
st:[["قبل الإجراء","مراجعة صور القسطرة التشخيصية. في بعض حالات الجذع جراحة الشرايين بتكون الأنسب، وبنشرحلك الاختيارين."],["أثناء الإجراء","تصوير بتقنية IVUS قبل الدعامة لاختيار المقاس، وبعد تركيبها عشان نتأكد إنها مفرودة كويس ومغطية الضيق كله."],["بعد الإجراء","يوم أو اتنين في المستشفى، وأدوية سيولة بانتظام، ومتابعة قريبة في العيادة."]],
rk:"مخاطرها قريبة من القسطرة العلاجية، لكن لأن الجذع بيغذّي جزء كبير من القلب، أي مضاعفة بتبقى أهم. التصوير بتقنية IVUS بيقلل احتمال إن الدعامة تفضل مش مفتوحة كويس أو يرجع الضيق.",
q:[["ليه IVUS ومش كفاية صورة القسطرة؟","صورة القسطرة ظل للشريان من بره، وتقنية IVUS بتشوفه من جوه. فبنختار مقاس الدعامة صح، ونكشف لو محتاجة توسيع زيادة."],["أحسن قسطرة ولا جراحة للجذع؟","على حسب شكل الضيق وباقي الشرايين وحالتك العامة. الدكتور بيراجع الصور معاك ويقولك رأيه بصراحة."]],
r:["cardiac-catheterization","rotablation","shockwave-ivl"]},
"rotablation":{t:"تكلّسات الشرايين",h:"الشنيور الطبي لتفتيت تكلّسات الشرايين",s:"الشنيور الطبي",l:"لما الشريان يبقى متكلّس وناشف لدرجة إن البالونة العادية مش قادرة تفتحه.",v:G+"shockwave.mp4",vc:"فيديو: التكلّسات في الشرايين وإزاي بنتعامل معاها",
f:[["مدة الإجراء","من ساعة لساعتين"],["التخدير","موضعي"],["الإقامة","يوم أو يومين"],["الرجوع لشغلك","خلال أسبوع تقريبًا"]],
wt:"الشنيور الطبي ببساطة",
w:["مع السن والسكر وأمراض الكلى، الكالسيوم بيترسّب في جدار الشريان ويخليه ناشف زي الحجر. البالونة العادية ممكن متفتحش الضيق ده، والدعامة لو اتركّبت من غير تحضير ممكن متتفتحش كويس.","الشنيور الطبي رأس صغير جدًا مغطّي بحبيبات ألماظ، بيلف بسرعة عالية على سلك رفيع جوه الشريان، وبيبرد التكلّس لجزيئات أصغر من كرات الدم الحمرا. بعدها الشريان بيبقى جاهز للبالونة والدعامة."],
who:[["تكلّس شديد في الشريان","ظاهر في القسطرة أو في الأشعة المقطعية على القلب."],["ضيق البالونة مقدرتش تفتحه","الشريان بيرجع يقفل أو البالونة مش بتتمد كاملة."],["كبار السن ومرضى السكر والكلى","التكلّس عندهم أكتر وأصعب."],["حالات اتقالها إن الحل جراحة","بعضها ممكن يتعالج بالقسطرة بعد التفتيت."]],
st:[["قبل الإجراء","نفس تحضيرات القسطرة، مع مراجعة وظائف الكلى. الدكتور بيحدد إذا كان الشنيور هو الأنسب ولا البالونة التصادمية، أو الاتنين."],["أثناء الإجراء","السلك بيعدّي الضيق، والشنيور بيتحرك عليه بهدوء في كذا مرور قصير. بعدها بالونة ودعامة."],["بعد الإجراء","متابعة في المستشفى يوم أو اتنين، وأدوية سيولة بانتظام، وزيارة متابعة في العيادة."]],
rk:"الشنيور بيتعمل في الحالات الصعبة أصلًا، فاحتمال المضاعفات أعلى شوية من القسطرة العادية، زي بطء مؤقت في النبض أو إصابة في جدار الشريان. عشان كده محتاج خبرة واختيار صح للحالة، والدكتور بيراجع معاك المخاطر في حالتك قبل القرار.",
q:[["إيه الفرق بين الشنيور والبالونة التصادمية؟","الاتنين للتكلّسات. الشنيور بيبرد التكلّس البارز جوه مجرى الشريان، والبالونة التصادمية بتشرخ التكلّس اللي جوه جدار الشريان بموجات ضغط. أحيانًا الحالة تحتاج الاتنين، والقرار بيتاخد من صور القسطرة."],["الجزيئات اللي بتتفتت بتعمل مشكلة؟","حجمها أصغر من كرات الدم الحمرا، والجسم بيتخلص منها مع الدورة الدموية."]],
r:["shockwave-ivl","cardiac-catheterization","left-main-ivus"]},
"shockwave-ivl":{t:"تكلّسات الشرايين",h:"البالونة التصادمية لتكسير تكلّسات الشرايين",s:"البالونة التصادمية",l:"نفس فكرة تفتيت حصوات الكلى بالموجات، بس جوه شريان القلب.",v:G+"shockwave.mp4",vc:"فيديو: البالونة التصادمية وتكلّسات الشرايين",
f:[["مدة الإجراء","حوالي ساعة"],["التخدير","موضعي"],["الإقامة","يوم في الغالب"],["الرجوع لشغلك","خلال أيام"]],
wt:"البالونة التصادمية ببساطة",
w:["البالونة التصادمية (IVL) بالونة قسطرة فيها مصادر صغيرة بتطلع موجات ضغط صوتية. البالونة بتتنفخ بضغط خفيف، والموجات بتعدّي منها للكالسيوم اللي في جدار الشريان وتشرخه.","الأنسجة الطرية بتسيب الموجة تعدّي من غير ما تتأذي، والكالسيوم المشروخ بيخلي الشريان يتمدد. كده الدعامة بتتفتح كاملة ولازقة في الجدار."],
who:[["تكلّس جوه جدار الشريان","ظاهر في القسطرة أو في التصوير جوه الشريان."],["دعامة قديمة متفتحتش كويس","بسبب كالسيوم حواليها."],["ضيق متكلّس قبل تركيب دعامة","عشان الدعامة تاخد مقاسها الصح من أول مرة."]],
st:[["قبل الإجراء","تحضيرات القسطرة العادية، والدكتور بيقيّم نوع التكلّس ومكانه من الصور."],["أثناء الإجراء","البالونة بتوصل لمكان التكلّس، وبتطلع الموجات على دفعات قصيرة، وبعدها بنركّب الدعامة."],["بعد الإجراء","زي القسطرة العلاجية: ليلة في المستشفى غالبًا، وأدوية سيولة، ومتابعة في العيادة."]],
rk:"مخاطرها قريبة من القسطرة العلاجية العادية. أحيانًا بيحصل خفقان مؤقت أثناء الموجات وبيروح لوحده. الدكتور بيشرحلك الصورة كاملة في حالتك.",
q:[["هحس بالموجات؟","ممكن تحس بنبض خفيف في الصدر لحظتها، ومعظم المرضى مش بيحسوا بحاجة."],["البالونة بتفضل جوه الشريان؟","لا. بتطلع بعد ما تخلص شغلها، واللي بيفضل هو الدعامة بس."]],
r:["rotablation","cardiac-catheterization","left-main-ivus"]},
"tavi":{t:"الصمامات",h:"التافي: تغيير الصمام الأورطي بالقسطرة",s:"التافي TAVI",l:"صمام جديد بيتركّب جوه الصمام القديم عن طريق شريان الفخذ، والقلب شغّال.",v:G+"tavi.mp4",vc:"فيديو: عملية التافي",
f:[["مدة الإجراء","من ساعة لساعتين"],["التخدير","موضعي مع مهدّئ في أغلب الحالات"],["الإقامة","من 2 لـ 4 أيام"],["الحركة","المشي من تاني يوم غالبًا"]],
wt:"التافي TAVI ببساطة",
w:["الصمام الأورطي هو الباب اللي الدم بيخرج منه من القلب لباقي الجسم. مع السن بيتكلّس ويضيق، والقلب بيتعب عشان يزق الدم من فتحة صغيرة.","في التافي، صمام بيولوجي جديد مطوي جوه قسطرة بيطلع من شريان الفخذ لحد القلب، ويتفتح جوه الصمام القديم ويشتغل على طول. مفيش فتح صدر ولا وقف للقلب ولا جهاز قلب صناعي."],
who:[["نهجان أو تعب","مع مجهود بسيط زي طلوع السلم."],["دوخة أو إغماء","خصوصًا مع المجهود."],["ألم في الصدر","مع وجود ضيق شديد في الصمام بالإيكو."],["كبار السن أو خطورة عالية مع الجراحة","التافي بيكون اختيار أخف عليهم."]],
st:[["قبل التافي","إيكو، وأشعة مقطعية على القلب والشرايين لقياس الصمام واختيار المقاس والطريق، وقسطرة على الشرايين التاجية. القرار بيتاخد مع فريق القلب."],["أثناء التافي","القسطرة بتدخل من شريان الفخذ، والصمام الجديد بيتفتح مكانه تحت الأشعة والإيكو، وبنتأكد إنه شغّال كويس قبل ما نطلع."],["بعد التافي","متابعة في المستشفى من يومين لأربعة، ورسم قلب يومي، وإيكو قبل الخروج، وبعدها متابعة منتظمة في العيادة."]],
rk:"التافي آمن في أغلب الحالات، لكن ممكن يحصل نزيف أو مشكلة في شريان الفخذ، أو بطء في كهربا القلب يحتاج منظّم ضربات، أو تسريب بسيط حوالين الصمام. الجلطة المخية نادرة. الدكتور بيراجع ده معاك ومع أهلك بالتفصيل قبل القرار.",
q:[["الصمام الجديد بيعيش قد إيه؟","الصمامات البيولوجية بتعيش سنين طويلة، والإيكو الدوري بيطمّنك عليه."],["التافي يناسب الأصغر سنًا؟","بيتحدد حسب الحالة وشكل الصمام والخطورة مع الجراحة. فيه حالات الجراحة بتكون الأنسب فيها، والدكتور بيقولك بصراحة."],["هرجع أمشي إمتى؟","أغلب المرضى بيقوموا ويمشوا تاني يوم، والرجوع للنشاط العادي بيكون تدريجي على مدار أسابيع قليلة."]],
r:["pacemaker","cardiac-catheterization","left-main-ivus"]},
"pacemaker":{t:"كهربا القلب",h:"زراعة منظّم ضربات القلب: أحادي وثنائي وثلاثي",s:"منظّم ضربات القلب",l:"جهاز صغير تحت الترقوة، بيشتغل بس لما القلب يحتاجه.",v:G+"pacemaker.mp4",vc:"فيديو: منظّم ضربات القلب",
f:[["مدة الإجراء","حوالي ساعة"],["التخدير","موضعي"],["الإقامة","ليلة واحدة غالبًا"],["بعدها","حركة الدراع بحرص لأسابيع قليلة"]],
wt:"منظّم ضربات القلب ببساطة",
w:["المنظّم جهاز صغير فيه بطارية ودايرة كهربا، بيتوصّل بالقلب بسلك أو أكتر من خلال وريد تحت الترقوة. بيراقب كل نبضة، ولو القلب بطّأ أو وقف لحظات بيدّيله إشارة كهربا صغيرة ترجّعه لإيقاعه."],
ty:[["أحادي الحجرة","سلك واحد في البطين الأيمن. مناسب لحالات معيّنة من بطء النبض."],["ثنائي الحجرة","سلكين في الأذين والبطين، عشان يحافظ على الترتيب الطبيعي بين ضربات الحجرتين."],["ثلاثي الحجرات (CRT)","سلك تالت للبطين الأيسر، بيخلي ناحيتين القلب ينقبضوا مع بعض في بعض حالات ضعف العضلة."]],
who:[["بطء شديد في النبض","مع دوخة أو إغماء أو تعب من غير سبب."],["إحصار في كهربا القلب","ظاهر في رسم القلب."],["توقفات في النبض","ظاهرة في الهولتر."],["ضعف عضلة القلب","مع تأخر في التوصيل الكهربي، وده مكان المنظّم الثلاثي."]],
st:[["قبل الزراعة","رسم قلب وهولتر وإيكو، وضبط أدوية السيولة قبلها بأيام حسب تعليمات الدكتور."],["أثناء الزراعة","فتحة صغيرة تحت الترقوة، والأسلاك بتوصل للقلب تحت الأشعة. بنختبرها ونوصّلها بالجهاز ونقفل الجرح."],["بعد الزراعة","أشعة وفحص للجهاز قبل الخروج، وبعدها متابعة وبرمجة في العيادة بشكل دوري."]],
rk:"نادرًا ما يحصل التهاب مكان الجهاز، أو تحرّك لسلك يحتاج تعديل، أو تجمّع دم تحت الجلد. المتابعة المنتظمة بتكشف أي حاجة بدري.",
q:[["أقدر أستخدم الموبايل؟","أيوه، بس متحطوش في جيب القميص فوق الجهاز، واتكلم على الودن الناحية التانية."],["البطارية بتخلص؟","البطارية بتعيش سنين، وبنتابعها في كل زيارة. لما تقرب تخلص بنغيّر الجهاز بس بعملية صغيرة، والأسلاك غالبًا بتفضل."],["أقدر أعمل رنين مغناطيسي؟","أغلب الأجهزة الحديثة متوافقة مع الرنين بشروط. بنتأكد من نوع جهازك قبل أي رنين."]],
r:["icd","leadless-pacemaker","tavi"]},
"icd":{t:"كهربا القلب",h:"زراعة مزيل الرجفان القلبي (ICD)",s:"مزيل الرجفان ICD",l:"حماية مستمرة من اضطرابات النبض الخطيرة اللي ممكن توقف القلب.",v:G+"pacemaker.mp4",vc:"فيديو: منظّمات القلب ومزيل الرجفان",
f:[["مدة الإجراء","من ساعة لساعة ونص"],["التخدير","موضعي مع مهدّئ"],["الإقامة","ليلة أو اتنين"],["بعدها","حركة الدراع بحرص لأسابيع قليلة"]],
wt:"مزيل الرجفان ICD ببساطة",
w:["مزيل الرجفان شبه المنظّم في الشكل والمكان، بس فيه وظيفة زيادة. لو البطين دخل في نبض سريع جدًا أو رجفان، الجهاز بيحاول يظبطه بنبضات سريعة، ولو منفعش بيدّي صدمة كهربا جوه القلب ترجّع النبض الطبيعي.","فيه كمان نوع بيجمع بين مزيل الرجفان والمنظّم الثلاثي (CRT-D) لبعض مرضى ضعف عضلة القلب."],
who:[["ضعف شديد في عضلة القلب","حتى لو مفيش أعراض اضطراب نبض لحد دلوقتي."],["نجا من توقف قلب","أو من تسارع بطيني خطير."],["أمراض وراثية في العضلة أو الكهربا","في حالات بيحددها الدكتور."],["إغماء متكرر","بسبب اضطراب نظم خطير."]],
st:[["قبل الزراعة","إيكو ورسم قلب وهولتر، وأحيانًا رنين على القلب. ضبط أدوية السيولة حسب التعليمات."],["أثناء الزراعة","زي المنظّم: فتحة صغيرة تحت الترقوة، وسلك في البطين الأيمن، ونختبر الجهاز قبل ما نقفل."],["بعد الزراعة","فحص وبرمجة قبل الخروج، ومتابعة منتظمة. لو الجهاز اشتغل وادّى صدمة، كلّم العيادة عشان نراجعه."]],
rk:"زي المنظّم: التهاب أو تجمّع دم مكان الجهاز أو تحرّك سلك، وده نادر. وفي حالات قليلة ممكن الجهاز يدّي صدمة مش ضرورية، والبرمجة الصح بتقلل ده.",
q:[["الصدمة بتوجع؟","بتحس بيها زي خبطة قوية في الصدر لثانية، وبعدها تقدر تكمّل. لو حصلت، كلّم العيادة عشان نراجع الجهاز."],["أقدر أسوق بعد الزراعة؟","فيه فترة لازم تبعد فيها عن السواقة، والمدة بتختلف لو الجهاز اشتغل. الدكتور بيحددها معاك."]],
r:["pacemaker","leadless-pacemaker","cardiac-catheterization"]},
"leadless-pacemaker":{t:"كهربا القلب",h:"منظّم ضربات القلب بدون أسلاك",s:"منظّم بدون أسلاك",l:"في حجم كبسولة الدوا تقريبًا، ومفيش جرح ولا جيب تحت الجلد.",v:G+"leadless.mp4",vc:"فيديو: المنظّم بدون أسلاك",
f:[["مدة الإجراء","أقل من ساعة غالبًا"],["التخدير","موضعي"],["الإقامة","ليلة واحدة غالبًا"],["بعدها","مفيش قيود على حركة الدراع"]],
wt:"منظّم بدون أسلاك ببساطة",
w:["المنظّم اللاسلكي كبسولة صغيرة جدًا فيها البطارية والدايرة كلها. بتتركّب بالقسطرة من وريد الفخذ، وتتثبّت جوه البطين الأيمن مباشرة.","مفيش جيب تحت الجلد ولا أسلاك، فاحتمال الالتهاب ومشاكل الأسلاك بيقل، ومفيش أي أثر ظاهر في الصدر."],
who:[["محتاج منظّم في البطين بس","وده أغلب استخدامه."],["مشاكل في أوردة الصدر","أو التهاب سابق في جهاز."],["مرضى الغسيل الكلوي","في بعض الحالات، لحماية الأوردة."],["عايز يتجنب جرح الصدر","لو الحالة مناسبة."]],
st:[["قبل الإجراء","رسم قلب وهولتر وإيكو، والدكتور بيتأكد إن نوع اضطرابك يناسب المنظّم اللاسلكي."],["أثناء الإجراء","قسطرة من وريد الفخذ بتوصل الكبسولة للبطين الأيمن، وبنثبّتها ونختبرها قبل ما نسيبها."],["بعد الإجراء","ليلة في المستشفى غالبًا، ومتابعة وبرمجة في العيادة زي أي منظّم."]],
rk:"زي أي قسطرة من الفخذ ممكن يحصل نزيف أو كدمة مكان الدخول، ونادرًا إصابة في جدار القلب أثناء التثبيت. مش مناسب لكل الحالات، لأن أغلب الأنواع بتنظّم البطين بس.",
q:[["لما البطارية تخلص؟","ممكن نركّب كبسولة جديدة جنبها أو نشيل القديمة، حسب الحالة."],["بتتابع إزاي؟","زي المنظّم العادي، بجهاز برمجة في العيادة من على الجلد."]],
r:["pacemaker","icd","tavi"]}
};
function art(){return '<path d="M0 100H400" stroke="#d94452" stroke-width="56"/><path d="M0 100H400" stroke="#ff9ca4" stroke-width="40"/>'}
function calc(){return '<polygon class="plq" points="150,76 175,70 200,80 230,72 255,78 250,90 150,90" fill="#cfd4da"/><polygon class="plq" points="150,124 175,130 200,120 230,128 255,122 250,110 150,110" fill="#cfd4da"/>'}
function sec(a){var a1=(a-50)*Math.PI/180,a2=(a+50)*Math.PI/180;return 'M0 0L'+(56*Math.cos(a1)).toFixed(1)+' '+(56*Math.sin(a1)).toFixed(1)+'A56 56 0 0 1 '+(56*Math.cos(a2)).toFixed(1)+' '+(56*Math.sin(a2)).toFixed(1)+'Z'}
function heart(){return '<g transform="translate(112,16) scale(7.6)"><g class="hb"><path d="'+HP+'" fill="#e8505b"/></g></g>'}
function dev(){return '<rect x="26" y="34" width="66" height="44" rx="11" fill="#5b6b7d"/><rect x="36" y="44" width="30" height="8" rx="3" fill="#aab6c4"/><circle cx="78" cy="62" r="5.5" style="fill:var(--acc)"/>'}
function lead(d,dur,delay){return '<path d="'+d+'" fill="none" stroke="#2d3748" stroke-width="3" stroke-linecap="round"/><circle r="4.5" style="fill:var(--acc)"><animateMotion dur="'+dur+'" begin="'+(delay||0)+'s" repeatCount="indefinite" path="'+d+'"/></circle>'}
var IL={
"cardiac-catheterization":function(){var z='';for(var x=156;x<236;x+=16)z+='<path d="M'+x+' 78L'+(x+16)+' 122M'+(x+16)+' 78L'+x+' 122" style="stroke:var(--acc)" stroke-width="2.4"/>';return art()+'<g class="plq"><ellipse cx="200" cy="82" rx="48" ry="15" fill="#f2c46d"/><ellipse cx="200" cy="118" rx="48" ry="15" fill="#f2c46d"/></g><g class="stent"><rect x="152" y="76" width="96" height="48" rx="10" fill="none" style="stroke:var(--acc)" stroke-width="3"/>'+z+'</g><path class="wire" d="M0 100H300" stroke="#2d3748" stroke-width="3" fill="none"/>'},
"left-main-ivus":function(){var a='M0 100H140Q215 100 255 60T400 44',b='M140 100Q215 100 255 140T400 156';return '<g fill="none"><path d="'+a+'" stroke="#d94452" stroke-width="46"/><path d="'+b+'" stroke="#d94452" stroke-width="46"/><path d="M0 100H140" stroke="#d94452" stroke-width="58"/><path d="'+a+'" stroke="#ff9ca4" stroke-width="32"/><path d="'+b+'" stroke="#ff9ca4" stroke-width="32"/><path d="M0 100H140" stroke="#ff9ca4" stroke-width="42"/><path d="M0 100H96" stroke="#2d3748" stroke-width="4"/></g><circle cx="98" cy="100" r="7" style="fill:var(--acc)"/><circle class="rad" cx="98" cy="100" r="10"/><circle class="rad" style="animation-delay:.9s" cx="98" cy="100" r="10"/><circle class="rad" style="animation-delay:1.8s" cx="98" cy="100" r="10"/>'},
"rotablation":function(){var d='';for(var i=0;i<6;i++)d+='<circle class="deb" style="--dx:'+(i%2?12:-12)+'px;--dy:'+(i%3?-26:26)+'px;animation-delay:'+(i*.35)+'s" cx="'+(160+i*18)+'" cy="100" r="2.4" fill="#cfd4da"/>';return art()+calc()+d+'<path d="M0 100H330" stroke="#2d3748" stroke-width="3"/><g class="burr"><g class="spin"><circle r="17" style="fill:var(--acc)" stroke="#8a6d1a" stroke-width="2"/><circle cx="9" cy="0" r="2.4" fill="#2d3748"/><circle cx="-9" cy="0" r="2.4" fill="#2d3748"/><circle cx="0" cy="9" r="2.4" fill="#2d3748"/><circle cx="0" cy="-9" r="2.4" fill="#2d3748"/></g></g>'},
"shockwave-ivl":function(){return art()+calc()+'<ellipse cx="200" cy="100" rx="66" ry="25" fill="#8ec5ff" fill-opacity=".55" stroke="#4a90e2" stroke-width="2.5"/><rect x="170" y="97" width="12" height="6" rx="2" fill="#2d3748"/><rect x="218" y="97" width="12" height="6" rx="2" fill="#2d3748"/><circle class="wv" cx="200" cy="100" r="14"/><circle class="wv" style="animation-delay:.8s" cx="200" cy="100" r="14"/><circle class="wv" style="animation-delay:1.6s" cx="200" cy="100" r="14"/><path d="M0 100H134" stroke="#2d3748" stroke-width="3"/>'},
"tavi":function(){var m='';for(var r=0;r<3;r++)for(var c=0;c<4;c++){var x=174+c*13,y=106+r*11;m+='M'+x+' '+y+'l6.5 5.5l-6.5 5.5M'+(x+13)+' '+y+'l-6.5 5.5l6.5 5.5'}
return '<path d="M70 200C70 150 110 134 166 134H234C290 134 330 150 330 200Z" fill="#e8505b" fill-opacity=".28" stroke="#d94452" stroke-width="4"/><path d="M166 0V88C166 100 130 104 130 122C130 134 146 136 166 134H234C254 136 270 134 270 122C270 104 234 100 234 88V0Z" fill="#ff9ca4" stroke="#d94452" stroke-width="5"/><polygon class="tvL" points="166,134 188,117 199,126 199,134" fill="#e6d5a0" stroke="#b79a45" stroke-width="2"/><polygon class="tvR" points="234,134 212,117 201,126 201,134" fill="#e6d5a0" stroke="#b79a45" stroke-width="2"/><g class="tvcat"><path d="M200 -130V100" stroke="#2d3748" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M200 -130V100" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 7" fill="none"/></g><g class="tvv"><rect x="172" y="102" width="56" height="40" rx="7" fill="#ffd6da" fill-opacity=".55" stroke="#8a6d1a" stroke-width="3"/><path d="'+m+'" fill="none" stroke="#c9a227" stroke-width="2"/><path d="M176 106Q200 138 224 106Z" fill="#e8505b" stroke="#fff" stroke-width="1.5"/><path d="M200 106V124" stroke="#fff" stroke-width="1.5"/></g><circle class="bf" cx="188" cy="176" r="3" fill="#fff"/><circle class="bf" style="animation-delay:.3s" cx="200" cy="180" r="3" fill="#fff"/><circle class="bf" style="animation-delay:.6s" cx="212" cy="176" r="3" fill="#fff"/><circle class="bf" style="animation-delay:.9s" cx="200" cy="170" r="3" fill="#fff"/><text class="lb" x="252" y="38">الشريان الأورطي</text><text class="lb" x="238" y="96">الصمام الجديد</text><path d="M236 92L226 112" stroke="#2d3748" stroke-width="1.2" fill="none"/><text class="lb" x="200" y="190" text-anchor="middle">البطين الأيسر</text>'},
"pacemaker":function(){var a='M92 56C140 38 150 92 198 118',b='M92 64C128 100 168 84 214 102',c='M92 70C120 130 180 130 232 118';return heart()+dev()+lead(a,'1.4s')+lead(b,'1.4s',.3)+lead(c,'1.4s',.6)},
"icd":function(){var a='M92 58C140 36 150 94 198 120';return heart()+dev()+'<path d="'+a+'" fill="none" stroke="#2d3748" stroke-width="5" stroke-linecap="round"/><path d="'+a+'" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 7"/><path class="bolt" d="M60 14L46 42H60L52 66L80 34H64L72 14Z" style="fill:var(--acc)" transform="translate(-4,-4)"/><circle class="wv" cx="200" cy="120" r="12"/><circle class="wv" style="animation-delay:1.2s" cx="200" cy="120" r="12"/>'},
"leadless-pacemaker":function(){return heart()+'<path d="M0 190C70 190 130 170 192 134" fill="none" stroke="#2d3748" stroke-width="3" stroke-dasharray="6 5"/><g transform="translate(208,128) rotate(-25)"><rect x="-18" y="-7.5" width="36" height="15" rx="7.5" fill="#cfd8e3" stroke="#5b6b7d" stroke-width="2"/><circle cx="-11" cy="0" r="2.8" style="fill:var(--acc)"/></g><circle class="wv" cx="208" cy="128" r="10"/><circle class="wv" style="animation-delay:1.1s" cx="208" cy="128" r="10"/>'}
};
window.PMIL=IL;
var pm=document.getElementById('pm'),pd=document.getElementById('pmd'),cur=null,last=null;
function e(x){return String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function build(id){var d=P[id],i=0,n=O.indexOf(id),wa='https://wa.me/201042162613?text='+encodeURIComponent('أهلًا دكتور محمد، عايز أسأل عن '+d.s);
function B(x){return x.replace('<div','<div style="--i:'+(i++)+'"')}
var h='<div class="pmh"><div class="nm"><svg viewBox="0 0 24 24"><path d="'+HP+'"/></svg>د. محمد أحمد معروف</div><button type="button" data-n="-1" aria-label="السابقة">›</button><button type="button" data-n="1" aria-label="التالية">‹</button><button type="button" class="cl" aria-label="إغلاق">✕</button></div><div class="pmc">';
h+=B('<div><span class="pmtg">'+e(d.t)+'</span><div class="pmt">'+e(d.h)+'</div><p class="pml">'+e(d.l)+'</p><div class="pmbt"><a class="btn" href="'+wa+'" target="_blank" rel="noopener">ناقش حالتك مع الدكتور</a><a class="btn o" href="#book" data-book>احجز ميعاد</a></div></div>');
h+=B('<figure class="pmill" style="margin-inline:0"><svg class="pmi" viewBox="0 0 400 200" role="img" aria-label="رسم توضيحي: '+e(d.s)+'"><rect width="400" height="200" style="fill:var(--soft)"/>'+IL[id]()+'</svg><figcaption><span>رسم توضيحي مبسّط للفكرة</span>'+(d.v?'<a href="'+d.v+'" target="_blank" rel="noopener">▶ '+e(d.vc)+'</a>':'')+'</figcaption></figure>');
h+=B('<div class="pmf">'+d.f.map(function(x){return '<div><small>'+e(x[0])+'</small><b>'+e(x[1])+'</b></div>'}).join('')+'</div>');
h+=B('<div><span class="pme">يعني إيه</span><div class="pmh3">'+e(d.wt)+'</div>'+d.w.map(function(x){return '<p class="pmp">'+e(x)+'</p>'}).join('')+(d.ty?'<ul class="pmty">'+d.ty.map(function(x){return '<li><b>'+e(x[0])+'</b><span>'+e(x[1])+'</span></li>'}).join('')+'</ul>':'')+'</div>');
h+=B('<div><span class="pme">مين محتاجها</span><div class="pmh3">إمتى الدكتور بيرشّح '+e(d.s)+'؟</div><p class="pmp" style="margin:0">القرار دايمًا بعد كشف وفحوصات. دي أشهر الحالات:</p><ul class="pmw">'+d.who.map(function(x){return '<li><b>'+e(x[0])+'</b><span>'+e(x[1])+'</span></li>'}).join('')+'</ul></div>');
h+=B('<div><span class="pme">الخطوات</span><div class="pmh3">قبل وأثناء وبعد</div><ol class="pmst">'+d.st.map(function(x){return '<li><b>'+e(x[0])+'</b><span>'+e(x[1])+'</span></li>'}).join('')+'</ol></div>');
h+=B('<div class="pmr"><b>المخاطر بصراحة</b><span>'+e(d.rk)+'</span></div>');
h+=B('<div><span class="pme">أسئلة شائعة</span><div class="pmh3">أسئلة بتتسأل كتير</div>'+d.q.map(function(x){return '<div class="pq"><button type="button">'+e(x[0])+'</button><div class="a"><div><p>'+e(x[1])+'</p></div></div></div>'}).join('')+'</div>');
h+=B('<div><span class="pme">عمليات مرتبطة</span><div class="pmrl" style="margin-top:12px">'+d.r.map(function(r){return '<button type="button" data-o="'+r+'"><small>'+e(P[r].t)+'</small><b>'+e(P[r].s)+'</b></button>'}).join('')+'</div></div>');
h+=B('<div class="pmcta"><p>عندك سؤال عن حالتك؟ ابعت تقاريرك أو صور القسطرة على واتساب، والدكتور هيرد عليك ويقولك الخطوة الجاية.</p><a class="btn" href="'+wa+'" target="_blank" rel="noopener">كلّمنا على واتساب</a><a class="btn o" href="#book" data-book>احجز ميعاد</a></div>');
return h+'</div>'}
function open(id){cur=id;if(!last)last=document.activeElement;pd.innerHTML=build(id);pd.scrollTop=0;pm.classList.add('open');pm.setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden';
pd.querySelector('.cl').focus({preventScroll:true})}
function close(){pm.classList.remove('open');pm.setAttribute('aria-hidden','true');document.documentElement.style.overflow='';cur=null;if(last&&last.focus)last.focus({preventScroll:true});last=null}
pd.addEventListener('click',function(ev){var t=ev.target.closest('button');if(!t)return;
if(t.classList.contains('cl'))return close();
if(t.dataset.n){var k=(O.indexOf(cur)+ +t.dataset.n+O.length)%O.length;return open(O[k])}
if(t.dataset.o)return open(t.dataset.o);
var q=t.closest('.pq');if(q&&t.parentNode===q)q.classList.toggle('open')});
document.getElementById('pmb').addEventListener('click',close);
document.addEventListener('keydown',function(ev){if(!cur)return;if(ev.key=='Escape')close();else if(ev.key=='ArrowLeft')open(O[(O.indexOf(cur)+1)%O.length]);else if(ev.key=='ArrowRight')open(O[(O.indexOf(cur)-1+O.length)%O.length]);
else if(ev.key=='Tab'){var f=[].slice.call(pd.querySelectorAll('button,a[href]')).filter(function(x){return x.offsetParent});if(!f.length)return;var a=f[0],z=f[f.length-1];if(ev.shiftKey&&document.activeElement===a){ev.preventDefault();z.focus()}else if(!ev.shiftKey&&document.activeElement===z){ev.preventDefault();a.focus()}}});
document.querySelectorAll('.pl a').forEach(function(a){var m=a.dataset.slug?[0,a.dataset.slug]:null;if(m&&P[m[1]]){a.dataset.pm=m[1];a.setAttribute('href','#proc');a.setAttribute('role','button');a.addEventListener('click',function(ev){ev.preventDefault();open(m[1])})}});
})();

(function(){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll('.item').forEach(function(x){x.classList.add('rv');io.observe(x)});
var seen=[];document.querySelectorAll('.rv').forEach(function(x){var p=x.parentNode;if(seen.indexOf(p)>-1)return;seen.push(p);
var k=[].filter.call(p.children,function(c){return c.classList.contains('rv')});if(k.length>1)k.forEach(function(c,i){c.style.setProperty('--d',Math.min(i*.05,.2)+'s')})})})();

(function(){var HI={"nile-badrawy": {"u": "images/hospital-nile-badrawy.jpg", "p": "50% 42%", "l": false}, "badran": {"u": "images/hospital-badran.jpg", "p": "50% 50%", "l": true}, "mehwar": {"u": "images/hospital-mehwar.jpg", "p": "62% 40%", "l": false}, "shifa": {"u": "images/hospital-shifa.jpg", "p": "50% 48%", "l": false}, "global-care": {"u": "images/hospital-global-care.jpg", "p": "50% 36%", "l": false}, "souad-kafafi": {"u": "images/hospital-souad-kafafi.jpg", "p": "50% 32%", "l": false}, "cleopatra-shorouk": {"u": "images/hospital-cleopatra-shorouk.jpg", "p": "50% 72%", "l": false}, "town": {"u": "images/hospital-town.jpg", "p": "50% 42%", "l": false}, "dar-el-fouad": {"u": "images/hospital-dar-el-fouad.jpg", "p": "50% 50%", "l": true}, "cleopatra-october": {"u": "images/hospital-cleopatra-october.jpg", "p": "50% 42%", "l": false}, "october-university": {"u": "images/hospital-october-university.jpg", "p": "50% 50%", "l": false}};
document.querySelectorAll('.hosp .h').forEach(function(h){var e=HI[h.dataset.k],b=h.querySelector('.bg');if(e&&b){var i=document.createElement('img');i.src=e.u;i.alt=h.querySelector('h3').textContent;i.style.objectPosition=e.p||'50% 50%';i.decoding='async';b.appendChild(i);b.classList.add('has');if(e.l)h.classList.add('logo')}})})();

(function(){document.querySelectorAll('.hosp .h').forEach(function(h,i){h.style.setProperty('--k',i%6);h.tabIndex=0;h.setAttribute('role','link');
var n=document.createElement('em');n.textContent=(i+1<10?'0':'')+(i+1);h.appendChild(n);var g=document.createElement('i');g.className='go';g.textContent='↗';g.setAttribute('aria-hidden','true');h.appendChild(g);
function go(){var q=h.querySelector('h3').textContent+' '+(h.querySelector('small')?h.querySelector('small').textContent:'');window.open('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q),'_blank','noopener')}
h.addEventListener('click',go);h.addEventListener('keydown',function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();go()}});
h.addEventListener('mousemove',function(e){var r=h.getBoundingClientRect();h.style.setProperty('--px',((e.clientX-r.left)/r.width-.5).toFixed(3));h.style.setProperty('--py',((e.clientY-r.top)/r.height-.5).toFixed(3))});
h.addEventListener('mouseleave',function(){h.style.setProperty('--px',0);h.style.setProperty('--py',0)})})})();

(function(){
document.addEventListener('transitionend',function(e){var t=e.target;if(t.classList&&t.classList.contains('rv')&&t.classList.contains('in')&&e.propertyName=='opacity'){t.style.setProperty('--d','0s');t.classList.add('done')}},true);
if(!('IntersectionObserver' in window)){document.querySelectorAll('.rv').forEach(function(x){x.classList.add('in','done')});return}
var po=new IntersectionObserver(function(es){es.forEach(function(x){x.target.classList.toggle('off',!x.isIntersecting)})},{rootMargin:'120px 0px'});
document.querySelectorAll('.hero,.mq,.quote,.online,.hosp,.illus,.vwrap,.pv,.show,.cta,footer').forEach(function(x){po.observe(x)});
if(innerWidth<700)document.querySelectorAll('.pt').forEach(function(p){p.remove()});
setTimeout(function(){document.querySelectorAll('.rv:not(.in)').forEach(function(x){var r=x.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)x.classList.add('in')})},3500);
})();

(function(){var a=document.querySelector('.hero .vis .img img'),px=document.getElementById('px');if(!a||!px)return;
px.style.background='linear-gradient(105deg,color-mix(in srgb,var(--brand2) 92%,transparent) 25%,color-mix(in srgb,var(--dark) 78%,transparent)),url("'+a.src+'") 70% 38%/cover'})();

(function(){
var vb=document.getElementById('vb'),vf=document.getElementById('vbf'),vt=document.getElementById('vbt'),vo=document.getElementById('vbo'),tt=document.getElementById('toast'),tm;
document.querySelectorAll('.vc').forEach(function(c,i){c.style.setProperty('--k',i%6);if(!c.dataset.url&&!c.dataset.local)c.classList.add('soon')});
function embed(u){var m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{6,})/);if(m)return'<iframe src="https://www.youtube-nocookie.com/embed/'+m[1]+'?autoplay=1&rel=0" allow="autoplay;encrypted-media;fullscreen" allowfullscreen></iframe>';
m=u.match(/vimeo\.com\/(\d+)/);if(m)return'<iframe src="https://player.vimeo.com/video/'+m[1]+'?autoplay=1" allow="autoplay;fullscreen" allowfullscreen></iframe>';
m=u.match(/drive\.google\.com\/file\/d\/([\w-]+)/);if(m)return'<iframe src="https://drive.google.com/file/d/'+m[1]+'/preview" allow="autoplay;fullscreen" allowfullscreen></iframe>';
if(/\.(mp4|webm|mov)(\?|$)/i.test(u))return'<video src="'+u+'" controls autoplay playsinline></video>';return null}
function toast(){tt.classList.add('on');clearTimeout(tm);tm=setTimeout(function(){tt.classList.remove('on')},2400)}
function open(c){var u=c.dataset.url||'',l=c.dataset.local||'';if(!u&&!l){toast();return}
var st=c.querySelector('strong');vt.textContent=st?st.textContent:'';vo.href=u||l;
if(l){vf.innerHTML='<video src="'+l+'" controls autoplay playsinline'+(c.dataset.ph?' poster="'+c.dataset.ph+'"':'')+'></video>';var v=vf.firstChild,h=u?embed(u):null;
v.addEventListener('error',function(){if(h){vf.innerHTML=h}else{close();toast()}})}
else{var e=embed(u);if(!e){window.open(u,'_blank','noopener');return}vf.innerHTML=e}
vb.classList.add('open');vb.setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden'}
function close(){vb.classList.remove('open');vb.setAttribute('aria-hidden','true');vf.innerHTML='';document.documentElement.style.overflow=''}
document.querySelectorAll('.vc').forEach(function(c){c.addEventListener('click',function(){open(c)});c.addEventListener('keydown',function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();open(c)}})});
document.getElementById('vbx').addEventListener('click',close);vb.addEventListener('click',function(e){if(e.target===vb)close()});
document.addEventListener('keydown',function(e){if(e.key=='Escape'&&vb.classList.contains('open'))close()});

})();

(function(){var g=document.querySelector('.vgrid'),w=document.querySelector('.vwrap');if(!g||!w)return;
var p=document.createElement('button'),n=document.createElement('button');p.type=n.type='button';p.className='va p';n.className='va n';p.setAttribute('aria-label','Previous');n.setAttribute('aria-label','Next');w.appendChild(p);w.appendChild(n);
function st(){var a=Math.abs(g.scrollLeft);p.disabled=a<6;n.disabled=a+g.clientWidth>=g.scrollWidth-6}
function mv(d){var rtl=getComputedStyle(g).direction=='rtl',c=g.querySelector('.vc'),k=(c?c.offsetWidth+16:300)*(innerWidth>1000?2:1);g.scrollBy({left:d*k*(rtl?-1:1),behavior:'smooth'})}
p.onclick=function(){mv(-1)};n.onclick=function(){mv(1)};g.addEventListener('scroll',st,{passive:true});addEventListener('resize',st);st();setTimeout(st,600)})();

(function(){var b=document.getElementById('swt'),p=document.getElementById('sw');if(!b||!p)return;
function t(o){p.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}
b.addEventListener('click',function(e){e.stopPropagation();t(!p.classList.contains('open'))});
document.addEventListener('click',function(e){if(!p.contains(e.target))t(false)});
document.addEventListener('keydown',function(e){if(e.key=='Escape')t(false)});
addEventListener('scroll',function(){t(false)},{passive:true})})();

(function(){var els=document.querySelectorAll('.hs b[data-n]');if(!els.length||!('IntersectionObserver' in window))return;
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;io.unobserve(x.target);var e=x.target,n=+e.dataset.n,t0=null;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/1500,1),v=Math.round(n*(1-Math.pow(1-p,3)));e.textContent=v+(e.dataset.s||'');if(p<1)requestAnimationFrame(f)}e.textContent='0'+(e.dataset.s||'');setTimeout(function(){requestAnimationFrame(f)},1300)})},{threshold:.6});
els.forEach(function(e){io.observe(e)})})();

(function(){
var IL=window.PMIL,map=['cardiac-catheterization','rotablation','tavi','pacemaker'];
if(IL){document.querySelectorAll('.pv .pp svg').forEach(function(sv,i){sv.innerHTML='<rect width="400" height="200" style="fill:var(--soft)" fill-opacity=".0"/>'+IL[map[i]]()});
var ps=[].slice.call(document.querySelectorAll('.pv .pp'));document.querySelectorAll('#tabs button').forEach(function(b,i){b.addEventListener('click',function(){ps.forEach(function(p,j){p.classList.toggle('on',i==j)})})})}
var it=document.getElementById('intro');if(it)it.addEventListener('animationend',function(e){if(e.animationName=='iOut')it.remove()});
var L=[].slice.call(document.querySelectorAll('nav a,.qs a')),ids=[];
L.forEach(function(a){var h=a.getAttribute('href');if(h&&h.charAt(0)=='#'&&ids.indexOf(h)<0)ids.push(h)});
var S=[].slice.call(document.querySelectorAll('section[id]')).filter(function(x){return ids.indexOf('#'+x.id)>-1});
if(!S.length)return;var cur='',tk=false;
function spy(){tk=false;var hd=document.getElementById('hd'),y=(hd?hd.offsetHeight:70)+Math.min(innerHeight*.22,150),act='';
for(var i=0;i<S.length;i++){if(S[i].getBoundingClientRect().top<=y)act=S[i].id}
if(innerHeight+scrollY>=document.documentElement.scrollHeight-6)act=S[S.length-1].id;
if(act===cur)return;cur=act;
L.forEach(function(a){var on=a.getAttribute('href')=='#'+act;a.classList.toggle('on',on);
if(on&&a.parentNode.classList.contains('qs')&&a.parentNode.offsetParent){var qb=a.parentNode,ar=a.getBoundingClientRect(),qr=qb.getBoundingClientRect();qb.scrollBy({left:(ar.left+ar.width/2)-(qr.left+qr.width/2),behavior:'smooth'})}})}
function req(){if(!tk){tk=true;requestAnimationFrame(spy)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);setTimeout(spy,300);
})();

/* fast eased anchor scrolling that accounts for the sticky header */
(function(){var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,raf=0;
function hh(){var h=document.getElementById('hd');return h?h.offsetHeight:0}
function ease(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
function stop(){cancelAnimationFrame(raf);removeEventListener('wheel',stop);removeEventListener('touchstart',stop)}
function go(y){stop();var s=scrollY,d=y-s;if(Math.abs(d)<2)return;if(rm){scrollTo(0,y);return}
var dur=Math.min(700,Math.max(350,Math.abs(d)*.3)),t0=performance.now();
addEventListener('wheel',stop,{passive:true});addEventListener('touchstart',stop,{passive:true});
function f(n){var p=Math.min((n-t0)/dur,1);scrollTo(0,s+d*ease(p));if(p<1)raf=requestAnimationFrame(f);else stop()}
raf=requestAnimationFrame(f)}
document.addEventListener('click',function(e){if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;
var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute('href').slice(1);if(!id)return;
var el=id=='top'?null:document.getElementById(id);if(id!='top'&&!el)return;e.preventDefault();
go(el?Math.max(0,Math.round(el.getBoundingClientRect().top+scrollY-hh()+1)):0);
try{history.replaceState(null,'',id=='top'?location.pathname+location.search:'#'+id)}catch(_){}})})();

/* video covers: poster image -> a frame from the local mp4 -> Drive thumbnail */
(function(){var cs=[].slice.call(document.querySelectorAll('.vc'));
function paint(c,vp,url){vp.style.background='url("'+url+'") center/cover no-repeat,var(--dark)';c.dataset.ph=url}
function img(url,ok,no){var im=new Image();im.referrerPolicy='no-referrer';im.onload=function(){im.naturalWidth<80?no():ok()};im.onerror=no;im.src=url}
function frame(vp,src,ok,no){var v=document.createElement('video'),done=false,t;v.muted=true;v.playsInline=true;v.preload='metadata';v.className='vpv';
function end(g){if(done)return;done=true;clearTimeout(t);if(g){v.classList.add('ok');ok()}else{v.removeAttribute('src');v.remove();no()}}
v.addEventListener('loadedmetadata',function(){try{v.currentTime=Math.min(2,(v.duration||4)*.2)}catch(e){}});
v.addEventListener('seeked',function(){end(true)});v.addEventListener('error',function(){end(false)});t=setTimeout(function(){end(false)},7000);v.src=src;vp.appendChild(v)}
function load(c){var vp=c.querySelector('.vp');if(!vp||c.dataset.pl)return;c.dataset.pl=1;
var u=c.dataset.url||'',m=u.match(/drive\.google\.com\/file\/d\/([\w-]+)/),st=[];
if(c.dataset.poster)st.push(function(n){img(c.dataset.poster,function(){paint(c,vp,c.dataset.poster)},n)});
if(c.dataset.local)st.push(function(n){frame(vp,c.dataset.local,function(){},n)});
if(m)st.push(function(n){var d='https://drive.google.com/thumbnail?id='+m[1]+'&sz=w800';img(d,function(){paint(c,vp,d)},n)});
(function go(i){if(i<st.length)st[i](function(){go(i+1)})})(0)}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);load(e.target)}})},{rootMargin:'400px'});cs.forEach(function(c){io.observe(c)})}else cs.forEach(load)})();


/* ---------- booking form (opens from every "Book" button, sends to WhatsApp) ---------- */
(function(){
var bk=document.getElementById('bk'),f=document.getElementById('bkd');if(!bk||!f)return;
var WA='201042162613',last=null,opened=false;
var CL={zayed:'عيادة الشيخ زايد',mohandessin:'عيادة المهندسين (يوم الثلاثاء 8 مساءً)'};
function q(s){return f.querySelector(s)}
function pad(n){return n<10?'0'+n:''+n}
function ymd(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function nextTue(){var d=new Date();while(d.getDay()!=2)d.setDate(d.getDate()+1);return ymd(d)}
function parse(v){var p=v.split('-');return new Date(+p[0],+p[1]-1,+p[2])}
function digits(t){return t.replace(/[٠-٩]/g,function(c){return c.charCodeAt(0)-1632}).replace(/[۰-۹]/g,function(c){return c.charCodeAt(0)-1776})}
function phoneOk(p){var n=digits(p).replace(/[^\d+]/g,'');return /^(?:\+?20|0020|0)?1[0125]\d{8}$/.test(n)||/^\+?\d{9,15}$/.test(n)}
function clinic(){return q('input[name=clinic]:checked').value}
function sync(){var mo=clinic()=='mohandessin';q('#bkmo').hidden=!mo;q('#bktm').hidden=mo;
var d=f.elements.date;d.min=ymd(new Date());if(mo){var v=d.value;if(!v||parse(v).getDay()!=2)d.value=nextTue()}}
function bad(el,on){var l=el.closest('.fl');if(l)l.classList.toggle('bad',on);return on}
function check(){var ok=true,n=f.elements.name.value.trim(),p=f.elements.phone.value.trim(),d=f.elements.date.value;
if(bad(f.elements.name,n.length<2))ok=false;
if(bad(f.elements.phone,!phoneOk(p)))ok=false;
var dd=false;if(d){var t=new Date();t.setHours(0,0,0,0);dd=parse(d)<t}
if(bad(f.elements.date,dd))ok=false;
if(!ok){var e=f.querySelector('.fl.bad input');e&&e.focus()}return ok}
function message(){var v=function(n){return f.elements[n].value.trim()},L=['طلب حجز جديد من الموقع الإلكتروني','',
'الاسم: '+v('name'),'الموبايل: '+digits(v('phone')),];
if(v('age'))L.push('السن: '+digits(v('age')));
L.push('العيادة: '+CL[clinic()]);
L.push('نوع الزيارة: '+q('input[name=kind]:checked').value);
if(v('date')){try{L.push('اليوم المفضل: '+parse(v('date')).toLocaleDateString('ar-EG-u-nu-latn',{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}catch(e){L.push('اليوم المفضل: '+v('date'))}}
var tm=q('input[name=time]:checked');if(tm&&clinic()!='mohandessin')L.push('الوقت المفضل: '+tm.value);
if(v('notes'))L.push('سبب الزيارة / ملاحظات: '+v('notes'));
return L.join('\n')}
function openForm(c){var pmx=document.querySelector('#pmd .cl');if(pmx&&document.getElementById('pm').classList.contains('open'))pmx.click();
last=document.activeElement;f.reset();f.querySelectorAll('.bad').forEach(function(x){x.classList.remove('bad')});
q('#bkc').hidden=false;q('#bkok').hidden=true;
var r=f.querySelector('input[name=clinic][value='+(c=='mohandessin'?'mohandessin':'zayed')+']');r.checked=true;sync();
bk.classList.add('open');bk.setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden';opened=true;
setTimeout(function(){try{f.elements.name.focus({preventScroll:true})}catch(e){}},350)}
function close(){if(!opened)return;opened=false;bk.classList.remove('open');bk.setAttribute('aria-hidden','true');document.documentElement.style.overflow='';if(last&&last.focus)last.focus({preventScroll:true});last=null}
f.addEventListener('change',function(e){if(e.target.name=='clinic')sync()});
f.addEventListener('input',function(e){var l=e.target.closest&&e.target.closest('.fl');if(l)l.classList.remove('bad')});
f.addEventListener('submit',function(e){e.preventDefault();if(!check())return;
var url='https://wa.me/'+WA+'?text='+encodeURIComponent(message()),w=null;
try{w=window.open(url,'_blank')}catch(x){}
if(w)try{w.opener=null}catch(x){}
q('#bkgo').href=url;q('#bkc').hidden=true;q('#bkok').hidden=false;f.scrollTop=0});
q('#bkback').addEventListener('click',function(){q('#bkok').hidden=true;q('#bkc').hidden=false});
q('.bkx').addEventListener('click',close);document.getElementById('bkb').addEventListener('click',close);
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-book]');if(!b)return;e.preventDefault();openForm(b.dataset.book)});
document.addEventListener('keydown',function(e){if(!opened)return;if(e.key=='Escape'){close();return}
if(e.key=='Tab'){var fs=[].slice.call(f.querySelectorAll('input,textarea,button,a[href]')).filter(function(x){return !x.disabled&&x.offsetParent});if(!fs.length)return;var a=fs[0],z=fs[fs.length-1];
if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
window.openBook=openForm;
})();
