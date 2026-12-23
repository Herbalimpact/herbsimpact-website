---
calculator: true
lang: sw
other_lang: en
other_page: bmi-calculator.html
other_lang_label: "🇬🇧 Read in English"
og_locale: sw_TZ
seo_title: "Kikokotoo (calculator) cha BMI na Uzito Unaofaa kwa Urefu"
og_title: "Kikokotoo (calculator) cha BMI cha Bure: Jua Uzito Unaofaa kwa Urefu Wako"
seo_description: "Kikokotoo (calculator) cha BMI cha bure kwa watu wazima. Andika urefu na uzito wako (cm na kg, au futi na pound) uone BMI yako, kundi lako na uzito unaofaa kwa urefu wako."
og_image: /assets/uploads/og-bmi-calculator-sw.jpg
app_name: "Kikokotoo (calculator) cha BMI na Uzito Unaofaa"
app_category: HealthApplication
calc_script: bmi-calculator.js
eyebrow: "Zana ya afya ya bure"
h1: "Kikokotoo (calculator) cha BMI na uzito unaofaa kwa urefu wako"
lede: "Pima BMI yako kwa sekunde chache. Utaona pia uzito unaofaa kwa urefu wako. Ni kwa watu wazima wenye miaka 18 na zaidi. Hesabu yote inafanyika kwenye simu au kompyuta yako tu, hakuna anayeiona."
inputs: |
      <div class="ck-toggle" role="radiogroup" aria-label="Vipimo unavyotumia">
        <label><input type="radio" name="unit" value="metric" checked> Sentimita (cm) na kilo (kg)</label>
        <label><input type="radio" name="unit" value="imperial"> Futi (feet), inchi (inches) na pound (lb)</label>
      </div>
      <div class="ck-row" id="g-metric">
        <div class="ck-field"><label for="height-cm">Urefu wako, kwa sentimita (cm)</label><span class="ck-hint">Pima bila viatu, mfano 170</span><input id="height-cm" inputmode="decimal" min="100" max="250" value="170" autocomplete="off"></div>
        <div class="ck-field"><label for="weight-kg">Uzito wako, kwa kilo (kg)</label><span class="ck-hint">Ukiwa na nguo nyepesi, mfano 70</span><input id="weight-kg" inputmode="decimal" min="20" max="300" value="70" autocomplete="off"></div>
      </div>
      <div class="ck-row" id="g-imperial" hidden>
        <div class="ck-field"><label for="height-ft">Urefu: futi (feet)</label><span class="ck-hint">Mfano 5</span><input id="height-ft" inputmode="numeric" min="3" max="8" value="5" autocomplete="off"></div>
        <div class="ck-field"><label for="height-in">Urefu: inchi (inches)</label><span class="ck-hint">Kati ya 0 na 11, mfano 7</span><input id="height-in" inputmode="decimal" min="0" max="11.99" value="7" autocomplete="off"></div>
        <div class="ck-field"><label for="weight-lb">Uzito: pound (lb)</label><span class="ck-hint">Mfano 154</span><input id="weight-lb" inputmode="decimal" min="44" max="660" value="154" autocomplete="off"></div>
      </div>
calc_button: "Pima BMI yangu"
reset_button: "Anza upya"
result_title: "BMI yako"
share_label: "Tuma kwa WhatsApp"
email_title: "Nitumie majibu yangu kwa barua pepe (email)"
email_placeholder: "Barua pepe (email) yako"
email_button: "Tuma majibu yangu"
email_note: "Programu yako ya barua pepe (email) itafunguka ikiwa na majibu yako: bonyeza Tuma (Send) tu. Anwani yako (si majibu yako) itaingia pia kwenye orodha yetu ya ushauri wa afya wa bure. Unaweza kujiondoa wakati wowote."
disclaimer: "Zana hii inatoa taarifa za jumla tu. Si kipimo cha ugonjwa (diagnosis) na haichukui nafasi ya daktari. BMI haifai kwa watoto na vijana chini ya miaka 18, kwa mama mjamzito, wala kwa mtu mwenye misuli mingi sana. Kama una wasiwasi kuhusu uzito au afya yako, muone mtaalamu wa afya."
product: |
      <h3>Soma zaidi (si lazima)</h3>
      <p>Ungependa kujua kwa nini uzito una uhusiano na afya, na jinsi ya kuupunguza kwa usalama? Makala hizi za bure za Herbal Impact zinaeleza kwa lugha rahisi:</p>
      <ul>
        <li><a href="blog-4-sw.html">Uzito wa Ziada: Jinsi Mafuta Mengi Mwilini Yanavyodhoofisha Afya Yako Kimya Kimya</a></li>
        <li><a href="blog-20-sw.html">Njia ya Uhakika ya Kupunguza Uzito Uliozidi</a></li>
      </ul>
