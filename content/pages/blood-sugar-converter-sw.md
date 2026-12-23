---
calculator: true
lang: sw
other_lang: en
other_page: blood-sugar-converter.html
other_lang_label: "🇬🇧 Read in English"
og_locale: sw_TZ
seo_title: "Kibadilishaji (converter) cha Sukari: mmol/L kwenda mg/dL"
og_title: "Badilisha Kipimo cha Sukari ya Damu: mmol/L ↔ mg/dL, na Viwango vya Kawaida"
seo_description: "Badilisha kipimo cha sukari ya damu kutoka mmol/L kwenda mg/dL au kinyume chake, uone kina maana gani: ukiwa hujala, baada ya kula au wakati wowote."
og_image: /assets/uploads/og-blood-sugar-converter-sw.jpg
app_name: "Kibadilishaji (converter) cha Kipimo cha Sukari ya Damu (mmol/L na mg/dL)"
app_category: HealthApplication
calc_script: blood-sugar-converter.js
eyebrow: "Zana ya afya ya bure"
h1: "Kibadilishaji (converter) cha kipimo cha sukari: mmol/L ↔ mg/dL"
lede: "Andika namba iliyo kwenye mashine yako ya kupimia sukari (glucometer) au kwenye majibu ya maabara. Utaona kipimo hichohicho kwa kipimo kingine (unit), pamoja na maelezo mafupi ya maana yake. Hesabu inafanyika kwenye simu au kompyuta yako tu, hakuna anayeiona."
inputs: |
      <div class="ck-toggle" role="radiogroup" aria-label="Kipimo (unit) cha namba yako">
        <label><input type="radio" name="unit" value="mmol" checked> mmol/L (kinachotumika Tanzania, Kenya, Uingereza)</label>
        <label><input type="radio" name="unit" value="mg"> mg/dL (kinachotumika Marekani, India)</label>
      </div>
      <div class="ck-row">
        <div class="ck-field"><label for="reading">Namba ya kipimo chako (<span id="reading-unit">mmol/L</span>)</label><span class="ck-hint">Namba iliyo kwenye mashine au karatasi ya majibu, mfano 6.2 au 110</span><input id="reading" inputmode="decimal" min="1" max="50" value="6.2" autocomplete="off"></div>
        <div class="ck-field"><label for="when">Ulipima lini?</label><span class="ck-hint">Hii inabadilisha kiwango cha "kawaida"</span>
          <select id="when">
            <option value="fasting">Ukiwa hujala kwa saa 8 au zaidi (fasting), au kabla ya mlo</option>
            <option value="after">Karibu saa 2 baada ya kula</option>
            <option value="random">Wakati wowote wa siku (random)</option>
          </select></div>
      </div>
      <div class="ck-toggle" role="radiogroup" aria-label="Je, una kisukari?">
        <label><input type="radio" name="diabetes" value="no" checked> Sina kisukari, au sina uhakika</label>
        <label><input type="radio" name="diabetes" value="yes"> Daktari ameniambia nina kisukari</label>
      </div>
calc_button: "Badilisha kipimo changu"
reset_button: "Anza upya"
result_title: "Kipimo chako kwa mg/dL"
share_label: "Tuma kwa WhatsApp"
email_title: "Nitumie majibu yangu kwa barua pepe (email)"
email_placeholder: "Barua pepe (email) yako"
email_button: "Tuma majibu yangu"
email_note: "Programu yako ya barua pepe (email) itafunguka ikiwa na majibu yako: bonyeza Tuma (Send) tu. Anwani yako (si majibu yako) itaingia pia kwenye orodha yetu ya ushauri wa afya wa bure. Unaweza kujiondoa wakati wowote."
disclaimer: "Zana hii inatoa taarifa za jumla tu. Si kipimo cha ugonjwa (diagnosis) na haichukui nafasi ya daktari. Kipimo cha mashine ya nyumbani hakiwezi kukuambia kama una kisukari: ni daktari tu anayeweza, kwa vipimo vya maabara. Kama una kisukari, fuata malengo uliyopewa na daktari wako. Ukijisikia vibaya sana, kuchanganyikiwa au kutaka kuzimia, tafuta msaada wa matibabu mara moja."
product: |
      <h3>Soma zaidi (si lazima)</h3>
      <p>Ungependa sukari yako iwe tulivu zaidi kupitia chakula unachokula? Makala hii ya bure inaeleza kielelezo cha glycemic (glycemic index) kwa lugha rahisi:</p>
      <ul>
        <li><a href="blog-26-sw.html">Vyakula Bora kwa Mgonjwa wa Kisukari: Kielelezo cha Glycemic</a></li>
      </ul>
      <p>Kwa mwongozo kamili wa milo, angalia <em>Mwongozo wa Lishe kwa Mwenye Kisukari</em> kupitia <a href="https://payhip.com/b/0Htq5" target="_blank" rel="noopener">Payhip</a> au <a href="https://wellbiz8.gumroad.com/l/mwongozo-wa-lishe-kisukari" target="_blank" rel="noopener">Gumroad</a>. Ni mwongozo wa chakula, si tiba: endelea kutumia dawa ulizoandikiwa na daktari.</p>
