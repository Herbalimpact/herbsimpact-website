---
calculator: true
lang: sw
other_lang: en
other_page: calorie-calculator.html
other_lang_label: "🇬🇧 Read in English"
og_locale: sw_TZ
seo_title: "Kikokotoo (calculator) cha Kalori: Nahitaji Ngapi kwa Siku?"
og_title: "Nahitaji Kalori Ngapi kwa Siku? Kikokotoo (calculator) cha Bure"
seo_description: "Kadiria mwili wako unahitaji kalori (calories) ngapi kwa siku ili uzito ubaki palepale, kwa kutumia umri, jinsia, urefu, uzito na shughuli zako za kila siku."
og_image: /assets/uploads/og-calorie-calculator-sw.jpg
app_name: "Kikokotoo (calculator) cha Mahitaji ya Kalori kwa Siku"
app_category: HealthApplication
calc_script: calorie-needs-calculator.js
eyebrow: "Zana ya afya ya bure"
h1: "Nahitaji kalori ngapi kwa siku?"
lede: "Andika umri, urefu, uzito wako na jinsi unavyoshughulika. Utapata makadirio (estimate) ya kalori (calories), yaani nishati (energy), ambayo mwili wako unatumia kwa siku. Tunatumia kanuni (formula) wanayotumia madaktari na wataalamu wa lishe. Ni kwa watu wazima wa miaka 18 hadi 80. Hesabu inafanyika kwenye simu au kompyuta yako tu, hakuna anayeiona."
inputs: |
      <div class="ck-toggle" role="radiogroup" aria-label="Jinsia">
        <label><input type="radio" name="sex" value="female" checked> Mwanamke</label>
        <label><input type="radio" name="sex" value="male"> Mwanaume</label>
      </div>
      <div class="ck-row">
        <div class="ck-field"><label for="age">Umri (miaka)</label><span class="ck-hint">Kati ya 18 na 80, mfano 35</span><input id="age" inputmode="numeric" min="18" max="80" value="35" autocomplete="off"></div>
        <div class="ck-field"><label for="height">Urefu (sentimita, cm)</label><span class="ck-hint">Bila viatu, mfano 165</span><input id="height" inputmode="decimal" min="120" max="230" value="165" autocomplete="off"></div>
        <div class="ck-field"><label for="weight">Uzito (kilo, kg)</label><span class="ck-hint">Ukiwa na nguo nyepesi, mfano 68</span><input id="weight" inputmode="decimal" min="30" max="250" value="68" autocomplete="off"></div>
      </div>
      <div class="ck-field"><label for="activity">Siku nyingi unashughulika kiasi gani? (activity level)</label><span class="ck-hint">Fikiria wiki ya kawaida, si siku yako ya kazi nyingi zaidi</span>
        <select id="activity">
          <option value="low">Muda mwingi umekaa: ofisini, kuendesha gari, kutembea kidogo</option>
          <option value="moderate" selected>Shughuli za wastani: unasimama sehemu ya siku, au unatembea dakika 30–60</option>
          <option value="active">Shughuli nyingi: kazi ya nguvu, au mazoezi kama saa moja kila siku</option>
          <option value="very">Shughuli nyingi sana: kazi ngumu ya nguvu siku nzima (kilimo, ujenzi, kubeba mizigo)</option>
        </select></div>
calc_button: "Piga hesabu ya kalori zangu"
reset_button: "Anza upya"
result_title: "Kalori (calories) kwa siku ili uzito usibadilike"
share_label: "Tuma kwa WhatsApp"
email_title: "Nitumie majibu yangu kwa barua pepe (email)"
email_placeholder: "Barua pepe (email) yako"
email_button: "Tuma majibu yangu"
email_note: "Programu yako ya barua pepe (email) itafunguka ikiwa na majibu yako: bonyeza Tuma (Send) tu. Anwani yako (si majibu yako) itaingia pia kwenye orodha yetu ya ushauri wa afya wa bure. Unaweza kujiondoa wakati wowote."
disclaimer: "Zana hii inatoa makadirio ya jumla tu. Si kipimo cha ugonjwa (diagnosis), si mpango wa mlo (diet) na si ushauri wa daktari. Si kwa watoto, mama mjamzito au anayenyonyesha, wala mtu anayeumwa. Usipunguze chakula kwa ghafla peke yako: kama unataka kupunguza au kuongeza uzito, au una kisukari, ugonjwa wa figo, wa moyo au tatizo la ulaji, ongea kwanza na daktari au mtaalamu wa lishe (nutritionist)."
product: |
      <h3>Soma zaidi (si lazima)</h3>
      <p>Makala za bure kuhusu uzito wa mwili na kwa nini kalori ni muhimu:</p>
      <ul>
        <li><a href="blog-20-sw.html">Njia ya Uhakika ya Kupunguza Uzito Uliozidi: Kanuni ya Kalori</a></li>
        <li><a href="blog-33-sw.html">Uzito Wako "wa Kawaida" Ni Salama Kweli? BMI kwa Waafrika</a></li>
      </ul>
      <p>Unataka kuangalia uzito wako kwanza? Tumia <a href="bmi-calculator-sw.html">kikokotoo (calculator) chetu cha bure cha BMI na uzito unaofaa</a>.</p>
