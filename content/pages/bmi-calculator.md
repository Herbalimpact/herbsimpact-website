---
calculator: true
lang: en
other_lang: sw
other_page: bmi-calculator-sw.html
other_lang_label: "🇹🇿 Soma kwa Kiswahili"
og_locale: en_GB
seo_title: "BMI Calculator & Healthy Weight for Your Height (Free)"
og_title: "Free BMI Calculator: Find Your Healthy Weight Range"
seo_description: "Free BMI calculator for adults. Enter your height and weight in cm/kg or feet/pounds to see your BMI, your WHO category and the healthy weight range for your height."
og_image: /assets/uploads/og-bmi-calculator.jpg
app_name: "BMI and Healthy Weight Calculator"
app_category: HealthApplication
calc_script: bmi-calculator.js
eyebrow: "Free health tool"
h1: "BMI calculator and healthy weight for your height"
lede: "Check your Body Mass Index (BMI) in seconds and see the weight range that counts as healthy for your height. For adults aged 18 and over. Everything is calculated privately in your browser."
inputs: |
      <div class="ck-toggle" role="radiogroup" aria-label="Units">
        <label><input type="radio" name="unit" value="metric" checked> Centimetres and kilograms</label>
        <label><input type="radio" name="unit" value="imperial"> Feet, inches and pounds</label>
      </div>
      <div class="ck-row" id="g-metric">
        <div class="ck-field"><label for="height-cm">Height (cm)</label><span class="ck-hint">Measure without shoes, e.g. 170</span><input id="height-cm" inputmode="decimal" min="100" max="250" value="170" autocomplete="off"></div>
        <div class="ck-field"><label for="weight-kg">Weight (kg)</label><span class="ck-hint">In light clothes, e.g. 70</span><input id="weight-kg" inputmode="decimal" min="20" max="300" value="70" autocomplete="off"></div>
      </div>
      <div class="ck-row" id="g-imperial" hidden>
        <div class="ck-field"><label for="height-ft">Height: feet</label><span class="ck-hint">e.g. 5</span><input id="height-ft" inputmode="numeric" min="3" max="8" value="5" autocomplete="off"></div>
        <div class="ck-field"><label for="height-in">Height: inches</label><span class="ck-hint">0 to 11, e.g. 7</span><input id="height-in" inputmode="decimal" min="0" max="11.99" value="7" autocomplete="off"></div>
        <div class="ck-field"><label for="weight-lb">Weight (pounds, lb)</label><span class="ck-hint">e.g. 154</span><input id="weight-lb" inputmode="decimal" min="44" max="660" value="154" autocomplete="off"></div>
      </div>
calc_button: "Calculate my BMI"
reset_button: "Start again"
result_title: "Your BMI"
share_label: "Share on WhatsApp"
email_title: "Email me my results"
email_placeholder: "Your email address"
email_button: "Email my results"
email_note: "Your email app will open with your results filled in, addressed to you: just press Send. Your address (not your results) also joins our free health tips list. Unsubscribe any time."
disclaimer: "This tool gives general information only. It is not a diagnosis and does not replace a doctor. BMI is not suitable for children and teenagers, pregnant women, or very muscular people. If you are worried about your weight or health, see a qualified health worker."
product: |
      <h3>Further reading (optional)</h3>
      <p>Want to understand why weight matters for health, and how to bring it down safely? These free Herbal Impact articles explain it in plain words:</p>
      <ul>
        <li><a href="blog-4.html">The Silent Weight: How Excess Body Fat Quietly Undermines Your Health</a></li>
        <li><a href="blog-20.html">The Sure Way to Lose Excess Weight: the calorie rule</a></li>
      </ul>
last_checked: "2026-12-04"
sources:
  - name: "WHO — Obesity and overweight, fact sheet (7 October 2026): BMI formula and adult cut-offs 25 and 30"
    url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight"
  - name: "WHO — Nutrition Landscape Information System: BMI classes (underweight below 18.5, normal 18.5–24.9)"
    url: "https://apps.who.int/nutrition/landscape/help.aspx?helpid=420"
  - name: "CDC — Adult BMI categories, including obesity classes 1, 2 and 3 (reviewed 19 March 2024)"
    url: "https://www.cdc.gov/obesity/basics/adult-defining.html"
  - name: "NHS — Obesity: diagnosis, lower BMI thresholds for some ethnic groups and waist size (reviewed 29 April 2026)"
    url: "https://www.nhs.uk/conditions/obesity/diagnosis/"
