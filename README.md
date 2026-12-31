# 蓝色星原观测所 · 星原観測所

**[下载最新正式版 · 最新の正式版をダウンロード](https://github.com/BYD76/azur-observatory/releases/latest)**　**Windows x64**　·　[官网](https://byd76.github.io/azur-observatory/) · [日本語サイト](https://byd76.github.io/azur-observatory/ja/)　·　[各版下载与校验文件 · 各バージョンと照合用ファイル](#versions)

我是[白叶](https://github.com/BYD76)。我为《蓝色星原：旅谣》日服做了这个非官方工具。把观测履历放进来，就能看每个五星花了几抽，给下期留十抽后还够不够保底。

[白叶](https://github.com/BYD76)です。『アズールプロミリア』日本版のために作った非公式ツールです。観測履歴を取り込むと、★5 を引くまでにかかった回数や、次の 10 連分を残しても天井まで届くかが分かります。

[1.1.0 说明 · 1.1.0 の変更点](docs/RELEASE-1.1.0.md)　[选择下载包 · ファイルの選び方](#downloads)　[从 1.0.9 升级 · 1.0.9 からの移行](docs/GUIDE.md#backup)　[第一次使用 · 使い始める](#first-run)　[分析与规划 · 分析と計画](#results)　[使用指南 · 使い方](docs/GUIDE.md)

> [!WARNING]
> **自动操作可能导致封号。** 即使只点一次「开始采集」，程序也会模拟键鼠、切换卡池和翻页，可能误操作。可以一直关闭自动采集，只[手动导入截图或表格](docs/GUIDE.md#import)。
>
> **アカウント停止のおそれがあります。** 「履歴を読み取る」を 1 回使うだけでも、キーやマウスの自動操作でガチャやページを切り替えるため、誤操作が起こり得ます。自動読み取りをオフにしたまま[画像や表を手動で取り込む](docs/GUIDE.md#import)こともできます。

<a name="downloads"></a>

## 下载 · ダウンロード

在[正式版发布页](https://github.com/BYD76/azur-observatory/releases/latest)展开 **Assets**，按文件名末尾选 **一个** EXE。初次使用推荐安装版。程序有简中、日文两种界面，游戏窗口识别仅支持日服。

[正式版のリリースページ](https://github.com/BYD76/azur-observatory/releases/latest)で **Assets** を開き、ファイル名の末尾を見て EXE を **1 つ** 選びます。初めてならインストール版がおすすめです。表示は日本語と簡体字中国語に切り替えられます。ゲーム画面の読み取りは日本版専用です。

| 初始语言 / 初回表示 | 安装版 / インストール版 | 便携版 / ポータブル版 |
| --- | --- | --- |
| 简体中文 | **[下载安装版](https://github.com/BYD76/azur-observatory/releases/download/v1.1.0/AzurObservatory-1.1.0-x64.exe)** | [下载便携版](https://github.com/BYD76/azur-observatory/releases/download/v1.1.0/AzurObservatory-1.1.0-portable.exe) |
| 日本語 | **[インストール版](https://github.com/BYD76/azur-observatory/releases/download/v1.1.0/AzurObservatory-1.1.0-ja-x64.exe)** | [ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v1.1.0/AzurObservatory-1.1.0-ja-portable.exe) |

同页的 `SHA256SUMS.txt` 可核对下载文件。EXE 无 Windows 代码签名，启动会请求管理员权限。个人非商业使用免费，分享请转发[发布页](https://github.com/BYD76/azur-observatory/releases)。

同じページの `SHA256SUMS.txt` でファイルを照合できます。EXE に Windows のコード署名はなく、起動時に管理者権限を求めます。個人の非営利利用は無料です。紹介には[配布ページ](https://github.com/BYD76/azur-observatory/releases)のリンクをお使いください。

**从 1.0.9 到 1.1.0，最先要做的是备份。** 保存计划，在「数据 → 导出备份（JSON）」留一份。1.0.9 只有一份档案，1.1.0 按 UID 分开保存。首次采集遇到旧档，确认属于当前账号才选「绑定旧档案」，拿不准就选「另建档案」保留原件。[迁移与恢复](docs/GUIDE.md#backup)

**1.0.9 から 1.1.0 に移る前にバックアップを。** 計画を保存し、「データ → バックアップを書き出す（JSON）」を選びます。1.0.9 で 1 つだった記録を、1.1.0 では UID ごとに管理できます。初回の読み取りでは、今のアカウントの記録と分かる場合のみ「引き継ぐ」を選び、不明なら「新規作成」で元の記録を残します。[移行と復元](docs/GUIDE.md#backup)

<a name="first-run"></a>

## 第一次使用 · 使い始める

打开 **1.1.0**，在欢迎页点「开始教程」可用示例体验。已有截图或 CSV 就选「导入文件」，换电脑则选「从备份恢复」。切换账号或手动导入前，先看左侧「档案」里选中了谁。

**1.1.0** の初回画面では「ガイドを見る」で操作を試せます。画像や CSV があれば「ファイルから取り込む」、PC を替えた場合は「バックアップから復元」を選びます。アカウントの切り替えや手動取り込みの前に、左側の「記録」で保存先を確認してください。

| 简体中文 | 日本語 |
| :---: | :---: |
| [![首页，限定角色最多再 80 抽，现有 128 抽](docs/showcase/zh/home.png)](docs/showcase/zh/home.png) | [![ホーム。限定キャラは天井まで最大 80 回、所持分は 128 回](docs/showcase/ja/home.png)](docs/showcase/ja/home.png) |

*截图来自 1.1 测试版，个别标签与正式版不同。使用虚构的账号、履历和余额，头像位置用示例图标。点图可放大。*

*1.1 テスト版の画面です。正式版とは一部の表記が異なります。画像内のアカウント、履歴、所持数は架空のものです。顔画像にはサンプルのアイコンを使っています。画像を押すと拡大できます。*

**想从游戏读取？** 请先看[风险与停止方法](docs/GUIDE.md#capture)。日服只开一个 **16:9 普通窗口**，建议使用 SDR，停在大世界或玩家菜单。确认开始后松开键鼠。顶栏显示卡池、页码和轮次。中断后，若出现「继续采集」，可在本次运行中接着读。

**ゲームから読み取る場合は**、先に[リスクと停止方法](docs/GUIDE.md#capture)をご確認ください。日本版を **16:9 の通常ウィンドウ** で 1 つだけ開き、フィールドかプレイヤーメニューで待機します。SDR を推奨します。開始の確認後はキーとマウスから手を離してください。画面上部にガチャの種類、ページ番号、何周目かが表示されます。中断後はアプリを終了する前に「読み取りを再開」が表示されれば続きから読み取れます。

<a name="results"></a>

## 这次出金花了几抽？ · 今回の ★5 まで何回かかった？

在「分析」选「限定角色」。上期共抽了 176 抽，三个 ★5 分别花了 **12、81、73 抽**，平均 **55.3 抽**。最后一次出金是第 166 抽，之后的 10 抽带到本期。离 90 抽保底最多还差 **80 抽**。

「分析」で「限定キャラ」を選びます。前回は 176 回引き、★5 までに **12 回、81 回、73 回**、平均 **55.3 回** かかりました。最後の ★5 は 166 回目。その後の 10 回を引き継ぐので、90 回の天井まであと **最大 80 回** です。

| 简体中文 | 日本語 |
| :---: | :---: |
| [![分析，限定角色最近一次出金花了 73 抽](docs/showcase/zh/analysis.png)](docs/showcase/zh/analysis.png) | [![分析。直近の限定キャラの ★5 まで 73 回](docs/showcase/ja/analysis.png)](docs/showcase/ja/analysis.png) |

图鉴中的「已有」只统计当前档案的抽卡记录。活动赠送或通过其他途径获得的角色和灵子不计入。

図鑑の「所持」は、選択中の記録にある観測履歴だけを集計します。イベント配布など、観測以外で入手したキャラやアニマは含みません。

[查看「已有 3」的图鉴示例](docs/showcase/zh/catalog.png)　·　[図鑑の「所持 3」の例を見る](docs/showcase/ja/catalog.png)

## 给下期留十抽，够吗？ · 次の 10 連分を残せる？

**够。** 18,600 秘虹晶可换 116 抽，加上 12 张角色票，首页显示 128 抽。在「规划」把「给下期留」设为 10，当前可用 **118 抽**。即使用满 80 抽，预留之外还剩 **38 抽**。角色池和灵子池共用秘虹晶，两边的预算不能相加。

**残せます。** 秘虹晶 18,600 個で 116 回、キャラ用チケット 12 枚と合わせて 128 回分です。「計画」で「次回に残す」を 10 回にすると、今使えるのは **118 回分**。80 回引いても取り置き分のほかに **38 回分** 残ります。キャラとアニマは同じ秘虹晶を使うため、両方の予算は合算できません。

| 简体中文 | 日本語 |
| :---: | :---: |
| [![规划，预留十抽后可用 118 抽](docs/showcase/zh/plan.png)](docs/showcase/zh/plan.png) | [![計画。10 回分を取り置き、今使えるのは 118 回分](docs/showcase/ja/plan.png)](docs/showcase/ja/plan.png) |

如果用掉上次读到、这次没确认的资源就不够保底，规划页会列出这些资源。点「核对」可查看对应数量。预算仍包含上次的读数。

前回の読み取り値を除くと天井に届かない場合、計画に該当するアイテムが表示されます。「確認」で所持数を見直せます。予算には前回の値が含まれています。

## 分享记录 · 履歴を共有する

在「分析 → 导出记录」选概述、单池或完整，可保存为 PNG。概述和完整图显示四池总评，单池只评所选常规池，指定一期时只评这期出的五星。**想匿名，请清空昵称并核对每页预览。** 识别出的 UID 只在本机用于分档，不会自动写进图片或 JSON。换机请用 JSON，PNG 只供查看。[预览与导出](docs/GUIDE.md#export)

「分析 → 履歴を書き出す」で「概要」「観測別」「すべて」を選んで PNG に保存できます。「概要」と「すべて」は主要 4 種の総合評価、「観測別」は選んだ観測や期間の ★5 の評価です。**匿名で共有する場合は名前を消し、各ページをご確認ください。** 読み取った UID は端末内の識別にのみ使い、画像や JSON には書き出しません。PC の移行には JSON を使います。PNG は閲覧用です。[プレビューと保存](docs/GUIDE.md#export)

[查看中文海报](docs/showcase/zh/poster.png)　·　[日本語の出力例を見る](docs/showcase/ja/poster.png)　·　[常见问题 · 困ったとき](docs/GUIDE.md#faq)

<a name="versions"></a>

<details>
<summary><strong>各版下载与校验文件 · 各バージョンと照合用ファイル</strong></summary>

[最新正式版 · 最新の正式版](https://github.com/BYD76/azur-observatory/releases/latest)　·　[所有发布记录 · リリース一覧](https://github.com/BYD76/azur-observatory/releases)　·　[1.0.9 使用指南 · 1.0.9 の使い方](https://github.com/BYD76/azur-observatory/blob/v1.0.9/docs/GUIDE.md)

下表按日本时间从新到旧排列。0.1.0.2 Beta 及更早版本共用一个语言包。恢复旧记录请先[阅读回退说明](docs/GUIDE.md#restore)，勿用旧版写入升级过的档案。

以下は日本時間の新しい順です。0.1.0.2 Beta 以前は両言語共通です。以前の状態に戻すときは[復元方法](docs/GUIDE.md#restore)を確認し、移行済みの記録を旧版で書き換えないでください。

| 版本 · Ver. | 下载 · ダウンロード |
| :--- | :--- |
| **[1.1.0 正式版](https://github.com/BYD76/azur-observatory/releases/tag/v1.1.0)**<br>2027-01-01 JST<br>[SHA-256](https://github.com/BYD76/azur-observatory/releases/download/v1.1.0/SHA256SUMS.txt) | [简中安装版](https://github.com/BYD76/azur-observatory/releases/download/v1.1.0/AzurObservatory-1.1.0-x64.exe)<br>[简中便携版](https://github.com/BYD76/azur-observatory/releases/download/v1.1.0/AzurObservatory-1.1.0-portable.exe)<br>[インストール版](https://github.com/BYD76/azur-observatory/releases/download/v1.1.0/AzurObservatory-1.1.0-ja-x64.exe)<br>[ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v1.1.0/AzurObservatory-1.1.0-ja-portable.exe) |
| [1.0.9 正式版](https://github.com/BYD76/azur-observatory/releases/tag/v1.0.9)<br>2026-12-30 JST<br>[SHA-256](https://github.com/BYD76/azur-observatory/releases/download/v1.0.9/SHA256SUMS.txt) | [简中安装版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.9/AzurObservatory-1.0.9-x64.exe)<br>[简中便携版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.9/AzurObservatory-1.0.9-portable.exe)<br>[インストール版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.9/AzurObservatory-1.0.9-ja-x64.exe)<br>[ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.9/AzurObservatory-1.0.9-ja-portable.exe) |
| [1.0.6 正式版](https://github.com/BYD76/azur-observatory/releases/tag/v1.0.6)<br>2026-12-29 JST<br>[SHA-256](https://github.com/BYD76/azur-observatory/releases/download/v1.0.6/SHA256SUMS.txt) | [简中安装版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.6/AzurObservatory-1.0.6-x64.exe)<br>[简中便携版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.6/AzurObservatory-1.0.6-portable.exe)<br>[インストール版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.6/AzurObservatory-1.0.6-ja-x64.exe)<br>[ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.6/AzurObservatory-1.0.6-ja-portable.exe) |
| [0.1.0.3 Beta](https://github.com/BYD76/azur-observatory/releases/tag/v0.1.0.3-Beta)<br>2026-12-29<br>01:12 JST<br>[SHA-256](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/SHA256SUMS.txt) | [简中安装版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-0.1.0.3-Beta-x64.exe)<br>[简中便携版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-0.1.0.3-Beta-portable.exe)<br>[インストール版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-0.1.0.3-Beta-ja-x64.exe)<br>[ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-0.1.0.3-Beta-ja-portable.exe) |
| [0.1.0.2 Beta](https://github.com/BYD76/azur-observatory/releases/tag/v0.1.0.2-Beta)<br>2026-12-28<br>23:25 JST<br>[SHA-256](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/SHA256SUMS.txt) | [安装版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/AzurObservatory-0.1.0.2-Beta-x64.exe) · [便携版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/AzurObservatory-0.1.0.2-Beta-portable.exe)<br>[インストール版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/AzurObservatory-0.1.0.2-Beta-x64.exe)<br>[ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/AzurObservatory-0.1.0.2-Beta-portable.exe) |
| [0.9.8 Beta](https://github.com/BYD76/azur-observatory/releases/tag/v0.9.8)<br>2026-12-28<br>03:36 JST<br>[SHA-256](https://github.com/BYD76/azur-observatory/releases/download/v0.9.8/SHA256SUMS.txt) | [安装版](https://github.com/BYD76/azur-observatory/releases/download/v0.9.8/AzurObservatory-0.9.8-x64.exe) · [便携版](https://github.com/BYD76/azur-observatory/releases/download/v0.9.8/AzurObservatory-0.9.8-portable.exe)<br>[インストール版](https://github.com/BYD76/azur-observatory/releases/download/v0.9.8/AzurObservatory-0.9.8-x64.exe)<br>[ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v0.9.8/AzurObservatory-0.9.8-portable.exe) |

[1.0.7](docs/RELEASE-1.0.7.md) 和 [1.0.8](docs/RELEASE-1.0.8.md) 保留更新说明，相关改动已合入 1.0.9。

[1.0.7](docs/RELEASE-1.0.7.md) と [1.0.8](docs/RELEASE-1.0.8.md) は更新履歴のみ掲載しています。両方の変更は 1.0.9 に含まれます。

</details>

## 来源与使用范围 · 出典と利用範囲

履历、截图和统计在本机处理。同意说明后，程序会联网获取公告、图鉴和攻略，默认向 GitHub 检查更新。相关站点可收到 IP 地址等请求信息。[数据来源](docs/SOURCES.md) · [统计口径](docs/SOURCES.md#luck) · [概率算法](docs/ALGORITHM.md)

履歴や画像の処理と集計は PC 上で行います。利用条件への同意後、お知らせ・図鑑・攻略情報を取得し、既定では GitHub で更新も確認します。接続先には IP アドレスなどの通信情報が伝わります。[出典](docs/SOURCES.md) · [集計方法](docs/SOURCES.md#luck) · [確率計算](docs/ALGORITHM.md)

本仓库的 [MIT 许可](LICENSE)覆盖 `src/` 中的公开算法及 `test/` 中的测试，既有的 MIT 授权继续有效。桌面程序按[随包许可](docs/RIGHTS.md#license)供个人非商业使用。项目含 AI 辅助创作与同人二创，原作及日服相关权利由 Manjuu、Yostar 等权利人保留。[美术与版权](docs/RIGHTS.md#art)

このリポジトリの [MIT ライセンス](LICENSE) は `src/` の公開アルゴリズムと `test/` のテストに適用されます。従来の MIT ライセンスも引き続き有効です。アプリは[同梱の利用条件](docs/RIGHTS.md#license)に従い、個人の非営利利用に限り無料です。AI を活用した作品や二次創作を含み、原作や日本版に関する権利は Manjuu、Yostar などの各権利者に帰属します。[画像と権利](docs/RIGHTS.md#art)

**作者 / 制作　[白叶](https://github.com/BYD76)**　·　[反馈问题 · 不具合の報告](https://github.com/BYD76/azur-observatory/issues)

请用虚构数据反馈，隐去 UID、昵称和文件路径。别公开真实履历、原始截图或备份。

報告には架空のデータを使い、UID、名前、ファイルのパスを伏せてください。実際の履歴、元の画面画像、バックアップは公開しないでください。
