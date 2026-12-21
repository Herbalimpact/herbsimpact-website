---
calculator: true
lang: en
other_lang: sw
other_page: blood-sugar-converter-sw.html
other_lang_label: "🇹🇿 Soma kwa Kiswahili"
og_locale: en_GB
seo_title: "Blood Sugar Converter: mmol/L to mg/dL and Back (Free)"
og_title: "Free Blood Sugar Converter: mmol/L ↔ mg/dL with Normal Ranges"
seo_description: "Convert a blood sugar (glucose) reading from mmol/L to mg/dL or back, and see what it usually means: fasting, after meals or any time, with or without diabetes."
og_image: /assets/uploads/og-blood-sugar-converter.jpg
app_name: "Blood Sugar Converter (mmol/L and mg/dL)"
app_category: HealthApplication
calc_script: blood-sugar-converter.js
eyebrow: "Free health tool"
h1: "Blood sugar converter: mmol/L ↔ mg/dL"
lede: "Type the number from your glucose meter or lab report. You get the same reading in the other unit and a plain-words note on what it usually means. Everything is calculated privately in your browser."
inputs: |
      <div class="ck-toggle" role="radiogroup" aria-label="Unit of your reading">
        <label><input type="radio" name="unit" value="mmol" checked> mmol/L (used in Tanzania, UK, Kenya)</label>
        <label><input type="radio" name="unit" value="mg"> mg/dL (used in the USA, India)</label>
      </div>
      <div class="ck-row">
        <div class="ck-field"><label for="reading">Your reading (<span id="reading-unit">mmol/L</span>)</label><span class="ck-hint">The number on your meter or report, e.g. 6.2 or 110</span><input id="reading" inputmode="decimal" min="1" max="50" value="6.2" autocomplete="off"></div>
        <div class="ck-field"><label for="when">When was it taken?</label><span class="ck-hint">This changes what is "normal"</span>
          <select id="when">
            <option value="fasting">Fasting (no food for 8+ hours) or before a meal</option>
            <option value="after">About 2 hours after eating</option>
            <option value="random">Any time of day (random)</option>
          </select></div>
      </div>
      <div class="ck-toggle" role="radiogroup" aria-label="Do you have diabetes?">
        <label><input type="radio" name="diabetes" value="no" checked> I do not have diabetes, or I am not sure</label>
        <label><input type="radio" name="diabetes" value="yes"> A doctor has told me I have diabetes</label>
      </div>
calc_button: "Convert my reading"
reset_button: "Start again"
result_title: "Your reading in mg/dL"
share_label: "Share on WhatsApp"
email_title: "Email me my results"
email_placeholder: "Your email address"
email_button: "Email my results"
email_note: "Your email app will open with your results filled in, addressed to you: just press Send. Your address (not your results) also joins our free health tips list. Unsubscribe any time."
disclaimer: "This tool gives general information only. It is not a diagnosis and does not replace a doctor. A home meter reading cannot tell you whether you have diabetes: only a doctor can, using lab tests. If you have diabetes, follow the targets your own doctor gave you. If you feel very unwell, confused or faint, get medical help at once."
product: |
      <h3>Further reading (optional)</h3>
      <p>Want to keep your blood sugar steadier through the food you eat? This free article explains the glycemic index in plain words:</p>
      <ul>
        <li><a href="blog-26.html">Glycemic Index Foods for Diabetes: How to Choose Food That Keeps Your Blood Sugar Steady</a></li>
      </ul>
      <p>For a full meal guide, see <em>The Diabetes Food Guide</em> on <a href="https://wellbiz8.gumroad.com/l/diabetes-food-guide" target="_blank" rel="noopener">Gumroad</a> or <a href="https://payhip.com/b/bmUNQ" target="_blank" rel="noopener">Payhip</a>. It is a food guide, not a treatment: keep taking any medicine your doctor prescribed.</p>
last_checked: "2026-12-07"
sources:
  - name: "American Diabetes Association — Standards of Care in Diabetes—2026, section 2: Diagnosis and Classification of Diabetes (Tables 2.1 and 2.2)"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12690183"
  - name: "American Diabetes Association — Standards of Care in Diabetes—2026, section 6: Glycemic Goals and Hypoglycemia (Tables 6.2 to 6.4)"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12690178"
  - name: "CDC — Treatment of low blood sugar (the 15-15 rule), reviewed 15 May 2024"
    url: "https://www.cdc.gov/diabetes/treatment/treatment-low-blood-sugar-hypoglycemia.html"
  - name: "WHO — Diabetes fact sheet (11 November 2026)"
    url: "https://www.who.int/news-room/fact-sheets/detail/diabetes"
  - name: "KEGG — Glucose (C00267): molecular weight 180.16, the basis of the 18.016 conversion factor"
    url: "https://www.kegg.jp/entry/C00267"
