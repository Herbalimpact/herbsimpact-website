---
calculator: true
lang: "en"
other_lang: "sw"
other_page: "blood-pressure-checker-sw.html"
other_lang_label: "🇹🇿 Soma kwa Kiswahili"
og_locale: "en_GB"
seo_title: "Blood Pressure Checker: What Does My Reading Mean?"
og_title: "Free Blood Pressure Checker: Is My Reading Normal or High?"
seo_description: "Enter your blood pressure reading (top and bottom number) and see if it is low, normal, elevated or high, using the 2025 American Heart Association ranges and the WHO 140/90 rule."
og_image: "/assets/uploads/og-blood-pressure-checker.jpg"
app_name: "Blood Pressure Checker"
calc_script: "blood-pressure-checker.js"
eyebrow: "Free health tool"
h1: "Blood pressure checker: what does my reading mean?"
lede: "Type in the two numbers from your blood pressure machine. You will see which range your reading falls in and what to do next. Everything is worked out privately in your browser."
inputs: |
      <div class="ck-row">
        <div class="ck-field"><label for="sys1">Top number (systolic), mmHg</label><span class="ck-hint">The bigger number, for example 120 in 120/80</span><input id="sys1" inputmode="numeric" min="60" max="300" value="128" autocomplete="off"></div>
        <div class="ck-field"><label for="dia1">Bottom number (diastolic), mmHg</label><span class="ck-hint">The smaller number, for example 80 in 120/80</span><input id="dia1" inputmode="numeric" min="30" max="200" value="82" autocomplete="off"></div>
      </div>
      <p class="ck-hint" style="margin:4px 0 8px">Optional: a second reading taken 1 to 2 minutes later. We will use the average of the two.</p>
      <div class="ck-row">
        <div class="ck-field"><label for="sys2">Second reading: top number (optional)</label><input id="sys2" inputmode="numeric" min="60" max="300" autocomplete="off"></div>
        <div class="ck-field"><label for="dia2">Second reading: bottom number (optional)</label><input id="dia2" inputmode="numeric" min="30" max="200" autocomplete="off"></div>
      </div>
calc_button: "Check my reading"
reset_button: "Start again"
result_title: "Your blood pressure range"
disclaimer: "This tool gives general information only. It is not a diagnosis and does not replace a doctor. One reading is not enough to say you have high or low blood pressure. If you have chest pain, a severe headache, trouble breathing, confusion, weakness on one side of the body, or trouble seeing or speaking, get emergency help at once. If you take blood pressure medicine, do not stop or change it without your doctor."
product: |
      <h3>Further reading (optional)</h3>
      <p>Everyday habits that help keep blood pressure in a healthy range:</p>
      <ul>
        <li><a href="blog-29.html">How to Lower Blood Pressure Naturally: 7 Proven Ways That Really Work</a></li>
        <li><a href="blog-22.html">What You Should Do to Avoid Most Non-Communicable Diseases</a></li>
      </ul>
      <p>Also try our free <a href="waist-hip-ratio-calculator.html">waist-to-hip ratio calculator</a> and <a href="bmi-calculator.html">BMI calculator</a>.</p>
sources:
  - name: "American Heart Association — Top things to know: 2025 High Blood Pressure Guideline (normal, elevated, stage 1, stage 2, severe)"
    url: "https://professional.heart.org/en/science-news/2025-high-blood-pressure-guideline%5Ctop-things-to-know"
  - name: "WHO — Hypertension fact sheet, 25 September 2025 (140/90 or more on two different days; warning signs of very high pressure)"
    url: "https://www.who.int/news-room/fact-sheets/detail/hypertension"
  - name: "NHS — Low blood pressure (hypotension): below 90/60 mmHg, reviewed 11 July 2023"
    url: "https://www.nhs.uk/conditions/low-blood-pressure-hypotension/"
explainer: |
    <h2>What the two numbers mean</h2>
    <p>A blood pressure reading has two numbers, such as 120/80. The <strong>top number (systolic)</strong> is the pressure in your arteries when your heart beats. The <strong>bottom number (diastolic)</strong> is the pressure when your heart rests between beats. Both are measured in mmHg (millimetres of mercury).</p>
    <h2>The ranges this checker uses</h2>
    <p>For adults, the American Heart Association's 2025 guideline uses these ranges. If your two numbers fall in different ranges, the higher range counts.</p>
    <ul>
      <li><strong>Normal:</strong> below 120 and below 80.</li>
      <li><strong>Elevated:</strong> 120 to 129, and below 80.</li>
      <li><strong>High, stage 1:</strong> 130 to 139, or 80 to 89.</li>
      <li><strong>High, stage 2:</strong> 140 or more, or 90 or more.</li>
      <li><strong>Very high (severe):</strong> above 180, or above 120.</li>
    </ul>
    <p>The World Health Organization (WHO), and many health services in Africa, diagnose high blood pressure at <strong>140/90 or more on two different days</strong>. The checker shows this rule too. Low blood pressure is usually a reading below 90/60.</p>
    <h2>Worked example</h2>
    <p>Hamisi is 52. His first reading is 148/94. He rests for two minutes and measures again: 142/90. The average is <strong>145/92</strong>. That is in the <strong>stage 2</strong> range, and above the WHO 140/90 line. He feels fine, but high blood pressure often has no signs. He should measure again on another day and see a health worker soon.</p>
    <h2>How to get a true reading</h2>
    <ul>
      <li>Sit quietly for 5 minutes first, with your back supported and feet flat on the floor.</li>
      <li>Rest your arm on a table so the cuff is at the level of your heart. Use a cuff that fits your arm.</li>
      <li>No coffee, smoking or exercise in the 30 minutes before. Empty your bladder first.</li>
      <li>Take two readings, one or two minutes apart, and use the average.</li>
    </ul>
    <p>Stress, pain, rushing or talking can push a reading up. That is why doctors look at readings taken on different days before they diagnose high blood pressure.</p>
faqs:
  - q: "What is a normal blood pressure?"
    a: "For adults, a reading below 120/80 is in the normal range. Between 120 and 129 on top, with a bottom number below 80, is called elevated."
  - q: "Is 140/90 high blood pressure?"
    a: "Yes. 140/90 or more is stage 2 high blood pressure in the American Heart Association ranges, and WHO diagnoses high blood pressure when readings on two different days are 140/90 or more."
  - q: "Which number matters more, the top or the bottom?"
    a: "Both matter. The checker uses whichever number puts you in the higher range. After about age 50, the top number usually rises more and is a strong sign of heart and stroke risk."
  - q: "When is blood pressure an emergency?"
    a: "A reading above 180/120 is very high. Rest and measure again. If it stays that high, see a health worker the same day. If you also have chest pain, a severe headache, trouble breathing, confusion, weakness on one side or trouble seeing or speaking, get emergency help immediately."
  - q: "Can I stop my medicine if my reading is normal?"
    a: "No. A normal reading often means the medicine is working. Never stop or change blood pressure medicine without talking to your doctor."
share_label: "Share on WhatsApp"
email_title: "Email me my results"
email_placeholder: "Your email address"
email_button: "Email my results"
email_note: "Your email app will open with your results filled in, addressed to you: just press Send. Your address (not your results) also joins our free health tips list. Unsubscribe any time."
faq_title: "Frequently asked questions"
last_checked: "2026-12-14"
app_category: "HealthApplication"
---
