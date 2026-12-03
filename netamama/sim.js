const simTopics = ['基数変換','論理回路','状態遷移','稼働率','ネットワーク','木構造・探索'];
const drills = (() => {
  const sets = [];
  function q(t,title,prompt,options,stepA,stepB,why) {
    // Write the target first, then rotate each list once when building the bank.
    const serial = sets.length + 1;
    function spin(choices, n) {
      const offset = n % choices.length;
      return {choices: choices.slice(offset).concat(choices.slice(0,offset)), answer: (choices.length-offset)%choices.length};
    }
    const steps = [stepA,stepB].map(([prompt,choices,why],i)=>({prompt,...spin(choices, serial+i),why}));
    sets.push({id:'sim-'+serial,topic:simTopics[t],title,prompt,...spin(options,serial),steps,why,
      kind:'AI生成類題',year:'該当なし（独自作成）',no:'独自 '+serial,url:'https://www.ipa.go.jp/shiken/syllabus/gaiyou.html',keyUrl:'',sourceNote:'IPAシラバスは学習範囲の参考資料です。問題・選択肢・解説は独自作成です。'});
  }
  const s = (prompt, choices, why) => [prompt,choices.split('|'),why];
  q(0,'ビットの重み','2進数 10110 を10進数にするといくつ？',['22','18','24','26'],
    s('右端から各桁の重みを並べると？','1, 2, 4, 8, 16|1, 2, 3, 4, 5|2, 4, 6, 8, 10','2進数は左に1桁進むたびに重みが2倍になる。'),
    s('1が立っている桁を式にすると？','16＋4＋2|16＋8＋2|8＋4＋1','左から 16,8,4,2,1 を対応させ、0の桁を外す。'),'16＋4＋2＝22。右端が0なので、結果は偶数になる。');
  q(0,'16進数を読む','16進数 3A を10進数で表すと？',['58','40','48','60'],
    s('16進数の A が表す数は？','10|11|16','0〜9の次に A〜F を使い、10〜15を表す。'),
    s('左の3は10進数のいくつ分？','48|30|3','右から2桁目の重みは16。3×16＝48。'),'3×16＋10＝58。');
  q(0,'小数点の右側','2進数 0.101 を10進数で表すと？',['0.625','0.75','0.375','0.875'],
    s('小数点のすぐ右の桁の重みは？','1/2|1/10|2','小数点から右に進むたび重みが半分になる。'),
    s('小数点の右から3番目の重みは？','1/8|1/6|1/4','1/2、1/4、1/8の順。中央の0は加算しない。'),'1/2＋1/8＝5/8＝0.625。');
  q(0,'負の数を作る','8ビットの2の補数表現で、−6 はどれ？',['11111010','11111001','10000110','00000110'],
    s('＋6のビット列は？','00000110|00000101|00001001','6＝4＋2なので、重み4と2の桁を1にする。'),
    s('全ビットを反転した直後の値は？','11111001|11111010|11110110','00000110 の各桁の0と1を入れ替える。'),'反転した11111001に1を足すと11111010。元の6と足すと下位8ビットが0になる。');
  q(0,'あふれる左シフト','8ビットの 10110010 を論理左シフトで2桁ずらす。8ビットに残る値は？',['11001000','10110000','00101100','11001011'],
    s('左シフトで新しく空くのはどっち？','右端|左端|両端','各ビットを左へ移すので右端に空きができる。'),
    s('1桁だけ左シフトした値は？','01100100|11011001|01011001','左端の1は落ち、右端に0が入る。'),'01100100 をもう1回左へずらすと11001000。');
  q(1,'NANDの出力','入力 A＝1、B＝0 のとき、A NAND B の出力は？',['1','0'],
    s('NANDの中で先に求める演算は？','AND|OR|XOR','NANDはANDの出力を反転した演算。'),
    s('この2入力のANDは？','0|1','両方が1のときだけANDは1。'),'ANDの0を反転して1。');
  q(1,'XORを使い分ける','A XOR B が1になる入力の組を全て含むものは？',['(0,1) と (1,0)','(1,1) のみ','(0,0) と (1,1)','(0,1), (1,0), (1,1)'],
    s('入力が両方とも1ならXORは？','0|1','排他的論理和は入力が異なるときに1。'),
    s('入力が両方とも0ならXORは？','0|1','二つの入力は同じ値なので0。'),'2入力のうち、片方だけが1という組は(0,1)と(1,0)。');
  q(1,'否定を移す','NOT (A OR B) と、すべての入力で出力が一致する式は？',['(NOT A) AND (NOT B)','(NOT A) OR (NOT B)','A AND B','A XOR B'],
    s('元の式が1になるのは、かっこ内がいくつのとき？','0|1','最後にNOTを取るので、中が0のとき出力は1。'),
    s('A OR B が0になる条件は？','AもBも0|AかBの片方が0|AもBも1','ORはどちらか一方でも1なら1。'),'AとBがともに0ならNOT A、NOT Bがともに1。そのANDが元の式と一致する。');
  q(1,'マスクで下位を残す','ビット単位の 10110101 AND 00001111 の結果は？',['00000101','10110000','00001111','10111010'],
    s('任意のビット x と0とのANDは？','常に0|常に1|xと同じ','ANDは片方が0なら出力は0。'),
    s('x と1とのANDは？','xと同じ|xの反転|常に1','もう片方が1のときはxが結果を決める。'),'上位4ビットを消し、下位4ビット0101だけを残す。');
  q(1,'半加算器','1ビットの1と1を加算する。上位から「繰上がり・和」の順に並べた2ビットは？',['10','11','01','00'],
    s('和の下位1ビットを求めるのは？','XOR|OR|AND','1＋1では下位は0、片方だけ1なら下位は1。この真理値表はXOR。'),
    s('繰上がりが1になるのは？','入力が両方1|入力が異なる|入力が両方0','1ビット同士の加算で2に達するのは1＋1のとき。'),'1＋1＝2。2進数で2は10。');
  q(2,'1の個数の偶奇','初期状態は偶。1を読むと偶と奇が入れ替わり、0なら維持する。10101 を読んだ後の状態は？',['奇','偶'],
    s('10 を読んだ時点では？','奇|偶','最初の1で奇へ移り、0で奇に留まる。'),
    s('1010 まで読むと？','偶|奇','2個目の1で偶へ戻り、次の0では変わらない。'),'最後の1で偶から奇に移る。全体で1が3個という数え方でも確かめられる。');
  q(2,'移動の回数','ランプが消灯から始まり、押すたびに点灯と消灯が交代する。7回押した直後は？',['点灯','消灯'],
    s('最初の状態に戻る最小の正の回数は？','2回|1回|3回','1回目で点灯、2回目で消灯。'),
    s('7回から完全な周期を取り除くと何回残る？','1回|0回|2回','7を2で割った余りは1。'),'3周期（6回）のあと消灯に戻り、もう1回押して点灯。');
  q(2,'余りで状態を持つ','状態rはこれまでの2進数を3で割った余り。初期r＝0、ビットbを読むと r←(2r＋b) mod 3。1101 後のrは？',['1','0','2'],
    s('先頭の11まで読んだ時のrは？','0|1|2','最初の1でr＝1。次の1で (2×1＋1) mod 3＝0。'),
    s('続く0を読んだ時のrは？','0|1|2','現在のrが0なので (2×0＋0) mod 3＝0。'),'最後の1で (2×0＋1) mod 3＝1。1101は10進数13で、13÷3の余りも1。');
  q(2,'遷移時の出力','機械は初期状態S。入力1を読むたびSとTを切り替え、0なら維持する。出力は1を読んでSからTへ移るときだけ1、それ以外は0。入力 1101 の出力列は？',['1001','1010','0101','1101'],
    s('最初の1を読んだ時の「移動／出力」は？','S→T／1|S→T／0|S→S／1','移る前がSで、入力が1。この組合せだけ出力が1。'),
    s('2文字目の1を読んだ直後の状態は？','S|T','TからSへ戻る。ここでの出力は0。'),'3文字目の0ではSを維持し出力0。最後の1で再びS→Tとなり出力1。');
  q(2,'連続する入力','初期状態は「なし」。1なら「直前が1」へ進み、そこでもう一度1なら「検出」に進む。検出前に0を読むと「なし」に戻る。列 10110 の何文字目で初めて検出？',['4文字目','2文字目','3文字目','5文字目'],
    s('最初の10を読んだ後は？','なし|直前が1|検出','1で「直前が1」、次の0でリセット。'),
    s('3文字目の1を読んだ直後は？','直前が1|なし|検出','直前が0なので、新しい連続列の1文字目。'),'3文字目と4文字目が連続した1。4文字目を読んだ時点で検出。');
  q(3,'直列の稼働率','稼働率90％と80％の機器が独立に動く。両方の稼働が必要なときのシステム稼働率は？',['72％','98％','85％','70％'],
    s('両方が必要な接続は？','直列|並列','片方でも停止すると全体が停止する。'),
    s('独立な2台が同時に動く確率を表す式は？','0.9×0.8|1−0.1×0.2|0.9＋0.8','独立な二つの事象がともに起きる確率は、それぞれの確率の積。'),'0.9×0.8＝0.72。100倍して72％。');
  q(3,'予備機を加える','各機器が独立に稼働し、2台のうち1台以上が動けばよい。稼働率80％と90％の並列構成の稼働率は？',['98％','72％','90％','96％'],
    s('システムが止まる条件は？','2台とも停止|片方以上が停止|片方だけ停止','片方でも稼働していれば処理を続けられる。'),
    s('2台とも停止する確率は？','0.02|0.72|0.30','各停止率は0.2と0.1。積は0.02。'),'1−0.02＝0.98なので98％。');
  q(3,'並列部分と直列部分','90％の機器2台の並列部分に、80％の機器1台を直列につなぐ。各機器は独立に稼働する。全体の稼働率は？',['79.2％','99.8％','64.8％','80.0％'],
    s('並列の2台がそろって停止する確率は？','1％|10％|19％','各停止率0.1を掛ける。0.1×0.1＝0.01。'),
    s('並列部分の稼働率は？','99％|81％|90％','停止率1％を100％から引く。'),'並列部分と最後の1台は両方必要。0.99×0.8＝0.792。');
  q(3,'故障と修理の周期','平均故障間隔（平均稼働時間）96時間、平均修復時間4時間の機器。長期的な稼働率は？',['96％','4％','92％','99％'],
    s('1周期の長さは？','100時間|96時間|92時間','稼働時間と修復時間を足して、稼働開始から次の稼働開始までを求める。'),
    s('分子に入れる時間は？','96時間|4時間|100時間','周期中に使える時間の割合を求める。'),'96÷(96＋4)＝0.96。');
  q(3,'停止時間を見積もる','稼働率99.5％のサービスを30日間、1日24時間提供する。期待される停止時間は？',['3.6時間','0.36時間','36時間','7.2時間'],
    s('対象期間の総時間は？','720時間|300時間|744時間','24×30＝720時間。'),
    s('停止の割合を小数で書くと？','0.005|0.05|0.995','100％−99.5％＝0.5％。百分率なので100で割る。'),'720×0.005＝3.6時間。0.6時間を分にすると36分。');
  q(4,'転送に何秒？','12 MBのファイルを実効速度8 Mbit/sで送る。1 MB＝10⁶ B、1 Mbit＝10⁶ bitとすると何秒？',['12秒','1.5秒','96秒','8秒'],
    s('12 MBをMbitに直すと？','96 Mbit|1.5 Mbit|12 Mbit','1 B＝8 bit。12×8＝96。'),
    s('転送時間を求める式は？','データ量÷速度|速度÷データ量|データ量×速度','MbitをMbit/sで割ると単位は秒になる。'),'96 Mbit÷8 Mbit/s＝12秒。');
  q(4,'利用効率を含める','回線速度100 Mbit/sの60％をデータ転送に使える。150 MBを送るには何秒？ Mは10⁶とする。',['20秒','12秒','25秒','2.5秒'],
    s('データを運ぶ実効速度は？','60 Mbit/s|40 Mbit/s|160 Mbit/s','100×0.6＝60。'),
    s('150 MBをMbitで表すと？','1200 Mbit|150 Mbit|900 Mbit','150×8＝1200。'),'1200÷60＝20秒。公称速度ではなく実効速度で割る。');
  q(4,'必要な回線速度','30 MBのデータを2秒で送り終える。必要な実効速度は最低何 Mbit/s？ Mは10⁶とする。',['120 Mbit/s','15 Mbit/s','240 Mbit/s','480 Mbit/s'],
    s('30 MBは何Mbit？','240|30|3.75','バイトからビットへは8倍。'),
    s('必要な速度の式は？','総ビット数÷秒数|秒数÷総ビット数|総ビット数×秒数','速度は1秒当たりの量。'),'240 Mbit÷2秒＝120 Mbit/s。');
  q(4,'送れるファイルの大きさ','実効速度16 Mbit/sの回線を15秒間使う。送れる最大データ量は何MB？ Mは10⁶とする。',['30 MB','240 MB','1920 MB','2 MB'],
    s('15秒で運ぶビット数は？','240 Mbit|16 Mbit|120 Mbit','1秒当たり16 Mbitなので16×15＝240。'),
    s('MbitからMBへ直すには？','8で割る|8を掛ける|1000で割る','8 bitで1 Bになる。'),'240÷8＝30 MB。');
  q(4,'ミリ秒への換算','1500 Bのフレームを12 Mbit/sで回線に送り出す時間は何ミリ秒？ 待ち時間は無視し、Mは10⁶とする。',['1 ms','0.125 ms','8 ms','1000 ms'],
    s('フレーム長は何bit？','12000 bit|1500 bit|1200 bit','1500 B×8＝12000 bit。'),
    s('秒で表した送出時間は？','0.001秒|0.01秒|0.1秒','12000÷12000000＝0.001。'),'1秒＝1000ミリ秒。0.001×1000＝1 ms。');
  const tree='二分探索木の根は8。8の左は4、右は12。4の左は2、右は6。12の左は10、右は14。';
  q(5,'二分探索木をたどる',tree+' 10を探索するときに調べる順は？',['8, 12, 10','8, 4, 10','8, 12, 14, 10','2, 4, 6, 8, 10'],
    s('根で10と8を比較したら、どちらへ？','右|左','探す値10の方が大きいので、右の部分木へ進む。'),
    s('次に12と比較したら、どちらへ？','左|右','10は12より小さいので左へ進む。'),'8、12、10の3回目で一致する。');
  q(5,'幅優先で訪問する',tree+' 根から幅優先で、各段を左から順に訪問する。4番目は？',['2','6','10','12'],
    s('根の後に訪問する2ノードは？','4, 12|4, 2|12, 14','幅優先では同じ深さのノードを先に訪問する。'),
    s('その次に訪問するのはどの段？','根から2本の枝を下った段|根の段|根の1段下','2段目の4,12を済ませて、子の段に移る。'),'全体の順は8,4,12,2,6,10,14。4番目は2。');
  q(5,'帰りがけ順を追う',tree+' 左部分木→右部分木→根の順（帰りがけ順）で訪問する。3番目は？',['4','8','6','12'],
    s('木全体で最初に訪問するノードは？','2|4|8','左の部分木へ潜り、さらに左の葉2に着く。'),
    s('2を訪問した次は？','6|4|8','ノード4自身より先に、右の子6を訪問する。'),'4の両方の子を終えたら4を訪問する。冒頭は2,6,4。');
  q(5,'配列で親を探す','完全二分木を幅優先順に、添字1からの配列に格納する。添字11のノードの親の添字は？',['5','6','10','22'],
    s('添字iの左の子は？','2i|2i＋1|i＋1','添字1の子は2と3。各親の子は2iと2i＋1。'),
    s('11は親のどちら側の子？','右|左','奇数の添字は2i＋1なので右の子。'),'2i＋1＝11からi＝5。整数除算11÷2の商でも求められる。');
  q(5,'葉の個数','根を深さ0とする。深さ3まで全ての段が埋まった完全な二分木で、葉はいくつある？',['8個','7個','15個','4個'],
    s('深さ1のノード数は？','2個|1個|4個','根1個が子を2個持つ。'),
    s('各段がすべて埋まっているとき、段が一つ下がると個数は？','2倍|1個増える|半分','葉の一段上まで、各ノードが2個ずつ子を持つ。'),'段ごとの個数は1,2,4,8。葉は最下段だけなので8個。全ノード数15個とは区別する。');
  return sets;
})();

