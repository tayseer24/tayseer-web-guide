/* ==========================================================
   Tayseer Shatnawi — أكاديمية الويب للمبتدئين
   التفاعل والمنطق البرمجي (Vanilla JavaScript)
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // تحديث السنة تلقائياً في التذييل
  const yearNow = document.getElementById("yearNow");
  if (yearNow) {
    yearNow.textContent = new Date().getFullYear();
  }

  /* ----------------------------------------------------------
     1) تبديل الوضع الفاتح والداكن
  ---------------------------------------------------------- */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("ts-theme");
  } catch {
    savedTheme = null;
  }

  if (savedTheme === "dark" || savedTheme === "light") {
    htmlEl.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", next);
    try {
      localStorage.setItem("ts-theme", next);
    } catch {
      // تجاهل خطأ التخزين المحلي إن كان محظوراً في البيئة
    }
  });

  /* ----------------------------------------------------------
     2) قائمة الجوال
  ---------------------------------------------------------- */
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  menuToggle?.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  /* ----------------------------------------------------------
     3) العرض التفاعلي في Hero (مقارنة HTML / CSS / JS)
  ---------------------------------------------------------- */
  const heroStage = document.getElementById("heroStage");
  const toggleCssLayer = document.getElementById("toggleCssLayer");
  const toggleJsLayer = document.getElementById("toggleJsLayer");
  const heroLikeBtn = document.getElementById("heroLikeBtn");
  const heroLikeCount = document.getElementById("heroLikeCount");
  const heroSampleStatus = document.getElementById("heroSampleStatus");
  const heroDemoCaption = document.getElementById("heroDemoCaption");

  let cssEnabled = true;
  let jsEnabled = true;
  let heroLikes = 0;

  function updateHeroDemo() {
    heroStage.classList.toggle("mode-styled", cssEnabled);
    heroStage.classList.toggle("mode-interactive", jsEnabled);
    toggleCssLayer.classList.toggle("is-active", cssEnabled);
    toggleJsLayer.classList.toggle("is-active", jsEnabled);

    if (jsEnabled) {
      heroSampleStatus.textContent = "التفاعل مفعّل!";
    } else {
      heroSampleStatus.textContent = "التفاعل متوقف (بدون JS)";
    }

    if (cssEnabled && jsEnabled) {
      heroDemoCaption.innerHTML =
        "الآن ترى الطبقات الثلاث معاً: <strong>HTML</strong> تبني العناصر، و<strong>CSS</strong> تنسّقها بالألوان والأبعاد، و<strong>JavaScript</strong> تجعل زر الإعجاب يعمل.";
    } else if (!cssEnabled && jsEnabled) {
      heroDemoCaption.innerHTML =
        "أوقفتَ <strong>CSS</strong>: عادت الصفحة لهيكل HTML الخام بدون ألوان أو ترتيب، لكن زر الإعجاب ما زال يعمل لأن <strong>JavaScript</strong> مفعّلة.";
    } else if (cssEnabled && !jsEnabled) {
      heroDemoCaption.innerHTML =
        "أوقفتَ <strong>JavaScript</strong>: تبدو البطاقة جميلة بفضل <strong>CSS</strong>، لكن اضغط على «أعجبني» وستلاحظ أنه لم يعد يستجيب.";
    } else {
      heroDemoCaption.innerHTML =
        "الآن ترى <strong>HTML فقط</strong>: النصوص والأزرار موجودة بالهيكل الأساسي دون تصميم أو تفاعل.";
    }
  }

  toggleCssLayer?.addEventListener("click", () => {
    cssEnabled = !cssEnabled;
    updateHeroDemo();
  });

  toggleJsLayer?.addEventListener("click", () => {
    jsEnabled = !jsEnabled;
    updateHeroDemo();
  });

  heroLikeBtn?.addEventListener("click", () => {
    if (!jsEnabled) {
      heroSampleStatus.textContent = "فعّل JS لكي يعمل الزر!";
      return;
    }
    heroLikes++;
    heroLikeCount.textContent = heroLikes;
    heroSampleStatus.textContent = heroLikes === 1 ? "أول إعجاب!" : `رائع! وصلت إلى ${heroLikes} إعجابات`;
  });

  /* ----------------------------------------------------------
     4) تبويبات شرح اللغات الثلاث
  ---------------------------------------------------------- */
  const langTabs = document.querySelectorAll(".lang-tab");
  const langPanels = document.querySelectorAll(".lang-panel");

  function openLanguageTab(langKey) {
    langTabs.forEach((tab) => {
      const active = tab.dataset.lang === langKey;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    langPanels.forEach((panel) => {
      const active = panel.id === `panel-${langKey}`;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });
  }

  langTabs.forEach((tab) => {
    tab.addEventListener("click", () => openLanguageTab(tab.dataset.lang));
  });

  // فتح التبويب المناسب عند الضغط من بطاقات التشبيه
  document.querySelectorAll("[data-open-lang]").forEach((link) => {
    link.addEventListener("click", () => {
      openLanguageTab(link.dataset.openLang);
    });
  });

  /* ----------------------------------------------------------
     5) أزرار نسخ الكود
  ---------------------------------------------------------- */
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (!target) return;

      const text = target.textContent;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const helper = document.createElement("textarea");
        helper.value = text;
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        helper.remove();
      }

      const original = btn.textContent;
      btn.textContent = "تم النسخ ✓";
      btn.classList.add("copied");
      setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove("copied");
      }, 1500);
    });
  });

  /* ----------------------------------------------------------
     6) تجارب JavaScript المصغّرة داخل تبويب JS
  ---------------------------------------------------------- */
  const greetInput = document.getElementById("greetInput");
  const greetBtn = document.getElementById("greetBtn");
  const greetOutput = document.getElementById("greetOutput");

  function showGreeting() {
    const name = greetInput.value.trim() || "صديقي";
    greetOutput.textContent = `مرحباً يا ${name}! أهلاً بك في عالم JavaScript.`;
  }

  greetBtn?.addEventListener("click", showGreeting);
  greetInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") showGreeting();
  });

  let miniCount = 0;
  const counterVal = document.getElementById("counterVal");
  const counterOutput = document.getElementById("counterOutput");

  function updateCounter(message) {
    counterVal.textContent = miniCount;
    counterOutput.textContent = message;
  }

  document.getElementById("incBtn")?.addEventListener("click", () => {
    miniCount++;
    updateCounter(`تمت زيادة الرقم إلى ${miniCount}.`);
  });

  document.getElementById("decBtn")?.addEventListener("click", () => {
    miniCount--;
    updateCounter(`تم إنقاص الرقم إلى ${miniCount}.`);
  });

  document.getElementById("resetCountBtn")?.addEventListener("click", () => {
    miniCount = 0;
    updateCounter("تم تصفير العدّاد بنجاح.");
  });

  /* ----------------------------------------------------------
     7) مختبر CSS التفاعلي
  ---------------------------------------------------------- */
  const pgCard = document.getElementById("pgCard");
  const pgCardTitle = document.getElementById("pgCardTitle");
  const pgRadius = document.getElementById("pgRadius");
  const pgPadding = document.getElementById("pgPadding");
  const pgFont = document.getElementById("pgFont");
  const pgShadow = document.getElementById("pgShadow");
  const radiusOut = document.getElementById("radiusOut");
  const padOut = document.getElementById("padOut");
  const fontOut = document.getElementById("fontOut");
  const shadowOut = document.getElementById("shadowOut");
  const pgCodeOut = document.getElementById("pgCodeOut");
  const swatches = document.querySelectorAll(".swatch");

  const shadowLevels = [
    { label: "بدون", css: "none" },
    { label: "خفيف", css: "0 6px 16px rgba(15, 23, 42, 0.14)" },
    { label: "متوسط", css: "0 14px 32px rgba(15, 23, 42, 0.24)" },
    { label: "قوي", css: "0 24px 50px rgba(15, 23, 42, 0.34)" }
  ];

  let pgColor = "#1572B6";

  function updatePlayground() {
    const r = pgRadius.value;
    const p = pgPadding.value;
    const f = pgFont.value;
    const sIdx = Number(pgShadow.value);
    const sh = shadowLevels[sIdx];

    radiusOut.textContent = `${r}px`;
    padOut.textContent = `${p}px`;
    fontOut.textContent = `${f}px`;
    shadowOut.textContent = sh.label;

    pgCard.style.backgroundColor = pgColor;
    pgCard.style.borderRadius = `${r}px`;
    pgCard.style.padding = `${p}px`;
    pgCard.style.boxShadow = sh.css;
    pgCardTitle.style.fontSize = `${f}px`;

    pgCodeOut.textContent = `.card {
  background-color: ${pgColor};
  border-radius: ${r}px;
  padding: ${p}px;
  box-shadow: ${sh.css};
}

.card h3 {
  font-size: ${f}px;
}`;
  }

  swatches.forEach((sw) => {
    sw.addEventListener("click", () => {
      swatches.forEach((item) => item.classList.remove("is-selected"));
      sw.classList.add("is-selected");
      pgColor = sw.dataset.color;
      updatePlayground();
    });
  });

  [pgRadius, pgPadding, pgFont, pgShadow].forEach((input) => {
    input?.addEventListener("input", updatePlayground);
  });

  updatePlayground();

  /* ----------------------------------------------------------
     8) محرّر الكود المباشر (Sandbox)
  ---------------------------------------------------------- */
  const presets = {
    welcome: {
      html: `<div class="box">
  <h2>أهلاً بك في عالم الويب</h2>
  <p>هذه بطاقة من تصميم <strong>Tayseer Shatnawi</strong>.</p>
  <button id="helloBtn">اضغط للتحية</button>
  <p id="msg"></p>
</div>`,
      css: `body {
  font-family: "Cairo", "Segoe UI", Tahoma, sans-serif;
  direction: rtl;
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
  background: #fff7ed;
}
.box {
  background: #ffffff;
  padding: 28px;
  border-radius: 18px;
  text-align: center;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
  max-width: 300px;
}
h2 { color: #e44d26; margin: 0 0 8px; }
p { color: #475569; margin: 0 0 16px; }
button {
  background: #0d9488;
  color: #fff;
  border: none;
  padding: 10px 20px;
  border-radius: 10px;
  font-weight: 700;
  cursor: pointer;
}
#msg { margin: 14px 0 0; color: #0f766e; font-weight: 700; }`,
      js: `const btn = document.getElementById("helloBtn");
const msg = document.getElementById("msg");
btn.addEventListener("click", () => {
  msg.textContent = "ممتاز! لقد شغّلت أول حدث JavaScript!";
});`
    },
    button: {
      html: `<div class="panel">
  <h3>غيّر لون الخلفية</h3>
  <button id="colorBtn">لون جديد</button>
  <p id="codeLabel">#ecf5fd</p>
</div>`,
      css: `body {
  font-family: "Cairo", "Segoe UI", Tahoma, sans-serif;
  direction: rtl;
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #ecf5fd;
  transition: background 0.35s ease;
}
.panel {
  background: #ffffff;
  padding: 26px 32px;
  border-radius: 18px;
  text-align: center;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.1);
}
button {
  background: #1572b6;
  color: #ffffff;
  border: none;
  padding: 10px 22px;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
}
#codeLabel {
  font-family: monospace;
  direction: ltr;
  unicode-bidi: isolate;
  font-size: 15px;
  color: #334155;
  margin: 14px 0 0;
}`,
      js: `const colors = ["#ecf5fd", "#fff1ec", "#e6f9f1", "#fff8e1", "#ffe4e6"];
let i = 0;
const btn = document.getElementById("colorBtn");
const label = document.getElementById("codeLabel");

btn.addEventListener("click", () => {
  i = (i + 1) % colors.length;
  document.body.style.background = colors[i];
  label.textContent = colors[i];
});`
    },
    todo: {
      html: `<div class="todo">
  <h3>مهامي اليومية</h3>
  <div class="row">
    <input id="taskInput" type="text" placeholder="أضف مهمة..." />
    <button id="addBtn">إضافة</button>
  </div>
  <ul id="list">
    <li>مراجعة وسوم HTML</li>
  </ul>
</div>`,
      css: `body {
  font-family: "Cairo", "Segoe UI", Tahoma, sans-serif;
  direction: rtl;
  margin: 0;
  padding: 24px;
  background: #f4f7fb;
}
.todo {
  max-width: 340px;
  margin: 0 auto;
  background: #ffffff;
  padding: 20px;
  border-radius: 16px;
  box-shadow: 0 10px 26px rgba(0,0,0,0.07);
}
h3 { margin: 0 0 12px; color: #162032; }
.row { display: flex; gap: 8px; }
input {
  flex: 1;
  padding: 8px 10px;
  border: 1px solid #cbd5e1;
  border-radius: 9px;
}
button {
  background: #f59e0b;
  color: #1c1917;
  border: none;
  padding: 8px 14px;
  border-radius: 9px;
  font-weight: 700;
  cursor: pointer;
}
ul { padding-right: 18px; margin: 14px 0 0; color: #334155; }
li { margin-bottom: 6px; cursor: pointer; }
li.done { text-decoration: line-through; color: #94a3b8; }`,
      js: `const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

addBtn.addEventListener("click", () => {
  const val = input.value.trim();
  if (!val) return;
  const li = document.createElement("li");
  li.textContent = val;
  li.addEventListener("click", () => li.classList.toggle("done"));
  list.appendChild(li);
  input.value = "";
});

list.querySelectorAll("li").forEach((li) => {
  li.addEventListener("click", () => li.classList.toggle("done"));
});`
    }
  };

  let currentPreset = "welcome";
  let currentFile = "html";
  let editorBuffers = { ...presets.welcome };

  const codeEditor = document.getElementById("codeEditor");
  const livePreview = document.getElementById("livePreview");
  const edTabs = document.querySelectorAll(".ed-tab");
  const presetBtns = document.querySelectorAll(".preset-btn");

  function renderPreview() {
    const safeJs = editorBuffers.js.replace(/<\/script>/gi, "<\\/script>");
    const doc = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8" />
<style>${editorBuffers.css}</style>
</head>
<body>
${editorBuffers.html}
<script>${safeJs}<\/script>
</body>
</html>`;
    livePreview.srcdoc = doc;
  }

  function loadEditorBuffer() {
    codeEditor.value = editorBuffers[currentFile];
  }

  codeEditor?.addEventListener("input", () => {
    editorBuffers[currentFile] = codeEditor.value;
  });

  edTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      editorBuffers[currentFile] = codeEditor.value;
      currentFile = tab.dataset.file;
      edTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      loadEditorBuffer();
    });
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentPreset = btn.dataset.preset;
      editorBuffers = { ...presets[currentPreset] };
      presetBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      loadEditorBuffer();
      renderPreview();
    });
  });

  document.getElementById("runEditorBtn")?.addEventListener("click", () => {
    editorBuffers[currentFile] = codeEditor.value;
    renderPreview();
  });

  document.getElementById("resetEditorBtn")?.addEventListener("click", () => {
    editorBuffers = { ...presets[currentPreset] };
    loadEditorBuffer();
    renderPreview();
  });

  loadEditorBuffer();
  renderPreview();

  /* ----------------------------------------------------------
     9) الاختبار التفاعلي السريع (6 أسئلة)
  ---------------------------------------------------------- */
  const quizData = [
    {
      q: "ما اللغة المسؤولة عن بناء هيكل الصفحة والعناوين والفقرات؟",
      options: ["CSS", "HTML", "JavaScript", "SQL"],
      correct: 1,
      explain: "HTML هي لغة الترميز التي تحدّد عناصر وهيكل صفحة الويب مثل العناوين والفقرات والصور."
    },
    {
      q: "أي وسم في HTML يُستخدم لإنشاء رابط ينقل المستخدم إلى صفحة أخرى؟",
      options: ["<p>", "<img>", "<a>", "<div>"],
      correct: 2,
      explain: "نستخدم وسم <a> مع السمة href لإنشاء الروابط التشعبية."
    },
    {
      q: "أي خاصية في CSS تغيّر استدارة زوايا البطاقة أو الزر؟",
      options: ["border-radius", "font-weight", "margin", "text-align"],
      correct: 0,
      explain: "الخاصية border-radius تتحكم في درجة تدوير زوايا العنصر بوحدات مثل px أو %."
    },
    {
      q: "ماذا تضيف الخاصية padding في نموذج الصندوق (Box Model)؟",
      options: [
        "مسافة خارج حدود العنصر",
        "مسافة داخل حدود العنصر حول المحتوى",
        "لوناً لخلفية الصفحة",
        "حجماً للخط"
      ],
      correct: 1,
      explain: "padding هي المسافة الداخلية بين محتوى العنصر وحدوده، بينما margin هي المسافة الخارجية."
    },
    {
      q: "ما دور لغة JavaScript في موقع الويب؟",
      options: [
        "تحديد هيكل النصوص فقط",
        "تغيير الخطوط والألوان فقط",
        "إضافة التفاعل والمنطق البرمجي والاستجابة للمستخدم",
        "رفع الملفات إلى الخادم فقط"
      ],
      correct: 2,
      explain: "JavaScript تجعل الصفحة تفاعلية؛ مثل تشغيل الأزرار والعدّادات وتحديث المحتوى فوراً."
    },
    {
      q: "أي كلمة مفتاحية نستخدمها في JavaScript لتعريف متغير يمكن تغيير قيمته لاحقاً؟",
      options: ["const", "let", "style", "href"],
      correct: 1,
      explain: "نستخدم let للمتغيرات القابلة للتغيير (مثل العدّاد)، بينما const للقيم الثابتة."
    }
  ];

  let quizIndex = 0;
  let score = 0;
  let answered = false;

  const quizBody = document.getElementById("quizBody");
  const quizResult = document.getElementById("quizResult");
  const quizQuestion = document.getElementById("quizQuestion");
  const quizOptions = document.getElementById("quizOptions");
  const quizFeedback = document.getElementById("quizFeedback");
  const quizNextBtn = document.getElementById("quizNextBtn");
  const quizStepText = document.getElementById("quizStepText");
  const quizProgressFill = document.getElementById("quizProgressFill");

  function renderQuizQuestion() {
    const item = quizData[quizIndex];
    answered = false;
    quizNextBtn.disabled = true;
    quizNextBtn.textContent =
      quizIndex === quizData.length - 1 ? "عرض النتيجة" : "السؤال التالي";
    quizFeedback.hidden = true;
    quizFeedback.className = "quiz-feedback";

    quizStepText.textContent = `السؤال ${quizIndex + 1} من ${quizData.length}`;
    quizProgressFill.style.width = `${((quizIndex + 1) / quizData.length) * 100}%`;
    quizQuestion.textContent = item.q;
    quizOptions.innerHTML = "";

    item.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.textContent = opt;
      btn.addEventListener("click", () => handleAnswer(idx, btn));
      quizOptions.appendChild(btn);
    });
  }

  function handleAnswer(selectedIdx, selectedBtn) {
    if (answered) return;
    answered = true;
    const item = quizData[quizIndex];
    const buttons = quizOptions.querySelectorAll(".quiz-option");
    buttons.forEach((b) => (b.disabled = true));

    if (selectedIdx === item.correct) {
      score++;
      selectedBtn.classList.add("is-correct");
      quizFeedback.classList.add("ok");
      quizFeedback.textContent = `إجابة صحيحة! ${item.explain}`;
    } else {
      selectedBtn.classList.add("is-wrong");
      buttons[item.correct].classList.add("is-correct");
      quizFeedback.classList.add("err");
      quizFeedback.textContent = `إجابة غير صحيحة. ${item.explain}`;
    }

    quizFeedback.hidden = false;
    quizNextBtn.disabled = false;
  }

  quizNextBtn?.addEventListener("click", () => {
    if (quizIndex < quizData.length - 1) {
      quizIndex++;
      renderQuizQuestion();
    } else {
      quizBody.hidden = true;
      quizResult.hidden = false;
      document.getElementById("quizResultScore").textContent = `نتيجتك: ${score} من ${quizData.length}`;
      const title = document.getElementById("quizResultTitle");
      const msg = document.getElementById("quizResultMsg");
      if (score === quizData.length) {
        title.textContent = "ممتاز جداً!";
        msg.textContent = "لديك إلمام رائع بأساسيات HTML و CSS و JavaScript.";
      } else if (score >= 4) {
        title.textContent = "عمل رائع!";
        msg.textContent = "أداؤك جيد جداً! يمكنك مراجعة الأسئلة التي أخطأت بها والمحاولة مجدداً.";
      } else {
        title.textContent = "بداية موفّقة!";
        msg.textContent = "تصفّح قسم «شرح اللغات» بالأعلى وجرّب المختبر ثم أعد الاختبار.";
      }
    }
  });

  document.getElementById("quizRetryBtn")?.addEventListener("click", () => {
    quizIndex = 0;
    score = 0;
    quizResult.hidden = true;
    quizBody.hidden = false;
    renderQuizQuestion();
  });

  renderQuizQuestion();
});
