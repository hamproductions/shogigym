export default {
  id: 'ibisha-vs-sankenbisha--gote',
  title: '後手居飛車：通常の三間飛車に備える',
  titleEn: 'Gote Static Rook: Preparing against Normal Third File Rook',
  myStrategy: 'ibisha',
  opponentStrategy: 'sankenbisha',
  mySide: 'gote',
  userSide: 'gote',
  source: '先手の通常の三間飛車に対する後手居飛車の標準的な配置から独立して構成。新ペタショック定跡（MIT）の候補手を照合し、説明はこのアプリ用に新しく執筆。',
  goalFormation:
    '後手は飛車８二・歩８五、玉３二・金５二、銀４四で構える。先手は飛車７八・角７七、玉２八・銀３八の美濃囲い。７筋の歩は７六のままで、石田流の浮き飛車とは区別する。',
  goalLabel: '飛車先の守りと中央の銀を確認する',
  ideas: [
    {
      ja: '相手の角と自分の銀の間に相手の歩が一枚あるだけなら、次はその歩を突いて角道を開けてきます。銀を歩で守っておけば、角で取られても損をするのは相手なので、突いてきた歩を取れます。',
      en: 'When only an enemy pawn stands between their bishop and your silver, expect it to be pushed to open the line. Keep the silver protected by a pawn: the bishop cannot afford to take it, so you can take the pushed pawn.',
    },
    {
      ja: '自分の飛車の向かい側で相手の駒組みが進んでいなければ、飛車先の歩を早く伸ばします。相手は角で受けることになり、その角は持ち場を離れにくくなります。',
      en: 'When the side facing your rook is still undeveloped, advance the rook’s pawn early. The bishop has to step up and guard, and from then on it is tied to that job.',
    },
    {
      ja: '相手がどこから攻めるか決めていなければ、銀を二方向へ進める中央の升に置いて待ちます。相手が決めてから動けば、どちらの攻めにも間に合います。',
      en: 'When the opponent has not decided where to attack, put your silver on a central square from which it can go two ways. Wait until they commit, and you will be in time for either plan.',
    },
  ],
  goalSfen: 'ln3g1nl/1r1sg1kb1/p4p1p1/2pppsp1p/1p7/2PPPP2P/PPBS2PP1/2R1G1SK1/LN3G1NL b - 1',
  rootComment:
    '先手が角道を止めて飛車を７八に振る三間飛車に、後手が居飛車の舟囲いで備える形です。先手は石田流に組み替えたり、６筋や７筋から動いたりしてきます。後手は玉を右へ囲い、銀を４四まで出して中央を押さえるので、６五で歩がぶつかったあとの角筋に注意してください。',
  rootCommentEn:
    'Gote meets Sente’s Third File Rook, with its diagonal closed, from a Boat Castle. Sente may regroup or strike on the sixth and seventh files. Gote castles on the right and brings a silver to 4d to hold the center; pay attention to the bishop’s line after pawns meet on 6e.',
  line: {
    moves: '7g7f 8c8d 6g6f 8d8e 8h7g 3c3d 2h7h 7a6b 5i4h 5c5d 4h3h 5a4b 3h2h 4b3b 3i3h 6a5b 7i6h 3a4b 5g5f 7c7d 6i5h 4b5c 1g1f 1c1d 6h6g 6c6d 4g4f 5c4d',
    notes: {
      2: '▲６六歩で角道を止め、角交換のない振り飛車を目指しています。',
      3: '△８五歩と伸ばします。先手は▲７七角と受けるので、後で桂や銀がその場所を使いにくくなります。',
      4: '▲７七角で８六を守りました。飛車が８筋を離れても角が受けています。',
      5: '△３四歩で角道を開き、６六の歩をにらみます。',
      6: '▲７八飛で三間飛車です。７筋の歩を伸ばして攻める手を狙っています。',
      7: '△６二銀で７三と６三を守り、７筋の攻めに備えます。',
      11: '△４二玉で右側へ寄ります。攻め合いになっても、玉が飛車の巻き添えになりにくくなります。',
      13: '△３二玉で舟囲いの位置に着きました。２二の角が玉の横を守っています。',
      15: '△５二金で中央を守ります。６三や５三で戦いが起きたときに支える駒です。',
      19: '△７四歩で７筋の位置を争い、先手の歩が伸びるのを防ぎます。',
      21: '△５三銀で中央に構えます。先手の出方を見て、進む方向を選べます。',
      24: '▲６七銀で６六の歩を支え、６五や５六へ力を加えています。',
      25: '△６四歩で６五を押さえ、６二の銀が６三へ上がる場所も作りました。',
      27: '△４四銀で５五と３五に利かせます。自分の角道は止まりますが、４三の歩が銀を支えて崩れにくい形です。',
    },
    notesEn: {
      2: '▲6六歩 closes the diagonal and aims for Ranging Rook without a bishop trade.',
      3: '△8五歩 advances. Sente answers ▲7七角, and the bishop then occupies a square the knight or silver might want.',
      4: '▲7七角 covers 8f, so the bishop holds that side when the rook moves elsewhere.',
      5: '△3四歩 opens the diagonal toward the pawn on 6f.',
      6: '▲7八飛 is Third File Rook, planning to push the seventh-file pawn.',
      7: '△6二銀 guards 7c and 6c against play on the seventh file.',
      11: '△4二玉 moves right, so attacks on Gote’s rook will not hit the king as well.',
      13: '△3二玉 settles in the Boat Castle beside the bishop on 2b.',
      15: '△5二金 guards the center and will support 6c and 5c if fighting breaks out there.',
      19: '△7四歩 contests the seventh file and stops Sente’s pawn from gaining space.',
      21: '△5三銀 takes a central post and can choose its direction once Sente commits.',
      24: '▲6七銀 supports the pawn on 6f and adds weight to 6e and 5f.',
      25: '△6四歩 controls 6e and makes room for the silver on 6b to reach 6c.',
      27: '△4四銀 covers 5e and 3e. It blocks Gote’s bishop, but the pawn on 4c supports the silver.',
    },
    asks: {
      3: '先手の左側はまだ手つかずです。８六の交換を見せて、先手の角に受けの仕事をさせてください。',
      11: '先手の飛車は７筋にいます。自分の飛車からも離れるように、玉を囲いへ向かわせてください。',
      15: '玉と中央の間に守りが足りません。使っていない金を、玉の方へ一歩寄せてください。',
      21: '動き出した銀は、囲いより中央で役に立ちます。次に４四へも６四へも出られる位置へ進めてください。',
      25: '先手は６筋の歩を突く用意をしています。その歩が来たときに取れるように、先に構えてください。',
      27: '中央に出した銀をもう一歩働かせます。先手の歩や銀が５五へ出るのを防ぐ位置へ進めてください。',
    },
    asksEn: {
      3: 'Sente’s left side is still undeveloped. Threaten a trade on 8f and give Sente’s bishop a defensive job.',
      11: 'Sente’s rook is on the seventh file. Start your king toward its castle, away from your own rook as well.',
      15: 'There is too little protection between king and center. Bring an unused gold one step toward the king.',
      21: 'This silver is more useful in the center than in the castle. Take it to where it can go on to either 4d or 6d.',
      25: 'Sente is preparing to push the sixth-file pawn. Set up in advance so you can capture it when it comes.',
      27: 'Give your central silver a more active post, where it stops Sente’s pawns or silver from reaching 5e.',
    },
    comment:
      '後手は飛車先を８五まで伸ばし、玉３二と銀４四を配置しました。先手角７七が８六を守るので、８筋の歩交換は相手の応手も読んで判断します。次の例では６筋の交換を選び、角道の変化を確認します。',
    commentEn:
      'Gote has a pawn on 8e, king on 3b and silver on 4d. Sente’s bishop on 7g guards 8f, so assess a rook-pawn exchange together with Sente’s replies. The comparison branch chooses a sixth-file exchange to show how the bishop diagonal changes.',
    branches: [
      {
        kind: 'alt',
        moves: '6f6e 6d6e 6g6f',
        notes: {
          0: '▲６五歩とぶつけ、７七の角の斜線も通しました。角は４四の銀に当たっています。',
          1: '△同歩と取ります。▲４四角と銀を取られても△同歩と角を取り返せるので、先に歩を得できます。',
          2: '▲６六銀は６五の歩を狙う手ですが、銀は歩の正面にいます。次に△同歩と取る手と、角の取り返しを比べてください。',
        },
        notesEn: {
          0: '▲6五歩 makes contact and opens the bishop’s line to Gote’s silver on 4d.',
          1: '△同歩 captures. If ▲4四角 takes the silver, △同歩 wins the bishop, so Gote can afford to take the pawn first.',
          2: '▲6六銀 targets the pawn on 6e but stands right in front of it. Compare capturing the silver next with the bishop’s recapture.',
        },
        asks: {
          1: '角の利きが４四の銀まで届きましたが、銀は歩に守られています。落ち着いて、仕掛けの歩に応じてください。',
        },
        asksEn: {
          1: 'The bishop’s line reaches your silver on 4d, but a pawn protects it. Respond calmly to the pawn that started this.',
        },
        comment:
          '６六歩が銀に替わりました。角７七からの道は、歩を動かした瞬間と銀を進めたあとで違います。交換のあとも、飛車７八・角７七・銀６六を別々に見て、実際に通る道を確かめます。',
        commentEn:
          'The pawn on 6f has been replaced by a silver. The bishop diagonal differs immediately after the pawn push and after the silver develops. Check the actual paths of the rook on 7h, bishop on 7g and silver on 6f separately.',
      },
    ],
  },
}