last_checked: "2026-12-07"
sources:
  - name: "Chama cha Kisukari cha Marekani (American Diabetes Association, ADA) — Miongozo ya 2026, sehemu ya 2: Kugundua kisukari (Jedwali 2.1 na 2.2)"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12690183"
  - name: "ADA — Miongozo ya 2026, sehemu ya 6: Malengo ya sukari na sukari kushuka (Jedwali 6.2 hadi 6.4)"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12690178"
  - name: "CDC (Marekani) — Jinsi ya kutibu sukari iliyoshuka (kanuni ya 15-15), 15 Mei 2024"
    url: "https://www.cdc.gov/diabetes/treatment/treatment-low-blood-sugar-hypoglycemia.html"
  - name: "WHO (Shirika la Afya Duniani) — Taarifa kuhusu kisukari (11 Novemba 2026)"
    url: "https://www.who.int/news-room/fact-sheets/detail/diabetes"
  - name: "KEGG — Glukosi (C00267): uzito wa molekuli 180.16, chanzo cha namba 18.016"
    url: "https://www.kegg.jp/entry/C00267"
explainer: |
    <h2>Kwa nini kuna vipimo viwili vya sukari?</h2>
    <p>Sukari ya damu (blood glucose) inapimwa kwa vipimo (units) viwili tofauti duniani. Tanzania, Kenya, Uingereza na nchi nyingi za Ulaya zinatumia <strong>mmol/L</strong> (milimoli kwa lita). Marekani, India na nchi nyingine chache zinatumia <strong>mg/dL</strong> (miligramu kwa desilita). Vyote viwili vinaonyesha kitu kimoja: kiasi cha sukari kilicho kwenye damu yako. Kwa hiyo namba 5.5 kwenye mashine ya Dar es Salaam na namba 99 kwenye mashine iliyonunuliwa Marekani zinaweza kuwa na maana moja. Hili ni muhimu unaposoma makala ya nje, unapotumia mashine iliyowekwa kwenye kipimo kingine, au unapolinganisha majibu ya maabara na ushauri wa mtandaoni.</p>
    <h2>Jinsi ya kubadilisha</h2>
    <ul>
      <li><strong>Kutoka mmol/L kwenda mg/dL:</strong> zidisha kwa 18 (kwa usahihi kamili 18.016)</li>
      <li><strong>Kutoka mg/dL kwenda mmol/L:</strong> gawanya kwa 18 (kwa usahihi kamili 18.016)</li>
    </ul>
    <p>Namba 18 inatokana na uzito wa chembe moja ya glukosi (glucose molecule), ambao ni 180.16, ikibadilishwa kuendana na vipimo vya mashine. Ukihesabu kichwani bila kikokotoo (calculator), 18 inatosha. Kibadilishaji (converter) hiki kinatumia 18.016, ili majibu yake yalingane na namba zilizo kwenye miongozo ya madaktari (medical guidelines).</p>
    <h2>Mfano</h2>
    <p>Baraka anapima sukari asubuhi kabla ya kifungua kinywa. Mashine yake inaonyesha 6.2 mmol/L. Makala anayosoma inatumia mg/dL. Anazidisha 6.2 × 18 = <strong>karibu 112 mg/dL</strong>. Kwa kipimo cha asubuhi kabla ya kula, 5.6 hadi 6.9 mmol/L (100 hadi 125 mg/dL) iko juu ya kiwango cha kawaida. Hiki ni kiwango cha dalili za awali za kisukari (prediabetes). Hii haimaanishi kwamba ana kisukari. Ni sababu nzuri ya kumwona daktari, ambaye anaweza kumpangia kipimo cha maabara.</p>
    <h2>Viwango vya jumla vya kulinganisha</h2>
    <p>Hizi ni namba zinazotumiwa na Chama cha Kisukari cha Marekani (ADA) katika miongozo yake ya 2026. Kwa watu wazima <strong>wasio na kisukari</strong>:</p>
    <ul>
      <li><strong>Ukiwa hujala kwa saa 8 (fasting):</strong> chini ya 5.6 mmol/L (100 mg/dL) ni kawaida. 5.6 hadi 6.9 (100 hadi 125) ni kiwango cha dalili za awali (prediabetes). 7.0 (126) au zaidi ni kiwango cha kisukari. Shirika la Afya Duniani (WHO) linaanzia kiwango cha dalili za awali juu kidogo, kwenye 6.1 mmol/L (110 mg/dL).</li>
      <li><strong>Saa 2 baada ya kunywa kinywaji cha glukosi hospitalini (kipimo cha OGTT):</strong> chini ya 7.8 (140) ni kawaida. 7.8 hadi 11.0 (140 hadi 199) ni kiwango cha dalili za awali. 11.1 (200) au zaidi ni kiwango cha kisukari. Baada ya mlo wa kawaida, tumia namba hizi kama mwongozo wa kukadiria tu.</li>
      <li><strong>Wakati wowote wa siku:</strong> 11.1 (200) au zaidi, pamoja na dalili kama kiu kali, kukojoa mara kwa mara au kupungua uzito bila sababu, kunaonyesha uwezekano mkubwa wa kisukari.</li>
    </ul>
    <p>Kwa watu wazima wengi <strong>wenye kisukari</strong>, malengo (targets) ya kawaida ya ADA ni 4.4 hadi 7.2 mmol/L (80 hadi 130 mg/dL) kabla ya mlo, na chini ya 10.0 (180) saa 1 hadi 2 baada ya mlo. Chini ya 3.9 (70) ni sukari iliyoshuka (low blood sugar). Chini ya 3.0 (54) imeshuka sana na inahitaji hatua ya haraka.</p>
    <h2>Zana hii haiwezi kukuambia nini?</h2>
    <p>Kipimo kimoja cha mashine ya nyumbani hakitoshi kusema una kisukari. Mashine zinaweza kukosea kidogo, na sukari hubadilika siku nzima kutokana na chakula, msongo wa mawazo (stress), ugonjwa na mazoezi. Daktari anagundua (diagnose) kisukari kwa vipimo vya maabara, mara nyingi vinarudiwa siku nyingine, au kwa kipimo cha HbA1c. Hiki ni kipimo cha damu kinachoonyesha wastani (average) wa sukari yako kwa karibu miezi mitatu. Tumia kibadilishaji (converter) hiki kuelewa namba zako, kisha zungumza na mtaalamu wa afya kuhusu namba hizo.</p>
