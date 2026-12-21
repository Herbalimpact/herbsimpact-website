---
calculator: true
lang: "en"
other_lang: "sw"
other_page: "pregnancy-due-date-calculator-sw.html"
other_lang_label: "🇹🇿 Soma kwa Kiswahili"
og_locale: "en_GB"
seo_title: "Pregnancy Due Date Calculator: Weeks Pregnant Today"
og_title: "Free Pregnancy Due Date Calculator: When Is My Baby Due?"
seo_description: "Enter the first day of your last period to see your estimated due date, how many weeks pregnant you are today, your trimester and your 8 clinic visit dates."
og_image: "/assets/uploads/og-pregnancy-due-date-calculator.jpg"
app_name: "Pregnancy Due Date Calculator"
calc_script: "pregnancy-due-date-calculator.js"
eyebrow: "Free health tool"
h1: "Pregnancy due date calculator"
lede: "Enter the first day of your last period and see when your baby is due, how many weeks pregnant you are today and when to go to the clinic. Everything is worked out privately in your browser."
inputs: |
      <div class="ck-toggle" role="radiogroup" aria-label="What do you know?">
        <label><input type="radio" name="mode" value="lmp" checked> I know my last period</label>
        <label><input type="radio" name="mode" value="due"> I have a due date from a scan or clinic</label>
      </div>
      <div class="ck-row">
        <div class="ck-field" id="f-lmp"><label for="lmp">First day of your last period</label><span class="ck-hint">The day the bleeding started, not the day it ended</span><input id="lmp" type="date" autocomplete="off"></div>
        <div class="ck-field" id="f-cycle"><label for="cycle">Cycle length (days)</label><span class="ck-hint">From the first day of one period to the first day of the next. Not sure? Leave 28</span><select id="cycle"><option>21</option><option>22</option><option>23</option><option>24</option><option>25</option><option>26</option><option>27</option><option selected>28</option><option>29</option><option>30</option><option>31</option><option>32</option><option>33</option><option>34</option><option>35</option></select></div>
        <div class="ck-field" id="f-due" hidden><label for="due">Due date you were given</label><span class="ck-hint">From your ultrasound report or clinic card</span><input id="due" type="date" autocomplete="off"></div>
      </div>
calc_button: "Work out my dates"
reset_button: "Start again"
result_title: "Your estimated due date"
disclaimer: "This tool gives an estimate and general information only. It does not confirm a pregnancy and does not replace a midwife or doctor. If your periods are irregular, you are not sure of the date, you are expecting twins or you had fertility treatment, ask your clinic to work out your dates. While pregnant, ask your clinic before taking any medicine, including herbal medicine."
product: |
      <h3>Further reading (optional)</h3>
      <ul>
        <li><a href="water-intake-calculator.html">Daily water intake calculator</a>, with a setting for pregnancy and breastfeeding</li>
        <li><a href="blood-pressure-checker.html">Blood pressure checker</a>: what your reading means</li>
        <li><a href="blog-24.html">Measles: What It Is, How It Spreads and How to Prevent It</a> (it can harm a pregnancy)</li>
      </ul>
sources:
  - name: "American College of Obstetricians and Gynecologists — Committee Opinion 700, Methods for Estimating the Due Date (280 days; early ultrasound is the most accurate)"
    url: "https://pubmed.ncbi.nlm.nih.gov/28426621/"
  - name: "NHS — Due date calculator (cycle length, 37 to 42 weeks), reviewed 21 August 2024"
    url: "https://www.nhs.uk/pregnancy/finding-out/due-date-calculator/"
  - name: "WHO — Antenatal care guidelines: 8 contacts, the first within 12 weeks; one ultrasound before 24 weeks"
    url: "https://www.who.int/news/item/07-11-2016-new-guidelines-on-antenatal-care-for-a-positive-pregnancy-experience"
  - name: "US National Institutes of Health (NICHD) — early term, full term, late term and post-term weeks"
    url: "https://www.nichd.nih.gov/ncmhep/initiatives/know-your-terms/health-care-providers"
  - name: "Queensland Government — about 4% of women give birth on the due date"
    url: "https://www.qld.gov.au/health/children/pregnancy/antenatal-information/birth-frequently-asked-questions/when-does-labour-start"
  - name: "CDC — Urgent maternal warning signs"
    url: "https://www.cdc.gov/hearher/maternal-warning-signs/"
