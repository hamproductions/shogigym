export default {
  id: 'ibisha-vs-sankenbisha--bougin',
  title: '三間飛車への棒銀：２六の銀と３筋の飛車',
  titleEn: 'Climbing Silver against Third File Rook: Silver 2f and Rook on the Third File',
  myStrategy: 'ibisha',
  opponentStrategy: 'sankenbisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    '三間飛車に対する３七銀・２六銀と３筋への飛車移動の標準的な考え方から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '先手右銀が４八・３七・２六へ進み、飛車は３八へ回る。３筋の歩交換で後手銀が３四へ出たあと、４五歩の接触と３筋の飛車の道を調べる。左銀５七は中央に残る。',
  goalLabel: '銀が動くと飛車の道がどう変わるかを読む',
  ideas: [
    {
      ja: '飛車どうしの間に相手の駒が一枚だけいたら、歩を差し出してその駒を誘い出します。取れば筋が開き、歩一枚の代わりに飛車が手に入ります。',
      en: 'When a single enemy piece stands between the two rooks, offer a pawn to lure it away. If it takes, the file opens and you win a rook for the price of a pawn.',
    },
    {
      ja: '相手の角が引いたら、新しい位置からまだ元の飛車先を守っているかを見ます。守りが外れていれば、銀で道を空けて飛車を戻します。残る守りは歩だけです。',
      en: 'When the enemy bishop steps back, check whether it still guards the file your rook came from. If it does not, clear the way with your silver and bring the rook back, because only a pawn is left to defend.',
    },
    {
      ja: '攻めの銀が前へ出たら、相手はその銀がいなくなった中央を狙ってきます。歩をぶつける前に、もう一枚の銀を中央へ上げて穴を埋めます。',
      en: 'When your attacking silver has gone forward, the opponent will aim at the center it left. Before you open the fight, bring your other silver up to fill the gap.',
    },
  ],
  goalSfen: 'ln5nl/1ksg1br2/pppg3pp/3ppps2/5P1P1/2P1P2S1/PP1PS3P/1BK1G1R2/LN1G3NL w Pp 1',
  rootComment:
    '三間飛車に対して、右の銀を２六へ運び、３五の歩から攻める棒銀です。後手の飛車は初めから３筋にいるので、３筋では飛車どうしが向かい合います。間の銀をどかせて飛車を取る狙いと、角が２四の守りを外したときに２筋へ戻る狙いを使い分けてください。',
  rootCommentEn:
    'Against Third File Rook, bring the right silver to 2f and attack with a push to 3e. Gote’s rook is already on that file, so the rooks face each other. Sente has two ideas: lure away the silver between them to win the rook, or swing back to the second file when Gote’s bishop stops guarding 2d.',
  line: {
    moves:
      '2g2f 3c3d 7g7f 4c4d 2f2e 2b3c 3i4h 8b3b 5i6h 3a4b 6h7h 5a6b 5g5f 6b7b 3g3f 4a5b 4i5h 7b8b 4h3g 7a7b 3g2f 4b4c 7i6h 6c6d 6h5g 5c5d 4g4f 6a6b 3f3e 3c4b 2h3h 5b6c 3e3d 4c3d 4f4e',
    notes: {
      5: '△３三角で２四を守りました。先手は３筋も使って攻めを組み立てます。',
      7: '△３二飛で三間飛車です。３筋の歩を後ろから支えています。',
      10: '▲７八玉で戦いの起こる右側から離れました。急戦ではこの囲いで戦います。',
      14: '▲３六歩で３七を空け、３五の仕掛けにも使います。',
      16: '▲５八金で中央を守ってから攻めに移ります。',
      18: '▲３七銀と出ます。２六まで行けば、３五と２五の両方を助けられます。',
      20: '▲２六銀で３五に利かせました。仕掛けた歩を取られても、銀が前へ出て取り返せます。',
      21: '△４三銀で３四の歩を守りました。',
      24: '▲５七銀で左の銀を中央に置き、右銀が出払ったあとの守りを補います。',
      26: '▲４六歩で４五の歩突きを用意します。後手の銀を動かすための大切な準備です。',
      28: '▲３五歩とぶつけます。△同歩なら▲同銀で銀が前線に出られます。',
      29: '△４二角と引き、銀や歩に角の頭を攻められるのを避けました。２四にはまだ角が利いています。',
      30: '▲３八飛で飛車どうしを向かい合わせます。間の駒がなくなれば、相手の飛車を直接狙えます。',
      32: '▲３四歩と取り込み、後手の銀を３四へ呼び出します。',
      33: '△同銀で、銀が飛車の間の壁になりました。',
      34: '▲４五歩が誘いです。銀で取れば３筋が開き、先手の飛車が３二まで届きます。',
    },
    notesEn: {
      5: '△3三角 guards 2d, so Sente will use the third file as well.',
      7: '△3二飛 is Third File Rook, supporting the pawn on that file.',
      10: '▲7八玉 leaves the right side. A quick attack is fought from this light castle.',
      14: '▲3六歩 frees 3g and will later make contact on 3e.',
      16: '▲5八金 guards the center before the attack begins.',
      18: '▲3七銀 heads for 2f, where it supports both 3e and 2e.',
      20: '▲2六銀 covers 3e, ready to recapture and advance after the push.',
      21: '△4三銀 protects the pawn on 3d.',
      24: '▲5七銀 places the left silver in the center to cover for the departed right one.',
      26: '▲4六歩 prepares the push to 4e, an important tool for dislodging Gote’s silver.',
      28: '▲3五歩 makes contact. If △同歩, ▲同銀 brings the silver to the front.',
      29: '△4二角 avoids an attack on the bishop’s head and still covers 2d.',
      30: '▲3八飛 faces Gote’s rook. If the pieces between them disappear, Sente’s rook attacks it directly.',
      32: '▲3四歩 captures and draws Gote’s silver to 3d.',
      33: '△同銀 makes the silver a wall between the rooks.',
      34: '▲4五歩 is the lure. If the silver captures, the file opens and Sente’s rook reaches 3b.',
    },
    asks: {
      18: '囲いは最低限できました。右の銀を攻めに使うため、開けておいた道へ出してください。',
      28: '銀の支えがある場所で、後手の飛車が守る筋に戦いを起こしてください。',
      30: '後手の角が３三からどきました。戦いの筋に、もう一枚の大きな力を加えてください。',
      34: '飛車どうしを隔てているのは、後手の銀だけです。その銀が動きたくなる誘いを作ってください。',
    },
    asksEn: {
      18: 'A basic castle is in place. Send the right silver along the path you opened.',
      28: 'Open the fight on the file Gote’s rook defends, at the square your silver supports.',
      30: 'Gote’s bishop has left 3c. Add a major piece to the contested file.',
      34: 'Only Gote’s silver separates the rooks. Give it a reason to move.',
    },
    comment:
      '飛車３八と飛車３二の間に、後手銀３四がいます。４五の歩を銀で取る手は合法ですが、銀が３筋を離れると飛車同士の道が開きます。次の枝で、実際に飛車を取れるか確認します。',
    commentEn:
      'Gote’s silver on 3d stands between the rooks on 3h and 3b. Capturing the pawn on 4e with that silver is legal, but it opens the third file. The branch checks the resulting rook capture on the board.',
    branches: [
      {
        kind: 'deviation',
        moves: '3d4e 3h3b+',
        notes: {
          0: '△４五銀と取ると、３筋の壁がなくなります。',
          1: '▲３二飛成で飛車を取り、龍が２一の桂や４二の角にも当たります。壁の駒を動かす手筋の成果です。',
        },
        notesEn: {
          0: '△4五銀 takes the pawn but removes the wall on the third file.',
          1: '▲3二飛成 takes the rook, and the dragon also attacks the knight on 2a and bishop on 4b. That is the reward for moving the wall.',
        },
        asks: {
          1: '銀が誘いに応じました。飛車どうしの間に何が残っているかを見て、好機を生かしてください。',
        },
        asksEn: {
          1: 'The silver accepted the lure. Look at what remains between the rooks and seize the chance.',
        },
        comment:
          '銀で歩を取ったことで、飛車３二への道が開きました。先手の龍３二と後手角４二は横に並び、角は横へ動けないためその龍をすぐ取れません。相手が別の受けを選べば、この枝と同じ結果になるとは限りません。',
        commentEn:
          'The silver’s pawn capture opened the rook route. Sente’s dragon on 3b stands beside Gote’s bishop on 4b; a bishop cannot move sideways to recapture it. Other defensive choices need their own reading.',
      },
      {
        kind: 'alt',
        moves: '4b3a 2f1e 9c9d 2e2d 2c2d 3h2h 8c8d 2h2d',
        notes: {
          0: '△３一角と引き、２四を守る角の利きがなくなりました。',
          1: '▲１五銀で２六を空け、銀は２四に利きます。攻める筋を３筋から２筋へ切り替えました。',
          2: '後手の端歩は比較用に選んだ待ち手です。',
          3: '▲２四歩とぶつけます。後手の角は３一にいるので、歩でしか取り返せません。',
          5: '▲２八飛と戻り、２四の歩に当てます。銀が筋を空けておいたので、飛車がすぐ働きます。',
          6: 'ここでも後手が別の筋を動かす応手を選びます。',
          7: '▲２四飛で歩を取り返し、２一の桂と３四の銀に当てます。１五の銀が飛車を守っています。',
        },
        notesEn: {
          0: '△3一角 retreats and gives up control of 2d.',
          1: '▲1五銀 vacates 2f and covers 2d, switching the attack from the third to the second file.',
          2: 'Gote’s edge-pawn move is a selected waiting reply for comparison.',
          3: '▲2四歩 makes contact. With the bishop on 3a, Gote can recapture only with the pawn.',
          5: '▲2八飛 returns and attacks the pawn on 2d. The silver has already cleared the file.',
          6: 'This example again selects a reply on another file.',
          7: '▲2四飛 regains the pawn and attacks the knight on 2a and the silver on 3d. The silver on 1e protects the rook.',
        },
        asks: {
          1: '角が２四を守らなくなりました。飛車を後で２筋に戻せるように、道を空けながら２四に利く駒を作ってください。',
          3: '銀が２筋の攻めを後押ししています。自分の飛車を戻す前に、歩を使ってその筋を開いてください。',
          7: '後手は２筋を受けませんでした。銀に支えられた場所へ、飛車を進めてください。',
        },
        asksEn: {
          1: 'The bishop no longer guards 2d. Clear the file for your rook’s later return while adding a piece that covers 2d.',
          3: 'Your silver backs up an attack on the second file. Use a pawn to open that file before you bring your rook back.',
          7: 'Gote did not defend the second file. Advance the rook to a square your silver supports.',
        },
        comment:
          '後手が２四を守る角を移し、先手が銀のいた２六を空けた結果、飛車が２四へ出ました。双方に歩二枚があります。後手の選んだ応手を利用する比較なので、三間飛車なら必ず飛車先を交換できるとはしません。',
        commentEn:
          'Gote removed the bishop defender of 2d, while Sente cleared the silver’s former square on 2f, allowing the rook to reach 2d. Both sides hold two pawns. This uses the selected replies rather than claiming the exchange always works against Third File Rook.',
      },
    ],
  },
}
