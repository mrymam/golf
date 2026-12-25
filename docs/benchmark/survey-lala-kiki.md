# 記事一覧の網羅調査: トーゴル / kiki golfer

- 調査日: 2026-12-25
- 方法: 両サイトの sitemap.xml → post-sitemap.xml / category-sitemap.xml、カテゴリページ、site:検索。execでのスクレイピングはしていない
- 既存メモ [lala-tamago.md](lala-tamago.md) / [kiki-golfer.md](kiki-golfer.md) との差分（新規の切り口）を重点的に拾った

## トーゴル[TOKYOゴルフナビ] https://lala-tamago.com/

### 収集方法と件数

post-sitemap.xml のスラッグを全件確認（表示範囲で約190件、末尾は途中で切れたため総数はこれ以上）。スラッグが内容を表す英語表記なので、スラッグ単位でパターン分類した。代表タイトルは site:検索で実タイトルを確認したもの。

### パターン分類（スラッグから集計、重複あり）

| パターン | 本数目安 | 代表スラッグ／タイトル |
| --- | ---: | --- |
| ショートコース×県・地域 | 約25 | shortcourse-osusume（関東12選）、shortcourse-chiba / saitama / kanagawa / ibaraki / tochigi / gunma / osaka / aichi / fukuoka / hyogo / shizuoka / kyoto / okayama / nara / niigata / tokyo / sapporo / yamanashi、shortcourse-mawarihoudai（回り放題）、shortcourse-tokucho（特徴解説） |
| 宿泊プラン×地域 | 約15 | stayplan（関東）、stayplan-kansai / mie / hyogo / shizuoka / shikoku / ibaraki / kumamoto / hokkaido、hotelstay-okinawa、okinawa-gassyuku（合宿）、okinawa-golfvacation、fukuoka-golfvacation |
| 人気ランキング×県 | 約15 | ninkiranking-chiba / tochigi / saitama / fukuoka / nagasaki / kumamoto / nara / hokkaido / hiroshima / karuizawa、ranking-okinawa |
| 格安×県・地域 | 約10 | reasonable-golf-chiba / kanagawa / saitama / ibaraki / kansai、reasonable-okinawa / fukuoka、low-priced、best-price |
| 電車でゴルフ×県 | 約8 | denshagolf-kanto / tokyo / chiba / saitama / tochigi / kanagawa、kuruma-densha（車vs電車） |
| ナイター×地域 | 約8 | night-golf、night-golf-chiba / kansai / tokai / kyushu / chugoku-shikoku、led-ball（光るボール用品） |
| 冬・季節 | 約10 | fuyuatataka-golf（冬でも暖かい）、winter-kansai / tokai / kyushu / tohoku / chugoku、fuyugolf-fukusou（冬服装）、bestseason、ohanami-golf（お花見）、cool-golfcourse / cool-golfcourse-tokai（涼しい）、summergolf-goods、rain-golf |
| インドア・スクール×駅/エリア | 約35 | stepgolf-*（駅別に約15）、sanctuary-*（店舗別に約10）、golfschool-*（駅別）、indoorgolf-tokyo、tokyo-golf-school-osusume、golfschool-type、sanctuary-price / deai（出会い）/ taiken |
| 練習場×都市 | 約6 | renshujyo-tokyo / osaka / yokohama / nagoya / kawasaki / ota |
| 個別コース体験記【行ってみた】 | 約25 | junclassic-cc、prestige-cc、taiheiyo-mashiko、golfpartner-chiba、akabanegolfclub、tateyama、segobiagolf、hakone-yunohana、sakuranomiya-golfclub 等 |
| 初心者・ノウハウ | 約15 | beginner-kanto（関東初心者12選）、firstround、golf-manners、dresscode、golf-necessary-items、shokihiyo（初期費用）、golf-jikan（所要時間）、golfnakama（仲間作り）、golf-yoyakuhouhou（予約方法）、union（組合せ）、scorecount |
| 女性向け | 1+ | jyoshi-osusume |
| 早朝 | 1 | earlybird |
| 海外・インバウンド多言語 | 約20 | thailand-golf、thai-golf-guide、ko-*（韓国語版 約10）、tw-*（繁体字版 約8）: 予約方法・マナー・ランキング・宿泊の翻訳版 |
| ツール | 1 | golf-course-map（全国1,925コース地図） |
| 名門 | 1+ | meimon-golf-kanto（関東の名門16選、選定基準を明示: 日本タイトル開催／2015年以降ツアー開催／筆者実訪で評価4.7以上） |

### 新規の切り口（既存メモにないもの）