last_checked: "2026-12-08"
sources:
  - name: "Mifflin MD, St Jeor ST na wenzake. A new predictive equation for resting energy expenditure in healthy individuals. Am J Clin Nutr 1990;51(2):241-7 (kanuni kama ilivyo kwenye kikokotoo (calculator) cha MSD Manual)"
    url: "https://msdmanuals.com/medical-calculators/MifflinStJeor.htm"
  - name: "Bias and accuracy of resting metabolic rate equations in non-obese and obese adults. Clin Nutr 2013;32(6): Mifflin–St Jeor ilikuwa ndani ya 10% kwa karibu 82% ya watu wazima"
    url: "https://pubmed.ncbi.nlm.nih.gov/23631843/"
  - name: "FAO/WHO/UNU — Human energy requirements (mkutano wa 2001), Jedwali 5.3: viwango vya shughuli (PAL) kwa mtindo wa maisha"
    url: "https://www.fao.org/4/Y5686e/y5686e07.htm"
  - name: "EFSA — Dietary Reference Values for nutrients, summary report (2017), Jedwali 1: mahitaji ya nishati kwa PAL 1.4, 1.6, 1.8 na 2.0"
    url: "https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf"
explainer: |
    <h2>Kalori ni nini?</h2>
    <p>Kalori (calorie) ni kipimo cha nishati (energy). Chakula kinaupa mwili nishati. Mwili unatumia nishati hiyo kupumua, kujipa joto, kusaga chakula, kufikiri na kutembea. Karatasi za taarifa kwenye vyakula (food labels) kwa kawaida zinaonyesha <strong>kcal</strong> (kilokalori, mara nyingi zinaitwa "kalori" tu) au <strong>kJ</strong> (kilojuli, kilojoules). kcal 1 ni sawa na kJ 4.184. Nishati unayokula ikilingana na nishati unayotumia, uzito wako unabaki karibu palepale.</p>
    <h2>Kikokotoo (calculator) kinavyofanya kazi</h2>
    <p>Kinafanya kazi kwa hatua mbili.</p>
    <ol>
      <li><strong>Nishati ya mapumziko (resting energy).</strong> Hii ni nishati mwili unayotumia ukiwa umepumzika kabisa, ili tu uendelee kuishi. Kikokotoo (calculator) kinatumia <strong>kanuni ya Mifflin–St Jeor</strong> (1990), ambayo wataalamu wengi wa lishe wanaitumia: 10 × uzito kwa kilo + 6.25 × urefu kwa sentimita − 5 × umri kwa miaka, kisha <strong>+5 kwa mwanaume</strong> au <strong>−161 kwa mwanamke</strong>.</li>
      <li><strong>Shughuli (activity).</strong> Nishati ya mapumziko inazidishwa kwa <strong>kiwango chako cha shughuli (PAL)</strong>: 1.4 kama muda mwingi umekaa, 1.6 kama una shughuli za wastani, 1.8 kama una shughuli nyingi, na 2.0 kama unafanya kazi ngumu ya nguvu siku nzima. Hivi ndivyo viwango vinavyotumiwa na Mamlaka ya Usalama wa Chakula ya Ulaya (EFSA), na viko ndani ya viwango vya FAO, WHO na Chuo Kikuu cha Umoja wa Mataifa (UNU).</li>
    </ol>
    <h2>Mfano</h2>
    <p>Baraka ana miaka 30, urefu wa sentimita 175 na uzito wa kilo 70. Anafanya kazi dukani na anatembea kwenda kazini, kwa hiyo ana shughuli za wastani.</p>
    <ul>
      <li>Nishati ya mapumziko: 10 × 70 + 6.25 × 175 − 5 × 30 + 5 = <strong>karibu kcal 1,650</strong></li>
      <li>Mahitaji ya siku: 1,648.75 × 1.6 = <strong>karibu kcal 2,640 kwa siku</strong></li>
    </ul>
    <p>Rehema ana miaka 40, urefu wa sentimita 160, uzito wa kilo 65, na anakaa ofisini muda mwingi. Nishati yake ya mapumziko ni karibu kcal 1,290, na mahitaji yake ya siku ni karibu <strong>kcal 1,800</strong>.</p>
    <h2>Jibu hili ni sahihi kiasi gani?</h2>
    <p>Hakuna kanuni inayoujua mwili wako kikamilifu. Katika utafiti wa watu wazima 337, kanuni ya Mifflin–St Jeor ilikaribia kipimo halisi kwa tofauti isiyozidi 10% kwa watu karibu 8 kati ya 10. Ilikuwa na usahihi mdogo zaidi kwa watu wenye unene uliopitiliza (obesity). Ndiyo maana kikokotoo (calculator) kinaonyesha pia kiwango cha ±10% (juu au chini kwa 10%). Tumia namba hii kama mwanzo, kisha fuatilia uzito wako kwa wiki chache. Ukibaki palepale, unakula kiasi kinachokufaa.</p>
    <h2>Nani asitumie kikokotoo (calculator) hiki</h2>
    <p>Kikokotoo (calculator) hiki ni kwa watu wazima wenye afya, wa miaka 18 hadi 80. Hakifai kwa watoto na vijana, kwa sababu wanahitaji nishati ya ziada kukua. Si kwa mama mjamzito au anayenyonyesha, ambao wanahitaji zaidi, wala kwa mtu anayeumwa au anayepona baada ya ugonjwa. Hakikupangii mlo wa kupunguza uzito. Kula chini sana ya mahitaji ya mwili kunaweza kukudhuru. Kama unataka kubadilisha uzito, daktari au mtaalamu wa lishe anaweza kukusaidia kupanga kwa usalama.</p>
