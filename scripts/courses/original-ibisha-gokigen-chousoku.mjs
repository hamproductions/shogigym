export default {
  id: 'ibisha-vs-gokigen--chousoku',
  title: '超速２枚銀：４六と６六から５五を調べる',
  titleEn: 'Chousoku Two Silvers: Examine 5e from 4f and 6f',
  myStrategy: 'ibisha',
  opponentStrategy: 'nakabisha',
  mySide: 'sente',
  userSide: 'sente',
  source:
    'ゴキゲン中飛車に対する超速３七銀と２枚銀の標準的な配置から独立して構成。新ペタショック定跡（MIT）で候補手を参照し、説明はこのアプリのために書き下ろし。',
  goalFormation:
    '先手の右銀４六と左銀６六が５五の後手歩に利く。後手銀４四も５五を守るため、銀を一枚進めたあとの取り返しまで数える。角８八の道は左銀６六の移動で変わる。',
  goalLabel: '２枚の銀と角の利きが重なる順を読む',
  ideas: [
    {
      ja: '狙う升の守りが多くて破れないときは、離れた筋の歩を差し出し、守りの角を誘い出します。守りが一枚減れば、さっきまで損だった取り合いが得に変わります。',
      en: 'When a square has too many defenders, offer a pawn on another file and lure the defending bishop away. With one defender gone, the exchange that was losing a move ago can work.',
    },
    {
      ja: '角の前に立つ銀は、動いた瞬間に後ろの角の道を開けます。攻めの枚数にはその角も入れます。相手の銀の後ろに角がいるときも、同じように守りに入れて数えます。',
      en: 'A silver standing in front of a bishop opens the line as soon as it moves, so count that hidden bishop as an attacker. Do the same for them: a bishop behind their silver is a hidden defender.',
    },
    {
      ja: '相手が飛車を平気で取れる場所へ出してきたら、あなたの角をそこへ呼ぶのが狙いです。飛車を守っている駒を探し、取り返されたあと、次に何が狙われるかまで見ます。',
      en: 'When they calmly put a rook where you can take it, they want your bishop on that square. Find the piece that guards the rook, then see what it will attack after it recaptures.',
    },
  ],
  goalSfen: 'ln1g3nl/1ks1r1g2/pppp1pbpp/5sp2/4p2P1/2PS1SP2/PP1PPP2P/1BK1G2R1/LN1G3NL b - 1',
  rootComment:
    '後手のゴキゲン中飛車に対して、二枚の銀を４六と６六へ素早く出し、５五の歩を攻める超速です。後手も銀を４四へ出してこの歩を守ります。すぐに取ると飛車や角で取り返されるので、後手の角や飛車がどこを守っているかを見て、取る時機を選んでください。',
  rootCommentEn:
    'Against Gote’s Gokigen Central Rook, the rapid plan rushes two silvers to 4f and 6f to attack the pawn on 5e. Gote defends it with a silver on 4d. Capturing too soon lets the rook and bishop recapture, so Sente must watch what each of them guards and choose the right moment.',
  line: {
    moves: '2g2f 3c3d 7g7f 5c5d 2f2e 8b5b 3i4h 5d5e 3g3f 2b3c 4h3g 3a4b 3g4f 4b5c 5i6h 5c4d 6h7h 5a6b 7i6h 6b7b 6h7g 7b8b 7g6f 7a7b 4i5h 4a3b',
    notes: {
      3: '△５四歩で中央の歩を伸ばします。角道を開けたまま中飛車にする構想です。',
      5: '△５二飛で中飛車になりました。５筋の歩を飛車が後ろから支えます。',
      6: '▲４八銀で右の銀を起こします。中央の歩が伸びてきたときに攻める駒になります。',
      7: '△５五歩で中央の拠点を作り、角道も自分で止めました。この歩が先手の攻める目標です。',
      8: '▲３六歩で３七を空けます。銀が３七から４六へ、最短で進むための準備です。玉を囲うより先に銀を急ぐのが超速です。',
      9: '△３三角で２四を守り、飛車先の歩交換を防ぎました。',
      10: '▲３七銀で、次に中央の歩を狙える位置へ出ます。',
      12: '▲４六銀で５五の歩に当てます。８八の角も５五に利いているので、後手はすぐに守る必要があります。',
      13: '△５三銀は４四へ出て５五を守るための一手です。',
      14: '▲６八玉で飛車のいる右側から離れます。中央の正面にいる玉は、５筋が開くと危険です。',
      15: '△４四銀で５五を守り、先手の右銀と向かい合いました。攻めにはもう一枚の駒が必要です。',
      16: '▲７八玉で玉の位置を決め、空いた６八を左銀が通れるようにします。',
      18: '▲６八銀で二枚目の銀を動かします。右銀だけでは破れない５五に、応援を送ります。',
      20: '▲７七銀と進みます。角道は一時的に止まりますが、次に６六へ出るための通り道です。',
      22: '▲６六銀で二枚の銀が５五に当たりました。銀が５五へ動けば角道が開くので、角も隠れた攻め駒です。',
      23: '△７二銀で後手は美濃囲いの形になり、中央の戦いに備えました。',
      24: '▲５八金で５筋と玉の横を守ります。銀を交換したあと、飛車に中央を突破されにくくなります。',
      25: '△３二金で２三を守り、角が動いたあとの２筋にも備えました。',
    },
    notesEn: {
      3: '△5四歩 advances in the center, planning Central Rook with the bishop’s diagonal still open.',
      5: '△5二飛 is Central Rook. The rook supports the fifth-file pawn from behind.',
      6: '▲4八銀 activates the right silver, which will attack the central pawn if it advances.',
      7: '△5五歩 gains space and blocks the bishops’ diagonal. This pawn is Sente’s target.',
      8: '▲3六歩 vacates 3g so the silver can reach 4f as fast as possible. Hurrying the silver before castling is the point of this plan.',
      9: '△3三角 guards 2d against a trade on the rook’s file.',
      10: '▲3七銀 is one step from attacking the central pawn.',
      12: '▲4六銀 attacks the pawn on 5e. The bishop on 8h also bears on it, so Gote must defend at once.',
      13: '△5三銀 is heading for 4d to defend 5e.',
      14: '▲6八玉 steps away from the center, where the king would be exposed if the fifth file opened.',
      15: '△4四銀 defends 5e and faces Sente’s right silver. Sente needs another attacker.',
      16: '▲7八玉 settles the king and frees 6h for the left silver.',
      18: '▲6八銀 starts the second silver as reinforcement against 5e.',
      20: '▲7七銀 blocks the bishop for a moment on its way to 6f.',
      22: '▲6六銀 puts both silvers on 5e. When this silver captures, the bishop behind it joins in too.',
      23: '△7二銀 completes Gote’s Mino-style shape before the central fight.',
      24: '▲5八金 guards the fifth file and the king’s side, making a breakthrough by Gote’s rook harder after silvers are traded.',
      25: '△3二金 guards 2c in case the bishop leaves.',
    },
    asks: {
      8: '後手は中央に歩を伸ばしました。右の銀が少ない手数でその歩に迫れる道を開けてください。',
      12: '後手の銀が中央の守りに来る前に、５五の歩へ直接利く位置を取ってください。',
      14: '後手の守りが間に合い、すぐに歩は取れません。戦いが中央で起こる前に、玉を動かし始めてください。',
      22: '右の銀と左右から挟むように、もう一枚の銀を５五の歩に当ててください。',
      24: '銀は二枚とも前へ出ました。中央が開く前に、手薄になった玉の横へ守りを寄せてください。',
    },
    asksEn: {
      8: 'Gote has pushed a pawn into the center. Open the shortest route for your right silver to approach it.',
      12: 'Take up a post that attacks 5e directly before Gote’s silver arrives to defend.',
      14: 'Gote’s defense arrives in time, so the pawn cannot be taken yet. Start moving your king before the center opens.',
      22: 'Bring the other silver to bear on 5e as well, so the pawn is attacked from both sides.',
      24: 'Both silvers have gone forward. Before the center opens, bring a defender toward the thin area beside your king.',
    },
    comment:
      '銀４六・６六、後手銀４四、歩５五を確認します。左銀が５五へ進むと６六が空き、８八の角から５五への斜めの道が開きます。次の枝は、その変化を実際の捕獲で確かめる例です。',
    commentEn:
      'Locate Sente’s silvers on 4f and 6f, Gote’s silver on 4d, and the pawn on 5e. Moving the left silver to 5e clears 6f and opens the bishop’s diagonal from 8h. The branches test that change with actual captures.',
    branches: [
      {
        kind: 'alt',
        moves: '2e2d 3c2d 6f5e 4d5e 8h5e',
        notes: {
          0: '▲２四歩は、３三の角を動かすための誘いです。５五の取り合いに角が参加できなくなれば、攻めが成立しやすくなります。',
          1: '△同角と取ると、角は４六の銀に当たりますが、３三から５五への斜線を離れました。',
          2: '▲５五銀で歩を取ります。５五に利く後手の駒は銀と飛車だけになり、先手は銀と角で取り返せます。',
          3: '△同銀と取り、その銀は４六の銀にも当たっています。',
          4: '▲同角と取り、１一の香にも当てます。４六の銀が角を支えているので、飛車で取られても取り返せます。',
        },
        notesEn: {
          0: '▲2四歩 invites the bishop on 3c to move. If it can no longer recapture on 5e, Sente’s attack has a better chance.',
          1: '△同角 attacks the silver on 4f but leaves the diagonal from 3c to 5e.',
          2: '▲5五銀 takes the pawn. Gote now has only silver and rook covering 5e, while Sente’s silver and bishop can recapture.',
          3: '△同銀 recaptures and attacks Sente’s silver on 4f.',
          4: '▲同角 also attacks the lance on 1a. The silver on 4f supports the bishop if the rook captures.',
        },
        asks: {
          2: '後手の角が持ち場を離れました。取り返しの枚数が減った場所で、戦いを起こしてください。',
          4: '取り返せる駒は銀と角の二枚です。隅の香まで利きを伸ばし、銀を支えに残せるのはどちらですか？',
        },
        asksEn: {
          2: 'Gote’s bishop has left its post. Start the fight at the point where Gote now has one fewer recapture.',
          4: 'Silver and bishop can both recapture. Which one gains a line to the corner lance and keeps the other as support?',
        },
        comment:
          '歩を２四へ進めた枝では、後手角が２四、先手角が５五にいます。後手の２三歩が角２四を守るため、▲２四飛と角を取っても△同歩と取り返されます。角の位置だけでなく、その後ろの歩も数えてください。',
        commentEn:
          'After the 2d pawn challenge, Gote’s bishop stands on 2d and Sente’s on 5e. Gote’s pawn on 2c protects the bishop on 2d, so ▲2四飛 can be met by △同歩. Count the pawn behind the bishop as well as the bishop itself.',
      },
      {
        kind: 'deviation',
        moves: '6f5e 4d5e 4f5e 3c5e 8h5e 5b5e',
        punishNote: '３三の角が残っている間は、５五の取り合いに相手の飛車と角が両方参加します。数で負けて、銀を余計に失います。',
        punishNoteEn: 'While the bishop is still on 3c, both Gote’s rook and bishop join the captures on 5e. Sente is outnumbered and loses an extra silver.',
        notes: {
          0: '▲５五銀を先に選ぶと、３三の角がまだ取り返しに参加できます。準備の足りない仕掛けです。',
          1: '△同銀と取り、４四が空いて角の斜線も通りました。',
          3: '△同角で二枚目の銀を取られ、角は２八の飛車にも当たっています。',
          4: '▲同角と取り返しても、後ろに５二の飛車が控えています。',
          5: '△同飛で交換が終わりました。先手は銀二枚と角を渡し、受け取ったのは銀・角・歩です。',
        },
        notesEn: {
          0: '▲5五銀 played at once lets the bishop on 3c join the recaptures. The attack is not yet prepared.',
          1: '△同銀 also vacates 4d, opening the diagonal for Gote’s bishop.',
          3: '△同角 takes the second silver, and the bishop attacks Sente’s rook on 2h.',
          4: '▲同角 recaptures, but the rook on 5b is still waiting behind.',
          5: '△同飛 ends the exchange. Sente gave two silvers and a bishop for a silver, a bishop and a pawn.',
        },
        comment:
          '先手は銀二枚と角を失い、後手は銀と角を失っています。先手銀５五を角８八が守っていても、後手の角３三と飛車５二が順に取り返せるため、それだけでは安全な進出になりません。角が２四へ動いた別の枝と守備駒の違いを比べます。',
        commentEn:
          'Sente has lost two silvers and a bishop; Gote has lost a silver and bishop. Bishop 8h’s support does not make silver 5e safe against successive recaptures by bishop 3c and rook 5b. Compare the defenders with the separate branch where Gote’s bishop moved to 2d.',
      },
      {
        kind: 'deviation',
        moves: '6f5e 4d5e 4f5e 5b5e',
        notes: {
          3: '△同飛。飛車が先手の角の目の前に出てきました。大きな駒が取れそうなときほど、相手がなぜ平気なのかを考えます。３三の角がこの飛車を守っています。',
        },
        notesEn: {
          3: '△同飛. The rook walks into the line of Sente’s bishop. When a big piece looks free, ask why the opponent is not worried. The bishop on 3c protects it.',
        },
        comment:
          '先手はすでに銀を余計に渡しています。飛車を取る前に、５五を守っている後手の駒を探し、取り返されたあとにどちらの手番になるかまで考えてください。',
        commentEn:
          'Sente is already down a silver. Before taking the rook, find the Gote piece that guards 5e, and think about whose move it will be after the recapture.',
        branches: [
          {
            kind: 'deviation',
            moves: '8h5e 3c5e',
            notes: {
              0: '▲同角。飛車は取れましたが、角が相手の角の利きに入りました。',
              1: '△同角。取り返した角が、そのまま２八の飛車に当たっています。先手はまた逃げなければならず、攻める番が回ってきません。',
            },
            notesEn: {
              0: '▲同角. Sente wins the rook, but the bishop has stepped into the enemy bishop’s line.',
              1: '△同角. The recapturing bishop also attacks Sente’s rook on 2h. Sente must run again and never gets to attack.',
            },
            punishNote: '▲同角で飛車を取っても△同角と取り返され、５五の角が２八の飛車に当たります。',
            punishNoteEn: '▲同角 wins the rook, but △同角 recaptures and hits Sente’s own rook on 2h.',
            comment:
              '飛車は取れましたが、角と銀二枚を渡しています。しかも角に飛車を狙われ、次の手も受けに使わされます。取り合いを読むときは、最後に取り返すのが誰かと、そのあと誰が動く番かまで数えてください。後手角が２四へ誘い出された枝と比べると、守っている駒が一枚違うだけで結果が変わることがわかります。',
            commentEn:
              'Sente won a rook but gave up a bishop and two silvers, and the bishop on 5e forces Sente to spend the next move on defense too. When reading captures, count who recaptures last and whose move comes after that. Compare the branch where Gote’s bishop was drawn to 2d: one defender fewer changes the whole result.',
          },
        ],
      },
    ],
  },
}
