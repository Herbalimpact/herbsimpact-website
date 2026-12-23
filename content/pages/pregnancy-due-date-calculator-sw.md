---
calculator: true
lang: "sw"
other_lang: "en"
other_page: "pregnancy-due-date-calculator.html"
other_lang_label: "🇬🇧 Read in English"
og_locale: "sw_TZ"
seo_title: "Kikokotoo (calculator) cha Tarehe ya Kujifungua na Mimba"
og_title: "Kikokotoo (calculator) cha Bure cha Ujauzito: Nitajifungua Lini?"
seo_description: "Weka siku ya kwanza ya hedhi yako ya mwisho uone tarehe ya makadirio ya kujifungua (due date), mimba ina wiki ngapi leo, na tarehe 8 za kwenda kliniki."
og_image: "/assets/uploads/og-pregnancy-due-date-calculator-sw.jpg"
app_name: "Kikokotoo (Calculator) cha Tarehe ya Kujifungua (Due Date)"
calc_script: "pregnancy-due-date-calculator.js"
eyebrow: "Zana ya afya ya bure"
h1: "Kikokotoo (calculator) cha tarehe ya kujifungua (due date) na umri wa mimba"
lede: "Weka siku ya kwanza ya hedhi yako ya mwisho (last period). Utaona utajifungua lini, mimba ina wiki ngapi leo, na lini uende kliniki. Hesabu zote zinafanyika kwenye simu au kompyuta yako tu."
inputs: |
      <div class="ck-toggle" role="radiogroup" aria-label="Unajua nini?">
        <label><input type="radio" name="mode" value="lmp" checked> Najua hedhi (period) yangu ya mwisho</label>
        <label><input type="radio" name="mode" value="due"> Nina tarehe ya kujifungua (due date) kutoka ultrasound au kliniki</label>
      </div>
      <div class="ck-row">
        <div class="ck-field" id="f-lmp"><label for="lmp">Siku ya kwanza ya hedhi ya mwisho (last period)</label><span class="ck-hint">Siku damu ilipoanza kutoka, si siku ilipoisha</span><input id="lmp" type="date" autocomplete="off"></div>
        <div class="ck-field" id="f-cycle"><label for="cycle">Urefu wa mzunguko wa hedhi (cycle), siku</label><span class="ck-hint">Kuanzia siku ya kwanza ya hedhi moja hadi siku ya kwanza ya hedhi inayofuata. Hujui? Acha 28</span><select id="cycle"><option>21</option><option>22</option><option>23</option><option>24</option><option>25</option><option>26</option><option>27</option><option selected>28</option><option>29</option><option>30</option><option>31</option><option>32</option><option>33</option><option>34</option><option>35</option></select></div>
        <div class="ck-field" id="f-due" hidden><label for="due">Tarehe ya kujifungua (due date) uliyopewa</label><span class="ck-hint">Iko kwenye majibu ya ultrasound au kadi ya kliniki</span><input id="due" type="date" autocomplete="off"></div>
      </div>
calc_button: "Nionyeshe tarehe zangu"
reset_button: "Anza upya"
result_title: "Tarehe yako ya makadirio ya kujifungua (due date)"
disclaimer: "Zana hii inatoa makadirio (estimate) na taarifa za jumla tu. Haithibitishi kuwa una mimba, na haichukui nafasi ya mkunga au daktari. Kama hedhi yako hubadilikabadilika, huna uhakika wa tarehe, una mapacha, au ulipata mimba kwa msaada wa matibabu ya uzazi (fertility treatment), omba kliniki ikuhesabie. Ukiwa mjamzito, uliza kliniki yako kabla ya kutumia dawa yoyote, hata dawa za mimea tiba."
product: |
      <h3>Soma zaidi (si lazima)</h3>
      <ul>
        <li><a href="water-intake-calculator-sw.html">Kikokotoo (calculator) cha maji ya kunywa kwa siku</a>: kina sehemu ya wajawazito na wanaonyonyesha</li>
        <li><a href="blood-pressure-checker-sw.html">Kipima (checker) cha presha</a>: kipimo chako kinamaanisha nini</li>
        <li><a href="blog-24-sw.html">Surua: ni nini, inavyoenea na jinsi ya kumkinga mtoto</a> (inaweza kudhuru mimba)</li>
      </ul>
