---
calculator: true
lang: en
other_lang: sw
other_page: calorie-calculator-sw.html
other_lang_label: "🇹🇿 Soma kwa Kiswahili"
og_locale: en_GB
seo_title: "Calorie Calculator: How Many Calories Do I Need a Day?"
og_title: "Free Daily Calorie Needs Calculator (Mifflin–St Jeor)"
seo_description: "Estimate how many calories you need a day to keep your weight steady, from your age, sex, height, weight and activity, using the Mifflin–St Jeor equation."
og_image: /assets/uploads/og-calorie-calculator.jpg
app_name: "Daily Calorie Needs Calculator"
app_category: HealthApplication
calc_script: calorie-needs-calculator.js
eyebrow: "Free health tool"
h1: "How many calories do I need a day?"
lede: "Enter your age, height, weight and how active you are. You get an estimate of the calories (energy) your body uses in a day, using a formula doctors and dietitians use. For adults 18 to 80. Everything is calculated privately in your browser."
inputs: |
      <div class="ck-toggle" role="radiogroup" aria-label="Sex">
        <label><input type="radio" name="sex" value="female" checked> Woman</label>
        <label><input type="radio" name="sex" value="male"> Man</label>
      </div>
      <div class="ck-row">
        <div class="ck-field"><label for="age">Age (years)</label><span class="ck-hint">18 to 80, e.g. 35</span><input id="age" inputmode="numeric" min="18" max="80" value="35" autocomplete="off"></div>
        <div class="ck-field"><label for="height">Height (cm)</label><span class="ck-hint">Without shoes, e.g. 165</span><input id="height" inputmode="decimal" min="120" max="230" value="165" autocomplete="off"></div>
        <div class="ck-field"><label for="weight">Weight (kg)</label><span class="ck-hint">In light clothes, e.g. 68</span><input id="weight" inputmode="decimal" min="30" max="250" value="68" autocomplete="off"></div>
      </div>
      <div class="ck-field"><label for="activity">How active are you on most days?</label><span class="ck-hint">Think of a normal week, not your best day</span>
        <select id="activity">
          <option value="low">Mostly sitting: office, driving, little walking</option>
          <option value="moderate" selected>Moderately active: on your feet part of the day, or 30–60 minutes of walking</option>
          <option value="active">Active: physical job, or about an hour of exercise daily</option>
          <option value="very">Very active: hard physical work all day (farming, building, loading)</option>
        </select></div>
calc_button: "Work out my calories"
reset_button: "Start again"
result_title: "Calories a day to keep your weight steady"
share_label: "Share on WhatsApp"
email_title: "Email me my results"
email_placeholder: "Your email address"
email_button: "Email my results"
email_note: "Your email app will open with your results filled in, addressed to you: just press Send. Your address (not your results) also joins our free health tips list. Unsubscribe any time."
disclaimer: "This tool gives a general estimate only. It is not a diagnosis, a diet plan or medical advice. It is not for children, pregnant or breastfeeding women, or people who are ill. Do not cut your food sharply on your own: if you want to lose or gain weight, or you have diabetes, kidney disease, heart disease or an eating problem, talk to a doctor or nutritionist first."
product: |
      <h3>Further reading (optional)</h3>
      <p>Free articles on body weight and why calories matter:</p>
      <ul>
        <li><a href="blog-20.html">The Sure Way to Lose Excess Weight: the Calorie Rule</a></li>
        <li><a href="blog-33.html">Is Your "Normal" Weight Really Safe? BMI for People of African Descent</a></li>
      </ul>
      <p>Want to check your weight first? Try our free <a href="bmi-calculator.html">BMI and healthy weight calculator</a>.</p>
last_checked: "2026-12-08"
sources:
  - name: "Mifflin MD, St Jeor ST et al. A new predictive equation for resting energy expenditure in healthy individuals. Am J Clin Nutr 1990;51(2):241-7 (formula as given in the MSD Manual calculator)"
    url: "https://msdmanuals.com/medical-calculators/MifflinStJeor.htm"
  - name: "Bias and accuracy of resting metabolic rate equations in non-obese and obese adults. Clin Nutr 2013;32(6): Mifflin–St Jeor within 10% for about 82% of adults"
    url: "https://pubmed.ncbi.nlm.nih.gov/23631843/"
  - name: "FAO/WHO/UNU — Human energy requirements (2001 consultation), Table 5.3: physical activity levels (PAL) by lifestyle"
    url: "https://www.fao.org/4/Y5686e/y5686e07.htm"
  - name: "EFSA — Dietary Reference Values for nutrients, summary report (2017), Table 1: energy needs at PAL 1.4, 1.6, 1.8 and 2.0"
    url: "https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf"
