# Words

One name for one thing, in every lesson, course, chart, sheet and button. `node scripts/check-words.mjs` reads the tables below and lists every text that uses a form from the last column; `--readings` also lists the Japanese words that no lesson gives with their reading in brackets. Run it by hand after writing texts, then correct the text, or this file if the word was chosen badly.

- The first time a lesson uses a Japanese word that a beginner cannot read, its reading follows in brackets: 合駒（あいごま）. English lessons put the Japanese name in brackets where they introduce it, and only there.
- Files are 筋, ranks are 段, squares are マス. English writes file and rank, and gives squares as `7f`; the app turns that into 7六.
- Numbers of things on buttons and in short app texts are written 1, 2, 3 (3問, 6枚); running lesson text uses 一, 二, 三. Only squares keep the wide digits: ７六.
- A lesson chapter asks in one tone: 〜しよう in the rules units, 〜してください everywhere else. The script lists chapters that mix them.
- An entry in the last column is a regular expression. Commas separate the entries.

## The board and the pieces

| Japanese   | Reading    | English           | In plain words                                         | Not                                                              |
| ---------- | ---------- | ----------------- | ------------------------------------------------------ | ---------------------------------------------------------------- |
| 先手       | せんて     | Sente             | the player who moves first                             | Black’s                                                          |
| 後手       | ごて       | Gote              | the player who moves second                            | White’s                                                          |
| 筋         | すじ       | file              | a column, counted 1 to 9 from the right                | (?<!（)縦の列(?!）)(?!を「筋), in one column, in the same column |
| 段         | だん       | rank              | a row, counted 一 to 九 from the top                   | 横の列(?!を「段)                                                 |
| マス       | ます       | square            | one field of the board                                 | 升(?!田)                                                         |
| 敵陣       | てきじん   | enemy camp        | the three rows farthest from you, where pieces promote | enemy territory, promotion zone                                  |
| 持ち駒     | もちごま   | piece in hand     | a piece you took and may drop later                    |                                                                  |
| 成る       | なる       | promote           | turn the piece over to make it stronger                |                                                                  |
| と金       | ときん     | tokin             | a promoted pawn, moves like a gold                     |                                                                  |
| 馬         | うま       | horse             | a promoted bishop, also steps one square straight      |                                                                  |
| 龍         | りゅう     | dragon            | a promoted rook, also steps one square diagonally      | 竜王, (?<!一間)竜(?!切り), 龍王                                  |
| 大駒       | おおごま   | big piece         | a rook or a bishop                                     | major piece                                                      |
| 金銀       | きんぎん   | golds and silvers | the pieces that guard the king                         | generals                                                         |
| 角の道     | かくのみち | bishop line       | the diagonal on which the bishop looks forward         | 斜線                                                             |
| 駒得       | こまどく   | ahead in pieces   | you won more than you gave                             |                                                                  |
| 手番       | てばん     | turn              | who moves next                                         |                                                                  |
| ただで     | ただで     | for free          | you take a piece and lose nothing                      | タダ                                                             |
| 狙う       | ねらう     | aim at            | threaten to take it on the next move                   | (?<!跳)ねら[いうえおっわ]                                        |
| 斜め       | ななめ     | diagonal          | from corner to corner                                  | ななめ                                                           |
| 隅         | すみ       | corner            | the square at the end of both edges                    | 盤のすみ, すみ[にへの]                                           |
| 後ろ       | うしろ     | behind            | the squares nearer to your own side                    | うしろ                                                           |
| おたがいに | おたがいに | both              | both players                                           | お互い, 互いに                                                   |

## Attack and defense