sources:
  - name: "Chama cha Madaktari wa Uzazi cha Marekani (ACOG) — Maoni ya Kamati namba 700: siku 280 tangu hedhi ya mwisho; ultrasound ya mapema ni sahihi zaidi"
    url: "https://pubmed.ncbi.nlm.nih.gov/28426621/"
  - name: "NHS — Kuhesabu tarehe ya kujifungua (urefu wa mzunguko, wiki 37 hadi 42), ilihakikiwa 21 Agosti 2024"
    url: "https://www.nhs.uk/pregnancy/finding-out/due-date-calculator/"
  - name: "WHO — Mwongozo wa kliniki ya wajawazito: mahudhurio 8, la kwanza ndani ya wiki 12; ultrasound moja kabla ya wiki 24"
    url: "https://www.who.int/news/item/07-11-2016-new-guidelines-on-antenatal-care-for-a-positive-pregnancy-experience"
  - name: "Taasisi za Afya za Marekani (NICHD) — wiki za mimba iliyotimia na iliyopitiliza"
    url: "https://www.nichd.nih.gov/ncmhep/initiatives/know-your-terms/health-care-providers"
  - name: "Serikali ya Queensland, Australia — takriban 4% ya akina mama hujifungua siku hiyo hasa"
    url: "https://www.qld.gov.au/health/children/pregnancy/antenatal-information/birth-frequently-asked-questions/when-does-labour-start"
  - name: "CDC — Dalili za hatari kwa mama mjamzito"
    url: "https://www.cdc.gov/hearher/maternal-warning-signs/"
explainer: |
    <h2>Tarehe ya kujifungua inahesabiwaje</h2>
    <p>Madaktari na wakunga huhesabu mimba kuanzia <strong>siku ya kwanza ya hedhi yako ya mwisho (last period)</strong>, si siku uliyopata mimba. Ni wanawake wachache wanaojua siku hasa waliyopata mimba, lakini wengi hukumbuka hedhi yao ya mwisho.</p>
    <p>Tarehe ya kujifungua (due date) = siku ya kwanza ya hedhi ya mwisho + <strong>siku 280</strong> (wiki 40). Hesabu hii ni ya mzunguko (cycle) wa siku 28. Kama mzunguko wako ni mrefu zaidi, huenda yai lilitoka baadaye, kwa hiyo tarehe inasogea mbele. Kama ni mfupi, tarehe inarudi nyuma. Mzunguko wa siku 32 unaongeza siku 4.</p>
    <p>Ndiyo maana ukikosa hedhi kwa mara ya kwanza unaambiwa mimba ina “wiki 4”, ingawa mtoto alianza kukua wiki mbili tu zilizopita.</p>
    <h2>Mfano</h2>
    <p>Hedhi ya mwisho ya Asha ilianza tarehe 10 Juni 2026, na mzunguko wake ni siku 28. Ukiongeza siku 280 unapata <strong>17 Machi 2027</strong>. Tarehe 15 Desemba 2026 mimba yake ilikuwa na <strong>wiki 26 na siku 6</strong>. Alikuwa kwenye miezi 3 ya pili (second trimester), zikiwa zimebaki wiki 13 na siku 1. Kama mzunguko wake ungekuwa siku 32, tarehe ingekuwa 21 Machi 2027.</p>
    <h2>Vipindi vitatu vya mimba (trimesters)</h2>
    <ul>
      <li><strong>Miezi 3 ya kwanza (first trimester):</strong> hadi wiki 12. Uchovu na kichefuchefu ni vya kawaida. Anza kliniki sasa.</li>
      <li><strong>Miezi 3 ya pili (second trimester):</strong> wiki 13 hadi 27. Wengi hujisikia vizuri zaidi na huanza kuhisi mtoto akicheza.</li>
      <li><strong>Miezi 3 ya mwisho (third trimester):</strong> wiki 28 hadi kujifungua. Panga utajifungulia wapi na utafikaje huko.</li>
    </ul>
    <h2>Lini uende kliniki</h2>
    <p>Shirika la Afya Duniani (WHO) linashauri mjamzito ahudhurie kliniki <strong>angalau mara 8</strong>: mara ya kwanza ndani ya wiki 12 za mwanzo, kisha wiki ya 20, 26, 30, 34, 36, 38 na 40. Linashauri pia ultrasound moja kabla ya wiki 24. Kikokotoo (calculator) hiki kinakupa tarehe ya kila hudhurio. Kliniki yako ikikupa tarehe nyingine, fuata za kliniki.</p>
    <h2>Je, tarehe hii ni ya uhakika?</h2>
    <p>Hapana, ni makadirio (estimate). Ni watoto 4 au 5 tu kati ya 100 wanaozaliwa siku hiyo hasa. Wengi huzaliwa kati ya wiki 37 na 42. Ultrasound kabla ya wiki 14 ndiyo njia sahihi zaidi ya kujua umri wa mimba.</p>
