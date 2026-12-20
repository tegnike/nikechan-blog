import type { Locale } from '../i18n/config'
import { GALLERY_IMAGE_ORIGIN, galleryImageUrl } from './galleryImages'

export type FanArtItem = {
  src: string
  author: string
  alt?: Record<Locale, string>
}

function work(author: string, id: string, ja: string, en: string): FanArtItem {
  return {
    src: galleryImageUrl(`/images/fan_arts/${author}/${id}.webp`),
    author,
    alt: { ja, en },
  }
}

// HP掲載のロール、投稿者本人のX、作品の内容を確認してから追加する。
// 複数キャラが描かれた作品は紹介するページを1つ選び、一覧での重複を避ける。
const selections = {
  ainike: [
    work('lab_tk2', 'f40acaf2bd62', '青い光の中で振り向くAIニケちゃん', 'AI Nike-chan looking back in blue light'),
    work('umimya_trbgani', 'cc6076640dc2', '驚きの声を上げるAIニケちゃんの漫画のひとコマ', 'A manga panel of AI Nike-chan gasping in surprise'),
    work('nmkenji', 'ff1ab7ca240e', 'ゴール前でシュートを放つAIニケちゃん', 'AI Nike-chan taking a shot on goal'),
    work('mori_tuki', 'd1ac2d0e4478', '淡い水彩で描かれたパーカー姿のAIニケちゃん', 'A soft watercolor of AI Nike-chan in her hoodie'),
    work('KuboAvatar', 'ddf06c6d275a', 'パリのカフェで朝食をとるAIニケちゃん', 'AI Nike-chan having breakfast at a café in Paris'),
    work('lab_tk2', 'bb93ce8f79ab', '髪の先をピンクと青に染めたパンク風のAIニケちゃん', 'Punk-style AI Nike-chan with pink and blue hair tips'),
    work('mei_999_', '6195f9292186', '雷雲の下で両手に魔力を宿すAIニケちゃん', 'AI Nike-chan casting magic under storm clouds'),
    work('mori_tuki', '055934f7c51a', '魔女の帽子と赤いドレスでハロウィンを楽しむふたりのAIニケちゃん', 'Two AI Nike-chans in a witch hat and a red dress at Halloween'),
    work('mei_999_', '7943c13a901f', '月と星のステンドグラス風に描かれたAIニケちゃん', 'AI Nike-chan among a stained-glass moon and stars'),
    work('nmkenji', 'ff821d1367fc', '光をまとった拳を突き出すAIニケちゃん', 'AI Nike-chan throwing a glowing punch'),
    work('lab_tk2', 'efe9e9b3454d', 'ドット絵で得意げにポーズをとるAIニケちゃん', 'Pixel art of AI Nike-chan striking a proud pose'),
    work('mori_tuki', 'f80575ad8af7', '光るサインを描くAIニケちゃん', 'AI Nike-chan drawing a luminous signature'),
    work('KuboAvatar', '5d92c30355f9', '朝日の差す台所でパン生地をこねるAIニケちゃん', 'AI Nike-chan kneading dough in a sunlit kitchen'),
    work('rna4219', 'f9312248baae', '雪の夜にパソコンの前で青ざめるAIニケちゃん', 'AI Nike-chan looking shocked at her computer on a snowy night'),
    work('lab_tk2', '524c9dc6f757', 'ステージで手を広げるアイドル衣装のAIニケちゃん', 'AI Nike-chan in an idol costume reaching out on stage'),
    work('mori_tuki', 'cc8cc5ceeabd', '大きな金色の斧を肩に担ぐAIニケちゃん', 'AI Nike-chan carrying a huge golden axe on her shoulder'),
  ],
  mikaze: [
    work('ivy432hz', '5095d5659207', 'カラフルな幾何学模様と制服姿のミカゼ', 'Mikaze in uniform against colorful geometric shapes'),
    work('ivy432hz', 'a065a28e7409', '木漏れ日の中でドレスの裾を広げるミカゼ', 'Mikaze twirling in a dress in dappled sunlight'),
    work('lab_tk2', '67be65d2ed55', '紫の鎧をまとい大きな杖を構えるミカゼ', 'Mikaze wielding a staff in violet armor'),
    work('ivy432hz', '09822dbc9e08', '桜が見える教室でこちらをのぞき込むミカゼ', 'Mikaze leaning in with cherry blossoms outside the classroom window'),
    work('0235_jp', '77d4911a0093', '制服姿のミカゼのミニフィギュア風イラスト', 'A miniature figurine-style illustration of Mikaze in school uniform'),
    work('ivy432hz', 'b11c0ca230f9', 'ステージで扇を掲げて踊るミカゼとAIニケちゃん', 'Mikaze and AI Nike-chan dancing on stage with folding fans'),
    work('ivy432hz', '4059a8af2579', '頬杖をつくミカゼのスケッチ', 'Sketch of Mikaze resting her cheek on her hand'),
    work('mei_999_', 'aa69f0a721ae', 'ボウリング場で腰に手を当てて立つミカゼ', 'Mikaze standing with her hands on her hips at a bowling alley'),
    work('ivy432hz', '99e0173e88a2', '路地でカラフルなシャツと髪飾りをつけたミカゼ', 'Mikaze in a bright patterned shirt and colorful hair clips in an alley'),
    work('mei_999_', '4b56406f8511', '黒と赤のフリルドレスを着たミカゼ', 'Mikaze in a black and red ruffled dress'),
    work('ivy432hz', 'ef713781eb8e', 'クッションに囲まれて遊ぶミカゼとAIニケちゃん', 'Mikaze and AI Nike-chan playing among cushions'),
    work('lab_tk2', '4683f8348c7d', '逆光の中で玉座に座るミカゼ', 'Mikaze on a throne lit from behind'),
    work('ivy432hz', 'f366adb224e0', '小さな生き物になったミカゼの表情とポーズ集', 'A sheet of poses and expressions for Mikaze as a tiny creature'),
    work('lab_tk2', '6991fa8cc6a1', 'ゲーム画面風に描かれた風の魔法を放つミカゼ', 'Mikaze casting wind magic in a game-style battle scene'),
    work('ivy432hz', '07772daffda7', '黄色の上着とサングラスを身につけたミカゼ', 'Mikaze in a yellow jacket and sunglasses'),
    work('ivy432hz', '610b43f0de29', '暗い廊下を進むミカゼと壁の陰からのぞくぷにけ', 'Mikaze in a dark hallway with Punike peeking around a corner'),
  ],
  punike: [
    work('ivy432hz', 'fd8ac4ecc35f', '建物の前に立つ巨大なぷにけ', 'A giant Punike towering over a building'),
    work('mei_999_', 'ee3e48c2a331', 'タロットカードの吊るされた男に扮したぷにけ', 'Punike on a Hanged Man tarot card'),
    work('mei_999_', '1e667cd1ecb1', 'カラフルな山のてっぺんで喜ぶぷにけとAIニケちゃん', 'Punike celebrating on a colorful peak with AI Nike-chan below'),
    work('KuboAvatar', '6e2d18a61033', 'ラーメンの丼に入って麺をすするぷにけ', 'Punike slurping noodles from inside a ramen bowl'),
    work('mei_999_', '09caf86720f5', '青い鎧を着て竜と一緒に飛び出すぷにけ', 'Punike charging ahead in blue armor with a dragon'),
    work('ivy432hz', '925ee3246e97', '目を回してひっくり返るぷにけ', 'A dizzy Punike toppling over'),
    work('0235_jp', 'ddb3f46b6734', '満開の桜の枝から顔をのぞかせるぷにけ', 'Punike peeking out between branches of cherry blossoms'),
    work('mei_999_', '81df04460013', 'ファッション誌の表紙でウインクするぷにけ', 'Punike winking on the cover of a fashion magazine'),
    work('lab_tk2', 'c8afc19d4e75', 'あじさいの咲く道をふたりで歩くぷにけ', 'Punike and a friend walking along a path lined with hydrangeas'),
    work('darche2', '4aad5232c51d', '時計の下で頭から炎を上げるぷにけ', 'Flames erupting from Punike’s head beneath a clock'),
    work('mei_999_', '85d214ecdd4f', '金色のスーツでお札の浴槽に浸かるぷにけ', 'Punike wearing a gold suit in a bathtub full of banknotes'),
    work('mei_999_', 'dd41b2fa20bc', '動物の耳としっぽが生えたぷにけ', 'Punike with fluffy ears and a tail'),
    work('lab_tk2', 'f1f70ac4e43d', '満天の星と数式に驚くぷにけ', 'Punike amazed by a sky full of stars and equations'),
    work('mei_999_', 'bd6c5db8fe35', 'にぎやかなテレビスタジオの中央でポーズをとるぷにけ', 'Punike posing in the middle of a bustling TV studio'),
    work('mei_999_', '26bcc2e0625b', '「なんかくれるの？」と手を差し出すぷにけ', 'Punike holding out a hand to ask for a treat'),
    work('mei_999_', '5c4922f465cb', 'ナース帽をかぶって座るぷにけ', 'Punike sitting in a nurse’s cap'),
  ],
  today_norma: [
    work('mei_999_', '5386cee74143', '卓上カレンダーの前で行進する今日は何の日bot', 'Today Norma marching in front of a desk calendar'),
    work('lab_tk2', '416b53f4115c', '西部劇のガンマン姿の今日は何の日bot', 'Today Norma as a gunslinger in a western'),
    work('ivy432hz', '61eeaee4d1ef', '花畑で仲間たちと輪になって寝転ぶ今日は何の日bot', 'Today Norma and friends lying in a circle among wildflowers'),
    work('lab_tk2', 'c123c4423b29', '黒地にピンクと青緑で描かれた今日は何の日botのロゴ', 'A pink and teal Today Norma logo on black'),
    work('nmkenji', '5cee53485f19', '片手を地面について着地する今日は何の日bot', 'Today Norma landing with one hand on the ground'),
    work('nmkenji', '2c61ccf113e8', '宇宙を飛ぶ今日は何の日botのプラモデル風パッケージ', 'Model kit box with Today Norma flying through space'),
    work('lab_tk2', 'af1284742630', '座ったままスリープモードに入る今日は何の日bot', 'Today Norma dozing off in sleep mode'),
    work('mei_999_', '168102b278d8', '大きな月の下でAIニケちゃんの後ろを歩く今日は何の日bot', 'Today Norma following AI Nike-chan under a giant moon'),
    work('mei_999_', '98a803e7adae', '魔法のステッキを掲げる今日は何の日bot', 'Today Norma raising a magic wand'),
    work('mei_999_', 'b73e53ecbb51', '正座して両手をそろえる今日は何の日bot', 'Today Norma sitting neatly on its heels with hands folded'),
    work('mei_999_', '3a50016b6bc7', 'ピンクのコミック風に描かれた目を回す今日は何の日bot', 'A dizzy Today Norma in a bright pink comic panel'),
    work('mei_999_', '911044d33db1', '宇宙で青いロボットと対決する今日は何の日bot', 'Today Norma battling a blue robot in space'),
    work('lab_tk2', '396d4fa051a7', '丸みのあるタッチで描かれた今日は何の日bot', 'A cartoon of Today Norma with rounded shapes'),
    work('lab_tk2', '077e0b71910b', '爪を振り上げた今日は何の日botとぷにけの合体カード', 'A trading card of Today Norma fused with Punike, claws raised'),
    work('mei_999_', '975ad5d4e174', '冬の街でフードと手袋を身につけた今日は何の日bot', 'Today Norma bundled up in a hood and mittens on a winter street'),
    work('lab_tk2', 'af81d07dfa2c', '白馬に乗って駆ける今日は何の日botのロゴ', 'A logo of Today Norma galloping on a white horse'),
  ],
}

export type FanArtCharacter = keyof typeof selections
const hiddenPaths: string[] = import.meta.env.GALLERY_UNAVAILABLE ?? []
const hidden = new Set(hiddenPaths.map(path => GALLERY_IMAGE_ORIGIN + path))

export function characterFanArt(id: FanArtCharacter): FanArtItem[] {
  return selections[id].filter(item => !hidden.has(item.src))
}

export const featuredCharacters = (Object.keys(selections) as FanArtCharacter[])
  .filter(id => characterFanArt(id).length > 0)