last_checked: "2026-12-04"
sources:
  - name: "WHO (Shirika la Afya Duniani) — Unene na uzito uliozidi (obesity and overweight), 7 Oktoba 2026: hesabu ya BMI na mipaka ya 25 na 30"
    url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight"
  - name: "WHO — Makundi ya BMI: chini ya 18.5 ni uzito mdogo, 18.5 hadi 24.9 ni uzito unaofaa"
    url: "https://apps.who.int/nutrition/landscape/help.aspx?helpid=420"
  - name: "CDC (Marekani) — Makundi ya BMI kwa watu wazima, pamoja na madaraja 1, 2 na 3 ya unene uliokithiri (19 Machi 2024)"
    url: "https://www.cdc.gov/obesity/basics/adult-defining.html"
  - name: "NHS (Uingereza) — Unene uliokithiri: mipaka midogo zaidi ya BMI kwa baadhi ya makundi, na kipimo cha kiuno (29 Aprili 2026)"
    url: "https://www.nhs.uk/conditions/obesity/diagnosis/"
explainer: |
    <h2>BMI ni nini?</h2>
    <p>BMI (Body Mass Index) ni kipimo rahisi kinacholinganisha uzito wako na urefu wako. Kinakuonyesha kama uzito wako unafaa kwa urefu wako. Shirika la Afya Duniani (WHO) linakitumia kuangalia kama mtu mzima ana uzito mdogo, uzito uliozidi au unene uliokithiri. Hesabu yake ni hii:</p>
    <ul>
      <li><strong>BMI = uzito kwa kilo ÷ (urefu kwa mita × urefu kwa mita)</strong></li>
    </ul>
    <p>Kama unatumia futi, inchi na pound, kikokotoo (calculator) kinazibadilisha kwanza kuwa mita na kilo. Kwa hiyo jibu ni lilelile.</p>
    <h2>Namba hizi zina maana gani?</h2>
    <ul>
      <li><strong>Chini ya 18.5:</strong> uzito mdogo kupita kiasi (underweight)</li>
      <li><strong>18.5 hadi 24.9:</strong> uzito unaofaa (healthy weight)</li>
      <li><strong>25 hadi 29.9:</strong> uzito uliozidi (overweight)</li>
      <li><strong>30 hadi 34.9:</strong> unene uliokithiri, daraja la 1 (obesity class 1)</li>
      <li><strong>35 hadi 39.9:</strong> unene uliokithiri, daraja la 2 (obesity class 2)</li>
      <li><strong>40 au zaidi:</strong> unene uliokithiri sana, daraja la 3 (obesity class 3)</li>
    </ul>
    <p>Mipaka hii inatoka WHO na CDC, yaani kituo cha Marekani cha kudhibiti magonjwa. Kikokotoo (calculator) pia kinakuonyesha <strong>uzito unaofaa kwa urefu wako</strong>. Hizi ni kilo zinazokupa BMI kati ya 18.5 na 24.9. Watu wengi huita katikati ya kiwango hiki (BMI ya 22) "uzito bora" (ideal weight). Ukweli ni kwamba hakuna namba moja kamili. Uzito wowote ulio ndani ya kiwango hiki ni lengo zuri.</p>
    <h2>Mfano</h2>
    <p>Amina ana urefu wa sentimita 165 na uzito wa kilo 78. Urefu wake kwa mita ni 1.65. Tunazidisha 1.65 × 1.65 = 2.72. BMI yake ni 78 ÷ 2.72 = <strong>28.7</strong>. Hiyo ni uzito uliozidi (overweight). Uzito unaofaa kwa urefu wake ni kuanzia 18.5 × 2.72 = kilo 50.4 hadi 24.9 × 2.72 = kilo 67.8. Ili afike juu ya kiwango hicho, anahitaji kupunguza karibu kilo 10. Kupunguza polepole, karibu nusu kilo kwa wiki, ni mpango unaowezekana.</p>
    <h2>Kumbuka: watu wenye asili ya Afrika na Asia</h2>
    <p>Tafiti zinaonyesha kuwa baadhi ya makundi ya watu hupata hatari za kiafya kwenye BMI ndogo zaidi. Hatari hizo ni kama kisukari aina ya 2 (type 2 diabetes) na presha ya juu (high blood pressure). Huduma ya Afya ya Uingereza (NHS) inashauri hivi: kwa watu wenye asili ya Afrika (Black African), Asia au Mashariki ya Kati, BMI ya 23 au zaidi ni uzito uliozidi. BMI ya 27.5 au zaidi ni unene uliokithiri. Jibu lako likiangukia hapo, kikokotoo (calculator) kinakuonyesha ujumbe mfupi wa kukumbusha.</p>
    <h2>BMI haiwezi kukuambia nini?</h2>
    <p>BMI haipimi mafuta mwilini moja kwa moja. Haiwezi kutofautisha misuli (muscle) na mafuta (fat). Kwa hiyo mtu mwenye nguvu na misuli mingi anaweza kuonekana kama ana "uzito uliozidi" hata kama yuko mzima. BMI pia haionyeshi mafuta yamekaa wapi mwilini. Mafuta ya tumboni yana hatari zaidi. Ndiyo maana NHS inashauri upime pia kiuno (waist) chako: jitahidi kiuno kiwe chini ya nusu ya urefu wako. BMI haifai kwa watoto na vijana (wao wanapimwa kwa chati za umri), kwa mama mjamzito, wala kwa wazee wanaopungua misuli. Tumia jibu lako kama mwanzo wa mazungumzo na mtaalamu wa afya. Si kipimo cha ugonjwa.</p>
