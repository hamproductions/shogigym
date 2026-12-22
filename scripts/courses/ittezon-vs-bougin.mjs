export default {
  id: 'ittezon-vs-bougin',
  title: '一手損角換わり対棒銀：２筋の銀と角の斜線',
  titleEn: 'Tempo-loss Bishop Exchange vs Climbing Silver: The Rook File and Bishop Line',
  myStrategy: 'ittezon',
  opponentStrategy: 'bougin',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '一手損角換わりと棒銀の基本配置をもとに、やねうら王の新ペタショック定跡（MIT）の候補手とエンジン検証で手順を構成。解説はこのアプリのために書き下ろし。',
  goalFormation:
    '後手が角を８八で交換して先手銀に取らせ、先手右銀は３八・２七・２六と進んだ。先手２四歩は後手２三歩に取られ、２六銀が飛車２八の前を塞ぐ。後手は８五歩を伸ばし、角６四打から２八飛への斜線を示した。先手角３七打で斜線を遮ったあと６四で角を交換し、後手歩６三が６四の角を取った。互いに角を持つ局面。',
  goalLabel: '２六銀で飛車の縦筋が止まる間に角筋を作る',
  ideas: [
    {
      ja: '相手の銀が自分の飛車の前を上がってきたら、次はその筋で歩をぶつけてきます。正面を銀と金で守れば端へ回ろうとするので、端の歩も突いて、銀が出る升を先に押さえます。',
      en: 'When a silver climbs in front of their rook, a pawn clash on that file comes next. Guard the front with a silver and a gold, then push your edge pawn too, because the edge is the silver’s other way in.',
    },
    {
      ja: 'ぶつけられた歩を取ってよいか迷ったら、相手の飛車の前を見ます。飛車のすぐ前に相手自身の銀がいる間は、飛車で取り返せません。攻め駒が多く見えても、道が詰まっていれば怖くありません。',
      en: 'Not sure whether you can take the pawn they push at you? Look in front of their rook. While their own silver stands there, the rook cannot recapture. A crowd of attackers is harmless when it blocks itself.',
    },
    {
      ja: '相手の飛車の斜め前の歩が動いたら、飛車へ続く斜線が開きます。持ち駒の角を、自分の歩が守る離れた升へ打ちます。角を合わせて受けられても、交換のあと歩で取り返せます。',
      en: 'When the pawn diagonally in front of their rook moves, a line to the rook opens. Drop your bishop far away, on a square your own pawn guards: even if they block with a bishop and trade, the pawn takes back.',
    },
  ],
  goalSfen: 'ln1gk2nl/1r1s2gs1/p3pp3/2pp2ppp/1p7/2P3PS1/PPSPPP2P/2G4R1/LN2KG1NL w Bbp 1',
  rootComment:
    '後手が早い段階で自分から角を交換し、手数を一つ損する代わりに８筋の歩を８四に留めておく戦法です。先手は右の銀を２六へ進める棒銀で攻めてきます。銀と歩と飛車が同じ筋に並ぶと互いに邪魔をするので、その瞬間に何を取れるか、角をどこに打てるかを探してください。',
  rootCommentEn:
    'Gote trades bishops early at the cost of a tempo, keeping the rook pawn flexible on 8d. Sente attacks with Climbing Silver, bringing the right silver to 2f. When silver, pawn and rook line up on one file they get in each other’s way: look for what Gote can capture and where a bishop drop works.',
  line: {
    moves: '7g7f 3c3d 2g2f 8c8d 2f2e 2b8h+ 7i8h 3a2b 3i3h 4a3b 3h2g 1c1d 2g2f 7a6b 2e2d 2c2d',
    notes: {
      1: '△３四歩で角道を開き、いつでも角を交換できるようにします。',
      3: '△８四歩で飛車先を一つ伸ばします。８五までは進めず、桂が跳ぶ余地を残しておきます。',
      4: '▲２五歩と伸ばし、２四での歩交換を狙っています。',
      5: '△８八角成が一手損角換わりです。先手は取り返しながら銀を動かせるので一手得しますが、後手は歩を８四に留めた形で戦えます。',
      6: '▲同銀で角を持ち合いました。先手の銀は一手進んだことになります。',
      7: '△２二銀で２三を守り、飛車先の歩交換に備えます。',
      8: '▲３八銀は右の銀を飛車の筋へ運ぶ準備です。',
      9: '△３二金で２三を守る駒が銀と金の二枚になりました。',
      10: '▲２七銀と飛車の前へ出て、棒銀の形になりました。',
      11: '△１四歩で１五に利かせます。銀が１五へ出れば歩で取れるので、棒銀の進路が一つ減りました。',
      12: '▲２六銀で２五の歩を押し上げる形です。ただし、飛車の前を自分の銀がふさいでいます。',
      13: '△６二銀で右の銀を起こし、中央と飛車の横を固めます。',
      14: '▲２四歩と仕掛けてきました。飛車の利きは２六の銀で止まっています。',
      15: '△同歩と取ります。飛車の前に銀がいるため先手はすぐに取り返せず、後手が歩を一枚得しました。',
    },
    notesEn: {
      1: '△3四歩 opens the diagonal so Gote can trade bishops at any time.',
      3: '△8四歩 advances the rook’s pawn one step. Stopping short of 8e leaves that square available to the knight.',
      4: '▲2五歩 threatens a pawn trade on 2d.',
      5: '△8八角成 is the one-turn-loss exchange. Sente gains a tempo by recapturing with the silver, while Gote plays on with the pawn still on 8d.',
      6: '▲同銀 leaves a bishop in each hand and develops the silver for free.',
      7: '△2二銀 guards 2c against a trade on the rook’s file.',
      8: '▲3八銀 prepares to bring the right silver onto the rook’s file.',
      9: '△3二金 gives 2c two defenders, the silver and the gold.',
      10: '▲2七銀 steps in front of the rook, showing the Climbing Silver plan.',
      11: '△1四歩 controls 1e. A silver stepping there would be taken by the pawn, so one route is closed.',
      12: '▲2六銀 stands ready to push the pawn on 2e, but it also blocks its own rook.',
      13: '△6二銀 develops the right silver and firms up the center.',
      14: '▲2四歩 opens the attack, though the rook’s line stops at the silver on 2f.',
      15: '△同歩 captures. With the silver in front of the rook, Sente cannot recapture at once, and Gote is a pawn up.',
    },
    asks: {
      5: '飛車先の歩を伸ばしきる前に、角を持ち合う将棋へ切り替えます。手数を損しても形の自由を取る一手はどれですか？',
      9: '先手は飛車と銀を集めて２筋を破ろうとしています。その筋を守る駒をもう一枚増やしてください。',
      11: '棒銀の銀は、２筋がだめなら端から入ろうとします。その入口を先に押さえてください。',
      15: '歩をぶつけられました。先手の飛車がすぐに取り返せるかを確かめて応じてください。',
    },
    asksEn: {
      5: 'Switch to a game with bishops in hand before committing your rook pawn. Which move spends a tempo to gain that flexibility?',
      9: 'Sente is massing the rook and silver against the second file. Add another defender there.',
      11: 'If the second file holds, the climbing silver will try to enter on the edge. Take control of that entrance first.',
      15: 'Sente has made contact. Check whether the rook can recapture right away, then respond.',
    },
    branches: [
      {
        kind: 'main',
        moves: '3g3f 8d8e 8h7g B*6d B*3g 7c7d 3g6d 6c6d 6i7h',
        notes: {
          0: '▲３六歩で、銀や桂が使う道を開きます。その代わり、３七が空いて飛車への斜線が通りました。',
          1: '△８五歩で飛車先を伸ばします。先手は受けに一手かける必要があります。',
          2: '▲７七銀で８六を守りました。右側の形はまだ直っていません。',
          3: '△６四角は５五・４六・３七を通して２８の飛車に当たります。６三の歩が後ろにいるので、角を取られても取り返せます。',
          4: '▲３七角と角を打って斜線を止め、逆に６四の角へ当ててきました。',
          5: '△７四歩で桂の出口を作ります。６四の角は６三の歩が支えているので、先手から交換させる形です。',
          6: '▲６四角と交換してきました。取った角は８二の飛車にも当たっています。',
          7: '△同歩で角を取り返し、飛車への当たりも消えました。６三の歩を残しておいたことが役立っています。',
          8: '▲７八金で、先手は左側の守りを急いで補いました。',
        },
        notesEn: {
          0: '▲3六歩 opens a path for the pieces but empties 3g, exposing a diagonal to the rook.',
          1: '△8五歩 advances the rook’s pawn, and Sente must spend a move on defense.',
          2: '▲7七銀 guards 8f, but the right side remains unrepaired.',
          3: '△6四角 attacks the rook on 2h through 5e, 4f and 3g. The pawn on 6c can recapture if the bishop is taken.',
          4: '▲3七角 blocks the line with a bishop and attacks Gote’s in return.',
          5: '△7四歩 gives the knight an exit. The pawn on 6c supports the bishop, so Gote lets Sente make the trade.',
          6: '▲6四角 trades, and the capturing bishop now attacks the rook on 8b.',
          7: '△同歩 regains the bishop and removes the threat to the rook. This is why the pawn stayed on 6c.',
          8: '▲7八金 hurries to firm up Sente’s left side.',
        },
        asks: {
          3: '先手の３筋の歩が動いて、飛車へ届く斜めの道ができました。持ち駒を使って、離れた場所から狙ってください。',
          7: '角を取られ、その角が飛車にも当たっています。二つの問題を一度に片づけてください。',
        },
        asksEn: {
          3: 'Sente’s third-file pawn has moved and left a diagonal leading to the rook. Exploit it from a distance with a piece in hand.',
          7: 'Your bishop is gone, and its captor attacks your rook. Solve both problems at once.',
        },
        comment:
          '角は再び持ち駒になり、後手は１歩得のままです。先手の飛車は２六の銀が邪魔で２四の歩を取れません。次も、銀が動いた瞬間に飛車先が開くことに注意します。',
        commentEn:
          'The bishops are back in hand and Gote is still a pawn up. The silver on 2f keeps the rook from taking on 2d. Stay alert: the file opens the moment that silver moves.',
      },
      {
        kind: 'deviation',
        moves: '2f2e 2d2e',
        notes: {
          0: '▲２五銀は飛車先をふさいだまま前へ出る手です。２四の歩の正面に立っています。',
          1: '△同歩で銀を取りました。飛車で取り返されても、先手は銀を失って歩を得ただけです。',
        },
        notesEn: {
          0: '▲2五銀 advances while still blocking the rook, and stands directly in front of the pawn on 2d.',
          1: '△同歩 wins the silver. Even if the rook recaptures, Sente has given a silver for a pawn.',
        },
        asks: {
          1: '銀が前へ出てきました。その正面にいるのは、どちらの駒でしょうか？',
        },
        asksEn: {
          1: 'The silver has stepped forward. Look at what stands directly in front of it.',
        },
        punishNote: '▲２五銀は、２四の歩にそのまま取られます。歩の正面に銀を出す前に、自分の歩を先に使えないか考えましょう。',
        punishNoteEn: 'The pawn on 2d simply takes the silver on 2e. Before placing a silver in front of a pawn, see whether a friendly pawn can go first.',
        comment: '歩の正面へ銀を出すと、そのまま取られます。先手がこの順を選んだときは、守りを考える前に取れる駒を見つけてください。',
        commentEn: 'A silver placed in front of a pawn can simply be taken. When Sente does this, look for the capture before thinking about defense.',
      },
    ],
  },
}
