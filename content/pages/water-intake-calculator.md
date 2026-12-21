---
calculator: true
lang: en
other_lang: sw
other_page: water-intake-calculator-sw.html
other_lang_label: "🇹🇿 Soma kwa Kiswahili"
og_locale: en_GB
seo_title: "Water Intake Calculator: How Much Water Should I Drink a Day?"
og_title: "Free Water Intake Calculator: Litres and Glasses a Day"
seo_description: "Find out how much water you need each day, in litres and glasses, for adults, children, pregnancy and breastfeeding, plus extra for sweaty work or exercise."
og_image: /assets/uploads/og-water-intake-calculator.jpg
app_name: "Daily Water Intake Calculator"
app_category: HealthApplication
calc_script: water-intake-calculator.js
eyebrow: "Free health tool"
h1: "How much water should I drink a day?"
lede: "Choose who the water is for and how long you sweat today. You get a daily amount in litres and in glasses, based on European food-safety guidance. Everything is calculated privately in your browser."
inputs: |
      <div class="ck-row">
        <div class="ck-field"><label for="who">Who is it for?</label><span class="ck-hint">Needs change with age, sex, pregnancy and breastfeeding</span>
          <select id="who">
            <option value="woman">Adult woman (18+)</option>
            <option value="man">Adult man (18+)</option>
            <option value="pregnant">Pregnant woman</option>
            <option value="breastfeeding">Breastfeeding mother</option>
            <option value="boy14">Boy 14–17</option>
            <option value="girl14">Girl 14–17</option>
            <option value="boy9">Boy 9–13</option>
            <option value="girl9">Girl 9–13</option>
            <option value="child4">Child 4–8</option>
          </select></div>
        <div class="ck-field"><label for="minutes">Minutes of sweaty work or exercise today</label><span class="ck-hint">Walking fast, sport, farming, carrying loads. Put 0 if none</span><input id="minutes" inputmode="numeric" min="0" max="480" value="0" autocomplete="off"></div>
      </div>
      <div class="ck-toggle">
        <label><input type="checkbox" id="hot"> It is a hot day, or I work in a hot place</label>
      </div>
calc_button: "Work out my water"
reset_button: "Start again"
result_title: "Water to drink each day"
share_label: "Share on WhatsApp"
email_title: "Email me my results"
email_placeholder: "Your email address"
email_button: "Email my results"
email_note: "Your email app will open with your results filled in, addressed to you: just press Send. Your address (not your results) also joins our free health tips list. Unsubscribe any time."
disclaimer: "This tool gives general information only. It is not medical advice and does not replace a doctor. If a doctor has told you to limit fluids (for example because of kidney or heart disease), follow your doctor's advice, not this tool. Signs of serious dehydration, such as dizziness, confusion, very little urine or a child who is unusually sleepy, need medical help at once."
product: |
      <h3>Further reading (optional)</h3>
      <p>Simple ways to turn drinking water into a daily habit, and to make herbal tea that counts towards your fluids:</p>
      <ul>
        <li><a href="blog-3.html">Building Daily Rituals for Lasting Wellness</a></li>
        <li><a href="blog-2.html">How to Brew the Perfect Medicinal Herbal Tea</a></li>
      </ul>
      <p>You can also download our free <a href="downloads.html">Products &amp; Services Guide</a>.</p>
last_checked: "2026-12-08"
sources:
  - name: "EFSA — Dietary Reference Values for nutrients, summary report (2017), section 3.5 and Table 2: adequate intakes of water"
    url: "https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf"
  - name: "EFSA — Scientific Opinion on Dietary Reference Values for water (EFSA Journal 2010;8(3):1459)"
    url: "https://www.efsa.europa.eu/en/efsajournal/pub/1459"
  - name: "US National Academies — Report sets dietary intake levels for water, salt and potassium (about 80% of water from drinks, 20% from food)"
    url: "https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk"
  - name: "NHS — Water, drinks and hydration (6 to 8 glasses a day; pale yellow urine), reviewed 17 May 2023"
    url: "https://www.nhs.uk/live-well/eat-well/water-drinks-nutrition/"
  - name: "National Athletic Trainers' Association — Fluid Replacement for the Physically Active (J Athl Train 2017;52(9)): sweat rates 0.5 to 4.0 litres an hour"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5634236"