function simView(topic, el) {
  if (!document.getElementById('neta-sim-css')) {
    const css=document.createElement('style');
    css.id='neta-sim-css';
    css.textContent=`
      .neta-sim {font:inherit;letter-spacing:normal;line-height:1.55;min-width:0;color:inherit}
      .neta-sim p {margin:.5rem 0 .85rem}
      .neta-sim button,.neta-sim select {font:inherit;font-size:1rem;line-height:1.3;color:inherit;min-height:46px;max-width:100%;padding:.45rem .7rem;border:1px solid currentColor;border-radius:10px;background:transparent;cursor:pointer;touch-action:manipulation}
      .neta-sim select option {background:Canvas;color:CanvasText}
      .neta-sim [aria-pressed=true],.neta-sim .on {background:#15535b;color:#fff;border-color:#15535b}
      .neta-sim .sflex {display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin:.6rem 0}
      .neta-sim .sbits {display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}
      .neta-sim .sbits button {display:grid;justify-items:center;gap:.1rem;font-weight:700}
      .neta-sim .sbits small {font-weight:400;font-size:.82rem}
      .neta-sim .sread {border-inline-start:3px solid #39a1ad;padding:.3rem .65rem;font-variant-numeric:tabular-nums;min-height:2em;margin:.7rem 0}
      .neta-sim .sgrid {display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:8px}
      .neta-sim label {display:grid;gap:3px;font-size:.9rem}
      .neta-sim .sdiagram {display:grid;gap:.45rem;justify-content:stretch;margin:8px 0}
      .neta-sim .sdiagram span {border:1px solid currentColor;border-radius:8px;padding:5px 8px;text-align:center}
      .neta-sim .series {grid-auto-flow:column;align-items:center}
      .neta-sim .parallel {border-inline:2px solid currentColor;padding:0 15px}
      .neta-sim .tree {width:100%;max-width:380px;margin:.5rem auto;display:grid;gap:12px;position:relative;isolation:isolate}
      .neta-sim .tree svg {width:100%;height:100%;position:absolute;inset:0;z-index:-1;color:inherit;opacity:.5}
      .neta-sim .tree>div {display:flex;justify-content:space-around}
      .neta-sim .tree button {width:46px;padding:.4rem;border-radius:50%;color:#12454e;background:#d6f0ef;border:1px solid #12454e;line-height:1}
      .neta-sim .tree .on {background:#15535b;color:white}
    `;
    document.head.append(css);
  }
  const box=document.createElement('section');
  box.className='neta-sim';
  el.replaceChildren(box);
  const make=(tag,content,cls)=>{
    const node=document.createElement(tag);
    if (content !== undefined) node.textContent=content;
    if (cls) node.className=cls;
    return node;
  };
  const add=(tag,text,cls)=>box.appendChild(make(tag,text,cls));
  const button=(parent,label,action)=>{
    const node=make('button',label);
    node.type='button';
    node.addEventListener('click',action);
    parent.append(node);
    return node;
  };
  const select=(parent,label,values,start,action)=>{
    const wrapper=make('label',label);
    const field=make('select');
    values.forEach(v=>field.append(new Option(String(v),String(v))));
    field.value=String(start);
    field.addEventListener('change',()=>action(field.value));
    wrapper.append(field);parent.append(wrapper);return field;
  };
  const status=()=>{
    const node=add('div','','sread');
    node.setAttribute('aria-live','polite');
    return node;
  };
  if (topic===simTopics[0]) {
    add('p','桁をタップして0と1を切り替えます。各桁の下に重みを表示します。');
    let n=0;
    const bits=add('div','','sbits'), out=status(), keys=[];
    const weights=[128,64,32,16,8,4,2,1];
    const paint=()=>{
      weights.forEach((w,i)=>{
        const v=Number(Boolean(n&w));
        keys[i].replaceChildren(make('b',String(v)),make('small','重み '+w));
        keys[i].setAttribute('aria-pressed',String(!!v));
        keys[i].setAttribute('aria-label','重み'+w+'、現在'+v);
      });
      const parts=weights.filter(w=>n&w);
      out.textContent=(parts.join('＋')||'0')+' ＝ '+n+'（10進） ／ '+n.toString(16).toUpperCase().padStart(2,'0')+'（16進）';
    };
    weights.forEach(w=>keys.push(button(bits,'',()=>{n^=w;paint()})));
    paint();return;
  }
  if (topic===simTopics[1]) {
    add('p','演算と入力を決めてから、出力を予測してください。');
    let a=0,b=1,gate='NAND';
    const gates={AND:(x,y)=>x&y,OR:(x,y)=>x|y,XOR:(x,y)=>x^y,NAND:(x,y)=>1-(x&y),NOR:(x,y)=>1-(x|y)};
    const explanations={AND:'両方1のとき1',OR:'少なくとも一方が1なら1',XOR:'入力が違えば1',NAND:'両方1のときだけ0',NOR:'両方0のときだけ1'};
    select(box,'演算',Object.keys(gates),gate,value=>{gate=value;paint()});
    const inputs=add('div','','sflex');
    const aa=button(inputs,'',()=>{a^=1;paint()});
    const bb=button(inputs,'',()=>{b^=1;paint()});
    const out=status(), answers=add('div','','sflex');
    function paint() {
      aa.textContent='入力 A　'+a;bb.textContent='入力 B　'+b;
      aa.setAttribute('aria-pressed',String(!!a));bb.setAttribute('aria-pressed',String(!!b));
      out.textContent=a+' '+gate+' '+b+' ＝ ？';
    }
    [0,1].forEach(bit=>button(answers,'出力 '+bit,()=>{
      const actual=gates[gate](a,b);
      out.textContent=(bit===actual?'正解。':'もう一度。')+' '+gate+'は'+explanations[gate]+'。'+(bit===actual?' この入力の出力は'+actual+'。':'');
    }));
    paint();return;
  }
  if (topic===simTopics[2]) {
    add('p','1を読めば「偶」と「奇」が入れ替わり、0なら同じ状態に留まります。入力した順に1文字ずつ追えます。');
    let history=[];
    const tags=add('div','','sdiagram series'), even=make('span','偶'), odd=make('span','奇');
    tags.append(even,odd);
    const out=status(),controls=add('div','','sflex');
    const show=()=>{
      const ones=history.filter(x=>x===1).length;
      even.className=ones%2?'':'on';odd.className=ones%2?'on':'';
      const tail=history.slice(-24).join('');
      out.textContent='入力 '+(history.length>24?'…':'')+(tail||'未入力')+' ／ 1は'+ones+'個 ／ 現在は'+(ones%2?'奇':'偶');
    };
    [0,1].forEach(v=>button(controls,String(v)+' を入力',()=>{history.push(v);show()}));
    button(controls,'1手戻す',()=>{history.pop();show()});
    button(controls,'最初に戻す',()=>{history=[];show()});
    show();return;
  }
  if (topic===simTopics[3]) {
    add('p','独立に動く2台の稼働率を変えて比べます。');
    let mode='直列',a=90,b=90;
    const grid=add('div','','sgrid');
    select(grid,'接続',['直列','並列'],mode,v=>{mode=v;show()});
    const rates=[0,50,70,80,90,95,99,100];
    select(grid,'機器Aの稼働率（％）',rates,a,v=>{a=+v;show()});
    select(grid,'機器Bの稼働率（％）',rates,b,v=>{b=+v;show()});
    const diagram=add('div','','sdiagram'), out=status();
    function show() {
      const parallel=mode==='並列';
      diagram.className='sdiagram '+(parallel?'parallel':'series');
      diagram.replaceChildren(make('span','A　'+a+'％'),make('span','B　'+b+'％'));
      const pct=parallel?100-((100-a)*(100-b))/100:a*b/100;
      out.textContent=(parallel?'片方以上が動けば稼働。1 − (1 − '+a/100+') × (1 − '+b/100+')':'両方が動けば稼働。'+a/100+' × '+b/100)+' ＝ '+ +(pct/100).toFixed(4)+'（'+ +pct.toFixed(2)+'％）';
    }
    show();return;
  }
  if (topic===simTopics[4]) {
    add('p','求めたい量と条件を選びます。M＝10⁶、1 B＝8 bitです。');
    let mode='時間', m=12, rate=8, sec=15, efficiency=100;
    select(box,'求めたい量',['時間','データ量','公称速度'],mode,v=>{mode=v;conditions();show()});
    const grid=add('div','','sgrid'),out=status();
    function conditions() {
      grid.replaceChildren();
      if(mode!=='データ量')select(grid,'データ量（MB）',[1,5,12,30,50,100,150],m,v=>{m=+v;show()});
      if(mode!=='公称速度')select(grid,'公称速度（Mbit/s）',[1,4,8,10,16,50,100],rate,v=>{rate=+v;show()});
      if(mode!=='時間')select(grid,'時間（秒）',[1,2,5,10,15,30,60],sec,v=>{sec=+v;show()});
      select(grid,'利用効率（％）',[50,60,75,80,100],efficiency,v=>{efficiency=+v;show()});
    }
    function show() {
      const f=efficiency/100,decimal=x=>Intl.NumberFormat('ja-JP',{maximumFractionDigits:3}).format(x);
      const info=mode==='時間'?[`(${m} × 8) ÷ (${rate} × ${f})`,m*8/(rate*f),'秒']:mode==='データ量'?[`${rate} × ${f} × ${sec} ÷ 8`,rate*f*sec/8,'MB']:[`(${m} × 8) ÷ ${sec} ÷ ${f}`,m*8/sec/f,'Mbit/s'];
      const exact=Math.abs(info[1]-Number(info[1].toFixed(3)))<1e-9;
      out.textContent=info[0]+(exact?' ＝ ':' ≈ ')+decimal(info[1])+' '+info[2];
    }
    conditions();show();return;
  }
  if(topic===simTopics[5]){
    add('p','根から順に、次に比較するノードをタップします。小さい値は左、大きい値は右へ進みます。');
    const nodes=[8,4,12,2,6,10,14], buttons=[],targets=[10,6,14,2,12,4,8];
    let target=10,index=0,visited=[],finished=false;
    select(box,'探索する値',targets,target,v=>{target=+v;reset()});
    const tree=add('div','','tree');
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');
    [[50,15,25,50],[50,15,75,50],[25,50,12.5,85],[25,50,37.5,85],[75,50,62.5,85],[75,50,87.5,85]].forEach(([x1,y1,x2,y2])=>{
      const line=document.createElementNS(svg.namespaceURI,'line');
      Object.entries({x1,y1,x2,y2,stroke:'currentColor','stroke-width':'1','vector-effect':'non-scaling-stroke'}).forEach(([k,v])=>line.setAttribute(k,v));svg.append(line);
    });tree.append(svg);
    [[8],[4,12],[2,6,10,14]].forEach(row=>{
      const line=make('div');tree.append(line);
      row.forEach(v=>buttons.push(button(line,String(v),()=>tap(v))));
    });
    const out=status();button(box,'同じ値でもう一度',reset);
    function reset(){index=0;visited=[];finished=false;buttons.forEach(b=>b.className='');out.textContent='目標 '+target+'。根から始めよう。'}
    function tap(value){
      if(finished)return;
      const before=visited.at(-1);
      if(value!==nodes[index]){
        out.textContent=before===undefined?'最初は一番上の根から。':target+' は '+before+' より'+(target<before?'小さい。左':'大きい。右')+'の子を選ぼう。';return;
      }
      visited.push(value);buttons[index].className='on';finished=value===target;
      out.textContent=visited.join(' → ')+' ／ '+(finished?'発見！ 比較は'+visited.length+'回。':value+' と '+target+' を比較。次のノードは？');
      if(!finished)index=index*2+(target<value?1:2);
    }
    reset();return;
  }
  add('p','この分野の専用シミュレーターはありません。');
}
