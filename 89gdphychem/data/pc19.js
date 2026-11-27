QuizWorld.registerChapter({
  id: 'pc19',
  sections: [
    {
      id: 'pc19-1',
      title: '物質的製造與檢驗',
      levels: [
        {
          type: 'classification',
          title: '常見氣體的實驗室製法',
          description: '將下列化學反應與實驗操作，拖拉到所製備出的氣體種類。',
          zones: [
            { id: 'o2', title: '製備氧氣（O₂）', icon: '🫧' },
            { id: 'co2', title: '製備二氧化碳（CO₂）', icon: '🪨' },
            { id: 'h2', title: '製備氫氣（H₂）', icon: '🎈' }
          ],
          items: [
            { text: '雙氧水加入二氧化錳催化', zone: 'o2', explain: '雙氧水（過氧化氫）以二氧化錳為催化劑，會快速分解產生氧氣與水。' },
            { text: '紅蘿蔔或血液催化雙氧水分解', zone: 'o2', explain: '紅蘿蔔中的酵素或傷口血液中的亞鐵化合物，都能催化雙氧水分解出氧氣。' },
            { text: '電解水時在「正極」產生的氣體', zone: 'o2', explain: '電解水時，正極產生氧氣、負極產生氫氣。' },
            { text: '以石墨棒電解硫酸銅的正極', zone: 'o2', explain: '以惰性石墨棒電解硫酸銅溶液時，正極會產生氧氣泡，負極析出銅。' },
            { text: '大理岩（碳酸鈣）加稀鹽酸', zone: 'co2', explain: '實驗室常用大理岩（含碳酸鈣）與稀鹽酸反應來製備二氧化碳。' },
            { text: '小蘇打（碳酸氫鈉）受熱分解', zone: 'co2', explain: '碳酸氫鈉粉末受熱會分解產生二氧化碳氣體、水與碳酸鈉。' },
            { text: '蛋殼或貝殼浸泡在食醋中', zone: 'co2', explain: '蛋殼與貝殼主成分為碳酸鈣，遇到酸性的食醋會反應產生二氧化碳。' },
            { text: '鎂帶加入稀鹽酸或醋酸中', zone: 'h2', explain: '活性大的金屬（如鎂帶）與酸反應會產生氫氣。' },
            { text: '鋅粒或鋁片與稀鹽酸反應', zone: 'h2', explain: '活性大於氫的金屬與稀鹽酸反應，會置換出氫氣。' },
            { text: '電解水時在「負極」產生的氣體', zone: 'h2', explain: '電解水時，負極產生的氣體為氫氣，體積為正極氧氣的 2 倍。' }
          ],
          summary: '雙氧水催化分解與電解水正極產「氧氣」；碳酸鈣加酸與小蘇打加熱產「二氧化碳」；活性大金屬加酸與電解水負極產「氫氣」。'
        },
        {
          type: 'classification',
          title: '氣體與水的檢驗方法',
          description: '將下列檢驗現象與化學性質，拖拉到對應的待測物質。',
          zones: [
            { id: 'o2', title: '檢驗氧氣（O₂）', icon: '🫧' },
            { id: 'co2', title: '檢驗二氧化碳（CO₂）', icon: '🪨' },
            { id: 'h2', title: '檢驗氫氣（H₂）', icon: '🎈' },
            { id: 'h2o', title: '檢驗水（H₂O）', icon: '💧' }
          ],
          items: [
            { text: '使餘燼復燃或火柴燃燒更旺', zone: 'o2', explain: '將帶有餘燼的線香或點燃的火柴插入氧氣中，會復燃或燃燒更旺盛。' },
            { text: '具助燃性但本身不可燃', zone: 'o2', explain: '氧氣具有助燃性，能幫助其他物質燃燒，但本身不能燃燒。' },
            { text: '通入澄清石灰水產生白色混濁', zone: 'co2', explain: '二氧化碳與澄清石灰水反應生成白色碳酸鈣沉澱，是檢驗 CO₂ 的標準方法。' },
            { text: '不可燃也不助燃，使火柴熄滅', zone: 'co2', explain: '二氧化碳不具可燃性與助燃性，且比空氣重，會使點燃的火柴熄滅。' },
            { text: '與氫氧化鈣反應生碳酸鈣沉澱', zone: 'co2', explain: '澄清石灰水即氫氧化鈣水溶液，吸收 CO₂ 後生成難溶於水的 CaCO₃。' },
            { text: '點燃有爆鳴聲與淡藍色火焰', zone: 'h2', explain: '以點燃火柴靠近氫氣試管口，會發出爆鳴聲並出現淡藍色火焰。' },
            { text: '具可燃性，燃燒產物只有水', zone: 'h2', explain: '氫氣具有可燃性（無助燃性），與氧氣燃燒化合只生成水。' },
            { text: '使白色無水硫酸銅變成藍色', zone: 'h2o', explain: '白色無水硫酸銅遇水會放熱並轉變為藍色的含水硫酸銅。' },
            { text: '使藍色氯化亞鈷試紙變粉紅色', zone: 'h2o', explain: '乾燥的藍色氯化亞鈷試紙遇到水或水蒸氣會變成粉紅色。' },
            { text: '無水硫酸銅加水放熱變藍色', zone: 'h2o', explain: '利用硫酸銅吸放水前後的藍白顏色可逆變化，可檢驗水分是否存在。' }
          ],
          summary: '氧氣使火柴更旺；二氧化碳使澄清石灰水變混濁；氫氣點燃有爆鳴聲；水使白色無水硫酸銅變藍、藍色氯化亞鈷變粉紅。'
        },
        {
          type: 'classification',
          title: '試紙與指示劑變色總整理',
          description: '跨章節大考驗！判斷下列試紙或指示劑在指定條件下會呈現哪一種顏色。',
          zones: [
            { id: 'red', title: '呈紅色／粉紅色系', icon: '🔴' },
            { id: 'blue', title: '呈藍色／紫藍色系', icon: '🔵' },
            { id: 'neutral', title: '呈無色／綠色系', icon: '⚪' }
          ],
          items: [
            { text: '石蕊試紙遇到酸性水溶液', zone: 'red', explain: '石蕊指示劑「酸紅鹼藍」，在酸性溶液中呈紅色。' },
            { text: '酚酞指示劑遇到鹼性水溶液', zone: 'red', explain: '酚酞指示劑「酸無鹼紅」，在鹼性溶液中呈紅色（或淡紅色）。' },
            { text: '乾燥氯化亞鈷試紙碰到水', zone: 'red', explain: '氯化亞鈷試紙「乾藍溼粉紅」，遇到水會變成粉紅色。' },
            { text: '廣用試紙遇到強酸性水溶液', zone: 'red', explain: '廣用試紙在酸性中呈紅、橙、黃色，強酸時呈現紅色。' },
            { text: '石蕊試紙遇到鹼性水溶液', zone: 'blue', explain: '石蕊試紙在鹼性溶液中呈藍色。' },
            { text: '白色無水硫酸銅粉末滴到水', zone: 'blue', explain: '白色無水硫酸銅遇水會生成藍色的含水硫酸銅。' },
            { text: '廣用試紙遇到鹼性水溶液', zone: 'blue', explain: '廣用試紙在鹼性溶液中呈現藍、靛、紫色。' },
            { text: '將粉紅色氯化亞鈷試紙烘乾', zone: 'blue', explain: '含水的粉紅色氯化亞鈷試紙加熱烘乾失去水分後，會變回藍色。' },
            { text: '酚酞指示劑遇到酸性或中性液', zone: 'neutral', explain: '酚酞指示劑在酸性與中性水溶液中皆呈現無色。' },
            { text: '廣用試紙遇到中性的蒸餾水', zone: 'neutral', explain: '廣用試紙在 pH＝7 的中性溶液中呈現綠色。' }
          ],
          summary: '石蕊「酸紅鹼藍」；酚酞「酸中無色、鹼紅」；廣用試紙「酸紅橙黃、中綠、鹼藍靛紫」；氯化亞鈷「乾藍溼粉紅」；硫酸銅「乾白溼藍」。'
        }
      ]
    },
    {
      id: 'pc19-2',
      title: '圖表 XY 軸落點判讀',
      levels: [
        {
          type: 'classification',
          title: 'M-V 圖座標點與水中沉浮',
          description: '在「橫軸 X 為體積 V(cm³)、縱軸 Y 為質量 M(g)」的座標圖上，根據各點的座標 (V, M) 算出密度，判斷放入水（密度 1 g/cm³）中的情形。',
          zones: [
            { id: 'sink', title: '沉入水底（D＞1）', icon: '🪨' },
            { id: 'water', title: '密度等於水（D＝1）', icon: '💧' },
            { id: 'float', title: '浮於水面（D＜1）', icon: '🚤' }
          ],
          items: [
            { text: '座標 (2, 6) 的實心物體', zone: 'sink', explain: '橫軸 V＝2 cm³、縱軸 M＝6 g，密度 D＝6÷2＝3 g/cm³＞1，在水中會下沉。' },
            { text: '座標 (4, 10) 的實心物體', zone: 'sink', explain: '橫軸 V＝4 cm³、縱軸 M＝10 g，密度 D＝10÷4＝2.5 g/cm³＞1，為沉體。' },
            { text: 'V＝5、M＝15 的座標點', zone: 'sink', explain: '密度 D＝M÷V＝15÷5＝3 g/cm³＞1，放入水中會沉入水底。' },
            { text: '座標 (3, 3) 的液體樣本', zone: 'water', explain: '橫軸 V＝3 cm³、縱軸 M＝3 g，密度 D＝3÷3＝1 g/cm³，與水密度相同。' },
            { text: '座標(10, 10)的液體樣本', zone: 'water', explain: '橫軸 V＝10 cm³、縱軸 M＝10 g，密度 D＝10÷10＝1 g/cm³。' },
            { text: 'V＝8、M＝8 的座標點', zone: 'water', explain: '密度 D＝8÷8＝1 g/cm³，落在水的 M-V 直線上。' },
            { text: '座標 (5, 3) 的實心物體', zone: 'float', explain: '橫軸 V＝5 cm³、縱軸 M＝3 g，密度 D＝3÷5＝0.6 g/cm³＜1，在水中為浮體。' },
            { text: '座標 (10, 8) 的實心物體', zone: 'float', explain: '橫軸 V＝10 cm³、縱軸 M＝8 g，密度 D＝8÷10＝0.8 g/cm³＜1，會浮於水面。' },
            { text: 'V＝8、M＝4 的座標點', zone: 'float', explain: '密度 D＝M÷V＝4÷8＝0.5 g/cm³＜1，放入水中會浮於水面。' }
          ],
          summary: '看座標點先確認橫軸（X）與縱軸（Y）代表的物理量！當橫軸為 V、縱軸為 M 時，D ＝ Y ÷ X ＝ M ÷ V。'
        },
        {
          type: 'order',
          title: 'V-I 圖座標點電阻由小到大',
          description: '在「橫軸 X 為電流 I(A)、縱軸 Y 為電壓 V(V)」的座標圖上，有五個電阻器的測量點 (I, V)，請依「電阻 R 由小到大」排列。',
          items: [
            { text: '甲點：座標 (4 A, 2 V)', explain: 'I＝4 A、V＝2 V，由歐姆定律 R ＝ V÷I ＝ 2÷4 ＝ 0.5 Ω，電阻最小。' },
            { text: '乙點：座標 (3 A, 3 V)', explain: 'I＝3 A、V＝3 V，電阻 R ＝ V÷I ＝ 3÷3 ＝ 1 Ω。' },
            { text: '丙點：座標 (2 A, 4 V)', explain: 'I＝2 A、V＝4 V，電阻 R ＝ V÷I ＝ 4÷2 ＝ 2 Ω。' },
            { text: '丁點：座標 (2 A, 8 V)', explain: 'I＝2 A、V＝8 V，電阻 R ＝ V÷I ＝ 8÷2 ＝ 4 Ω。' },
            { text: '戊點：座標 (1 A, 6 V)', explain: 'I＝1 A、V＝6 V，電阻 R ＝ V÷I ＝ 6÷1 ＝ 6 Ω，電阻最大。' }
          ],
          summary: '在縱軸 V、橫軸 I 的關係圖上，由座標點 (I, V) 計算電阻 R ＝ V ÷ I（縱軸數值 ÷ 橫軸數值）。'
        },
        {
          type: 'classification',
          title: '座標圖落點偏向哪一軸？',
          description: '在常見的關係圖中，判斷下列物理量特性會使實驗數據點「越靠近縱軸（Y軸）」還是「越靠近橫軸（X軸）」。',
          zones: [
            { id: 'nearY', title: '落點越靠近縱軸（Y軸）', icon: '⬆️' },
            { id: 'nearX', title: '落點越靠近橫軸（X軸）', icon: '➡️' }
          ],
          items: [
            { text: 'M(縱)－V(橫)圖：密度D越大', zone: 'nearY', explain: '相同體積 V 下質量 M 越大，密度 D＝M/V 越大，落點越偏向縱軸 M。' },
            { text: 'x(縱)－t(橫)圖：速率v越快', zone: 'nearY', explain: '相同時間 t 內移動距離 x 越大，速率 v 越快，落點越偏向縱軸 x。' },
            { text: 'V(縱)－I(橫)圖：電阻R越大', zone: 'nearY', explain: '相同電流 I 下需要越大電壓 V，代表電阻 R＝V/I 越大，落點越靠近縱軸 V。' },
            { text: 'E(縱)-t(橫)圖：電功率越大', zone: 'nearY', explain: '相同時間 t 內消耗電能 E 越多，代表電功率 P＝E/t 越大，落點越靠近縱軸 E。' },
            { text: 'T(縱)-t(橫)加熱：比熱越小', zone: 'nearY', explain: '同質量加熱相同時間 t（吸熱相同），溫度 T 上升越多（越近縱軸），代表比熱 S 越小、越易升溫！' },
            { text: 'M(縱)－V(橫)圖：密度D越小', zone: 'nearX', explain: '體積 V 很大但質量 M 很小，密度 D 越小，落點越偏向橫軸 V。' },
            { text: 'x(縱)－t(橫)圖：速率v越慢', zone: 'nearX', explain: '經過很長時間 t 但距離 x 很小，速率 v 越慢，落點越偏向橫軸 t。' },
            { text: 'V(縱)－I(橫)圖：電阻R越小', zone: 'nearX', explain: '很小的電壓 V 就能產生很大的電流 I，代表電阻 R 越小，落點越靠近橫軸 I。' },
            { text: 'E(縱)-t(橫)圖：電功率越小', zone: 'nearX', explain: '使用很長時間 t 但消耗電能 E 很少，代表電功率 P 越小，落點越靠近橫軸 t。' },
            { text: 'T(縱)-t(橫)加熱：比熱越大', zone: 'nearX', explain: '同質量加熱很長時間 t 但溫度 T 上升很少（越近橫軸），代表比熱 S 越大、越難升溫！' }
          ],
          summary: '靠近縱軸代表「縱軸量÷橫軸量」的比值越大（D 越大、v 越快、R 越大、P 越大）；唯獨同質量加熱 T-t 圖越近縱軸代表升溫快、「比熱 S 越小」！'
        }
      ]
    },
    {
      id: 'pc19-3',
      title: '關係圖斜率與電能電功率',
      levels: [
        {
          type: 'classification',
          title: '斜率意義（一）：運動、密度與比熱',
          description: '將下列關於「斜率（傾斜程度）」與圖形特性的描述，拖拉到對應的關係圖。',
          zones: [
            { id: 'mv', title: 'M(縱)-V(橫)圖的斜直線', icon: '⚖️' },
            { id: 'xt', title: 'x(縱)-t(橫)圖的斜直線', icon: '🏃' },
            { id: 'vt', title: 'v(縱)-t(橫)圖的斜直線', icon: '🚀' },
            { id: 'tt', title: '同質量T(縱)-t(橫)加熱圖', icon: '🔥' }
          ],
          items: [
            { text: '斜率代表物質的「密度D」', zone: 'mv', explain: 'D ＝ M ÷ V，M-V 圖過原點斜直線的斜率即為密度 D。' },
            { text: '同一直線上的點屬於同種物質', zone: 'mv', explain: '同一斜直線代表質量與體積比值（密度）固定，為同種均勻物質。' },
            { text: '斜率代表物體的「運動速度v」', zone: 'xt', explain: 'v ＝ Δx ÷ Δt，位置－時間圖的斜率代表速度 v。' },
            { text: '過原點斜直線代表等速度運動', zone: 'xt', explain: 'x-t 圖為斜直線時，單位時間位移相同，代表等速度運動。' },
            { text: '斜率代表物體的「加速度a」', zone: 'vt', explain: 'a ＝ Δv ÷ Δt，速度－時間圖的斜率代表加速度 a。' },
            { text: '斜直線代表做等加速度運動', zone: 'vt', explain: 'v-t 圖為斜直線時，每秒速度變化量固定，代表等加速度運動。' },
            { text: '線下面積代表物體的位移Δx', zone: 'vt', explain: 'v-t 圖中圖線與時間軸圍成的面積（v×t）等於物體的位移。' },
            { text: '直線越陡，代表升溫速率越快', zone: 'tt', explain: 'T-t 圖越陡，表示加熱相同時間溫度上升越多。' },
            { text: '直線越陡，代表物質「比熱越小」', zone: 'tt', explain: '由 H＝M×S×ΔT，同質量吸同熱量時，ΔT 越大（越陡）代表比熱 S 越小！' },
            { text: '直線越平緩，代表物質比熱越大', zone: 'tt', explain: '同質量加熱時 T-t 圖越平緩，代表溫度越難上升，比熱 S 越大。' }
          ],
          summary: 'M-V 圖斜率為密度 D；x-t 圖斜率為速度 v；v-t 圖斜率為加速度 a（面積為位移）；同質量加熱 T-t 圖越陡代表比熱 S 越小。'
        },
        {
          type: 'classification',
          title: '斜率意義（二）：電能、電功率、電阻與彈力',
          description: '將下列關於電能、電功率、歐姆定律與虎克定律的斜率意義，拖拉到對應的關係圖。',
          zones: [
            { id: 'et', title: '電能E(縱)－時間t(橫)圖', icon: '⚡' },
            { id: 'vi', title: '電壓V(縱)－電流I(橫)圖', icon: '🔌' },
            { id: 'fx', title: '外力F(縱)－伸長量ΔX(橫)圖', icon: '📏' }
          ],
          items: [
            { text: '斜率代表電器的「電功率P」', zone: 'et', explain: '由 P ＝ E ÷ t，電能－時間關係圖的斜率就是電功率 P。' },
            { text: '直線越陡，代表每秒消耗電能越多', zone: 'et', explain: 'E-t 圖越陡，代表單位時間內消耗的電能 E 越多。' },
            { text: '直線越陡，代表電功率（W）越大', zone: 'et', explain: 'E-t 圖斜率越大，代表電器的耗電功率（瓦特數）越大。' },
            { text: 'P＝E÷t，固定功率為過原點斜線', zone: 'et', explain: '電器以固定功率 P 運作時，消耗電能 E 與使用時間 t 成正比，圖形為過原點斜直線。' },
            { text: '斜率代表導體的「電阻R」', zone: 'vi', explain: '由 R ＝ V ÷ I，縱軸 V、橫軸 I 的斜率即為電阻 R。' },
            { text: '過原點斜直線代表符合歐姆定律', zone: 'vi', explain: '定溫下金屬導體的 V 與 I 成正比，V-I 圖為過原點的斜直線。' },
            { text: '直線越陡，代表電阻（Ω）越大', zone: 'vi', explain: '在縱軸 V、橫軸 I 的圖中，直線越陡（越近 V 軸）代表電阻 R 越大。' },
            { text: '過原點斜直線代表符合虎克定律', zone: 'fx', explain: '彈簧所受外力 F 與伸長量 ΔX 成正比，圖形為過原點斜直線。' },
            { text: '直線段代表在彈簧的彈性限度內', zone: 'fx', explain: '在彈性限度內 F 與 ΔX 維持直線正比關係；超過彈性限度則不再是直線。' },
            { text: '直線越陡，代表彈簧越難被拉長', zone: 'fx', explain: 'F-ΔX 圖越陡，代表伸長 1 cm 所需的外力 F 越大，彈簧越硬。' }
          ],
          summary: 'E-t 圖斜率為「電功率 P」（越陡功率越大）；V-I 圖斜率為「電阻 R」；F-ΔX 圖斜率代表「彈簧每單位伸長量所需外力」。'
        },
        {
          type: 'classification',
          title: '關係圖中的「水平直線」代表什麼？',
          description: '當關係圖出現「平行於時間軸的水平直線」時，在不同圖表中分別代表什麼物理狀態？',
          zones: [
            { id: 'xt', title: 'x-t圖的水平線', icon: '🛑' },
            { id: 'vt', title: 'v-t圖的水平線（v≠0）', icon: '🚄' },
            { id: 'tt', title: '加熱T-t圖的水平線', icon: '🧊' },
            { id: 'pt', title: '電功率P-t圖的水平線', icon: '⚡' }
          ],
          items: [
            { text: '位置不隨時間改變，物體靜止', zone: 'xt', explain: 'x-t 圖呈水平線代表位置 x 固定不變，物體處於靜止狀態。' },
            { text: '運動速度v＝0', zone: 'xt', explain: '物體靜止不動，因此速度 v 為 0。' },
            { text: '速度大小方向不變，等速度運動', zone: 'vt', explain: 'v-t 圖呈水平線（v≠0）代表速度維持定值，物體做等速度運動。' },
            { text: '加速度a＝0，所受合力為零', zone: 'vt', explain: '等速度運動時速度無變化，加速度 a＝0，所受合力為 0。' },
            { text: '物質正在發生狀態改變（相變）', zone: 'tt', explain: '純物質加熱時出現溫度不變的水平段，代表正在發生狀態改變。' },
            { text: '固液共存（熔化）或沸騰汽化中', zone: 'tt', explain: '水平段為固體熔化成液體（固液共存）或液體沸騰汽化（液氣共存）的過程。' },
            { text: '持續吸熱但溫度維持在熔沸點', zone: 'tt', explain: '加熱時間持續增加代表仍有吸熱，但熱量用於改變狀態，溫度維持定值。' },
            { text: '電器以固定電功率持續運作中', zone: 'pt', explain: 'P-t 圖呈水平線代表電器的耗電功率 P 不隨時間改變，穩定運作。' },
            { text: '每秒鐘消耗的電能（J）維持定值', zone: 'pt', explain: '電功率 P 固定，表示每秒消耗相同的焦耳數。' },
            { text: '水平線高度×時間＝消耗總電能E', zone: 'pt', explain: '由 E ＝ P × t，P-t 圖水平線下的矩形面積就是該段時間消耗的總電能 E。' }
          ],
          summary: '水平線意義：x-t 圖為「靜止」；v-t 圖為「等速度」；加熱 T-t 圖為「狀態改變（熔化／沸騰）」；P-t 圖為「定功率運作（面積＝總電能 E）」。'
        }
      ]
    },
    {
      id: 'pc19-4',
      title: '方程式中的正比與反比',
      levels: [
        {
          type: 'classification',
          title: '力學與運動的正比 vs 反比',
          description: '在冒號前的條件固定不變時，判斷後面兩個物理量是「成正比（比值固定）」還是「成反比（乘積固定）」。',
          zones: [
            { id: 'direct', title: '兩物理量成正比', icon: '📈' },
            { id: 'inverse', title: '兩物理量成反比', icon: '📉' }
          ],
          items: [
            { text: '同種物質：質量M與體積V', zone: 'direct', explain: '同種物質密度 D 固定，由 D ＝ M ÷ V 可知 M 與 V 比值固定，成正比。' },
            { text: '彈性限度內：外力F與伸長量ΔX', zone: 'direct', explain: '虎克定律 F ÷ ΔX ＝ 定值，外力與彈簧伸長量成正比。' },
            { text: '接觸面相同：最大靜摩擦與正向力', zone: 'direct', explain: '接觸面性質固定時，最大靜摩擦力與垂直作用力（正向力）成正比。' },
            { text: '質量固定時：合力F與加速度a', zone: 'direct', explain: '由 F ＝ m × a，當質量 m 固定時，F ÷ a ＝ m，合力與加速度成正比。' },
            { text: '同一液體中：液壓P與深度h', zone: 'direct', explain: '由 P ＝ h × d，同一液體密度 d 固定時，液壓 P 與深度 h 成正比。' },
            { text: '質量固定時：密度D與體積V', zone: 'inverse', explain: '由 M ＝ D × V，當質量 M 固定時，密度 D 與體積 V 乘積固定，成反比。' },
            { text: '距離固定時：速率v與運動時間t', zone: 'inverse', explain: '路程 d ＝ v × t 固定時，速率越快所需時間越短，v 與 t 成反比。' },
            { text: '合力固定時：質量m與加速度a', zone: 'inverse', explain: '由 F ＝ m × a，當合力 F 固定時，質量越大加速度越小，m 與 a 成反比。' },
            { text: '正向力固定：壓力P與受力面積A', zone: 'inverse', explain: '由 F ＝ P × A，當正向力 F 固定時，受力面積越大壓力越小，P 與 A 成反比。' },
            { text: '槓桿平衡時：施力F與施力臂d', zone: 'inverse', explain: '抗力矩固定時，施力 × 施力臂 ＝ 定值，施力臂越長越省力，兩者成反比。' }
          ],
          summary: '移項後若為「甲 ÷ 乙 ＝ 定值」則甲、乙成正比；若為「甲 × 乙 ＝ 定值」則甲、乙成反比。'
        },
        {
          type: 'classification',
          title: '波動、熱學與濃度的正比 vs 反比',
          description: '根據波速公式（v＝f×λ）、熱量公式（H＝M×S×ΔT）與莫耳濃度公式（M＝mol÷L），判斷正反比關係。',
          zones: [
            { id: 'direct', title: '兩物理量成正比', icon: '📈' },
            { id: 'inverse', title: '兩物理量成反比', icon: '📉' }
          ],
          items: [
            { text: '波速固定時：波長λ與週期T', zone: 'direct', explain: '由 v ＝ λ ÷ T，同一介質波速 v 固定時，波長 λ 與週期 T 成正比。' },
            { text: '同物質同質量：吸熱H與溫差ΔT', zone: 'direct', explain: '由 H ＝ M × S × ΔT，當 M、S 固定時，吸收熱量 H 與上升溫差 ΔT 成正比。' },
            { text: '同物質同溫差：吸熱H與質量M', zone: 'direct', explain: '當 S、ΔT 固定時，要升高相同溫度，質量 M 越大所需熱量 H 越多，成正比。' },
            { text: '溶液體積固定：濃度M與莫耳數', zone: 'direct', explain: '由莫耳濃度 M ＝ mol ÷ L，溶液體積 L 固定時，溶質莫耳數越多濃度越大，成正比。' },
            { text: '莫耳數與粒子個數（N）', zone: 'direct', explain: '1 莫耳固定為 6×10²³ 個粒子，因此莫耳數與粒子個數成正比。' },
            { text: '同介質波速固定：頻率f與波長λ', zone: 'inverse', explain: '由 v ＝ f × λ，同一介質中波速 v 固定，頻率越高則波長越短，f 與 λ 成反比。' },
            { text: '週期波中：頻率f與週期T', zone: 'inverse', explain: '頻率與週期互為倒數（f × T ＝ 1），兩者恆成反比。' },
            { text: '同質量吸同熱：比熱S與溫差ΔT', zone: 'inverse', explain: '當 H 與 M 固定時，S × ΔT ＝ 定值，比熱越大則溫度變化 ΔT 越小，成反比。' },
            { text: '吸同熱同溫差：質量M與比熱S', zone: 'inverse', explain: '當 H 與 ΔT 固定時，M × S ＝ 定值，質量與比熱成反比。' },
            { text: '溶質莫耳數固定：濃度M與體積L', zone: 'inverse', explain: '加水稀釋時溶質莫耳數（mol ＝ M × L）固定，溶液體積 L 越大則濃度 M 越小，成反比。' }
          ],
          summary: '同介質中頻率 f 與波長 λ 成反比；同質量吸收同熱量時，比熱 S 與溫度變化 ΔT 成反比。'
        },
        {
          type: 'classification',
          title: '電學、電功率與磁學的正比 vs 反比',
          description: '根據歐姆定律（V＝I×R）、電能（E＝V×Q）、電功率（P＝E÷t）與電磁學規律，判斷正反比關係。',
          zones: [
            { id: 'direct', title: '兩物理量成正比', icon: '📈' },
            { id: 'inverse', title: '兩物理量成反比', icon: '📉' }
          ],
          items: [
            { text: '電阻固定時：電壓V與電流I', zone: 'direct', explain: '由 V ＝ I × R，電阻 R 固定（如同一電阻器）時，V ÷ I ＝ R，電壓與電流成正比。' },
            { text: '電流固定時：電壓V與電阻R', zone: 'direct', explain: '串聯電路中電流 I 相同，由 V ＝ I × R 可知電阻越大分配到的電壓越大，成正比。' },
            { text: '電壓固定時：電能E與電量Q', zone: 'direct', explain: '由 E ＝ V × Q，電源電壓 V 固定時，通過電量 Q 越多獲得的電能 E 越多，成正比。' },
            { text: '功率固定時：消耗電能E與時間t', zone: 'direct', explain: '由 E ＝ P × t，同一電器電功率 P 固定時，使用時間 t 越長消耗電能 E 越多，成正比。' },
            { text: '距直導線同距：磁場B與電流I', zone: 'direct', explain: '安培定律指出，離長直導線距離固定時，磁場強度與電流大小成正比。' },
            { text: '電壓固定時：電流I與電阻R', zone: 'inverse', explain: '並聯電路中電壓 V 相同，由 V ＝ I × R 可知電阻越大流過的電流越小，I 與 R 成反比。' },
            { text: '電能固定時：電功率P與時間t', zone: 'inverse', explain: '由 E ＝ P × t，消耗相同電能 E 時，電功率 P 越大的電器可使用時間 t 越短，成反比。' },
            { text: '電能固定時：電壓V與電量Q', zone: 'inverse', explain: '由 E ＝ V × Q，當電能 E 固定時，電壓 V 與電量 Q 乘積固定，成反比。' },
            { text: '輸電功率固定：電壓V與輸送電流', zone: 'inverse', explain: '發電廠供電功率固定時，升高電壓 V 可使輸送電流 I 成反比降低，以減少熱耗損。' },
            { text: '直導線電流固定：磁場B與距離r', zone: 'inverse', explain: '長直導線電流固定時，離導線距離越遠，磁場強度越弱，兩者成反比。' }
          ],
          summary: '串聯（I 固定）V 與 R 成正比；並聯（V 固定）I 與 R 成反比；長直導線磁場與電流成正比、與距離成反比。'
        }
      ]
    },
    {
      id: 'pc19-5',
      title: '右手定則與開掌定則',
      levels: [
        {
          type: 'classification',
          title: '三大定則：手指與掌心代表什麼？',
          description: '比較「直導線安培右手定則」、「螺線管右手定則」與「右手開掌定則」中，大拇指、四指與掌心各自代表的物理量。',
          zones: [
            { id: 'wire', title: '直導線安培右手定則', icon: '👍' },
            { id: 'coil', title: '螺線管右手定則', icon: '🌀' },
            { id: 'palm', title: '右手開掌定則', icon: '✋' }
          ],
          items: [
            { text: '大拇指指向直導線電流方向', zone: 'wire', explain: '長直導線的電流是直線，故以右手大拇指指向直導線的電流方向。' },
            { text: '彎曲四指代表同心圓磁場方向', zone: 'wire', explain: '彎曲的四指環繞長直導線，代表周圍同心圓磁力線（磁場）的方向。' },
            { text: '無固定N、S極，磁力線為圓形', zone: 'wire', explain: '長直導線建立的是同心圓磁場，沒有像條形磁鐵那樣的 N、S 兩極。' },
            { text: '彎曲四指指向線圈的電流方向', zone: 'coil', explain: '螺線管中的電流是沿著線圈環繞，故以彎曲四指代表線圈上的電流方向。' },
            { text: '大拇指指向螺線管N極方向', zone: 'coil', explain: '右手握住螺線管、四指順著電流彎曲時，伸出的大拇指即指向螺線管的 N 極。' },
            { text: '大拇指代表螺線管內部磁場方向', zone: 'coil', explain: '螺線管內部磁力線由 S 極指向 N 極，即大拇指所指的方向。' },
            { text: '大拇指指電流、伸直四指指磁場', zone: 'palm', explain: '右手張開平伸，大拇指指向電流（I），併攏伸直的四指指向外加磁場（B）。' },
            { text: '掌心推出方向為導線受磁力方向', zone: 'palm', explain: '右手掌心朝外推出的垂直方向，即為通電導線所受磁力（F）的方向。' },
            { text: '電流與磁場與受力三者互相垂直', zone: 'palm', explain: '當電流與外加磁場垂直時受力最大，且受力方向同時垂直於電流與磁場。' },
            { text: '判斷通電導線在外加磁場的受力', zone: 'palm', explain: '右手開掌定則專門用來判斷載流導線（或運動電荷）在外加磁場中的受力方向。' }
          ],
          summary: '直線的用大拇指、轉圈的用彎曲四指（直導線：拇指電流、四指磁場；螺線管：四指電流、拇指 N 極）；有外加磁場求受力用「右手開掌定則」（掌心為受力）。'
        },
        {
          type: 'classification',
          title: '這個情境該用哪一個定則？',
          description: '遇到下列實驗或裝置時，應該使用哪一個定則來判斷方向？',
          zones: [
            { id: 'wire', title: '直導線安培右手定則', icon: '👍' },
            { id: 'coil', title: '螺線管右手定則', icon: '🌀' },
            { id: 'palm', title: '右手開掌定則', icon: '✋' }
          ],
          items: [
            { text: '判斷南北向直銅線下方羅盤偏轉', zone: 'wire', explain: '長直銅線通電使上方或下方羅盤偏轉，使用直導線安培右手定則。' },
            { text: '垂直穿過紙面的直導線周圍磁場', zone: 'wire', explain: '判斷直導線周圍鐵粉同心圓的順／逆時鐘磁場方向，使用直導線安培右手定則。' },
            { text: '高壓電塔長直輸電線周圍的磁場', zone: 'wire', explain: '長直輸電線可視為通電長直導線，用直導線右手定則判斷周圍磁場。' },
            { text: '判斷通電螺線管哪一端是N極', zone: 'coil', explain: '多重螺旋線圈通電後兩端的 N、S 極性，使用螺線管右手定則。' },
            { text: '判斷電磁鐵吸引或排斥旁邊磁針', zone: 'coil', explain: '先用螺線管右手定則找出電磁鐵的 N、S 極，即可判斷對磁針的吸斥。' },
            { text: '圓環形線圈通電後的中心軸磁場', zone: 'coil', explain: '圓環狀導線電流是環繞的，以四指順著圓環電流，大拇指即為中心軸磁場方向。' },
            { text: 'U形磁鐵間通電短銅線滾動方向', zone: 'palm', explain: '通電短銅線置於 U 形磁鐵的磁場中受磁力移動，使用右手開掌定則。' },
            { text: '矩形線圈直流馬達左右兩邊受力', zone: 'palm', explain: '矩形線圈馬達左右兩段導線在磁場中分別受向上與向下的磁力轉動，用右手開掌定則。' },
            { text: '高速電子束進入磁場的偏移方向', zone: 'palm', explain: '電子帶負電，其運動反方向即為電流方向，再用右手開掌定則判斷受磁力偏移方向。' },
            { text: '單極馬達中通電銅線的旋轉方向', zone: 'palm', explain: '單極馬達的銅線流過電流且處於下方強力磁鐵的磁場中，受磁力旋轉用右手開掌定則。' }
          ],
          summary: '只有一條直導線產生磁場用「直導線右手定則」；繞成線圈／電磁鐵找 N 極用「螺線管右手定則」；同時有電流又有外加磁鐵求受力移動用「右手開掌定則」。'
        },
        {
          type: 'classification',
          title: '右手定則與開掌定則方向實戰',
          description: '請伸出你的右手實際比比看！將下列情境所產生的「磁場方向」或「導線受力方向」拖到正確方位。',
          zones: [
            { id: 'east', title: '向東（或向右）', icon: '➡️' },
            { id: 'west', title: '向西（或向左）', icon: '⬅️' },
            { id: 'up', title: '向上（或順時鐘）', icon: '⬆️' },
            { id: 'down', title: '向下（或逆時鐘）', icon: '⬇️' }
          ],
          items: [
            { text: '直導線電流向北，導線上方磁場', zone: 'east', explain: '右手大拇指向北（前方），在導線「上方」彎曲的四指指向東方（右方）。' },
            { text: '直導線電流向南，導線下方磁場', zone: 'east', explain: '右手大拇指向南，在導線「下方」彎曲的四指指向東方。' },
            { text: '電流向下、磁場向北，導線受力', zone: 'east', explain: '右手開掌：大拇指朝下、四指朝北（前方），掌心朝向東方（右方）推出。' },
            { text: '直導線電流向北，導線下方磁場', zone: 'west', explain: '右手大拇指向北，繞到導線「下方」時四指指向西方（左方），故磁針 N 極向西偏。' },
            { text: '直導線電流向南，導線上方磁場', zone: 'west', explain: '右手大拇指向南，在導線「上方」的四指指向西方。' },
            { text: '電流向上、磁場向北，導線受力', zone: 'west', explain: '右手開掌：大拇指朝上、四指朝北（前方），掌心朝向西方（左方）推出。' },
            { text: '直導線電流由上往下，俯視磁場', zone: 'up', explain: '大拇指朝下，由上往下俯視時，彎曲四指呈「順時鐘」方向。' },
            { text: '電流向東、磁場向北，導線受力', zone: 'up', explain: '右手開掌：大拇指向東（右）、四指向北（前），掌心朝「上」推出。' },
            { text: '直導線電流由下往上，俯視磁場', zone: 'down', explain: '大拇指朝上，由上往下俯視時，彎曲四指呈「逆時鐘」方向。' },
            { text: '電流向西、磁場向北，導線受力', zone: 'down', explain: '右手開掌：大拇指向西（左）、四指向北（前），掌心朝「下」推出。' }
          ],
          summary: '直導線上下方磁場方向必相反（電流向北時：上東下西）；開掌定則記得用「右手」，電流或磁場任一反向，掌心受力方向就反向。'
        }
      ]
    }
  ]
});
