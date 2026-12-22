export default {
  id: 'kuzushi--funa-hashi',
  title: '舟囲い崩し：桂打ちで玉と角を同時に狙う',
  titleEn: 'Breaking the Boat Castle: A Knight Drop Forks King and Bishop',
  myStrategy: 'shikenbisha',
  opponentStrategy: 'ibisha',
  mySide: 'gote',
  userSide: 'gote',
  source:
    '舟囲いの守備位置を題材にアプリ用の練習局面と手順を独自に作成。合法手・王手・駒の収支はやねうら王（https://github.com/yaneurao/YaneuraOu）のエンジンと局面再生で検証し、解説は書き下ろし。',
  startSfen: 'ln1gkgsnl/5r1b1/ppp1ppppp/3ps4/2P6/3P5/PP2PPPPP/1BSKG2R1/L2G2SNL w n 1',
  goalFormation:
    '後手桂７六の王手に先手玉が７七へ逃げると、桂８八成で角を取れる。先手玉が８八の成桂を取り返しても、後手は角を持ち駒に加え、先手は桂を持つ。舟囲いの金銀が残るため、これを詰みや必勝とは呼ばない。',
  goalLabel: '桂と角を交換し、舟囲いの角を外す',
  ideas: [
    {
      ja: '相手の歩が前へ進んだ筋では、その歩の後ろの升に桂を打てないか考えます。歩は後ろに戻れないので、一番安い駒で追い払われる心配がありません。',
      en: 'When one of their pawns has moved far ahead, think about dropping a knight behind it. Pawns never go back, so their cheapest piece cannot drive the knight away.',
    },
    {
      ja: '持ち桂があるときは、玉から桂の利きを逆にたどって、もう一枚狙える升を探します。王手なら玉が先に動くしかなく、もう一方の駒は助かりません。',
      en: 'With a knight in hand, trace the knight’s jump backward from the king and look for a square that hits a second piece. Check forces the king to answer, so the other piece cannot be saved.',
    },
    {
      ja: '桂で王手をされた玉は、桂を取り返せる方向へ寄ってきます。その前に大きい駒を取れば、桂を渡しても得で、玉は金から離れた場所へ出てきます。',
      en: 'A king checked by a knight tends to step toward it, hoping to win it back. Take the bigger piece first: you profit even if the knight is lost, and the king ends up away from its golds.',
    },
  ],
  goalSfen: 'ln1gkgsnl/5r1b1/ppp1ppppp/3ps4/2P6/3P5/PP2PPPPP/1KS1G2R1/L2G2SNL w Nb 1',
  rootComment:
    '舟囲いは玉の守りが薄く、角が玉の近くに残りやすい囲いです。この練習用の局面では、後手の持ち桂一枚を使い、玉への王手と角取りを同時にかけて駒を得します。桂が利く二つの場所と、７筋の歩が前へ出て空いた隙間に注目してください。',
  rootCommentEn:
    'The Boat Castle protects the king lightly, and the bishop often stays near it. In this practice position, Gote uses a single knight in hand to win material by checking the king and attacking the bishop at once. Look at the two squares a knight attacks and at the gap left behind Sente’s advanced seventh-file pawn.',
  line: {
    moves: 'N*7f 6h7g 7f8h+ 7g8h',
    asks: {
      0: '持ち桂の一打で、玉に王手しながら角も狙えます。歩に取られない打ち場所を探してください。',
      2: '玉が逃げながら桂に当たってきました。取られる前に、もう一つの狙いを実行してください。',
    },
    asksEn: {
      0: 'One knight drop can check the king and attack the bishop together. Find a square where no pawn can take it.',
      2: 'The king escaped and now attacks your knight. Carry out the second threat before the knight is lost.',
    },
    notes: {
      0: '△７六桂で６八の玉と８八の角を同時に狙います。先手の歩は７五まで進んでいるので、７六の桂を歩で取ることはできません。',
      1: '▲７七玉は王手を外し、桂に近づく応手です。角を逃がす時間はありませんでした。',
      2: '△８八桂成で角を取ります。王手で玉を先に動かさせたので、角は逃げられませんでした。',
      3: '▲同玉で成桂を取り返され、桂と角の交換になりました。後手の駒得で、先手玉は金から離れた８八へ引き出されています。',
    },
    notesEn: {
      0: '△7六桂 attacks the king on 6h and the bishop on 8h. Sente’s pawn has already passed to 7e, so no pawn can capture the knight.',
      1: '▲7七玉 leaves the check and approaches the knight, but there was no time to save the bishop.',
      2: '△8八桂成 captures the bishop. The check forced the king to move first, so the bishop could not escape.',
      3: '▲同玉 recaptures, so Gote has won a bishop for a knight. Sente’s king has also been drawn to 8h, away from the golds.',
    },
    comment:
      '後手は持ち桂を使い、角を取って桂を渡しました。先手の玉は８八へ移りましたが、銀７八・金６九と５八は残っています。駒の交換と玉の形を評価し、即詰みとは決めつけません。',
    commentEn:
      'Gote used the knight in hand to win a bishop. Sente’s king is now on 8h, but the silver on 7h and golds on 6i and 5h remain. Evaluate the exchange and the king’s shape without assuming there is a mate.',
    branches: [
      {
        kind: 'alt',
        moves: 'B*4e 7h7g',
        notes: {
          0: '△４五角は、５六、６七を通って７八の銀を狙う打ち込みです。銀は玉と金に守られています。',
          1: '▲７七銀とかわされ、角の当たりが外れました。得した角は、急いで打たずに次の狙いを作れる場所を選びます。',
        },
        notesEn: {
          0: '△4五角 aims at the silver on 7h through 5f and 6g. The king and gold protect that silver.',
          1: '▲7七銀 sidesteps the attack. A bishop won in an exchange should be dropped where it creates a lasting threat, not just at the first chance.',
        },
        comment: '角を持った後でも、どこへ打つかは別問題です。銀を動かす余地があり、角打ちだけで舟囲いが崩れたとは言えません。',
        commentEn: 'Having the bishop does not settle where to use it. Sente still has room to move the silver, so the drop alone does not break the castle.',
      },
    ],
  },
}
