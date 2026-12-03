/* 科目Bのトレース。行ごとに実行後の値を複製し、過去の配列も保持する。 */
const traces = (() => {
  const sample = 'https://www.ipa.go.jp/shiken/syllabus/henkou/2022/ssf7ph000000h5tb-att/fe_kamoku_b_set_sample_';
  const current = 'https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/rcu1hd0000012qj6-att/2026r08_fe_kamoku_b_';
  const records = [];
  const valueText = v => Array.isArray(v) ? '{' + v.join(', ') + '}' : String(v);
  function create(source, no, page, key, title, prompt, code, choices, correct, solution, run) {
    const frames = [], state = {};
    const record = (line, updates, why, focus, options) => {
      Object.assign(state, updates);
      const copy = Object.fromEntries(Object.entries(state).map(([k,v]) => [k, valueText(v)]));
      const expected = focus ? copy[focus] : '';
      let predictions = [];
      if (focus) {
        const wrong = options ?? [Number(expected) - 1, Number(expected) + 1, Number(expected) + 2];
        predictions = [...new Set([expected, ...wrong.map(String)])].slice(0,4);
        const rotate = (frames.length + no) % predictions.length;
        predictions = predictions.slice(rotate).concat(predictions.slice(0, rotate));
      }
      frames.push({line, values:copy, why, focus, predictions, expected});
    };
    const actual = valueText(run(record));
    if (actual !== correct || !choices.includes(actual)) throw Error(title + ' 解答不一致 ' + actual);
    const base = source === 's' ? sample : current;
    const keyMap = source === 's' ? {1:'カ',3:'カ',4:'エ',6:'ア',7:'カ',8:'エ'} : {1:'エ',2:'カ',3:'ア',4:'エ',5:'イ'};
    if (keyMap[no] !== key) throw Error('公式解答の記号不一致');
    const predict = frames.filter(f => f.focus && f.predictions.length > 1 && f.predictions.every(p => p !== 'NaN'));
    const probes = [...new Set([predict[0], predict[Math.floor(predict.length/2)]])].filter(Boolean);
    const steps = probes.map(f => ({
      prompt: f.line+'行目を'+(frames.slice(0,frames.indexOf(f)).some(p=>p.line===f.line)?(frames.slice(0,frames.indexOf(f)+1).filter(p=>p.line===f.line).length+'回目に'):'最初に')+'実行した直後、'+f.focus+'は？',
      choices:f.predictions, answer:f.predictions.indexOf(f.expected), why:f.why
    }));
    records.push({
      id:'trace-'+source+no, topic:'アルゴリズム', title,prompt, choices,answer:choices.indexOf(correct),steps,
      why:solution+' 元の設問の公式解答は「'+key+'」。掲載用に設問・選択肢・擬似コードを再構成しています。', year:source==='s'?'2022年公開・科目Bサンプル':'令和8年度・科目B',no:'問'+no,
      url:base+'qs.pdf#page='+page, keyUrl:base+'ans.pdf',kind:'公式問題の改変',code,frames
    });
  }
  create('s',1,4,'カ','上書きされた変数','最後に表示する y と z の組は？',
    ['x ← 1','y ← 2','z ← 3','x ← y','y ← z','z ← x','表示(y, z)'],
    ['1, 3','2, 1','3, 1','3, 2'],'3, 2','x は4行目で 2 に変わる。z にコピーされるのは、この新しい x の値。', r=>{
      let x=1,y=2,z=3;
      r(1,{x},'x に 1 を入れる。');r(2,{y},'y に 2 を入れる。');r(3,{z},'z に 3 を入れる。');
      x=y;r(4,{x},'y の現在値 2 を x にコピー。y はそのまま。','x');y=z;r(5,{y},'z の 3 を y にコピー。','y');z=x;r(6,{z},'x に入っているのは 2。','z');
      r(7,{},'表示する順は y、z。');return y+', '+z;
    });
  create('s',3,6,'カ','配列の累積和','配列の番号は1から。最後の b[5] はいくつ？',
    ['a ← {3, 2, 1, 6, 5, 4}','b ← {a[1]}','for i を 2 から 6 まで','  t ← b の末尾','  b に (t ＋ a[i]) を追加','endfor','表示(b[5])'],
    ['5','12','17','21'],'17','5番目までの合計は 3＋2＋1＋6＋5。6番目を足した21は b[6] の値。',r=>{
      const a=[3,2,1,6,5,4], b=[a[0]];r(1,{a},'入力を用意する。');r(2,{b},'最初の要素をコピー。');
      for(let i=2;i<=6;i++){r(3,{i},i+'番目を扱う。');const t=b.at(-1);r(4,{t},'直前までの合計 '+t+' を取り出す。','t');b.push(t+a[i-1]);r(5,{b},t+'＋'+a[i-1]+'＝'+b.at(-1)+' を末尾に追加。');}
      r(7,{},'番号5は左から五つ目。');return b[4];
    });
  create('s',4,7,'エ','引き算で最大公約数','この手続が終了したとき、x に残る値は？',
    ['x ← 18','y ← 12','while x ≠ y','  if x ＞ y','    x ← x − y','  else','    y ← y − x','  endif','endwhile','表示(x)'],
    ['2','3','6','12'],'6','18と12から始め、大きい方だけを差に置き換える。(6,12)、(6,6) と進み、等しくなったら終了。',r=>{
      let x=18,y=12;r(1,{x},'x の初期値。');r(2,{y},'y の初期値。');
      for(;;){r(3,{判定:x!==y?'真':'偽'},'値が違う間だけ繰り返す。','判定',['真','偽']);if(x===y)break;r(4,{判定:x>y?'真':'偽'},x+' ＞ '+y+' を調べる。','判定',['真','偽']);if(x>y){x-=y;r(5,{x},'x から y を引く。','x');}else{y-=x;r(7,{y},'y から x を引く。','y');}}r(10,{},'同じ値になった。');return x;
    });
  create('s',6,9,'ア','ビットを逆順にする','4ビット幅で 1011 を逆から組み立てる。戻るビット列は？　AND・OR はビットごとに働く。',
    ['x ← 1011','v ← 0000','for i を 1 から 4 まで','  v ← (v << 1) OR (x AND 0001)','  x ← x >> 1','endfor','表示(v)'],
    ['1011','1101','0111','0100'],'1101','右端から 1, 1, 0, 1 を1個ずつ読む。取り出すたびに v を左へずらして末尾に足す。',r=>{
      let x=11,v=0;const b=n=>n.toString(2).padStart(4,'0');r(1,{x:b(x)},'入力は2進数の1011。');r(2,{v:b(v)},'出力用に0を用意。');
      for(let i=1;i<=4;i++){r(3,{i},i+'回目。');const last=x&1;v=(v<<1)|last;r(4,{v:b(v)},'右端の '+last+' を v の右端に入れる。','v',[b(v^1),b(v^2),b(v^4)]);x>>=1;r(5,{x:b(x)},'右に1桁ずらし、次のビットを右端にする。','x',[b(x^1),b(x^2),b(x^4)]);}r(7,{},'4桁すべてを読んだ。');return b(v);
    });
  create('s',7,10,'カ','階乗と再帰','f(3) の呼出しで返る値は？',
    ['○ f(n)','  if n ＝ 0','    return 1','  endif','  return n × f(n − 1)'],
    ['0','3','6','9'],'6','f(0) の1が戻ると、待っていた呼出しが内側から順に 1倍、2倍、3倍する。',r=>{
      function f(n){r(1,{n,深さ:4-n},'f('+n+') を呼び出す。');r(2,{判定:n===0?'真':'偽'},'n が0か調べる。','判定',['真','偽']);if(n===0){r(3,{戻り値:1},'再帰の終点。','戻り値');return 1;}r(5,{},'先に f('+(n-1)+') の値が必要。');const a=f(n-1),v=n*a;r(5,{n,深さ:4-n,戻り値:v},'f('+n+') に戻り、'+n+'×'+a+' を返す。','戻り値');return v;}return f(3);
    });
  create('s',8,12,'エ','優先度付きキュー','優先度は Aが1、B・Cが2、Dが3。小さい数から取り出し、同順位なら先着順。最後のループの出力は？',
    ['Q ← 空の優先度付きキュー','追加 A','追加 B','追加 C','追加 D','取出し','取出し','追加 D','追加 B','取出し','取出し','追加 C','追加 A','while Q が空でない','  取り出した文字を出力','endwhile'],
    ['A B C D','A B D D','A C D D','A C C D'],'A C D D','最初の取出しで A と B、次の取出しで C と B が消える。最後に追加した A、C が、残る二つの D より先に出る。',r=>{
      const queue=[],out=[],p={A:1,B:2,C:2,D:3};r(1,{Q:[]},'キューを空にする。');
      const cmds=['A','B','C','D','-','-','D','B','-','-','C','A'];
      cmds.forEach((x,i)=>{if(x==='-'){const next=queue.shift();r(i+2,{Q:queue,取出:next},'次の1個 '+next+' を取り出す。','取出',['A','B','C','D']);}else{queue.push(x);queue.sort((a,b)=>p[a]-p[b]);r(i+2,{Q:queue},x+' を追加。表には取り出す順で表示。');}});
      while(queue.length){r(14,{判定:'真'},'まだ要素がある。');const v=queue.shift();out.push(v);r(15,{Q:queue,取出:v,出力:out},v+' を出力する。','取出',['A','B','C','D']);}r(14,{判定:'偽'},'空なので終了。');return out.join(' ');
    });
  create('r',1,4,'エ','配列の右回転','配列の番号は1から。最後の a はどれ？',
    ['a ← {2, 5, 8, 9}','t ← a[4]','for i を 4 から 2 まで 1 ずつ減らす','  a[i] ← a[i − 1]','endfor','a[1] ← t','表示(a)'],
    ['{9, 2, 5, 8}','{5, 8, 9, 2}','{9, 2, 2, 2}','{2, 2, 5, 8}'],'{9, 2, 5, 8}','右端の9を退避し、右から順に隣の値を写す。左から写すと次に読む値まで上書きする。',r=>{
      const a=[2,5,8,9], t=a[3];r(1,{a},'4個の配列。');r(2,{t},'末尾を退避。','t');for(let i=4;i>=2;i--){r(3,{i},'右端から順に扱う。','i');a[i-1]=a[i-2];r(4,{a},'a['+(i-1)+'] の値を a['+i+'] へコピー。');}a[0]=t;r(6,{a},'退避した9を先頭に置く。');r(7,{},'完成した配列。');return a;
    });
  create('r',2,5,'カ','2の補数','XOR は各桁が異なると1になる演算。8ビットで x＝00000110 のとき、最後の y は？',
    ['x ← 00000110','y ← x XOR 11111111','y ← y ＋ 00000001','表示(y)'],
    ['11111001','11111010','11111011','00000111'],'11111010','6の全ビットを反転すると249。1を足した250は、6と足すと256になり、下位8ビットが全部0になる。',r=>{
      const b=n=>n.toString(2).padStart(8,'0');const x=6;let y=x^255;r(1,{x:b(x)},'入力の十進値は6。');r(2,{y:b(y)},'1とのXORで0と1がすべて逆になる。','y',[b(6),b(250),b(248)]);y=(y+1)%256;r(3,{y:b(y)},'二進数で1を足す。','y',[b(249),b(251),b(7)]);r(4,{},'8ビットの結果を表示。');return b(y);
    });
  create('r',3,6,'ア','直前の2項を覚える','配列の番号は1から。i が5の回まで終えたとき、d[3] はいくつ？',
    ['d ← {1, 1, 1}','for i を 3 から 5 まで','  d[1] ← d[2]','  d[2] ← d[3]','  d[3] ← 2 × d[1] ＋ d[2]','endfor','表示(d[3])'],
    ['7','9','11','13'],'11','各回の3番目は 3、5、11。最後の回の計算は 2×3＋5。',r=>{
      const d=[1,1,1];r(1,{d},'3枠を1で始める。');for(let i=3;i<=5;i++){r(2,{i},i+'番目の項を求める。','i');d[0]=d[1];r(3,{d},'2番目を1番目に移す。');d[1]=d[2];r(4,{d},'前回の最新値を2番目に移す。');d[2]=2*d[0]+d[1];r(5,{d,'d[3]':d[2]},'2×'+d[0]+'＋'+d[1]+' を最新値にする。','d[3]');}r(7,{},'3番目が今回の結果。');return d[2];
    });
  create('r',4,8,'エ','リンクの順番をたどる','配列の番号は1から。next に従って訪れた値の順は？　0 は終端を表す。',
    ['a ← {10, 30, 20, 40}','next ← {3, 4, 2, 0}','p ← 1','while p ≠ 0','  a[p] を出力','  p ← next[p]','endwhile'],
    ['10 30 20 40','10 20 40 30','10 20 30 40','10 30 40 20'],'10 20 30 40','配列を読む位置は 1・3・2・4。その位置に入っている値を順に取り出す。',r=>{
      const a=[10,30,20,40],next=[3,4,2,0],out=[];let p=1;r(1,{a},'値の配列。');r(2,{next},'次に読む番号の配列。');r(3,{p},'先頭の番号は1。');
      while(p){r(4,{判定:'真'},'終端ではない。');out.push(a[p-1]);r(5,{出力:out,今回:a[p-1]},p+'番目の '+a[p-1]+' を出力。','今回',[10,20,30,40]);p=next[p-1];r(6,{p},'次の番号を読む。','p',[1,2,3,4,0]);}r(4,{判定:'偽'},'p が0になり終了。');return out.join(' ');
    });
  create('r',5,10,'イ','One-Hot 表現','色一覧は初登場順に作成済み。色「青」を変換すると、どんな配列になる？　番号は1から。',
    ['一覧 ← {赤, 青, 緑}','結果 ← {}','for k を 1 から 3 まで','  if 一覧[k] ＝ 青','    結果に 1 を追加','  else','    結果に 0 を追加','  endif','endfor','表示(結果)'],
    ['{1, 0, 0}','{0, 1, 0}','{0, 0, 1}','{1, 1, 1}'],'{0, 1, 0}','色ごとに1枠を割り当てる。青と一致する2番目だけが1で、他は0になる。',r=>{
      const colors=['赤','青','緑'],out=[];r(1,{一覧:colors},'位置ごとに色が決まる。');r(2,{結果:out},'空の配列から開始。');for(let k=1;k<=3;k++){r(3,{k},k+'番目を調べる。');const match=colors[k-1]==='青';r(4,{判定:match?'真':'偽'},colors[k-1]+' と青を比較。','判定',['真','偽']);out.push(Number(match));r(match?5:7,{結果:out},match?'等しいので1を追加。':'異なるので0を追加。');}r(10,{},'3色の比較が終わった。');return out;
    });
  return records;
})();

