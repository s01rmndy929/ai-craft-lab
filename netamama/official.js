const official = [
  {
    "id": "ipa-r8-1",
    "topic": "確率",
    "title": "入力を固定した確率",
    "prompt": "入力0に対する出力0・1の確率が順にa、b。入力1に対しては順にc、d。必ず成り立つ式は？",
    "choices": [
      "a+b+c+d=1",
      "a+b=1、c+d=1",
      "a+c=1、b+d=1",
      "a+d=1、b+c=1"
    ],
    "answer": 1,
    "steps": [
      {
        "prompt": "入力0だけを試したとき、出力の候補はいくつ？",
        "choices": [
          "1通り",
          "2通り",
          "4通り"
        ],
        "answer": 1,
        "why": "出力0と出力1がすべての可能性。"
      },
      {
        "prompt": "入力0の行にある確率は？",
        "choices": [
          "a と b",
          "a と c",
          "c と d"
        ],
        "answer": 0,
        "why": "入力を固定し、出力別の列を横に読む。"
      }
    ],
    "why": "ある入力を与えた後の出力は0か1。この二通りの確率を足すと、どちらの入力でも1になる。",
    "year": "令和8年度 科目A",
    "no": "問1",
    "url": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/rcu1hd0000012qj6-att/2026r08_fe_kamoku_a_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/rcu1hd0000012qj6-att/2026r08_fe_kamoku_a_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-r8-14",
    "topic": "稼働率",
    "title": "停止時間から改善幅を測る",
    "prompt": "提供予定は年5,000時間。停止が年100時間から30分に減ると、可用性は何パーセントポイント上がる？ 各可用性は百分率の小数第3位で切り捨てる。",
    "choices": [
      "0.01",
      "0.99",
      "1.98",
      "1.99"
    ],
    "answer": 3,
    "steps": [
      {
        "prompt": "30分を時間に直すと？",
        "choices": [
          "0.3時間",
          "0.5時間",
          "3時間"
        ],
        "answer": 1,
        "why": "60分で1時間なので、30÷60＝0.5。"
      },
      {
        "prompt": "改善前の可用性は？",
        "choices": [
          "2％",
          "98％",
          "99％"
        ],
        "answer": 1,
        "why": "稼働は4,900時間。提供予定5,000時間で割る。"
      }
    ],
    "why": "改善後は(5,000−0.5)÷5,000×100＝99.99％。以前の98％との差は1.99ポイント。",
    "year": "令和8年度 科目A",
    "no": "問14",
    "url": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/rcu1hd0000012qj6-att/2026r08_fe_kamoku_a_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/rcu1hd0000012qj6-att/2026r08_fe_kamoku_a_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-r8-17",
    "topic": "経営計算",
    "title": "継続会員の割合",
    "prompt": "前月末・当月新規・当月末の人数は、A＝1,000・500・800、B＝1,000・200・800、C＝1,500・500・1,100、D＝1,500・1,000・1,800。新規会員は当月に退会しない。前月末からの継続率が最大なのは？",
    "choices": [
      "A",
      "B",
      "C",
      "D"
    ],
    "answer": 1,
    "steps": [
      {
        "prompt": "前月から残った人数の式は？",
        "choices": [
          "当月末−新規",
          "前月末＋新規",
          "当月末＋新規"
        ],
        "answer": 0,
        "why": "当月末の会員には新規と継続の両方が含まれる。"
      },
      {
        "prompt": "Dの継続者数は？",
        "choices": [
          "500人",
          "800人",
          "1,000人"
        ],
        "answer": 1,
        "why": "1,800−1,000＝800。この数を前月末の1,500で割る。"
      }
    ],
    "why": "当月末人数から新規を引き、前月末人数で割る。Aは30％、Bは60％、Cは40％、Dは約53.3％。",
    "year": "令和8年度 科目A",
    "no": "問17",
    "url": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/rcu1hd0000012qj6-att/2026r08_fe_kamoku_a_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/rcu1hd0000012qj6-att/2026r08_fe_kamoku_a_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-r7-3",
    "topic": "木構造・探索",
    "title": "二分探索木を小さい順に読む",
    "prompt": "根はa。aの左・右の子はb・c。bの左・右はd・e、cの左・右はf・g。値の重複がない二分探索木を昇順に読むと？",
    "choices": [
      "a b d e c f g",
      "d b e a f c g",
      "d e f g b c a",
      "g f c e d b a"
    ],
    "answer": 1,
    "steps": [
      {
        "prompt": "aより小さい値はどこにある？",
        "choices": [
          "左の部分木",
          "右の部分木",
          "葉のすべて"
        ],
        "answer": 0,
        "why": "二分探索木では左側の子孫は根より小さい。"
      },
      {
        "prompt": "bの部分木の昇順は？",
        "choices": [
          "b d e",
          "e b d",
          "d b e"
        ],
        "answer": 2,
        "why": "左のd、親のb、右のeという順。"
      }
    ],
    "why": "各節で左の部分木、自分、右の部分木の順に読む。左半分が d,b,e、根がa、右半分が f,c,g。",
    "year": "令和7年度 科目A",
    "no": "問3",
    "url": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/tbl5kb0000005r9r-att/2025r07_fe_kamoku_a_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/tbl5kb0000005r9r-att/2025r07_fe_kamoku_a_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-r7-4",
    "topic": "稼働率",
    "title": "6年後の稼働率",
    "prompt": "故障までの平均稼働時間は4,000時間、平均修理時間は1,000時間。毎年、前者を100時間伸ばし後者を100時間短くする。6年後の稼働率は？",
    "choices": [
      "0.88",
      "0.90",
      "0.92",
      "0.94"
    ],
    "answer": 2,
    "steps": [
      {
        "prompt": "6年後の平均修理時間は？",
        "choices": [
          "400時間",
          "600時間",
          "1,600時間"
        ],
        "answer": 0,
        "why": "修理は短くなる。1,000−100×6＝400。"
      },
      {
        "prompt": "1周期の長さに含める時間は？",
        "choices": [
          "稼働だけ",
          "修理だけ",
          "稼働＋修理"
        ],
        "answer": 2,
        "why": "故障から修理を終え、次の周期に入るまでを含める。"
      }
    ],
    "why": "6年後の平均稼働時間は4,600時間、修理時間は400時間。1周期の計5,000時間のうち4,600時間が稼働なので0.92。",
    "year": "令和7年度 科目A",
    "no": "問4",
    "url": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/tbl5kb0000005r9r-att/2025r07_fe_kamoku_a_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/tbl5kb0000005r9r-att/2025r07_fe_kamoku_a_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-r7-7",
    "topic": "ネットワーク",
    "title": "回線利用率を測る",
    "prompt": "1 GBの動画に元データの20％の制御情報を加えた。40 Mbit/sの回線で5分掛かったとき、利用率は約何％？ G＝10⁹、M＝10⁶。",
    "choices": [
      "10％",
      "53％",
      "67％",
      "80％"
    ],
    "answer": 3,
    "steps": [
      {
        "prompt": "制御情報を含むデータ量は？",
        "choices": [
          "0.8 GB",
          "1.2 GB",
          "2 GB"
        ],
        "answer": 1,
        "why": "元の1 GBにその20％を足す。"
      },
      {
        "prompt": "1.2 GBをMbitに直すと？",
        "choices": [
          "1,200 Mbit",
          "9,600 Mbit",
          "150 Mbit"
        ],
        "answer": 1,
        "why": "1 GB＝1,000 MB、1バイト＝8ビット。"
      }
    ],
    "why": "実際に流した9,600 Mbitを、5分の回線容量40×300＝12,000 Mbitで割る。9,600÷12,000＝0.8。",
    "year": "令和7年度 科目A",
    "no": "問7",
    "url": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/tbl5kb0000005r9r-att/2025r07_fe_kamoku_a_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/tbl5kb0000005r9r-att/2025r07_fe_kamoku_a_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-r7-19",
    "topic": "経営計算",
    "title": "喫茶店の必要客数",
    "prompt": "客単価500円、客1人の変動費100円、月の固定費30万円。月20日営業、10席で月10万円の利益を得たい。1日1席当たり何人必要？",
    "choices": [
      "3.75人",
      "4人",
      "4.2人",
      "5人"
    ],
    "answer": 3,
    "steps": [
      {
        "prompt": "1人増えると固定費の回収にいくら充てられる？",
        "choices": [
          "100円",
          "400円",
          "500円"
        ],
        "answer": 1,
        "why": "売上からその人のための費用を引く。500−100＝400。"
      },
      {
        "prompt": "月の必要客数はどの式？",
        "choices": [
          "100,000÷400",
          "300,000÷400",
          "400,000÷400"
        ],
        "answer": 2,
        "why": "固定費30万円を回収してから利益10万円を残す。"
      }
    ],
    "why": "固定費と目標利益を合わせた40万円を1人当たり400円で割ると月1,000人。20日と10席で割って5人。",
    "year": "令和7年度 科目A",
    "no": "問19",
    "url": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/tbl5kb0000005r9r-att/2025r07_fe_kamoku_a_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/tbl5kb0000005r9r-att/2025r07_fe_kamoku_a_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-r6-1",
    "topic": "論理回路",
    "title": "出力から真理値を逆算",
    "prompt": "入力(X,Y)の順を00,01,10,11とする。未知の出力Zに対し、X AND Zは0,0,0,1、X OR Zは全て1。Zを同じ順に並べると？",
    "choices": [
      "0,0,1,1",
      "0,1,0,1",
      "1,1,0,1",
      "1,1,1,0"
    ],
    "answer": 2,
    "steps": [
      {
        "prompt": "X＝0なら、どちらがZをそのまま返す？",
        "choices": [
          "0 AND Z",
          "0 OR Z"
        ],
        "answer": 1,
        "why": "ORの相手が0なら結果はZそのもの。"
      },
      {
        "prompt": "X＝1なら、どちらがZをそのまま返す？",
        "choices": [
          "1 AND Z",
          "1 OR Z"
        ],
        "answer": 0,
        "why": "ANDの相手が1なら結果はZそのもの。"
      }
    ],
    "why": "X＝0なら0 OR Z＝Z。X＝1なら1 AND Z＝Z。前半2行はOR欄、後半2行はAND欄を読む。",
    "year": "令和6年度 科目A",
    "no": "問1",
    "url": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/eid2eo0000007g1d-att/2024r06_fe_kamoku_a_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/eid2eo0000007g1d-att/2024r06_fe_kamoku_a_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-r6-2",
    "topic": "木構造・探索",
    "title": "同じ格納先を探す",
    "prompt": "英小文字のASCIIコードの十進表記の一の位を格納先にする。a＝97から順にコードが1ずつ増えるとき、格納先が一致する組は？",
    "choices": [
      "a と i",
      "b と r",
      "c と l",
      "d と x"
    ],
    "answer": 3,
    "steps": [
      {
        "prompt": "一の位が等しくなるコードの差は？",
        "choices": [
          "2の倍数",
          "10の倍数",
          "26の倍数"
        ],
        "answer": 1,
        "why": "10で割った余りが等しければ同じ箱に入る。"
      },
      {
        "prompt": "d と x の文字位置の差は？",
        "choices": [
          "19",
          "20",
          "21"
        ],
        "answer": 1,
        "why": "dは4文字目、xは24文字目なので24−4。"
      }
    ],
    "why": "d＝100、x＝120なのでともに格納先0。他の組の文字の距離は順に8、16、9で、10の倍数ではない。",
    "year": "令和6年度 科目A",
    "no": "問2",
    "url": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/eid2eo0000007g1d-att/2024r06_fe_kamoku_a_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/eid2eo0000007g1d-att/2024r06_fe_kamoku_a_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-r6-3",
    "topic": "性能計算",
    "title": "キャッシュの損得が釣り合う点",
    "prompt": "ヒット時とミス時の時間は、CPU Xが40 ns・400 ns、Yが20 ns・580 ns。両者のヒット率は等しい。平均時間が等しくなるヒット率は？",
    "choices": [
      "0.75",
      "0.90",
      "0.95",
      "0.96"
    ],
    "answer": 1,
    "steps": [
      {
        "prompt": "ヒット時にXはYより何ns遅い？",
        "choices": [
          "20 ns",
          "40 ns",
          "60 ns"
        ],
        "answer": 0,
        "why": "40−20＝20。"
      },
      {
        "prompt": "ミス1回分の差を打ち消すヒット回数は？",
        "choices": [
          "4回",
          "8回",
          "9回"
        ],
        "answer": 2,
        "why": "ミスで580−400＝180 nsを取り返すので180÷20＝9。"
      }
    ],
    "why": "ヒット1回でXは20 ns損し、ミス1回で180 ns得する。ヒット9回とミス1回で相殺され、割合は9÷10＝0.90。",
    "year": "令和6年度 科目A",
    "no": "問3",
    "url": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/eid2eo0000007g1d-att/2024r06_fe_kamoku_a_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/eid2eo0000007g1d-att/2024r06_fe_kamoku_a_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-r6-4",
    "topic": "稼働率",
    "title": "修理と故障間隔の改善",
    "prompt": "平均故障間隔3,000時間を20％伸ばし、平均修理時間1,000時間を10％短くする。翌年度の稼働率は？",
    "choices": [
      "69％",
      "73％",
      "77％",
      "80％"
    ],
    "answer": 3,
    "steps": [
      {
        "prompt": "改善後の故障間隔は？",
        "choices": [
          "2,400時間",
          "3,200時間",
          "3,600時間"
        ],
        "answer": 2,
        "why": "3,000×1.2＝3,600。"
      },
      {
        "prompt": "修理時間に掛ける係数は？",
        "choices": [
          "0.9",
          "1.1",
          "0.1"
        ],
        "answer": 0,
        "why": "10％短縮すると元の90％が残る。"
      }
    ],
    "why": "改善後は3,600時間動いて900時間修理する。3,600÷(3,600＋900)＝0.80。",
    "year": "令和6年度 科目A",
    "no": "問4",
    "url": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/eid2eo0000007g1d-att/2024r06_fe_kamoku_a_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/eid2eo0000007g1d-att/2024r06_fe_kamoku_a_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-s-2",
    "topic": "基数変換",
    "title": "整数を下の桁から分解",
    "prompt": "正の整数j（100未満）を8ビットにする。各回、配列の次の要素に下位から1桁を書き、次の桁の計算へ進む。正しい手順は？",
    "choices": [
      "jを商に更新してから余りを書く",
      "jを余りに更新してから商を書く",
      "商を書いてからjを余りに更新",
      "余りを書いてからjを商に更新"
    ],
    "answer": 3,
    "steps": [
      {
        "prompt": "11の最下位ビットは何で分かる？",
        "choices": [
          "11÷2の整数商",
          "11÷2の余り"
        ],
        "answer": 1,
        "why": "奇数の最下位は1、偶数なら0。"
      },
      {
        "prompt": "11からその1桁を取り除くと次のjは？",
        "choices": [
          "1",
          "5",
          "6"
        ],
        "answer": 1,
        "why": "11÷2の整数商は5。2進数では1011が101になる。"
      }
    ],
    "why": "更新前のjを2で割った余りが最下位ビット。書いた後で整数商に入れ替えると、残りの桁が1つずつ右へ寄る。",
    "year": "2022年公開 基本情報技術者試験（科目A試験）サンプル問題セット",
    "no": "問2",
    "url": "https://www.ipa.go.jp/shiken/syllabus/henkou/2022/ssf7ph000000h5tb-att/fe_kamoku_a_set_sample_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/syllabus/henkou/2022/ssf7ph000000h5tb-att/fe_kamoku_a_set_sample_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-s-4",
    "topic": "状態遷移",
    "title": "矢印に沿って出力をつなぐ",
    "prompt": "初期S1。入力0なら全状態からS1へ移り0を出す。入力1ではS1→S2で0、S2→S3とS3→S3で1を出す。0011001110を左から読むと出力は？",
    "choices": [
      "0001000110",
      "0001001110",
      "0010001000",
      "0011111110"
    ],
    "answer": 0,
    "steps": [
      {
        "prompt": "S1で最初の1を読むと出力は？",
        "choices": [
          "0",
          "1"
        ],
        "answer": 0,
        "why": "S1からS2へ移るときに出すのは0。"
      },
      {
        "prompt": "S2で続けて1を読むと次の状態は？",
        "choices": [
          "S1",
          "S2",
          "S3"
        ],
        "answer": 2,
        "why": "2つ目の1でS3に入り、ここで1を出す。"
      }
    ],
    "why": "0が来るたびS1に戻る。連続した1の最初は0、2個目以降は1。00｜11｜00｜111｜0 の出力は00｜01｜00｜011｜0。",
    "year": "2022年公開 基本情報技術者試験（科目A試験）サンプル問題セット",
    "no": "問4",
    "url": "https://www.ipa.go.jp/shiken/syllabus/henkou/2022/ssf7ph000000h5tb-att/fe_kamoku_a_set_sample_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/syllabus/henkou/2022/ssf7ph000000h5tb-att/fe_kamoku_a_set_sample_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-s-7",
    "topic": "木構造・探索",
    "title": "桁を足して格納位置を決める",
    "prompt": "5桁のキーについて、各桁を足した値を13で割った余りを配列の添字とする。キー54321の添字は？",
    "choices": [
      "1",
      "2",
      "7",
      "11"
    ],
    "answer": 1,
    "steps": [
      {
        "prompt": "13で割る対象は？",
        "choices": [
          "54321全体",
          "各桁の合計",
          "最初と最後の積"
        ],
        "answer": 1,
        "why": "このハッシュ関数は数字を一桁ずつ足す。"
      },
      {
        "prompt": "各桁の合計は？",
        "choices": [
          "14",
          "15",
          "16"
        ],
        "answer": 1,
        "why": "両端から5＋1、4＋2を作ると6＋6＋3。"
      }
    ],
    "why": "5＋4＋3＋2＋1＝15。13が1回入り、15−13＝2が残る。",
    "year": "2022年公開 基本情報技術者試験（科目A試験）サンプル問題セット",
    "no": "問7",
    "url": "https://www.ipa.go.jp/shiken/syllabus/henkou/2022/ssf7ph000000h5tb-att/fe_kamoku_a_set_sample_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/syllabus/henkou/2022/ssf7ph000000h5tb-att/fe_kamoku_a_set_sample_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-s-8",
    "topic": "アルゴリズム",
    "title": "再帰の戻り値を積み上げる",
    "prompt": "関数fは、nが1以下なら1を返し、それ以外はnとf(n−1)の和を返す。f(5)の値は？",
    "choices": [
      "6",
      "9",
      "15",
      "25"
    ],
    "answer": 2,
    "steps": [
      {
        "prompt": "値が確定して再帰が止まるのは？",
        "choices": [
          "f(5)",
          "f(2)",
          "f(1)"
        ],
        "answer": 2,
        "why": "5から1ずつ減らすと初めて条件を満たすのは1。"
      },
      {
        "prompt": "f(3)まで戻った時点の値は？",
        "choices": [
          "3",
          "6",
          "9"
        ],
        "answer": 1,
        "why": "1を返し、2を足し、さらに3を足す。"
      }
    ],
    "why": "最深部でf(1)＝1が確定。戻る順にf(2)＝3、f(3)＝6、f(4)＝10、f(5)＝15。",
    "year": "2022年公開 基本情報技術者試験（科目A試験）サンプル問題セット",
    "no": "問8",
    "url": "https://www.ipa.go.jp/shiken/syllabus/henkou/2022/ssf7ph000000h5tb-att/fe_kamoku_a_set_sample_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/syllabus/henkou/2022/ssf7ph000000h5tb-att/fe_kamoku_a_set_sample_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-s-11",
    "topic": "性能計算",
    "title": "誤り訂正に足すビット数",
    "prompt": "データバス幅が2ⁿビットのとき、冗長ビットをn＋2個使う設計である。128ビット幅では何個必要？",
    "choices": [
      "7",
      "8",
      "9",
      "10"
    ],
    "answer": 2,
    "steps": [
      {
        "prompt": "設計式にそのまま入れる文字は？",
        "choices": [
          "バス幅そのもの",
          "バス幅を2の累乗にした指数"
        ],
        "answer": 1,
        "why": "nは2ⁿの肩に載る数。"
      },
      {
        "prompt": "64＝2⁶を2倍すると指数は？",
        "choices": [
          "5",
          "7",
          "12"
        ],
        "answer": 1,
        "why": "2をもう一度掛けるので指数が1増える。"
      }
    ],
    "why": "2⁷＝128なのでn＝7。与えられた設計式7＋2から9ビット。",
    "year": "2022年公開 基本情報技術者試験（科目A試験）サンプル問題セット",
    "no": "問11",
    "url": "https://www.ipa.go.jp/shiken/syllabus/henkou/2022/ssf7ph000000h5tb-att/fe_kamoku_a_set_sample_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/syllabus/henkou/2022/ssf7ph000000h5tb-att/fe_kamoku_a_set_sample_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-s-13",
    "topic": "性能計算",
    "title": "何台止まると縮退する？",
    "prompt": "同じ性能の20台が各70％の負荷を処理。停止した台の仕事は残りで均等に分担する。1台当たり90％を超える最小の停止台数は？",
    "choices": [
      "2台",
      "3台",
      "4台",
      "5台"
    ],
    "answer": 3,
    "steps": [
      {
        "prompt": "全仕事は満載何台分？",
        "choices": [
          "7台",
          "14台",
          "18台"
        ],
        "answer": 1,
        "why": "20×0.70＝14。"
      },
      {
        "prompt": "4台止まったとき残り1台の負荷は？",
        "choices": [
          "70％",
          "87.5％",
          "90％"
        ],
        "answer": 1,
        "why": "16台で14台分を分け、14÷16＝0.875。"
      }
    ],
    "why": "総仕事は満載14台分。16台稼働なら14÷16＝87.5％、15台なら14÷15≒93.3％。20−15＝5台停止が境。",
    "year": "2022年公開 基本情報技術者試験（科目A試験）サンプル問題セット",
    "no": "問13",
    "url": "https://www.ipa.go.jp/shiken/syllabus/henkou/2022/ssf7ph000000h5tb-att/fe_kamoku_a_set_sample_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/syllabus/henkou/2022/ssf7ph000000h5tb-att/fe_kamoku_a_set_sample_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-s-15",
    "topic": "ネットワーク",
    "title": "受信待ちバッファの容量",
    "prompt": "空のバッファに毎秒Sずつ入り、毎秒Rずつ出る。S＞Rで送信時間はT秒、次の送信までには空になる。あふれない容量Lの条件は？",
    "choices": [
      "L＜(R−S)T",
      "L＜(S−R)T",
      "L≧(R−S)T",
      "L≧(S−R)T"
    ],
    "answer": 3,
    "steps": [
      {
        "prompt": "1秒ごとにたまる量は？",
        "choices": [
          "S＋R",
          "S−R",
          "S÷R"
        ],
        "answer": 1,
        "why": "同じ1秒に受信側がRだけ取り出せる。"
      },
      {
        "prompt": "残量が最大なのは？",
        "choices": [
          "送信開始時",
          "送信区間の終わり"
        ],
        "answer": 1,
        "why": "送信中は毎秒同じ正の差だけ増え続ける。"
      }
    ],
    "why": "1秒でS−R増え、T秒後に最大(S−R)Tとなる。その全量以上の容量が必要。",
    "year": "2022年公開 基本情報技術者試験（科目A試験）サンプル問題セット",
    "no": "問15",
    "url": "https://www.ipa.go.jp/shiken/syllabus/henkou/2022/ssf7ph000000h5tb-att/fe_kamoku_a_set_sample_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/syllabus/henkou/2022/ssf7ph000000h5tb-att/fe_kamoku_a_set_sample_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-s-17",
    "topic": "アルゴリズム",
    "title": "空き最大の媒体に割り当てる",
    "prompt": "同容量の空媒体A・B・Cに、90,30,40,40,70,30 MBを順に置く。毎回空き最大の媒体を選び、同点はA、B、Cの順。割当量の多い順は？",
    "choices": [
      "A,B,C",
      "A,C,B",
      "B,A,C",
      "C,B,A"
    ],
    "answer": 3,
    "steps": [
      {
        "prompt": "空き最大の媒体は、使用量がどういう媒体？",
        "choices": [
          "最大",
          "最小"
        ],
        "answer": 1,
        "why": "満杯の大きさが等しいので、使った量が少ないほど空きが多い。"
      },
      {
        "prompt": "最初の3個を置いた後、次の40 MBはどこへ？",
        "choices": [
          "A",
          "B",
          "C"
        ],
        "answer": 1,
        "why": "使用量が90・30・40なのでBの空きが最大。"
      }
    ],
    "why": "初めの3個で使用量は(90,30,40)。次の40はB、70はC、最後の30はB。結果(90,100,110)なのでC,B,A。",
    "year": "2022年公開 基本情報技術者試験（科目A試験）サンプル問題セット",
    "no": "問17",
    "url": "https://www.ipa.go.jp/shiken/syllabus/henkou/2022/ssf7ph000000h5tb-att/fe_kamoku_a_set_sample_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/syllabus/henkou/2022/ssf7ph000000h5tb-att/fe_kamoku_a_set_sample_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-s-26",
    "topic": "ネットワーク",
    "title": "伝送効率を含めた転送時間",
    "prompt": "12 MBを、伝送効率50％、公称1.5 Mbit/sの伝送路で送る。必要な秒数は？",
    "choices": [
      "16秒",
      "32秒",
      "64秒",
      "128秒"
    ],
    "answer": 3,
    "steps": [
      {
        "prompt": "12 MBは何Mbit？",
        "choices": [
          "1.5 Mbit",
          "24 Mbit",
          "96 Mbit"
        ],
        "answer": 2,
        "why": "1バイトが8ビットなので12×8。"
      },
      {
        "prompt": "データに使える速度は？",
        "choices": [
          "0.75 Mbit/s",
          "1.5 Mbit/s",
          "3 Mbit/s"
        ],
        "answer": 0,
        "why": "1.5×0.5で求める。"
      }
    ],
    "why": "実際に使える0.75 Mbit/sで96 Mbitを送る。96÷0.75＝128秒。",
    "year": "2022年公開 基本情報技術者試験（科目A試験）サンプル問題セット",
    "no": "問26",
    "url": "https://www.ipa.go.jp/shiken/syllabus/henkou/2022/ssf7ph000000h5tb-att/fe_kamoku_a_set_sample_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/syllabus/henkou/2022/ssf7ph000000h5tb-att/fe_kamoku_a_set_sample_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-h-1",
    "topic": "基数変換",
    "title": "分数を二進小数に直す",
    "prompt": "十進数の7/32と同じ値をもつ二進小数は？",
    "choices": [
      "0.001011",
      "0.001101",
      "0.00111",
      "0.0111"
    ],
    "answer": 2,
    "steps": [
      {
        "prompt": "32は2の何乗？",
        "choices": [
          "4乗",
          "5乗",
          "6乗"
        ],
        "answer": 1,
        "why": "2×2×2×2×2＝32。"
      },
      {
        "prompt": "7を2進数で書くと？",
        "choices": [
          "101",
          "110",
          "111"
        ],
        "answer": 2,
        "why": "4＋2＋1＝7。"
      }
    ],
    "why": "分母32＝2⁵。分子7を5ビットで00111と書き、小数点の右へ置けば0.00111。各桁の和は1/8＋1/16＋1/32＝7/32。",
    "year": "平成31年度 春期 午前",
    "no": "問1",
    "url": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_fe_am_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_fe_am_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-h-2",
    "topic": "論理回路",
    "title": "パリティだけを取り除く",
    "prompt": "8ビットの最上位を0にし、残り7ビットをそのまま保持したい。使う演算と16進マスクは？",
    "choices": [
      "AND 0F",
      "OR 0F",
      "AND 7F",
      "XOR FF"
    ],
    "answer": 2,
    "steps": [
      {
        "prompt": "ビットxをそのまま返す演算は？",
        "choices": [
          "x AND 0",
          "x AND 1"
        ],
        "answer": 1,
        "why": "x＝0とx＝1の両方で入力通りの値が得られる。"
      },
      {
        "prompt": "必要なマスクの最上位ビットは？",
        "choices": [
          "0",
          "1"
        ],
        "answer": 0,
        "why": "ANDの相手を0にすると元の値にかかわらず0になる。"
      }
    ],
    "why": "ANDのマスクで、消す位置を0、残す位置を1にする。01111111を4桁ずつ区切ると0111＝7、1111＝F。",
    "year": "平成31年度 春期 午前",
    "no": "問2",
    "url": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_fe_am_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_fe_am_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-h-3",
    "topic": "論理回路",
    "title": "命題を順番に確定する",
    "prompt": "Pは真で、(NOT P) OR Q と (NOT Q) OR R も真である。Q・Rの真偽は？",
    "choices": [
      "偽・偽",
      "偽・真",
      "真・偽",
      "真・真"
    ],
    "answer": 3,
    "steps": [
      {
        "prompt": "Pが真ならNOT Pは？",
        "choices": [
          "真",
          "偽"
        ],
        "answer": 1,
        "why": "NOTは真偽を反転する。"
      },
      {
        "prompt": "偽 OR Q が真ならQは？",
        "choices": [
          "真",
          "偽"
        ],
        "answer": 0,
        "why": "ORはどちらか一方以上が真なら真。"
      }
    ],
    "why": "NOT Pは偽なので最初の式が真になるにはQが真。するとNOT Qも偽になり、2番目の式を真にするのはR。",
    "year": "平成31年度 春期 午前",
    "no": "問3",
    "url": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_fe_am_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_fe_am_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-h-7",
    "topic": "アルゴリズム",
    "title": "互除法の比較回数",
    "prompt": "876と204から始め、2数を1回比較する。等しければ終了し、異なれば大きい方から小さい方を1回引いて繰り返す。終了判定を含め比較は何回？",
    "choices": [
      "4回",
      "9回",
      "10回",
      "11回"
    ],
    "answer": 3,
    "steps": [
      {
        "prompt": "876から204を4回引くと？",
        "choices": [
          "60",
          "84",
          "204"
        ],
        "answer": 0,
        "why": "876−816＝60。ここで大小が入れ替わる。"
      },
      {
        "prompt": "引き算の回数と比較の回数の関係は？",
        "choices": [
          "同じ",
          "比較が1回多い",
          "引き算が1回多い"
        ],
        "answer": 1,
        "why": "最後は等しいと確認するだけで引かない。"
      }
    ],
    "why": "引くたびに(672,204)→(468,204)→(264,204)→(60,204)→(60,144)→(60,84)→(60,24)→(36,24)→(12,24)→(12,12)。引き算10回の後、等しいと判定する比較がもう1回。",
    "year": "平成31年度 春期 午前",
    "no": "問7",
    "url": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_fe_am_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_fe_am_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-h-11",
    "topic": "性能計算",
    "title": "文字の高さをドットに換算",
    "prompt": "解像度96 dpiで、高さ12ポイントの文字を表示する。1ポイント＝1/72インチなら、高さは何ドット？",
    "choices": [
      "8",
      "9",
      "12",
      "16"
    ],
    "answer": 3,
    "steps": [
      {
        "prompt": "12ポイントは何インチ？",
        "choices": [
          "1/6",
          "6",
          "1/12"
        ],
        "answer": 0,
        "why": "12×(1/72)＝1/6インチ。"
      },
      {
        "prompt": "dpiの意味は？",
        "choices": [
          "1ドットのインチ数",
          "1インチ当たりのドット数"
        ],
        "answer": 1,
        "why": "96 dpiなら1インチの長さに96個の点が並ぶ。"
      }
    ],
    "why": "インチに直してから1インチ当たりの点数を掛ける。12÷72×96＝16。",
    "year": "平成31年度 春期 午前",
    "no": "問11",
    "url": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_fe_am_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_fe_am_ans.pdf",
    "kind": "公式問題の改変"
  },
  {
    "id": "ipa-h-14",
    "topic": "稼働率",
    "title": "直列と並列を組み合わせる",
    "prompt": "稼働率aのサーバが必須。各bの端末3台は1台以上、各cのプリンタ2台は1台以上が必要。機器は独立しLANは常に動く。全体の稼働率は？",
    "choices": [
      "a×b³×c²",
      "a×(1−b³)×(1−c²)",
      "a×(1−b)³×(1−c)²",
      "a×{1−(1−b)³}×{1−(1−c)²}"
    ],
    "answer": 3,
    "steps": [
      {
        "prompt": "端末3台がすべて停止する確率は？",
        "choices": [
          "b³",
          "(1−b)³",
          "3×(1−b)"
        ],
        "answer": 1,
        "why": "1台の停止確率は1−b。独立な3台分を掛ける。"
      },
      {
        "prompt": "1台以上動く確率に変えるには？",
        "choices": [
          "1から全停止確率を引く",
          "全停止確率を2で割る"
        ],
        "answer": 0,
        "why": "全停止と少なくとも1台の稼働は、重ならず全ての場合を尽くす。"
      }
    ],
    "why": "端末群が使えないのは3台とも停止した場合だけ。プリンタ群も同様。サーバ・端末群・プリンタ群の三条件は全て必要なので掛ける。",
    "year": "平成31年度 春期 午前",
    "no": "問14",
    "url": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_fe_am_qs.pdf",
    "keyUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_fe_am_ans.pdf",
    "kind": "公式問題の改変"
  }
];