faq_title: "Maswali yanayoulizwa mara kwa mara"
faqs:
  - q: "Nabadilishaje mmol/L kwenda mg/dL?"
    a: "Zidisha namba ya mmol/L kwa 18 (kwa usahihi kamili 18.016). Mfano: 7.0 mmol/L × 18 = 126 mg/dL. Kurudi upande mwingine, gawanya namba ya mg/dL kwa 18: 100 mg/dL ÷ 18 = 5.6 mmol/L."
  - q: "Sukari ya kawaida ukiwa hujala (fasting) ni ipi?"
    a: "Kwa mtu mzima asiye na kisukari, kipimo cha asubuhi ukiwa hujala kwa angalau saa 8 kikiwa chini ya 5.6 mmol/L (100 mg/dL) ni kawaida, kwa mujibu wa Chama cha Kisukari cha Marekani (ADA). 5.6 hadi 6.9 mmol/L (100 hadi 125 mg/dL) ni kiwango cha dalili za awali (prediabetes). 7.0 mmol/L (126 mg/dL) au zaidi ni kiwango cha kisukari. Ni daktari tu anayeweza kusema kwa uhakika kama una kisukari."
  - q: "Sukari ikiwa chini kiasi gani ni hatari?"
    a: "Chini ya 3.9 mmol/L (70 mg/dL) ni sukari iliyoshuka, na chini ya 3.0 mmol/L (54 mg/dL) imeshuka sana. Wanaotumia dawa za kisukari hufundishwa kanuni ya 15-15: kula gramu 15 za sukari ya haraka, mfano nusu kikombe (karibu mililita 120) cha juisi au soda ya kawaida, subiri dakika 15, kisha pima tena. Mtu akichanganyikiwa, akizimia au akishindwa kumeza, tafuta msaada wa matibabu mara moja."
  - q: "Tanzania tunatumia kipimo gani?"
    a: "Hospitali, zahanati na mashine nyingi za kupimia sukari zinazouzwa Tanzania zinaonyesha mmol/L, kama Uingereza na Kenya. Baadhi ya mashine zilizonunuliwa nje, na tovuti nyingi za Marekani, zinatumia mg/dL. Angalia herufi ndogo zilizo pembeni ya namba kwenye skrini ya mashine yako."
  - q: "Naweza kutumia kibadilishaji (converter) hiki kujua kama nina kisukari?"
    a: "Hapana. Kinabadilisha kipimo chako na kueleza viwango vya jumla, lakini hakiwezi kugundua kisukari. Kugundua kisukari kunahitaji vipimo vya maabara kwenye kituo cha afya, mara nyingi vinarudiwa, au kipimo cha HbA1c. Kama vipimo vyako mara nyingi viko juu ya kiwango cha kawaida, muone daktari."
---