- **ショートコース×県の量産**: 本コースではなくショートコースを県ごとに1本ずつ。回り放題・1人OK・ナイター・温泉併設を目的別に再束ねする部品付き
- **宿泊プラン×地域の量産**: stayplan系が地域ごとに約15本。合宿（okinawa-gassyuku）という利用シーン切り口もある
- **人気ランキング×県**: 条件ではなく「人気」で県ごとに量産する型
- **ナイター×地域**: 時間帯切り口を地域別に展開
- **季節の地域展開**: 冬でも暖かいを地域別（winter-*）、お花見ゴルフ、涼しいゴルフ場（cool-golfcourse）
- **インドアゴルフ／スクールの駅別量産**: STEP GOLF・サンクチュアリ等の店舗別記事が全体の2割近く。レッスン収益導線の受け皿
- **練習場×都市**: コースではなく練習場のまとめ
- **インバウンド多言語版**: 韓国語・繁体字で予約方法・マナー・ランキングを翻訳展開。タイゴルフ記事も
- **名門の選定基準明示**: meimon-golf-kanto は基準（大会開催実績・実訪評価）を明記。当サイトの「基準を明示すれば差別化」という想定を先にやられている
- **初心者記事の選定基準明示**: beginner-kanto も「広い・フラット・都心から行きやすい」の3条件を明記し、目的別（癒やし／リゾート／アクセス／コスパ）に再束ね
- **ノウハウ単体記事**: 初期費用、所要時間、仲間作り、組合せ（相乗り）、予約方法、スコアカウンター用品

## kiki golfer https://kiki-golfer.com/

### 収集方法と件数

post-sitemap.xml は約348件（4,174行÷1件12行）。URLが数字IDのためタイトルはカテゴリページと site:検索で収集。カテゴリは51件（都道府県＋特集＋レッスン＋タイ・ハワイ）。関東カテゴリは11ページ（約110本）。

### パターン分類

| パターン | 本数目安 | 代表タイトル |
| --- | ---: | --- |
| 県×条件ランキング（名門／格安／初心者／女性／フェアウェイ広い／宿泊／カート乗り入れ等） | 主力、県ごとに複数 | 【完全ガイド】東京都内の名門ゴルフ場を総特集、千葉県で「宿泊施設のあるゴルフ場」７選、土日でも安い！東京都内で人気の格安ゴルフ場10選、神奈川県のフェアウェイが広いゴルフ場５選【OBが少ない】、栃木県で「女性に優しいゴルフ場」人気５選、茨城県で人気のカート乗り入れ可能ゴルフ場５選 |
| 地域（関東・関西・東海）×条件の束ね | 複数 | 関東のベストスコアが出るゴルフ場ランキング、土日も安い！関東で人気の格安ゴルフ場ランキング、関東のフェアウェイが広いゴルフ場15選、関東で「宿泊施設のあるゴルフ場」７選、関西で「宿泊施設のあるゴルフ場」７選 |
| ベストスコアが出る（難易度を結果で言い換え） | 1+ | 関東のベストスコアが出るゴルフ場ランキング【初心者ガイド】（コースレート60台前半・距離・フラットの3条件を明示） |
| ショートコース×安い | 複数 | 安いで選ぶ！神奈川でおすすめショートコース人気６選【回り放題あり】 |
| 体験型・話題型 | 複数 | 関東でセグウェイに乗れる人気ゴルフ場まとめ（茨城・栃木）、芸能人御用達！有名人がプレーするゴルフ場を総まとめ、熊が出没したゴルフ場を徹底まとめ |
| サブスク・会員権など制度系 | 複数 | サブスクでお得！関東のラウンドし放題なゴルフ場まとめ、調べ方が分かる！ゴルフ会員権の相続税評価方法４選 |
| 用品ランキング | 複数 | 【2026年最新】飛ぶドライバー人気ランキング、よく入るパター人気ランキング2026、ゴルフ用レーザー距離計ランキング、【2026年】ゴルフ福袋おすすめ人気15選 |
| レッスン | カテゴリ1つ分 | golflesson カテゴリ（ライザップゴルフ等、A8導線） |
| 海外 | 2カテゴリ | タイ、ハワイ |

### 新規の切り口（既存メモにないもの）

- **ベストスコアが出る**: 難易度を「結果」で言い換えた切り口。選定条件（コースレート60台前半など）も明示
- **土日でも安い**: 料金を曜日条件で切る。県別・地域別の両方で展開
- **女性に優しい×県**: 同伴者シーンを県別に量産
- **カート乗り入れ可能×県**: 設備条件の県別量産
- **セグウェイゴルフ**: 体験そのものを切り口にする型
- **芸能人御用達・熊出没まとめ**: 話題・ニュース性で集める特集型（検索意図はコース選びではない）
- **サブスクでラウンドし放題**: 制度・料金プランの切り口
- **会員権の相続税評価**: ゴルフ場選びから外れた専門ノウハウ。収益導線は別物のはず
- **用品ランキングの年次更新型**: ドライバー・パター・距離計・福袋。「2026年最新」と年を入れて毎年更新する型
- **タイトル定型**: 「ゴルフ好きが選ぶ！／ゴルフ好きに聞いた！」＋県＋条件＋【完全ガイド】。量産の型がタイトルレベルで固定されている

## 両サイト共通の学び

- **同じ切り口を県・地域で横展開する量産**が両サイトの主力（ショートコース×県、宿泊×地域、格安×県、女性×県）。1つの型を検証したら横に広げる
- **選定基準の明示**は両サイトとも既にやっている（トーゴルの名門・初心者、kikiのベストスコア）。基準明示だけでは差別化にならず、基準の質（データの裏取り・再現性）で勝負になる
- **コース選び以外の受け皿**（スクール駅別、用品、ノウハウ、話題特集）が記事数の大きな割合を占める。当サイトがコースまとめだけだと、検索意図の受け皿が狭い
- **タイトルの定型化**で量産コストを下げている