faqs:
  - q: "Nitajuaje mimba yangu ina wiki ngapi?"
    a: "Hesabu wiki kuanzia siku ya kwanza ya hedhi yako ya mwisho (last period) hadi leo. Ukiweka tarehe hiyo kwenye kikokotoo (calculator), utaona wiki na siku, kulingana na urefu wa mzunguko (cycle) wako."
  - q: "Sikumbuki hedhi yangu ya mwisho. Nifanyeje?"
    a: "Usikisie. Omba kliniki ikupime kwa ultrasound mapema iwezekanavyo. Kisha chagua “Nina tarehe ya kujifungua (due date) kutoka ultrasound au kliniki” na uweke tarehe uliyopewa."
  - q: "Tarehe ya ultrasound ni tofauti na hii. Ipi ni sahihi?"
    a: "Tumia tarehe uliyopewa na kliniki. Tofauti ya siku chache ni ya kawaida. Ultrasound ya mapema ni sahihi zaidi kuliko kuhesabu kutoka hedhi ya mwisho."
  - q: "Nikipitisha tarehe ya kujifungua itakuwaje?"
    a: "Kupitisha siku chache ni kawaida. Endelea kwenda kliniki. Kuanzia wiki 41 kliniki inapaswa kukupima na kupanga nawe cha kufanya, kwa sababu hatari kwa mtoto huongezeka baada ya wiki 42. Mtoto akicheza kidogo kuliko kawaida, nenda hospitali mara moja."
  - q: "Dalili gani za hatari zinahitaji niende hospitali sasa?"
    a: "Kutokwa damu nyingi, kutokwa maji ukeni, kichwa kuuma sana, kuona ukungu (blurred vision), uso au mikono kuvimba, homa, tumbo au kifua kuuma sana, kushindwa kupumua vizuri, kuzimia, au mtoto kucheza kidogo au kuacha kucheza. Usisubiri siku ya kliniki."
share_label: "Tuma kwa WhatsApp"
email_title: "Nitumie majibu yangu kwa barua pepe (email)"
email_placeholder: "Barua pepe (email) yako"
email_button: "Tuma majibu yangu"
email_note: "Programu yako ya barua pepe (email) itafunguka ikiwa na majibu yako: bonyeza Tuma (Send) tu. Anwani yako (si majibu yako) itaingia pia kwenye orodha yetu ya ushauri wa afya wa bure. Unaweza kujiondoa wakati wowote."
faq_title: "Maswali yanayoulizwa mara kwa mara"
last_checked: "2026-12-15"
app_category: "HealthApplication"
---