faq_title: "Maswali yanayoulizwa mara kwa mara"
faqs:
  - q: "BMI inayofaa kwa mtu mzima ni ipi?"
    a: "Kwa watu wazima wengi, BMI ya 18.5 hadi 24.9 ni uzito unaofaa (WHO). Chini ya 18.5 ni uzito mdogo kupita kiasi. 25 hadi 29.9 ni uzito uliozidi. 30 au zaidi ni unene uliokithiri. Kwa watu wenye asili ya Afrika au Asia, NHS inatumia mipaka midogo zaidi: 23 kwa uzito uliozidi na 27.5 kwa unene uliokithiri."
  - q: "Uzito wangu bora (ideal weight) kwa urefu wangu ni upi?"
    a: "Hakuna uzito mmoja tu ulio bora. Kikokotoo (calculator) kinakuonyesha kiwango cha uzito unaofaa kwa urefu wako, yaani kila uzito unaokupa BMI kati ya 18.5 na 24.9. Watu wengi hulenga katikati (BMI ya 22), lakini uzito wowote ulio ndani ya kiwango hiki ni mzuri."
  - q: "Je, BMI ni sahihi kwa kila mtu?"
    a: "Hapana. BMI ni kipimo cha haraka cha kuanzia tu. Haitofautishi misuli na mafuta, na haionyeshi mafuta yamekaa wapi. Mwanamichezo anaweza kupata BMI kubwa ingawa yuko mzima. Mzee anaweza kupata BMI ya kawaida ingawa misuli yake imepungua. Kipimo cha kiuno na uchunguzi kwa mtaalamu wa afya vinakupa picha kamili zaidi."
  - q: "Naweza kutumia kikokotoo (calculator) hiki kwa mtoto wangu au nikiwa mjamzito?"
    a: "Hapana. Watoto na vijana chini ya miaka 18 wanapimwa kwa chati ya BMI kulingana na umri (BMI-for-age), kwa sababu uzito unaofaa hubadilika wanapokua. Kwa mama mjamzito, kuongezeka uzito ni jambo la kawaida, kwa hiyo BMI haitumiki. Muulize daktari, nesi au mkunga (midwife)."
  - q: "Napimaje urefu na uzito wangu vizuri?"
    a: "Simama wima ukiegemea ukuta bila viatu. Weka alama juu ya kichwa chako, kisha pima urefu kutoka sakafuni hadi kwenye alama. Jipime uzito kwenye sakafu ngumu iliyo sawa, ukiwa na nguo nyepesi, ikiwezekana asubuhi kabla ya kula. Kama unafuatilia mabadiliko, tumia mzani (scale) uleule kila mara."
---
