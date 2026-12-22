export default {
  id: 'sankenbisha-vs-bougin--53kin',
  title: '三間飛車の５三金型：銀を追う歩と角の経路',
  titleEn: 'Third File Rook with Gold 5c: A Pawn against the Silver and a Bishop Route',
  myStrategy: 'sankenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '三間飛車の５三金・４三銀型という標準的な守備配置を新ペタショック定跡（MIT）の候補手と照合し、独立した比較手順を構成。説明はこのアプリ用に新しく執筆。',
  goalFormation: '後手は飛車３二・金５三・銀４三、玉８二と銀７二で構える。３筋の歩交換後の歩打ちで銀に当てる例と、香１二から角を７三へ使い直す準備を読む。',
  goalLabel: '金と銀が守る升を確かめる',
  ideas: [
    {
      ja: '相手の銀が飛車の前の歩のすぐ後ろへ来たら、次は隣の筋で歩をぶつけ、取り返しながら銀が前へ出てきます。その前に、狙われる二つの歩へ金と銀を利かせておきます。',
      en: 'When their silver settles right behind the rook’s pawn, they will clash on the next file and bring the silver forward by recapturing. Before that, cover the pawns it is heading for with a gold and a silver.',
    },
    {
      ja: '攻められる筋で、自分の飛車の前に角がいたら、歩が交換される前に角を引きます。飛車がその筋を直接守れるようになり、角は別の斜線から反撃に回れます。',
      en: 'When your bishop stands in front of your rook on the file they are attacking, pull it back before the pawns are traded. The rook then defends the file directly, and the bishop can return on another diagonal as a counterattacker.',
    },
    {
      ja: '歩交換で前へ出た銀には、手に入れた歩をその正面へ打ちます。守りのある升なら、銀は下がるか、損な取り合いに入るかしかありません。攻めが一度止まり、あなたの手番が生まれます。',
      en: 'When a silver comes forward through a pawn trade, drop the pawn you gained right in front of it, on a guarded square. It must go back or enter a losing exchange, and their attack pauses while you get time.',
    },
    {
      ja: '同じ升を金と銀のどちらでも取り返せるなら、銀から取ります。相手にもう一枚取られるかもしれないので、先に出す駒は安いほうがよく、最後に取る駒は手元に残ります。',
      en: 'If a gold or a silver can recapture on the same square, take with the silver first. The piece that goes in first may be taken, so let it be the cheaper one; the last to capture stays on the board.',
    },
  ],
  goalSfen: 'ln1g3nl/1ks3r2/ppp1gsbp1/3pppp1p/7P1/2P1PPPSP/PP1PS4/1BK1G2R1/LN1G3NL b - 1',
  rootComment:
    '後手の三間飛車に、先手が右銀を２六まで進めて３筋を破ろうとする棒銀を受けます。金を５三、銀を４三に置いて４四と３四を守り、角は交換が始まる前に３筋から外して反撃に使います。先手の銀が前に出たときは、取った歩を打って追い返せるか、その歩を守る駒がいるかを確かめてください。',
  rootCommentEn:
    'As Gote with Third File Rook, defend against the climbing silver that goes to 2f and tries to break the third file. A gold on 5c and a silver on 4c guard 4d and 3d, while the bishop leaves the third file before the exchange and returns as a counterattacker. When Sente’s silver advances, see whether a captured pawn can be dropped to push it back, and whether that pawn is protected.',
  line: {
    moves:
      '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b3b 5g5f 3a4b 5i6h 5a6b 6h7h 6b7b 4i5h 7b8b 7i6h 7a7b 6h5g 4a5b 3g3f 5c5d 4g4f 6c6d 4h3g 5b5c 3g2f 4b4c 1g1f 1c1d',
    notes: {
      3: '△４四歩。角交換を避け、囲う時間を作ります。',
      5: '△３三角。２四に利かせて、飛車先の歩交換を防ぎます。',
      7: '△３二飛。３三の角を支え、先手が攻めてくる３筋を飛車でも守れるようにします。',
      9: '△４二銀。３三の角を支えながら、４三へ上がる準備をします。',
      15: '△８二玉。棒銀が来る２筋と３筋から、玉を遠ざけました。',
      17: '△７二銀。玉の横を固め、飛車側で戦いが始まっても玉に響きにくくします。',
      19: '△５二金。囲いにつなげながら、次に５三へ出て中央を守ることもできます。',
      24: '▲３七銀。２六か４六へ出て、３筋の攻めに加わる準備です。',
      25: '△５三金。４四に利かせて角の負担を減らします。角が３筋から離れても、４四の歩を守れる形です。玉からは離れるので、７二の銀が囲いを支えます。',
      26: '▲２六銀。次に▲３五歩と突き、銀を３五へ進める棒銀の狙いです。',
      27: '△４三銀。３四の歩を支えます。金と合わせて４四も二枚で守れました。',
      28: '▲１六歩。端からも攻められるようにし、２六の銀の横を広げました。',
      29: '△１四歩。先手の歩が１五まで伸びるのを防ぎます。',
    },
    notesEn: {
      3: '△4四歩 avoids a bishop exchange and gives time to castle.',
      5: '△3三角 covers 2d and prevents the rook-pawn exchange.',
      7: '△3二飛 supports the bishop on 3c and brings the rook to the file Sente will attack.',
      9: '△4二銀 supports the bishop on 3c and prepares to rise to 4c.',
      15: '△8二玉 moves the king away from the side where the climbing silver will come.',
      17: '△7二銀 closes the king’s side, so a fight near the rook has less effect on the king.',
      19: '△5二金 joins the castle and can also step to 5c to guard the center.',
      24: '▲3七銀 can go to 2f or 4f to join an attack on the third file.',
      25: '△5三金 covers 4d and relieves the bishop, which can now leave without losing that pawn. The gold leaves the king, so the silver on 7b must hold the castle.',
      26: '▲2六銀 prepares ▲3五歩 and an advance of the silver to 3e.',
      27: '△4三銀 supports the pawn on 3d and, together with the gold, gives 4d two defenders.',
      28: '▲1六歩 adds the option of an edge attack beside the silver on 2f.',
      29: '△1四歩 stops Sente’s edge pawn from advancing to 1e for free.',
    },
    asks: {
      7: '先手の右銀が動き始めました。３三の角を支え、攻められそうな筋を守る飛車の置き場所はどこですか？',
      25: '先手の銀が近づき、４四の歩は角だけで守っています。金を中央で働かせて、角が動けるようにするにはどうしますか？',
      27: '先手は次に３筋の歩をぶつけられます。３四の歩に守りを付けておく手はどれですか？',
    },
    asksEn: {
      7: 'Sente’s right silver is on the move. Where can your rook support the bishop on 3c and defend the file likely to be attacked?',
      25: 'Sente’s silver is coming, and only the bishop guards your pawn on 4d. How can a gold work in the center so the bishop is free to move?',
      27: 'Sente can challenge the third-file pawn next. Which move gives your pawn on 3d a defender?',
    },
    comment:
      '先手の銀が３五へ出るには、３四の歩との交換を通る必要があります。後手は３四と４四を守れたので、次は３筋に残っている角をいつ外すかが課題です。角が離れると、３二の飛車が３筋で直接働きます。',
    commentEn:
      'Sente’s silver can reach 3e only through an exchange with the pawn on 3d. Gote has 3d and 4d covered, so the next issue is when to move the bishop off the third file. Once it leaves, the rook on 3b works directly on that file.',
    branches: [
      {
        kind: 'alt',
        moves: '3f3e 1a1b 2h3h 3c5a 9g9f 3d3e 2f3e P*3d 3e2f 7c7d 9f9e 6d6e',
        notes: {
          0: '▲３五歩。２六の銀を支えに、３筋から攻め始めました。',
          1: '△１二香。８八の角の斜線上にある１一から、先に香を外します。３筋の接触は残っています。',
          2: '▲３八飛。飛車と銀を３筋に集め、交換に備えます。',
          3: '△５一角。交換に巻き込まれる前に３筋から離し、飛車の縦の利きを通します。角は後で７三へ回れます。',
          4: '▲９六歩。先手が３筋を急がずに待った例です。',
          5: '△３五同歩。飛車が３二から支えているので、歩を取って戦えます。',
          6: '▲３五同銀。銀が前線に出ました。４四の歩にも当たりますが、そこは金と銀が守っています。',
          7: '△３四歩打。交換で得た歩を、銀と飛車に守られた升へ打って先手の銀を追います。３筋の穴もふさがりました。',
          8: '▲２六銀。銀が元の升へ戻り、先手の攻めは一度止まりました。',
          9: '△７四歩。５一の角が７三へ出る場所を作ります。',
          11: '△６五歩。６四を空け、７三から先手陣へ向かう角の斜線を通します。',
        },
        notesEn: {
          0: '▲3五歩 starts the third-file attack, supported by the silver on 2f.',
          1: '△1二香 takes the lance off 1a, which lies on the long diagonal of the bishop on 8h. The contact on the third file remains.',
          2: '▲3八飛 gathers the rook and silver on the third file for the exchange.',
          3: '△5一角 leaves the third file before it is caught in the exchange and opens the rook’s line. The bishop can later go to 7c.',
          4: '▲9六歩 is a waiting move in this example, leaving the third file alone.',
          5: '△3五同歩 captures now that the rook supports the pawn from 3b.',
          6: '▲3五同銀 brings the silver to the front. It also attacks the pawn on 4d, which a gold and silver defend.',
          7: '△3四歩打 uses the captured pawn on a square guarded by the silver and rook, attacking Sente’s silver and closing the third file.',
          8: '▲2六銀 returns the silver to its earlier square, and the attack pauses.',
          9: '△7四歩 makes room for the bishop on 5a to come out to 7c.',
          11: '△6五歩 clears 6d and opens the diagonal from 7c toward Sente’s camp.',
        },
        asks: {
          3: '先手は飛車と銀を３筋に集めました。自分の飛車の前にいる駒を、後で７三へ回れる場所に外してください。',
          7: '先手の銀が３五まで来ました。交換で得たものを使い、守りのある升から追い返すにはどうしますか？',
        },
        asksEn: {
          3: 'Sente has gathered the rook and silver on the third file. Move the piece blocking your own rook to a place where it can later head for 7c.',
          7: 'Sente’s silver has reached 3e. How can you use what you gained in the exchange to drive it back from a protected square?',
        },
        comment: '角を７三へ出す準備ができました。先手が待つなら角で反撃し、端を攻めてきたら先に受けます。相手の次の手を見て選び分けてください。',
        commentEn:
          'The bishop is ready to come out to 7c. If Sente waits, use it to strike back; if Sente attacks the edge, defend first. Look at the next move before choosing.',
        branches: [
          {
            kind: 'alt',
            moves: '6i6h 5a7c',
            notes: {
              0: '▲６八金上。先手は玉の横を固めました。すぐの攻めではありません。',
              1: '△７三角。４六の歩と９五の歩を同時ににらみます。３筋で邪魔になっていた角が、反対側から攻めに加わりました。',
            },
            notesEn: {
              0: '▲6八金上 closes the king’s side and makes no immediate threat.',
              1: '△7三角 eyes the pawns on 4f and 9e together. The bishop that was in the way on the third file has joined the attack from the other side.',
            },
            asks: {
              1: '先手は囲いに手を戻しました。待たせておいた角で、４六と９五の歩を同時に狙う手はどれですか？',
            },
            asksEn: {
              1: 'Sente has gone back to castling. Which bishop move looks at the pawns on 4f and 9e together?',
            },
            comment:
              '角７三から６四・５五・４六へ斜線が通りました。３四の歩が先手の銀を止めているので、反撃に手を回せます。香１二、歩３四、角７三の役割はそれぞれ違います。',
            commentEn:
              'The bishop on 7c reaches the pawn on 4f through empty 6d and 5e. The pawn on 3d holds back Sente’s silver, which gives Gote time for counterplay. The lance on 1b, the pawn on 3d and the bishop each have a different job.',
          },
          {
            kind: 'alt',
            moves: '1f1e 1d1e 2f1e 1b1e 1i1e',
            notes: {
              0: '▲１五歩。今度は銀と香を使って端を攻めてきました。',
              1: '△同歩と取ります。△７三角と攻め合うと、▲１四歩と端に拠点を作られます。',
              2: '▲同銀と銀で取り返しました。',
              3: '△同香で銀を取ります。１二に上がっておいた香が、そのまま端の守りに働きました。',
              4: '▲同香と取り返されますが、香と銀の交換なので後手の得です。',
            },
            notesEn: {
              0: '▲1五歩 turns to the edge, backed by the silver and lance.',
              1: '△同歩 captures. Racing with △7三角 would allow ▲1四歩, which gives Sente a base on the edge.',
              2: '▲同銀 recaptures with the silver.',
              3: '△同香 takes the silver. The lance on 1b was already in place to guard the edge.',
              4: '▲同香 takes back, but Gote has traded a lance for a silver, which is a gain.',
            },
            asks: {
              1: '先手は端に攻めを移しました。放っておくと１四に拠点を作られます。角を使う前に、どう応じますか？',
              3: '先手は銀で取り返してきました。その銀に利いている駒を確かめて、続きを指してください。',
            },
            asksEn: {
              1: 'Sente has switched to the edge. If you ignore it, a base appears on 1d. How do you respond before using the bishop?',
              3: 'Sente recaptured with the silver. Check which of your pieces reaches it, then continue.',
            },
            comment: '反撃の準備ができていても、相手の狙いが先に届くなら受けを優先します。銀が取られるので、先手は▲１五歩を軽く突けないこともわかりました。',
            commentEn:
              'Even when the counterattack is ready, Gote defends first if Sente’s threat arrives sooner. The line also shows why Sente cannot push ▲1五歩 lightly: the silver is lost.',
          },
        ],
      },
      {
        kind: 'alt',
        moves: '3f3e 3c5a 2h3h 3d3e 2f3e P*3d',
        notes: {
          0: '▲３五歩。本線と同じく、３筋で歩をぶつけます。',
          1: '△５一角。香を上げずに、角を先に３筋から外します。４四の歩は金と銀が守っているので、角が離れても残ります。',
          3: '△３五同歩。３二の飛車の支えができたので取れます。',
          4: '▲３五同銀。４四の歩に、角と銀の二枚が当たりました。',
          5: '△３四歩打。銀に当て、３筋を閉じます。先手は銀を引くか、４四で取り合うかを決める必要があります。',
        },
        notesEn: {
          0: '▲3五歩 makes the same third-file contact.',
          1: '△5一角 skips the lance move and takes the bishop off the file at once. The gold and silver still guard the pawn on 4d.',
          3: '△3五同歩 is possible because the rook on 3b now supports the pawn.',
          4: '▲3五同銀 brings a second attacker, with the bishop, against the pawn on 4d.',
          5: '△3四歩打 attacks the silver and closes the file. Sente must choose between retreating and exchanging on 4d.',
        },
        comment: '角を先に５一へ戻してから歩を交換する別の準備順です。歩３四を打った後、先手銀３五の逃げ先を比較します。',
        commentEn:
          'This alternative preparation retreats the bishop to 5a before exchanging pawns. After the pawn drop on 3d, compare retreats for Sente’s silver on 3e.',
        branches: [
          {
            kind: 'deviation',
            moves: '3e4d 5c4d 8h4d 4c4d',
            notes: {
              0: '▲４四銀。歩を取って金と銀の両方に当てましたが、そこは後手の二枚が守っている升です。',
              1: '△４四同金。銀を取り返します。もう一枚の守りである４三の銀が、次の取り返しを用意しています。先に４三の銀で取れば、金を渡さずに済むのでさらに得です。',
              2: '▲４四同角。金を取りましたが、敵陣の外なので成れず、角を守る駒もありません。',
              3: '△４四同銀。角を取って交換を終えます。後手は金を渡して角と銀を得ました。守りを二枚そろえた効果です。',
            },
            notesEn: {
              0: '▲4四銀 takes a pawn and attacks both the gold and silver, but two Gote pieces guard that square.',
              1: '△4四同金 takes the silver. The other defender, the silver on 4c, is ready for the next recapture. Taking with that silver first is even better, because Gote would not give up a gold.',
              2: '▲4四同角 takes the gold, but 4d is outside the promotion zone and nothing protects the bishop.',
              3: '△4四同銀 takes the bishop and ends the exchange. Gote gave up a gold for a bishop and silver, thanks to having two defenders.',
            },
            asks: {
              3: '金を取った先手の角は、成れずに４四で止まりました。５三と４三に駒を並べた効果を生かす手はどれですか？',
            },
            asksEn: {
              3: 'Sente’s bishop took the gold but could not promote on 4d. Which move shows the value of having placed pieces on 5c and 4c?',
            },
            comment: '先手は金と歩二枚、後手は角と銀を持ち、後手銀４四が残ります。銀を一度取っただけで止めず、角ともう一枚の守り駒の取り返しまで数えました。',
            commentEn:
              'Sente holds a gold and two pawns; Gote holds a bishop and silver, with a silver remaining on 4d. Count the bishop capture and the second defender’s recapture rather than stopping at the first silver capture.',
          },
        ],
      },
    ],
  },
}