explainer: |
    <h2>What is BMI?</h2>
    <p>Body Mass Index (BMI) is a quick way to check whether your weight is in a healthy range for your height. It is the method the World Health Organization (WHO) uses to screen adults for underweight, overweight and obesity. The formula is simple:</p>
    <ul>
      <li><strong>BMI = weight in kg ÷ (height in metres × height in metres)</strong></li>
    </ul>
    <p>If you use feet, inches and pounds, the calculator turns them into metres and kilograms first, so the answer is the same.</p>
    <h2>What do the numbers mean?</h2>
    <ul>
      <li><strong>Below 18.5:</strong> underweight</li>
      <li><strong>18.5 to 24.9:</strong> healthy weight</li>
      <li><strong>25 to 29.9:</strong> overweight</li>
      <li><strong>30 to 34.9:</strong> obesity, class 1</li>
      <li><strong>35 to 39.9:</strong> obesity, class 2</li>
      <li><strong>40 and above:</strong> obesity, class 3 (severe)</li>
    </ul>
    <p>These cut-offs come from WHO and the US Centers for Disease Control and Prevention (CDC). The calculator also shows the <strong>healthy weight range for your height</strong>: the weights that give a BMI between 18.5 and 24.9. Many people call the middle of that range (a BMI of 22) their "ideal weight". In truth there is no single perfect number. Any weight inside the range is a reasonable goal.</p>
    <h2>Worked example</h2>
    <p>Amina is 165 cm tall and weighs 78 kg. Her height in metres is 1.65, and 1.65 × 1.65 = 2.72. Her BMI is 78 ÷ 2.72 = <strong>28.7</strong>, which is in the overweight range. The healthy range for her height is 18.5 × 2.72 = 50.4 kg up to 24.9 × 2.72 = 67.8 kg. To reach the top of that range she would need to lose about 10 kg. A slow, steady change of about half a kilo a week is a realistic plan.</p>
    <h2>A note for people of African and Asian background</h2>
    <p>Research shows that some groups face health risks such as type 2 diabetes and high blood pressure at a lower BMI. The UK National Health Service (NHS) advises that for people of Black African, African-Caribbean, Asian or Middle Eastern background, a BMI of 23 or more counts as overweight and 27.5 or more as obesity. The calculator adds a short note when your result falls in that zone.</p>
    <h2>What BMI cannot tell you</h2>
    <p>BMI does not measure body fat directly. It cannot tell muscle from fat, so a strong, muscular person may show as "overweight" while being healthy. It also does not show where fat sits on the body. Fat around the stomach carries more risk, so the NHS suggests also checking your waist: try to keep it to less than half your height. BMI is not meant for children and teenagers (they need age-based charts), for pregnant women, or for older adults losing muscle. Use your result as a starting point for a talk with a health worker, not as a diagnosis.</p>
faq_title: "Frequently asked questions"
faqs:
  - q: "What is a healthy BMI for adults?"
    a: "For most adults, a BMI from 18.5 to 24.9 is in the healthy weight range (WHO). Below 18.5 is underweight, 25 to 29.9 is overweight and 30 or more is obesity. For people of Black African or Asian background, the NHS uses lower limits: 23 for overweight and 27.5 for obesity."
  - q: "What is my ideal weight for my height?"
    a: "There is no single ideal weight. The calculator shows the healthy range for your height, which is every weight that gives a BMI between 18.5 and 24.9. The middle of the range (a BMI of 22) is a common target, but any weight inside the range is reasonable."
  - q: "Is BMI accurate for everyone?"
    a: "No. BMI is a quick screening tool. It cannot tell muscle from fat, and it does not show where fat is stored. Athletes may score high while being healthy, and older people may score normal while having little muscle. A waist measurement and a check-up with a health worker give a fuller picture."
  - q: "Can I use this BMI calculator for my child or during pregnancy?"
    a: "No. Children and teenagers (under 18) need a BMI-for-age chart, because healthy weight changes as they grow. During pregnancy, weight gain is expected and BMI does not apply. Ask a doctor, nurse or midwife instead."
  - q: "How do I measure my height and weight correctly?"
    a: "Stand straight against a wall without shoes and mark the top of your head to measure height. Weigh yourself on a flat, hard floor in light clothes, ideally in the morning before eating. Use the same scale each time if you are tracking change."
---