explainer: |
    <h2>What is a calorie?</h2>
    <p>A calorie is a measure of energy. Food gives your body energy, and your body spends that energy to breathe, keep warm, digest food, think and move. Food labels usually show <strong>kcal</strong> (kilocalories, often just called "calories") or <strong>kJ</strong> (kilojoules). One kcal equals 4.184 kJ. When the energy you eat matches the energy you use, your weight stays about the same.</p>
    <h2>How the calculator works</h2>
    <p>It works in two steps.</p>
    <ol>
      <li><strong>Resting energy.</strong> This is the energy your body burns at complete rest, just to stay alive. The calculator uses the <strong>Mifflin–St Jeor equation</strong> (1990), the formula many dietitians use: 10 × weight in kg + 6.25 × height in cm − 5 × age in years, then <strong>+5 for men</strong> or <strong>−161 for women</strong>.</li>
      <li><strong>Activity.</strong> Resting energy is then multiplied by your <strong>physical activity level (PAL)</strong>: 1.4 if you mostly sit, 1.6 if you are moderately active, 1.8 if you are active and 2.0 if you do hard physical work all day. These are the levels used by the European Food Safety Authority (EFSA), within the ranges set by FAO, WHO and the United Nations University.</li>
    </ol>
    <h2>Worked example</h2>
    <p>Baraka is 30 years old, 175 cm tall and weighs 70 kg. He works in a shop and walks to work, so he is moderately active.</p>
    <ul>
      <li>Resting energy: 10 × 70 + 6.25 × 175 − 5 × 30 + 5 = <strong>about 1,650 kcal</strong></li>
      <li>Daily needs: 1,648.75 × 1.6 = <strong>about 2,640 kcal a day</strong></li>
    </ul>
    <p>Rehema is 40, 160 cm tall, weighs 65 kg and sits at a desk most of the day. Her resting energy is about 1,290 kcal, and her daily need is about <strong>1,800 kcal</strong>.</p>
    <h2>How exact is it?</h2>
    <p>No formula knows your body perfectly. In a study of 337 adults, the Mifflin–St Jeor equation came within 10% of the measured value for about 8 out of 10 people. It was less accurate for people with obesity. That is why the calculator also shows a range of ±10%. Use the number as a starting point, then watch your weight over a few weeks. If it stays steady, you are eating about the right amount for you.</p>
    <h2>Who should not use it</h2>
    <p>This calculator is for healthy adults aged 18 to 80. It does not work for children and teenagers, who need extra energy to grow. It is not for pregnant or breastfeeding women, who need more, or for people who are ill or recovering. It does not give a weight-loss diet. Eating far less than your body needs can be harmful. If you want to change your weight, a doctor or nutritionist can help you plan it safely.</p>
faq_title: "Frequently asked questions"
faqs:
  - q: "How many calories should I eat a day?"
    a: "It depends on your sex, age, height, weight and how active you are. Many moderately active women need around 1,800 to 2,200 kcal a day and many moderately active men around 2,400 to 2,800 kcal. Use the calculator for an estimate that fits you."
  - q: "What is the Mifflin–St Jeor equation?"
    a: "It is a formula published in 1990 that estimates the energy your body burns at rest from your weight, height, age and sex. Studies have found it is one of the most accurate simple formulas for healthy adults."
  - q: "What does 'activity level' mean?"
    a: "It is how much your daily life and exercise raise your energy use above rest. Someone who mostly sits uses about 1.4 times their resting energy. Someone who does hard physical work all day can use about 2 times."
  - q: "Can I use this calculator to lose weight?"
    a: "It tells you roughly how much keeps your weight steady. It does not set a diet. Losing weight safely means eating a little less and moving a little more over time. Talk to a doctor or nutritionist before cutting your food sharply, especially if you have a health condition."
  - q: "What is the difference between kcal and kJ?"
    a: "They are two units for the same thing, energy. 1 kcal equals 4.184 kJ. So 2,000 kcal is about 8,370 kJ. Many food labels show both."
---
