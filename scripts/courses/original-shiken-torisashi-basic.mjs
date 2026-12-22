export default {
  id: 'shikenbisha-vs-torisashi--basic',
  title: '鳥刺しへの四間飛車：銀を足してから飛車を寄せる',
  titleEn: 'Fourth File Rook against Torisashi: Add the Silver before Transferring the Rook',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '鳥刺しの左銀と角７九、対する四間飛車の銀４三・飛車３二という標準的な構想を、新ペタショック定跡（MIT）の候補手と照合。守備の変化と高美濃への比較を独立に構成し、説明を新しく執筆。',
  goalFormation: '先手鳥刺しの角７九・左銀４六に対し、後手は銀３二を４三へ進めて３四の守りを増やしてから飛車を３二へ移す。玉８二・銀７二・金５二も確認する。',
  goalLabel: '準備の一手で増えた守りを見つける',
  ideas: [
    {
      ja: '相手が角道を開けずに角を一番下へ引いたら、新しい斜線を先までたどります。前へ出る銀とその線が重なる升が、次に攻められる場所です。',
      en: 'When they keep the bishop’s pawn closed and pull the bishop back to the first rank, trace its new diagonal. Where that line meets the advancing silver is where they will attack.',
    },
    {
      ja: '狙われる筋へ飛車を回す前に、まず歩へ銀の守りを付けます。飛車の前に自分の角がいる間は利きが届かないので、本当に守っている駒だけを数えます。',
      en: 'Before you bring the rook to the threatened file, give the pawn a silver’s protection. While your own bishop stands in front of the rook it guards nothing, so count only pieces that really reach.',
    },
    {
      ja: 'ぶつかった歩に銀の守りが付いていれば、急いで取る必要はありません。相手から取ってくればこちらの銀が前へ出るので、その一手で玉の上を厚くします。',
      en: 'When a pawn in contact is already protected by your silver, you need not rush to take. If they capture, your silver comes forward, so use the free move to thicken the area above your king.',
    },
  ],
  goalSfen: 'ln1g3nl/1ks1g1r2/pppppsbpp/5pp2/6PP1/4PS2P/PPPP1P3/2K2S1R1/LNBG1G1NL w - 1',
  rootComment:
    '先手が左の銀を中央から繰り出し、角を７九に引いて３筋を狙う「鳥刺し」への備え方です。先手は角道の歩を突かないので角交換は起こりにくく、銀と角が３筋に集まります。後手は狙われる３四の歩を先に銀で守り、飛車も同じ筋へ回して迎え撃ちます。',
  rootCommentEn:
    'Prepare for Torisashi, in which Sente brings the left silver through the center and pulls the bishop back to 7i to aim at the third file. Sente leaves the bishop’s own diagonal closed, so a trade is unlikely, and the silver and bishop gather against Gote’s third file. Gote first guards the pawn on 3d with a silver and then moves the rook to the same file.',
  line: {
    moves: '7i6h 3c3d 5g5f 4c4d 6h5g 8b4b 2g2f 5a6b 2f2e 7a7b 8h7i 2b3c 5i6h 6b7a 6h7h 7a8b 3i4h 3a3b 3g3f 4a5b 1g1f 3b4c 5g4f 4b3b 3f3e',
    asks: {
      11: '２筋の歩が伸びてきました。角を働かせながら、▲２四歩の交換を受ける手はどれですか？',
      15: '７二の銀に横を守ってもらえる、美濃囲いの位置へ玉を収めてください。',
      21: '先手は３筋を狙っています。３四の歩に銀の守りを付ける手はどれですか？',
      23: '先手の銀が出て、攻める筋がはっきりしました。戦いになる場所へ大駒を回す手はどれですか？',
    },
    asksEn: {
      11: 'The second-file pawn has advanced. Which bishop move meets the ▲2四歩 trade?',
      15: 'Settle the king on the Mino square where the silver on 7b guards its side.',
      21: 'Sente is aiming at the third file. Which move gives your pawn on 3d the protection of a silver?',
      23: 'Sente’s silver has shown where the attack will come. Which move brings a major piece to that front?',
    },
    notes: {
      0: '▲６八銀。角道を開けず、左の銀から動かすのが鳥刺しの出だしです。',
      3: '△４四歩。先手の角道は閉じていますが、銀が中央から出てくる前に４筋の位置を確保します。',
      4: '▲５七銀で中央へ出て、４六や３五への進出を見ています。',
      5: '△４二飛で四間飛車に構え、銀が出てくる４筋に備えます。',
      9: '△７二銀で玉の横を先に固めます。',
      10: '▲７九角。引いた角を右上の斜線で使い、３五や２四を狙う構えです。',
      11: '△３三角で２四を守ります。先手の角と飛車が２四に集まる前の備えです。',
      15: '△８二玉で美濃囲いの玉の位置に収まり、攻められる３筋から遠ざかりました。',
      17: '△３二銀は４三へ出るための中継点です。この位置では３四の歩をまだ守れていません。',
      19: '△５二金で玉の横の守りを厚くします。',
      21: '△４三銀で３四の歩を守りました。▲３五歩△同歩▲同銀のような攻めにも、銀で前線を支えられます。',
      22: '▲４六銀で３五に利かせます。銀がどけば７九の角も同じ斜線で３五まで届く、二段構えの攻めです。',
      23: '△３二飛と回り、３筋の歩が交換された後の反撃を用意します。今は３三の角が前にいるので、飛車はまだ直接利いていません。',
      24: '▲３五歩で仕掛けてきました。△同歩なら▲同銀と、角の利きに支えられた銀が前へ出ます。',
    },
    notesEn: {
      0: '▲6八銀 starts Torisashi by developing the left silver without opening the bishop line.',
      3: '△4四歩 secures space on the fourth file before the silver arrives, even though Sente’s bishop line is closed.',
      4: '▲5七銀 reaches the center with 4f and 3e in view.',
      5: '△4二飛 takes up the Fourth File Rook against a silver coming through the center.',
      9: '△7二銀 strengthens the king’s side early.',
      10: '▲7九角 retreats the bishop to use the other diagonal toward 3e and 2d.',
      11: '△3三角 guards 2d before Sente’s bishop and rook can combine there.',
      15: '△8二玉 settles on the Mino king square, far from the third file.',
      17: '△3二銀 is a stop on the way to 4c. From here it does not yet guard the pawn on 3d.',
      19: '△5二金 thickens the defense at the king’s side.',
      21: '△4三銀 protects 3d, so the silver can hold the front if Sente attacks with ▲3五歩.',
      22: '▲4六銀 covers 3e. If the silver moves on, the bishop on 7i also reaches 3e along the same diagonal.',
      23: '△3二飛 prepares counterplay once the third-file pawns are exchanged. The bishop on 3c still stands in front of the rook for now.',
      24: '▲3五歩 starts the attack. After △同歩 ▲同銀 the silver advances with the bishop’s support.',
    },
    comment:
      '銀４三による３四の守りを用意してから、飛車を３二へ移しました。角３三が飛車の前を止め、先手の角７九も銀４六に止められています。駒の名前だけで攻めや守りの枚数を数えず、実際の途中の駒を確かめます。',
    commentEn:
      'The silver established control of 3d before the rook moved to 3b. Bishop 3c blocks that rook line, while Sente’s silver on 4f blocks bishop 7i. Count actual open lines and intervening pieces rather than inferring attackers or defenders from piece names alone.',
    branches: [
      {
        kind: 'alt',
        moves: '6c6d 9g9f 5b6c 1f1e 7c7d',
        asks: {
          2: '歩を進めて空いた場所を使い、囲いを上へ広げる手はどれですか？',
          4: '金が前の歩を支えられるようになりました。桂が跳ねる場所も作る手はどれですか？',
        },
        asksEn: {
          2: 'Which move uses the space behind your pawn to extend the castle upward?',
          4: 'Your gold can now support the pawns ahead of it. Which move also makes room for a knight jump?',
        },
        notes: {
          0: '△６四歩。３四は銀が守っているので、すぐに取り合わず囲いを広げに行きます。',
          1: '先手が▲９六歩とすぐ取り合わない応手を選びます。',
          2: '△６三金で高美濃の形になり、玉の上部が厚くなります。金は６四の歩を守り、７二の銀に支えられています。',
          4: '△７四歩で、次に△７三桂と使えます。この歩も６三の金が守っています。',
        },
        notesEn: {
          0: '△6四歩. The silver protects 3d, so Gote does not have to capture at once and can expand the castle.',
          1: 'Sente selects ▲9六歩 instead of an immediate exchange.',
          2: '△6三金 forms a High Mino and thickens the area above the king. The gold guards 6d and is supported by the silver on 7b.',
          4: '△7四歩 prepares △7三桂. The gold on 6c protects this pawn as well.',
        },
        comment:
          '玉８二・銀７二・金６三へ守りを組み替えました。これは相手が静かな応手を選んだ比較で、角を交換すれば必ず得になるとか、ここから強制的に攻め込めるという主張ではありません。３筋の歩交換が始まれば、銀４三による取り返しも読み直します。',
        commentEn:
          'The shelter now uses king 8b, silver 7b and gold 6c. This comparison includes selected quiet replies, with no claim of an automatically profitable bishop exchange or forced counterattack. Recalculate silver 4c’s recaptures if the third-file exchange begins.',
      },
    ],
  },
}