explainer: |
    <h2>How much water does the body need?</h2>
    <p>Your body loses water all day: in urine, in sweat and even in your breath. To stay healthy you have to put it back. The European Food Safety Authority (EFSA) has looked at how much water healthy people actually need. For adults living with moderate heat and doing moderate activity, it sets these amounts of <strong>total water a day</strong>:</p>
    <ul>
      <li><strong>Adult women:</strong> 2.0 litres. <strong>Adult men:</strong> 2.5 litres. Older adults need the same.</li>
      <li><strong>Pregnant women:</strong> 2.3 litres. <strong>Breastfeeding mothers:</strong> 2.7 litres.</li>
      <li><strong>Children:</strong> 1.6 litres at 4–8 years; 1.9 (girls) or 2.1 (boys) at 9–13 years; 2.0 (girls) or 2.5 (boys) at 14–17 years.</li>
    </ul>
    <p>"Total water" means water from drinks <em>and</em> from food. Food such as fruit, vegetables, porridge, rice and soup gives about one fifth (20%) of it. So the calculator takes about 80% of the total as the amount to drink.</p>
    <h2>Worked example</h2>
    <p>Amina is a 32-year-old teacher in Dar es Salaam. Her total need is 2.0 litres a day. About 0.4 litres comes from her food, so she needs about <strong>1.6 litres from drinks: roughly 6 glasses</strong> of 250 ml. On Saturday she plays netball for an hour. The calculator adds 0.5 litres for that hour, so that day she should drink about <strong>2.1 litres, or 8 glasses</strong>.</p>
    <h2>Why sweat and heat change the answer</h2>
    <p>The amounts above assume a mild climate and moderate activity. When you sweat, you lose more. Research on active people shows adults can lose anywhere from half a litre to 4 litres of sweat an hour. The calculator adds a careful 0.5 litres for each hour of sweaty work or exercise. If you sweat heavily, or it is a very hot day, you may need more. Two simple checks help:</p>
    <ul>
      <li><strong>Thirst:</strong> drink when you feel thirsty, and do not wait until you are very thirsty.</li>
      <li><strong>Urine colour:</strong> pale yellow urine usually means you are drinking enough. Dark yellow urine means you need more.</li>
    </ul>
    <h2>What counts as water?</h2>
    <p>Plain water is the best choice. Tea, milk, juice and soup also count. Tea and coffee still add to your fluids, even though they contain caffeine. Sugary drinks and sodas count too, but they bring a lot of sugar, so keep them small.</p>
    <h2>Can you drink too much?</h2>
    <p>Yes, although it is rare. Drinking far more than your body loses, especially during long sport events, can dilute the salt in your blood. This is dangerous. Do not force yourself to drink huge amounts. During exercise, you should not end up heavier than you started. Some people, such as those with kidney or heart failure, are told by their doctor to drink less. If that is you, follow your doctor's limit.</p>
faq_title: "Frequently asked questions"
faqs:
  - q: "How many glasses of water should I drink a day?"
    a: "Most adult women need about 6 glasses (1.6 litres) and most adult men about 8 glasses (2 litres) from drinks on an ordinary day, if a glass is 250 ml. The rest of the water you need comes from food. Drink more on hot days and when you sweat."
  - q: "Is the '8 glasses a day' rule correct?"
    a: "It is a fair rough guide for men. The UK's NHS suggests 6 to 8 glasses a day. Women usually need a little less and men a little more. Hot weather, sweaty work, pregnancy and breastfeeding all raise the amount."
  - q: "Does tea or coffee count?"
    a: "Yes. Tea, coffee, milk, juice and soup all add to your daily fluids. Water is still the best choice because it has no sugar."
  - q: "How do I know if I am drinking enough?"
    a: "Look at the colour of your urine. Pale yellow usually means you are drinking enough. Dark yellow, a dry mouth, headache or tiredness can mean you need more. Very little urine, dizziness or confusion need medical help."
  - q: "How much more should I drink when I exercise?"
    a: "Start with about half a litre (2 glasses) for each hour of sweaty exercise or work. People who sweat a lot may need more. Do not drink so much that you gain weight during exercise."
---