explainer: |
    <h2>How the due date is worked out</h2>
    <p>Doctors and midwives count pregnancy from the <strong>first day of your last period</strong>, not from the day you became pregnant. Very few women know the exact day they conceived, but many remember their last period.</p>
    <p>Due date = first day of last period + <strong>280 days</strong> (40 weeks). This assumes a 28-day cycle. If your cycle is longer, you probably released the egg later, so the calculator moves the date forward. If it is shorter, the date moves back. A 32-day cycle adds 4 days.</p>
    <p>This is why you are already called “4 weeks pregnant” around the time you miss a period, although the baby started growing only about two weeks earlier.</p>
    <h2>Worked example</h2>
    <p>Asha's last period started on 10 June 2026 and her cycle is 28 days. Adding 280 days gives <strong>17 March 2027</strong>. On 15 December 2026 she was <strong>26 weeks and 6 days</strong> pregnant, in her second trimester, with 13 weeks and 1 day to go. If her cycle were 32 days, her due date would be 21 March 2027.</p>
    <h2>The three stages (trimesters)</h2>
    <ul>
      <li><strong>First trimester:</strong> up to week 12. Tiredness and nausea are common. Start clinic now.</li>
      <li><strong>Second trimester:</strong> weeks 13 to 27. Many women feel better and begin to feel the baby move.</li>
      <li><strong>Third trimester:</strong> week 28 until birth. Plan where you will give birth and how you will get there.</li>
    </ul>
    <h2>When to go to the clinic</h2>
    <p>The World Health Organization recommends <strong>at least 8 antenatal visits</strong>: one in the first 12 weeks, then at 20, 26, 30, 34, 36, 38 and 40 weeks. It also advises one ultrasound scan before 24 weeks. The calculator gives you a date for each visit. If your clinic gives you other dates, follow your clinic.</p>
    <h2>How sure is the date?</h2>
    <p>Think of it as the middle of a window, not an appointment. Only about 4 or 5 in every 100 babies are born on the exact day. Most arrive between 37 and 42 weeks. An ultrasound scan before 14 weeks is the most accurate way to date a pregnancy.</p>
faqs:
  - q: "How do I know how many weeks pregnant I am?"
    a: "Count the weeks from the first day of your last period to today. Enter that date in the calculator and it shows your weeks and days, adjusted for the length of your cycle."
  - q: "What if I do not remember my last period?"
    a: "Do not guess. Ask your clinic for an ultrasound scan, as early as you can. Then choose “I have a due date from a scan or clinic” and enter the date they give you."
  - q: "My scan date is different from this one. Which is right?"
    a: "Use the date your clinic gives you. A difference of a few days is normal. An early scan is more accurate than counting from your last period."
  - q: "What happens if I go past my due date?"
    a: "It is common to go a few days over. Keep your clinic visits. From 41 weeks your clinic should check you and make a plan with you, because risks for the baby go up after 42 weeks. If the baby moves less than usual, go straight away."
  - q: "Which danger signs mean I should go to hospital now?"
    a: "Heavy bleeding, leaking fluid, a severe headache, blurred vision, a swollen face or hands, fever, severe belly pain, chest pain, trouble breathing, fainting, or the baby moving less or not at all. Do not wait for your next clinic visit."
share_label: "Share on WhatsApp"
email_title: "Email me my results"
email_placeholder: "Your email address"
email_button: "Email my results"
email_note: "Your email app will open with your results filled in, addressed to you: just press Send. Your address (not your results) also joins our free health tips list. Unsubscribe any time."
faq_title: "Frequently asked questions"
last_checked: "2026-12-15"
app_category: "HealthApplication"
---