explainer: |
    <h2>Why are there two units for blood sugar?</h2>
    <p>Blood sugar (glucose) is measured in two different units around the world. Tanzania, Kenya, the UK and most of Europe use <strong>millimoles per litre (mmol/L)</strong>. The USA, India and some other countries use <strong>milligrams per decilitre (mg/dL)</strong>. Both describe the same thing: how much glucose is in your blood. So a reading of 5.5 on a meter in Dar es Salaam and a reading of 99 on a meter bought in the USA can mean the same level. This matters when you read an article written abroad, use a meter set to the other unit, or compare a lab report with health advice online.</p>
    <h2>How the conversion works</h2>
    <ul>
      <li><strong>mmol/L to mg/dL:</strong> multiply by 18 (exactly 18.016)</li>
      <li><strong>mg/dL to mmol/L:</strong> divide by 18 (exactly 18.016)</li>
    </ul>
    <p>The number 18 comes from the weight of one glucose molecule (180.16 grams per mole), turned into the units used on meters. For quick mental maths, 18 is close enough. The converter uses 18.016, so its answers match the paired numbers in medical guidelines.</p>
    <h2>Worked example</h2>
    <p>Baraka checks his sugar in the morning before breakfast and his meter shows 6.2 mmol/L. An article he is reading uses mg/dL. He multiplies 6.2 × 18 = <strong>about 112 mg/dL</strong>. For a fasting reading, 5.6 to 6.9 mmol/L (100 to 125 mg/dL) is above the usual range, the "prediabetes" range. That is not a diagnosis. It is a good reason to see a doctor, who can arrange a lab test.</p>
    <h2>General reference ranges</h2>
    <p>These are the numbers used by the American Diabetes Association (ADA) in its 2026 standards. For adults <strong>without diabetes</strong>:</p>
    <ul>
      <li><strong>Fasting (no food for 8 hours):</strong> below 5.6 mmol/L (100 mg/dL) is usual; 5.6 to 6.9 (100 to 125) is the prediabetes range; 7.0 (126) or more is the diabetes range. The World Health Organization (WHO) starts the prediabetes range a little higher, at 6.1 mmol/L (110 mg/dL).</li>
      <li><strong>2 hours after a glucose drink test:</strong> below 7.8 (140) is usual; 7.8 to 11.0 (140 to 199) is the prediabetes range; 11.1 (200) or more is the diabetes range. After an ordinary meal, use these only as a rough guide.</li>
      <li><strong>Any time of day:</strong> 11.1 (200) or more, together with signs such as great thirst, passing a lot of urine or weight loss, points to diabetes.</li>
    </ul>
    <p>For many adults <strong>with diabetes</strong>, the ADA's usual targets are 4.4 to 7.2 mmol/L (80 to 130 mg/dL) before meals and below 10.0 (180) one to two hours after meals. Below 3.9 (70) is low blood sugar, and below 3.0 (54) is very low and needs action at once.</p>
    <h2>What this tool cannot tell you</h2>
    <p>One reading from a home meter cannot diagnose diabetes. Meters can be off by a little, and sugar changes through the day with food, stress, illness and activity. Doctors diagnose diabetes with lab tests, usually repeated on another day, or with an HbA1c test that shows your average over about three months. Use this converter to understand your numbers, then talk them through with a health worker.</p>
faq_title: "Frequently asked questions"
faqs:
  - q: "How do I convert mmol/L to mg/dL?"
    a: "Multiply the mmol/L number by 18 (exactly 18.016). For example, 7.0 mmol/L × 18 = 126 mg/dL. To go the other way, divide the mg/dL number by 18: 100 mg/dL ÷ 18 = 5.6 mmol/L."
  - q: "What is a normal fasting blood sugar?"
    a: "For adults without diabetes, a fasting reading (no food for at least 8 hours) below 5.6 mmol/L (100 mg/dL) is in the usual range, according to the American Diabetes Association. 5.6 to 6.9 mmol/L (100 to 125 mg/dL) is the prediabetes range and 7.0 mmol/L (126 mg/dL) or more is the diabetes range. Only a doctor can confirm a diagnosis."
  - q: "What blood sugar is too low?"
    a: "Below 3.9 mmol/L (70 mg/dL) is low blood sugar, and below 3.0 mmol/L (54 mg/dL) is very low. People on diabetes medicine are usually taught the 15-15 rule: take 15 grams of quick sugar, such as half a cup (about 120 ml) of juice or regular soda, wait 15 minutes and check again. If someone is confused, faints or cannot swallow, get medical help at once."
  - q: "Which unit does Tanzania use?"
    a: "Hospitals, clinics and most glucose meters sold in Tanzania show mmol/L, like the UK and Kenya. Some meters bought abroad, and many American websites, use mg/dL. Check the small letters next to the number on your meter's screen."
  - q: "Can I use this converter to find out if I have diabetes?"
    a: "No. It converts your reading and explains the general ranges, but it cannot diagnose diabetes. Diagnosis needs lab tests from a health facility, usually repeated, or an HbA1c test. If your readings are often above the usual range, see a doctor."
---