| Japanese     | Reading      | English            | In plain words                                      | Not                                  |
| ------------ | ------------ | ------------------ | --------------------------------------------------- | ------------------------------------ |
| 王手         | おうて       | check              | the king can be taken on the next move              |                                      |
| 詰み         | つみ         | checkmate          | check, and nothing helps any more                   | チェックメイト                       |
| 詰めろ       | つめろ       | mate threat        | if they do nothing, you checkmate next              |                                      |
| 必至         | ひっし       | hisshi             | a mate threat that nothing can stop                 | brinkmate                            |
| 詰将棋       | つめしょうぎ | checkmate puzzle   | find the checks that trap the king                  | 詰め将棋, mate puzzle, tsume problem |
| 1手詰        | いってづめ   | mate in one        | one move is checkmate                               | [1１一]手詰め                        |
| 合駒         | あいごま     | block              | a piece put between the king and the checking piece | 間駒                                 |
| 支える       | ささえる     | guard              | whoever takes that piece gets taken in return       | ひもをつける, ひもがつ               |
| 手筋         | てすじ       | tactic             | a short, strong pattern worth knowing               |                                      |
| 定跡         | じょうせき   | joseki             | a well-known order of moves in the opening          | jouseki                              |
| 戦法         | せんぽう     | opening            | the plan for rook and king at the start             |                                      |
| 囲い         | かこい       | castle             | golds and silvers built around the king             |                                      |
| 堅い         | かたい       | solid              | hard to break, with golds and silvers side by side  | 固[いくさ], 固かっ, 固けれ           |
| さばき       | さばき       | sabaki             | get stuck pieces working, often by trading them     | (?<![(（])捌, Piece Activity         |
| 歩をぶつける | ふをぶつける | strike with a pawn | push your pawn right in front of theirs             | 争点, 接触, 接点                     |
| 取り返す     | とりかえす   | take back          | capture the piece that just captured yours          |                                      |

## Tactics

| Japanese     | Reading        | English                     | In plain words                                       | Not                                    |
| ------------ | -------------- | --------------------------- | ---------------------------------------------------- | -------------------------------------- |
| 両取り       | りょうどり     | fork                        | one piece attacks two at once                        | 両どり                                 |
| ふんどしの桂 | ふんどしのけい | knight fork                 | a knight attacks two pieces at once                  |                                        |
| 割り打ちの銀 | わりうちのぎん | splitting silver            | a silver dropped just behind two pieces attacks both |                                        |
| 田楽刺し     | でんがくざし   | skewer                      | a lance hits two pieces standing in one line         |                                        |
| 叩きの歩     | たたきのふ     | striking pawn               | drop a pawn right in front of an enemy piece         | たたきの歩, 叩き歩                     |
| 垂れ歩       | たれふ         | dangling pawn               | a pawn dropped one step before it can promote        | 垂らし歩, hanging pawn                 |
| 継ぎ歩       | つぎふ         | follow-up pawn              | add a second pawn after the first was taken          | second pawn drop, joined pawn          |
| 焦点の歩     | しょうてんのふ | focal pawn                  | a pawn dropped where several enemy pieces meet       |                                        |
| 底歩         | そこふ         | bottom pawn                 | a pawn on your last rank under a gold                |                                        |
| 突き捨て     | つきすて       | pawn sacrifice              | give a pawn to open a road                           |                                        |
| 頭金         | あたまきん     | gold on the head            | a guarded gold right in front of the king            | head gold                              |
| 腹金         | はらきん       | belly gold                  | a gold right beside the king                         | Gold at the side, the gold at the side |
| 尻金         | しりきん       | gold from behind            | a gold right behind the king                         |                                        |
| 腹銀         | はらぎん       | belly silver                | a silver dropped right beside the king               |                                        |
| 肩銀         | かたぎん       | shoulder silver             | a silver diagonally in front of the king             |                                        |
| 桂頭の銀     | けいとうのぎん | silver at the knight’s head | a silver right in front of a knight stops it         | silver on the knight’s head            |
| 歩頭の桂     | ふとうのけい   | knight in front of a pawn   | a knight offered to a pawn to open a line            |                                        |
| 控えの桂     | ひかえのけい   | waiting knight              | a knight dropped one jump before its target          |                                        |
| 吊るし桂     | つるしけい     | hanging knight              | a knight checkmates a king that has no room          |                                        |
| 両王手       | りょうおうて   | double check                | two pieces give check at the same time               |                                        |
| 空き王手     | あきおうて     | discovered check            | a piece steps away and the one behind checks         |                                        |
| 十字飛車     | じゅうじびしゃ | cross rook                  | the rook attacks forward and sideways at once        |                                        |
| 一間竜       | いっけんりゅう | dragon one gap away         | a dragon with one empty square before the king       | 一間龍                                 |

## Castles

| Japanese       | Reading          | English             | In plain words                                   | Not                                                   |
| -------------- | ---------------- | ------------------- | ------------------------------------------------ | ----------------------------------------------------- |
| 舟囲い         | ふながこい       | Boat castle         | the quickest castle, three moves and go          | 船囲い, Funa(?!-)                                     |
| 美濃囲い       | みのがこい       | Mino castle         | silver beside the king, two golds next to it     |                                                       |
| 片美濃         | かたみの         | Half Mino           | a Mino with only one gold                        | Kata[- ]Mino                                          |
| 高美濃         | たかみの         | High Mino           | a Mino with one gold a step higher               | Taka[- ]Mino, tall Mino                               |
| 銀冠           | ぎんかんむり     | Silver Crown        | a silver above the king, a gold beside it        | Ginkanmuri                                            |
| 金美濃         | きんみの         | Gold Mino           | a gold beside the king, the silver comes next    | Kin Mino                                              |
| 木村美濃       | きむらみの       | Kimura Mino         | the gold beside the king, the silver ahead of it |                                                       |
| 左美濃         | ひだりみの       | Left Mino           | a Mino on the left side of the board             | Hidari Mino                                           |
| 天守閣美濃     | てんしゅかくみの | Tenshukaku Mino     | the king climbs above the bishop                 | Castle Tower, Tower Mino, with a high king            |
| 四枚美濃       | よんまいみの     | Four-piece Mino     | a Left Mino with two golds and two silvers       |                                                       |
| 矢倉           | やぐら           | Yagura              | a wall of golds and silver before the king       |                                                       |
| 雁木           | がんぎ           | Gangi               | two silvers side by side guard the center        |                                                       |
| カニ囲い       | カニがこい       | Crab castle         | gold, silver, gold in a row                      |                                                       |
| 穴熊           | あなぐま         | Anaguma             | the king in the corner behind a lid              | アナグマ, 穴ぐま, the Bear, Bear[- ]in[- ]the[- ]hole |
| 居飛車穴熊     | いびしゃあなぐま | Static Rook Anaguma | the Anaguma of a player whose rook stays home    |                                                       |
| ミレニアム囲い | ミレニアムがこい | Millennium castle   | the king on the knight’s square                  |                                                       |
| エルモ囲い     | エルモがこい     | Elmo castle         | a gold right below the king                      |                                                       |
| 金無双         | きんむそう       | Kin Muso            | two golds side by side beside the king           | Kin-?[Mm]us, Double Gold                              |
| 中住まい       | なかずまい       | Nakazumai           | the king one step up in the middle               | Central House                                         |
| 中原囲い       | なかはらがこい   | Nakahara castle     | the king sits low, a little to the left          |                                                       |
| いちご囲い     | いちごがこい     | Ichigo castle       | the king between two golds                       | Strawberry                                            |
| 右玉           | みぎぎょく       | Right King          | the king lives on the right side                 | Migi-?gyoku                                           |

## Openings

| Japanese         | Reading                  | English                          | In plain words                                              | Not                                                                  |
| ---------------- | ------------------------ | -------------------------------- | ----------------------------------------------------------- | -------------------------------------------------------------------- |
| 居飛車           | いびしゃ                 | Static Rook                      | the rook stays on its starting file                         | Ibisha                                                               |
| 振り飛車         | ふりびしゃ               | Ranging Rook                     | the rook moves to the left before the fight                 | Furibisha, Swinging Rook                                             |
| 四間飛車         | しけんびしゃ             | Fourth File Rook                 | the rook goes to the fourth file from the left              | Shiken-?bisha, Fourth-File Rook                                      |
| 三間飛車         | さんけんびしゃ           | Third File Rook                  | the rook goes to the third file from the left               | Sanken-?bisha, Third-File Rook                                       |
| 中飛車           | なかびしゃ               | Central Rook                     | the rook goes to the middle file                            | Naka-?bisha                                                          |
| 向かい飛車       | むかいびしゃ             | Opposing Rook                    | the rook faces the other rook                               | 向飛車, Mukai-?bisha                                                 |
| 右四間飛車       | みぎしけんびしゃ         | Right Fourth File Rook           | the rook goes to file 4 and attacks there                   | Right-Hand Fourth                                                    |
| 相振り飛車       | あいふりびしゃ           | Double Ranging Rook              | both players swing the rook                                 |                                                                      |
| 石田流           | いしだりゅう             | Ishida                           | the rook floats right behind its pawn                       | Ishida[- ][Ss]tyle                                                   |
| 石田流本組み     | いしだりゅうほんぐみ     | Full Ishida                      | the Ishida with knight and bishop in place                  | Honkumi                                                              |
| 早石田           | はやいしだ               | Quick Ishida                     | the Ishida that attacks before castling                     | Haya-?Ishida, Early Ishida                                           |
| 棒銀             | ぼうぎん                 | Climbing Silver                  | the right silver marches up before the rook                 | Bougin, Bogin                                                        |
| 棒金             | ぼうきん                 | Climbing Gold                    | a gold marches up before the rook                           |                                                                      |
| 早繰り銀         | はやくりぎん             | Rapid Silver                     | the silver hurries out to 4f                                | Rapid Advancing Silver, Fast Silver                                  |
| 腰掛け銀         | こしかけぎん             | Reclining Silver                 | the silver sits in the middle on 5f                         | Koshikake, seated silver                                             |
| 超速             | ちょうそく               | Super-fast Silver                | the right silver runs at the Gokigen center                 | Super Rapid, Superfast, Chou?-?soku, rapid silver rush, Rapid silver |
| 角換わり         | かくがわり               | Bishop Exchange                  | both sides trade bishops early                              | Kaku-?gawari                                                         |
| 一手損角換わり   | いってぞんかくがわり     | Tempo-loss Bishop Exchange       | Gote trades bishops early and loses one move                | One-move-late, Tempo-Loss                                            |
| 角交換四間飛車   | かくこうかんしけんびしゃ | Bishop-Exchange Fourth File Rook | swing the rook and trade bishops yourself                   |                                                                      |
| 相掛かり         | あいがかり               | Double Wing Attack               | both push the pawn before the rook                          | Aigakari                                                             |
| 横歩取り         | よこふどり               | Side Pawn Capture                | the rook takes the pawn beside it                           | Side Pawn Picker                                                     |
| 相横歩取り       | あいよこふどり           | Double Side Pawn                 | both rooks take a side pawn                                 | Mutual Side Pawn                                                     |
| 青野流           | あおのりゅう             | Aono style                       | the rook stays forward and the knight attacks               | Aono Style                                                           |
| 勇気流           | ゆうきりゅう             | Yuuki style                      | the king guards the gold, then the knight attacks           | Yūki                                                                 |
| 雀刺し           | すずめざし               | Sparrow Attack                   | four pieces aim at one edge square                          | Sparrow Strike                                                       |
| 藤井システム     | ふじいシステム           | Fujii System                     | attack the corner before you castle                         |                                                                      |
| ゴキゲン中飛車   | ゴキゲンなかびしゃ       | Gokigen Central Rook             | Central Rook with the bishop line open                      | Cheerful Central                                                     |
| 早仕掛け         | はやじかけ               | early attack                     | a pawn strikes before the castles are done                  |                                                                      |
| 鳥刺し           | とりさし                 | Bird Catcher                     | the bishop drops back, the left silver comes forward        | Tori-?sashi                                                          |
| 嬉野流           | うれしのりゅう           | Ureshino style                   | silver first, then the bishop drops back                    | Ureshino-ryu, Ureshino Style                                         |
| ポンポン桂       | ポンポンけい             | Pon-pon Knight                   | the right knight jumps forward twice, early                 |                                                                      |
| 鬼殺し           | おにごろし               | Oni-goroshi                      | an early knight jump that sets a trap                       | Demon Slayer                                                         |
| 筋違い角         | すじちがいかく           | Wrong-diagonal Bishop            | a bishop on diagonals it normally never reaches             | Off-diagonal, Wrong-Diagonal                                         |
| アヒル戦法       | アヒルせんぽう           | Duck opening                     | an odd-looking set-up with a low, wide castle               |                                                                      |
| 立石流           | たていしりゅう           | Tateishi style                   | the rook floats up and slides to the side                   | Tateishi-ryu                                                         |
| 駒落ち           | こまおち                 | handicap game                    | the stronger player starts with fewer pieces                |                                                                      |
| 袖飛車           | そでびしゃ               | Sleeve Rook                      | the rook goes to file 3 and attacks there                   | Sode-?bisha                                                          |
| 村田システム     | むらたシステム           | Murata System                    | the bishop line stays closed until their bishop steps aside |                                                                      |
| カニカニ銀       | カニカニぎん             | Crab-Crab Silver                 | both silvers march through the middle                       | Kani-?kani                                                           |
| 引き角           | ひきかく                 | Pulled Bishop                    | the bishop drops back and works on its other diagonal       | Hiki-?kaku                                                           |
| 耀龍四間飛車     | ようりゅうしけんびしゃ   | Yoryu Fourth File Rook           | the king stops early and the golds stay low                 | Yōryū, Youryuu                                                       |
| 阪田流向かい飛車 | さかたりゅうむかいびしゃ | Sakata-style Opposing Rook       | gold and rook push the second-file pawn back                |                                                                      |
| 角頭歩戦法       | かくとうふせんぽう       | Bishop-Head Pawn                 | the pawn before the own bishop moves on move three          |                                                                      |
| 飛車落ち         | ひしゃおち               | rook handicap                    | the stronger player starts without the rook                 |                                                                      |
| 角落ち           | かくおち                 | bishop handicap                  | the stronger player starts without the bishop               |                                                                      |
| 香落ち           | きょうおち               | lance handicap                   | the stronger player starts without the left lance           |                                                                      |

## Words of the app

| Japanese | Reading        | English     | In plain words                     | Not                       |
| -------- | -------------- | ----------- | ---------------------------------- | ------------------------- |
| レッスン | レッスン       | lesson      | a unit made of short chapters      | 講座                      |
| 得意戦法 | とくいせんぽう | my opening  | the opening you want to play most  | メイン戦法, main strategy |
| 早見表   | はやみひょう   | cheat sheet | pictures to look things up quickly | チートシート              |
| 棋譜     | きふ           | game record | the list of moves of a game        |                           |

## Spelling and plain words

| Write              | Not                                                                                                                                                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| American English   | centre, centres, defence, defences, analyse, analysed, analysing, practise, practised, practising, favourite, favour, favours, coloured, colour, neighbour, neighbours, travelling, towards, memorised, recognised |
| anyway             | all the same                                                                                                                                                                                                       |
| 同じ数             | 拮抗                                                                                                                                                                                                               |
| このあとどうなるか | 咎め                                                                                                                                                                                                               |
| 逃げ道             | 退路                                                                                                                                                                                                               |