function traceView(q, el, exam = false) {
  if (!q?.frames || !el) return;
  if (!document.getElementById('trace-ui-style')) {
    const css=document.createElement('style');
    css.id='trace-ui-style';
    css.textContent=`
      .trace-ui{font-size:1rem;margin:1rem 0;line-height:1.5;min-width:0}
      .trace-ui .trace-code{margin:.5rem 0;padding:.5rem 0;border:1px solid currentColor;border-radius:.7rem;list-style:none}
      .trace-code li{display:grid;grid-template-columns:2.5em 1fr;padding:.15rem .45rem;font: .9rem/1.55 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}
      .trace-code li[aria-current]{background:rgba(65,166,161,.23);box-shadow:inset 3px 0 #48a79e;font-weight:bold}
      .trace-no{text-align:center;opacity:.65}.trace-ui summary{cursor:pointer;padding:.75rem 0;font-weight:650}
      .trace-ui button{min-height:44px;min-width:44px;white-space:normal;overflow-wrap:anywhere;font:inherit;cursor:pointer}
      .trace-ui .trace-actions{display:flex;gap:.4rem;flex-wrap:wrap;margin:.5rem 0}
      .trace-ui button[aria-pressed=true]{font-weight:700;box-shadow:inset 0 -3px #48a79e}
      .trace-ui p{margin:.6rem 0}.trace-ui table{width:100%;border-collapse:collapse;font-size:.9rem}
      .trace-ui th,.trace-ui td{padding:.3rem;text-align:left;border-bottom:1px solid rgba(127,127,127,.4);white-space:normal;overflow-wrap:anywhere}
      .trace-history{max-height:13rem;overflow:auto}
    `;
    document.head.append(css);
  }
  const box=document.createElement('section');box.className='trace-ui';el.replaceChildren(box);
  function append(tag,text,parent=box,cls='') {
    const node=document.createElement(tag);
    if(text!=null)node.textContent=text;
    if(cls)node.className=cls;
    parent.append(node);return node;
  }
  const button=(label,parent,handler)=>{
    const node=append('button',label,parent);
    node.type='button';node.addEventListener('click',handler);return node;
  };
  const session=data.session;
  let index=0, mode='予測', message='',historyOpen=false;
  if (!exam) {
    try {
      const saved=session?.trace;
      if (saved && Number.isInteger(saved.index) && saved.index >=0 && saved.index<=q.frames.length) index=saved.index;
      if (saved?.mode==='解説') mode='解説';
    } catch {}
  }
  function redraw() {
    box.replaceChildren();
    const frame=q.frames[index];
    append('strong','擬似言語',box);
    const list=append('ol',null,box,'trace-code');
    q.code.forEach((line,i)=>{
      const li=append('li',null,list);append('span',String(i+1),li,'trace-no');append('span',line,li);
      if(!exam && frame?.line===i+1)li.setAttribute('aria-current','step');
    });
    if(exam)return;
    const modes=append('div',null,box,'trace-actions');
    ['予測','解説'].forEach(name=>{
      const b=button(name+'モード',modes,()=>{mode=name;message='';update();});
      b.setAttribute('aria-pressed',String(mode===name));
    });
    append('p',frame?'次は '+frame.line+' 行目　・　実行済み '+index+' / '+q.frames.length:'最後の行まで確認しました。',box);
    if(index){
      const t=append('table'), cap=append('caption','現在の変数',t);cap.style.textAlign='left';
      const body=append('tbody',null,t);
      for(const [name,value] of Object.entries(q.frames[index-1].values)){
        const row=append('tr',null,body);const th=append('th',name,row);th.scope='row';append('td',value,row);
      }
    }
    if (frame) {
      if(mode==='予測' && frame.focus){
        append('p',frame.line+' 行目の直後、'+frame.focus+' は？');
        const options=append('div',null,box,'trace-actions');
        frame.predictions.forEach(v=>button(v,options,()=>{
          if(v===frame.expected){index++;message='正解。'+frame.why;}
          else {if(session && !session.done) session.missed=true;message='もう一度、直前の変数と '+frame.line+' 行目を見比べよう。';}
          update();
        }));
      } else button('1行進む',box,()=>{index++;message=frame.why;update();});
    }
    const note=append('p',message);note.setAttribute('role','status');
    if(index){
      const hist=append('details');hist.open=historyOpen;hist.addEventListener('toggle',()=>{if(hist.isConnected)historyOpen=hist.open;});
      append('summary','実行履歴（'+index+'行）',hist);
      const scroll=append('div',null,hist,'trace-history');
      const table=append('table',null,scroll), head=append('thead',null,table), row=append('tr',null,head);
      ['行','実行後の値'].forEach(x=>append('th',x,row));
      const rows=append('tbody',null,table);
      q.frames.slice(0,index).forEach(f=>{
        const tr=append('tr',null,rows);
        append('td',String(f.line),tr);append('td',Object.entries(f.values).map(([k,v])=>k+'＝'+v).join(' ／ '),tr);
      });
      const controls=append('div',null,box,'trace-actions');
      button('1行戻る',controls,()=>{index--;message='';update();});button('最初に戻す',controls,()=>{index=0;message='';update();});
    }
  }
  function update() {
    if(session && session.id===q.id){session.trace={index,mode};save();}
    redraw();
  }
  redraw();
}