faq_title: "Maswali yanayoulizwa mara kwa mara"
faqs:
  - q: "Nile kalori ngapi kwa siku?"
    a: "Inategemea jinsia, umri, urefu, uzito na shughuli zako. Wanawake wengi wenye shughuli za wastani wanahitaji kama kcal 1,800 hadi 2,200 kwa siku, na wanaume wengi wenye shughuli za wastani kama kcal 2,400 hadi 2,800. Tumia kikokotoo (calculator) kupata makadirio yanayokufaa wewe."
  - q: "Kanuni ya Mifflin–St Jeor ni nini?"
    a: "Ni kanuni (formula) iliyotolewa mwaka 1990. Inakadiria nishati mwili unaotumia ukiwa umepumzika, kwa kutumia uzito, urefu, umri na jinsia. Tafiti zimeonyesha ni mojawapo ya kanuni rahisi zenye usahihi zaidi kwa watu wazima wenye afya."
  - q: "Kiwango cha shughuli (activity level) ni nini?"
    a: "Ni kiasi ambacho maisha yako ya kila siku na mazoezi vinaongeza matumizi ya nishati juu ya ile ya mapumziko. Mtu anayekaa muda mwingi anatumia karibu mara 1.4 ya nishati ya mapumziko. Anayefanya kazi ngumu ya nguvu siku nzima anaweza kutumia karibu mara 2."
  - q: "Naweza kutumia kikokotoo (calculator) hiki kupunguza uzito?"
    a: "Kinakuonyesha takriban kiasi kinachoweka uzito wako palepale. Hakikupangii mlo. Kupunguza uzito kwa usalama ni kula kidogo kidogo na kutembea au kufanya mazoezi zaidi kwa muda. Ongea na daktari au mtaalamu wa lishe kabla ya kupunguza chakula kwa ghafla, hasa kama una tatizo la kiafya."
  - q: "Kuna tofauti gani kati ya kcal na kJ?"
    a: "Ni vipimo (units) viwili vya kitu kimoja, yaani nishati. kcal 1 ni sawa na kJ 4.184. Kwa hiyo kcal 2,000 ni karibu kJ 8,370. Vyakula vingi vinaonyesha vyote viwili kwenye karatasi zake."
---
