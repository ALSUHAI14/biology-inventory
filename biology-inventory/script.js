// ✅ قاعدة البيانات المعتمدة (الاسم، العدد، الرقم)
const samples = [
  { id: 1,  name: "عينات مملكة حيوانية", count: 1 },
  { id: 2,  name: "عينات مملكة نباتية",   count: 1 },
  { id: 3,  name: "عينة السرخسيات",       count: 1 },
  { id: 4,  name: "عينة جنين دجاج(نموذج)", count: 1 },
  { id: 5,  name: "عينة دورة حياة الفراشة والنحلة", count: 1 },
  { id: 6,  name: "عينة محفوظة للفراشة",  count: 2 },
  { id: 7,  name: "نموذج الهيكل العظمي في الإنسان", count: 2 },
  { id: 8,  name: "نموذج DNA",            count: 2 },
  { id: 9,  name: "نموذج الأذن",          count: 2 },
  { id:10,  name: "نموذج البرامسيوم",     count: 1 },
  { id:11,  name: "نموذج الجهاز التنفسي", count: 1 },
  { id:12,  name: "نموذج الحبل الشوكي",    count: 2 },
  { id:13,  name: "نموذج الخلية العصبية",  count: 3 },
  { id:14,  name: "نموذج الدورة الدموية",  count: 1 },
  { id:15,  name: "نموذج الرئة",           count: 2 },
  { id:16,  name: "نموذج السن",           count: 1 },
  { id:17,  name: "نموذج العين",           count: 1 },
  { id:18,  name: "نموذج القلب",           count: 1 },
  { id:19,  name: "نموذج أعضاء جسم الإنسان", count: 2 },
  { id:20,  name: "نموذج قطاع في الجلد",   count: 2 },
  { id:21,  name: "نموذج قطاع في الكلى",   count: 1 },
  { id:22,  name: "نموذج مراحل نمو الجنين عند الإنسان", count: 2 },
  { id:23,  name: "صخور",                  count: 1 },
];

// عناصر DOM
const cardContainer = document.getElementById("cardContainer");
const searchBox     = document.getElementById("searchBox");
const sortSelect    = document.getElementById("sortSelect");

// توليد بطاقة واحدة
function createCard(sample){
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <img src="https://via.placeholder.com/600x300?text=%F0%9F%A7%AA" alt="${sample.name}">
    <div class="card-content">
      <h3>${sample.name}</h3>
      <div class="meta">
        <span class="badge">العدد: ${sample.count}</span>
        <span class="badge">الرقم: ${sample.id}</span>
      </div>
      <p class="desc">الوصف: غير متوفر حاليًا.</p>
    </div>
  `;
  return card;
}

// عرض مجموعة بطاقات
function displayCards(list){
  cardContainer.innerHTML = "";
  list.forEach(item => cardContainer.appendChild(createCard(item)));
}

// إرجاع البيانات بعد تطبيق البحث + الترتيب
function getFilteredAndSorted(){
  const q = (searchBox.value || "").trim().toLowerCase();

  // بحث بالاسم أو بالرقم
  let filtered = samples.filter(s =>
    s.name.toLowerCase().includes(q) ||
    s.id.toString().includes(q)
  );

  // ترتيب
  const mode = sortSelect.value;
  if (mode === "name"){
    filtered.sort((a,b) => a.name.localeCompare(b.name, "ar"));
  } else if (mode === "count"){
    filtered.sort((a,b) => b.count - a.count);
  } else if (mode === "id"){
    filtered.sort((a,b) => a.id - b.id);
  } else {
    // افتراضي: بالرقم تصاعديًا ليطابق القائمة الأصلية
    filtered.sort((a,b) => a.id - b.id);
  }

  return filtered;
}

// تحديث العرض
function refresh(){ displayCards(getFilteredAndSorted()); }

// أحداث التفاعل
searchBox.addEventListener("keyup", refresh);
sortSelect.addEventListener("change", refresh);

// عرض أولي
refresh();
