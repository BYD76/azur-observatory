# 蓝色星原观测所 · 星原観測所

**离保底还差几抽？留十抽给下一期，这期还够吗？**

**天井まであと何回？ 次のために10連分を残しても、今回は足りる？**

[下载 · ダウンロード](#downloads)　[第一次采集 · 読み取り方](#first-run)　[看懂结果 · 分析の見方](#results)

![首页，左边是限定角色，右边是限定灵子。ホームの左が限定キャラ、右が限定アニマです。](docs/images/home.png)

我是[白叶](https://github.com/BYD76)。我给自己的《蓝色星原：旅谣》日服账号做了这个非官方工具。它会自动整理抽卡履历、算保底和预算，抽卡由你自己来。

[白叶](https://github.com/BYD76)です。『アズールプロミリア』日本版で自分用に作った非公式ツールです。観測履歴の集計や天井・予算の計算は自動で、ガチャを引くのはご自身で。

*上图为 1.0.9 公开版首页。截图使用虚构档案，离线时未加载联网头像与公告。*

*上の画像は公開版 1.0.9 のホームです。架空のデータを使い、オフラインで外部の顔画像とお知らせを読み込まずに撮影しました。*

<a name="downloads"></a>

## 下载 · ダウンロード

**[1.0.9 正式版](https://github.com/BYD76/azur-observatory/releases/tag/v1.0.9) · Windows x64**

[历次下载 · 旧版と更新履歴](#versions)　[SHA-256](https://github.com/BYD76/azur-observatory/releases/download/v1.0.9/SHA256SUMS.txt)

个人非商业使用免费。分享时请转发[项目发布页](https://github.com/BYD76/azur-observatory/releases)，转售或重新打包请先查看[桌面版许可](docs/RIGHTS.md#license)。

個人で非営利目的に限り無料で使えます。紹介には[配布ページ](https://github.com/BYD76/azur-observatory/releases)のリンクをお使いください。転売・再パッケージ化については[アプリの利用条件](docs/RIGHTS.md#license)をご確認ください。

### 从 1.0.8 直接更新 · 1.0.8 からアプリ内で更新

先保存计划，在「数据」点「导出备份（JSON）」。保持观测所打开，到 **设置 → 软件更新** 点「检查更新」。看到 1.0.9 后点 **「下载更新」**。如果已经提示有新版，直接下载即可。

計画を保存し、「データ → バックアップを書き出す（JSON）」でバックアップを取ります。アプリを開いたまま **「設定 → アプリの更新」** で「更新を確認」を押します。1.0.9 が表示されたら **「ダウンロード」** を押します。すでに表示されていれば、そのままダウンロードできます。

- **安装版**　校验完成后点「安装并重启」，在确认窗口再点一次「安装并重启」。观测所会自行退出、安装并重新打开。
- **インストール版**　検証後に「インストールして再起動」を押し、確認画面で「更新して再起動」を選びます。アプリが自動で終了し、更新後に再起動します。
- **便携版需手动切换**　校验完成后点「打开文件夹」。在托盘里选「退出观测所」，再把新的 EXE 放到常用位置，双击启动。
- **ポータブル版は手動で切り替え**　検証後に「フォルダーを開く」を押します。タスクトレイで「終了」を選び、新しい EXE を使いたい場所に移して起動します。

### 手动下载 · 手動ダウンロード

第一次用建议选安装版。想直接打开就选便携版，下载一个 EXE 即可。中日文包功能相同，只是默认语言不同。

初めてならインストール版がおすすめです。ポータブル版は EXE ファイル1つで起動できます。日本語版と中国語版は初期言語だけが異なります。

- **[简体中文 · 安装版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.9/AzurObservatory-1.0.9-x64.exe)**
- [简体中文 · 便携版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.9/AzurObservatory-1.0.9-portable.exe)
- **[日本語 · インストール版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.9/AzurObservatory-1.0.9-ja-x64.exe)**
- [日本語 · ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.9/AzurObservatory-1.0.9-ja-portable.exe)

**从公开版 0.1.x Beta 升级？** 请先[导出 JSON 备份](https://github.com/BYD76/azur-observatory/blob/v1.0.9/docs/GUIDE.md#backup)，从托盘退出，再手动安装一次正式版。EXE 没有 Windows 代码签名。

**公開 0.1.x Beta 版をお使いの方へ**　[JSON でバックアップ](https://github.com/BYD76/azur-observatory/blob/v1.0.9/docs/GUIDE.md#backup)してからトレイで終了し、初回のみ正式版を手動でインストールしてください。EXE に Windows のコード署名はありません。

<br>

<a name="first-run"></a>

## 第一次采集 · はじめての履歴読み取り

> [!WARNING]
> **采集可能导致封号。** 单次和持续采集都会模拟键鼠，可能误操作。不想让软件操作游戏，可以[手动导入](https://github.com/BYD76/azur-observatory/blob/v1.0.9/docs/GUIDE.md#import)。
>
> **アカウント停止のおそれがあります。** 単発でも自動でも、キーボードとマウスを操作するため、誤操作の可能性があります。[画像やファイルを手動で取り込む](https://github.com/BYD76/azur-observatory/blob/v1.0.9/docs/GUIDE.md#import)こともできます。

### 1. 准备游戏 · ゲームを準備する

只开一个日服客户端，选 **16:9 普通窗口**，建议 1920 × 1080 或更高。打开快捷键提示，结束战斗或对话，关掉弹窗，停在大世界或玩家菜单。

日本版を1つだけ起動し、**16:9 の通常ウィンドウ** にします（推奨 1920 × 1080 以上）。ショートカットキーを表示し、戦闘や会話を終え、ダイアログを閉じてフィールドかプレイヤーメニューで待機します。

### 2. 点「开始采集」 · 「履歴を読み取る」を押す

启动观测所会请求管理员权限。首次启动请先阅读使用说明，同意后点首页右上角的 **开始采集**。

起動時に管理者権限を求めます。初回は利用条件を読んで同意したら、ホーム右上の **「履歴を読み取る」** を押します。

<img src="docs/images/capture.png" width="610" alt="采集确认窗，左下角的自动采集未勾选。確認画面で左下の自動読み取りはオフです。">

只采这一次，左下角的自动采集就别勾。愿意承担风险再点 **接受风险并采集**。

今回だけなら左下のチェックは入れません。リスクを承知のうえで進む場合だけ **「リスクを承知で開始」** を押します。

### 3. 松开键鼠，等它翻完 · 手を離して待つ

点确认后有 **2 秒** 可以松开鼠标。之后别切窗口，想中止时移动鼠标就行。

確認を押してから **2秒以内** にマウスから手を離し、ほかの画面に切り替えずに待ちます。その後はマウスを動かすと中断できます。

如果采集已停止，游戏仍显示「ゲーム終了」，按 **Esc** 取消，别点「確認」。

読み取りが止まって「ゲーム終了」が残ったら、「確認」を押さずに **Esc** で閉じてください。

第一次读约 100 页，连同检查背包和返回大世界，**大约 7 分钟**。这是 1920 × 1080 下的一次实测，页数和游戏响应速度都会影响耗时。

初回の目安は、1920 × 1080 で約100ページなら **7分ほど**。バッグを確認してフィールドに戻るまでの実測例で、ページ数やゲームの応答速度によって変わります。

### 4. 核对两个数 · 2つの数字を確認する

看到 Windows 完成通知后，回首页对照游戏里的 **票券余额** 和 **距保底还差几抽**。没看到通知就看观测所顶部的状态，有待核记录先对照原履历。

Windows の完了通知が届いたら、ホームの **チケットの枚数** と **天井までの回数** をゲーム内の表示と照らし合わせます。通知が出なければ画面上部の状態を確認し、要確認の項目は元の履歴と見比べてください。

<br>

<a name="results"></a>

## 这个五星花了几抽？ · 今回の ★5 まで何回かかった？

打开 **分析**，选「限定角色」。右边的金色横条和数字都表示这次出金花了几抽，最近的一次排在最上面。

**「分析」** で限定キャラを選びます。右の金色のバーと数字で ★5 を引くまでにかかった回数が分かります。一番上が直近の ★5 です。

![分析页，限定角色最近一次出金花了 73 抽，目前已垫 10 抽。限定キャラは直近の ★5 まで 73 回、その後 10 回引いています。](docs/images/analysis.png)

**为什么是 73 抽？** 上期第 93 抽和第 166 抽出了五星。从第 94 抽数到第 166 抽，正好 **73 抽**。最早那条 **12 抽**，是从第一条记录数到第一个五星。

**なぜ 73 回？** 前回の開催中、93 回目と 166 回目に ★5 が出ました。94 回目から 166 回目までで **73 回** です。一番古い ★5 の **12 回** は、履歴の先頭から最初の ★5 までの回数です。

**左上角的 10 抽是哪来的？** 上期共抽了 176 抽，最后一次出金后又抽了 **10 抽**。这 10 抽跟着保底带到本期，所以这期还没抽，最多再 **80 抽** 就能出五星。

**左上の 10 回はどこから？** 前回は合計 176 回引いたので、最後の ★5 の後に引いた **10 回** が今回に引き継がれます。今回はまだ引いていなくても、天井まであと **最大 80 回** です。

**平均每个五星花了几抽？** 点「和理论相比」。上图的限定角色分别用了 12、81、73 抽，平均 **55.3 抽**，比理论平均少 3.0 抽。最后垫的 10 抽还没出金，先不算。

**★5 までの平均は？** 「理論値と比較」を開きます。上の限定キャラは 12・81・73 回なので平均 **55.3 回**。理論平均より 3.0 回少なめです。その後の 10 回はまだ次の ★5 が出ていないので含めません。

左下角的 **349 抽、7 个五星** 是全部卡池的合计。综合评级只看四个常规池，首金从第一条记录算起。遇到超过保底的记录，跳过那一次，其余照算。[查看计算方法](docs/SOURCES.md#luck)

左下の **合計 349 回、★5 は 7 つ** はすべての観測の合計です。総合評価は通常 4 種のみで、最初の ★5 は履歴の先頭から数えます。天井を超えた区間だけ評価から除きます。[計算方法を見る](docs/SOURCES.md#luck)

<br>

## 留十抽给下一期，够吗？ · 次の10連分を残せる？

在 **规划** 里选「源千代」，将「给下期留」调到 10 抽。先看「现在可用」，再看下面两种活动进度。

**「計画」** で源千代を選び、「次回に残す」を10回に設定します。まず今使える回数を確認し、その下の2通りの見込みを比べます。

![规划页，预留10抽后可用118抽，截止前预计120或124抽。10回分を残して現在118回分、終了までに120回分または124回分。](docs/images/plan.png)

**够。** 首页有 128 抽，留出 10 抽，现在就能用 118 抽。哪怕用满 80 抽才出，手里还有 **38 抽** 可用。

**足ります。** ホームの128回分から10回分を残すと、今使えるのは118回分。天井まで80回かかっても、さらに **38回分** 残ります。

活动奖励已领完，截止前预计有 **120 抽**。还没领、但来得及全部领完，就看右边的 **124 抽**。首页两个池子共用秘虹晶，别把角色池和灵子池的预算加起来。

イベント報酬を受け取り済みなら終了までに **120回分**、未受領で期限までにすべて受け取れるなら右の **124回分** が目安です。キャラとアニマには同じ秘虹晶を使うため、ホームの2つの回数は合算できません。

<br>

## 哪些票还没换？ · 今月あと何枚交換する？

在 **规划 → 月卡与星轨** 里试算。下面是一份单独的手填示例。

**「計画 → パスと星の軌跡」** で試算できます。下の画像は別の手入力例です。

![分别填写角色票和灵子票，点亮本月要换的票。キャラ用とアニマ用を入力し、今月の交換分を選びます。](docs/images/orbits.png)

**回归的星轨**　每 10 个换 1 张。比如有 37 个，角色票填 1 张，灵子票最多填 2 张，剩 7 个。填 0 就不计算这一项。旧版选过「全换」的，按可用余额折成对应票数。

**回帰する星の軌跡**　10 個で 1 枚です。37 個持っていてキャラ用を 1 枚にすると、アニマ用は最大 2 枚で、7 個残ります。使わない分は 0 にします。旧版で全交換を選んでいた場合は、残高に応じて枚数に換算します。

**游离的星轨**　还没换、并且打算本月换的票就点亮。已经换过或不打算换的，点一下取消。每 90 个换 1 张，每种最多 5 张。三种共用余额，先点的先分。上图有 1,080 个，依次选角色、灵子、常驻，就分到 **5、5、2 张**。

**遊離する星の軌跡**　今月これから交換する分だけ選びます。交換済みの分や使わない分は、もう一度押して解除します。90 個で 1 枚、各 5 枚まで。選択した順に残高を配分するので、上の例では 1,080 個をキャラ、アニマ、恒常の順に選んで **5・5・2 枚** になります。

最后点 **「保存计划」**。只算本月这一轮，不会按截止日期预加下月份额。跨月后手动调整。观测所只做预算，不在游戏里兑换或扣除星轨。

最後に **「計画を保存」** を押します。今月分だけを計上し、期限が翌月でも交換枠は自動で追加しません。月が替わったら手動で見直してください。計算だけを行い、ゲーム内の交換操作や残高の変更はしません。

<br>

## 谁已经来了？ · もう仲間になったのは？

<img src="docs/images/catalog.png" width="560" alt="图鉴第一行，涂山小玉已有3份，佩佩已有1份。図鑑の上段に塗山小玉が3体、ペイペイが1体。">

**图鉴** 里，涂山小玉的「已有 3」正好对应上面三次出金。点她的卡片看配队和奇波搭配，点「已有」只看抽到过的角色。

**「図鑑」** にある塗山小玉の「所持 3」は、上の履歴の3回分です。カードを選ぶと編成やキボの組み合わせが分かり、「所持」で入手済みのキャラに絞れます。

换电脑或更新前，在 **数据 → 导出备份（JSON）** 存一份。一个本机档案只管一个账号，换安装目录不会切号，也没有云端恢复。

PCの買い替えや更新の前に、**「データ → バックアップを書き出す（JSON）」** で保存してください。管理できるのは1アカウントのみです。インストール先を変えても履歴は分かれず、クラウドからの復元もできません。

<br>

<details>
<summary><strong>采集没反应、手动导入和恢复备份 · 読み取りに困ったとき、手動取り込みと復元</strong></summary>

**没开始翻页？** 检查游戏是否全屏、无边框或最大化，改回普通窗口后重试。[窗口与停止操作](https://github.com/BYD76/azur-observatory/blob/v1.0.9/docs/GUIDE.md#capture)

**ページが進まないとき** はフルスクリーン、ボーダーレス、最大化を解除して、通常のウィンドウでやり直してください。[画面の準備と停止方法](https://github.com/BYD76/azur-observatory/blob/v1.0.9/docs/GUIDE.md#capture)

**手动导入**　打开「数据 → 导入记录」，选截图、文本或 CSV。预览时核对卡池、名称、时间和重复项，确认无误再导入。

**手動取り込み**　「データ → 履歴の取り込み」で画像・テキスト・CSVを選択します。観測の種類、名前、日時、重複をプレビューで確認してから取り込みます。

窗口采集与 F8 只支持日服。国服中文截图仅供试验，不推荐使用，请勿混入日服档案。

画面の読み取りと F8 は日本版専用です。中国本土版の画像の取り込みは試験中のため非推奨です。日本版の履歴とは混ぜないでください。

**恢复备份**　先另存当前档案，再从「数据 → 从备份恢复」选择 JSON。恢复会替换当前档案，别用旧版打开已升级的档案。[备份与更新](https://github.com/BYD76/azur-observatory/blob/v1.0.9/docs/GUIDE.md#backup)

**復元**　今の履歴を別に保存してから「データ → バックアップから復元」で JSON を選びます。現在の履歴は置き換わります。移行済みのデータを旧版で開かないでください。[バックアップと更新](https://github.com/BYD76/azur-observatory/blob/v1.0.9/docs/GUIDE.md#backup)

</details>

<details>
<summary><strong>概率怎么算？ · 確率の計算方法</strong></summary>

限定灵子池连续 60 抽没出 ★5，第 61 抽出 ★5 的概率是 **3.20%**。如果继续没出，概率还会上升，所以接下来 10 抽至少出一个 ★5 的概率约为 **73.36%**。

「絆心の観測」で60回連続で ★5 が出なかった場合、61回目に出る確率は **3.20%**。その後も外れるたびに確率が上がるため、次の10回で少なくとも1つ出る確率は約 **73.36%** です。

[计算过程 · 計算の仕組み](https://github.com/BYD76/azur-observatory/blob/v1.0.9/docs/ALGORITHM.md#anima) · [运行示例 · サンプルの実行](https://github.com/BYD76/azur-observatory/blob/v1.0.9/docs/ALGORITHM.md#run) · [统计口径 · 集計方法](https://github.com/BYD76/azur-observatory/blob/v1.0.9/docs/SOURCES.md#luck)

</details>

<a name="versions"></a>

<details>
<summary><strong>全部可下载版本与校验文件 · 過去のバージョンと照合用ファイル</strong></summary>

按日本时间从新到旧排列。点击版本号看更新内容，0.1.0.2 Beta 及更早版本共用一个语言包。**用新版打开过档案后，请勿降级。**

日本時間の新しい順です。バージョン番号から変更点を確認できます。0.1.0.2 Beta 以前は両言語共通です。**新しい版で履歴を開いた後は旧版に戻さないでください。**

| 版本 · Ver. | 下载 · ダウンロード |
| :--- | :--- |
| **[1.0.9 正式版](https://github.com/BYD76/azur-observatory/releases/tag/v1.0.9)**<br>2026-12-30 JST<br>[SHA-256](https://github.com/BYD76/azur-observatory/releases/download/v1.0.9/SHA256SUMS.txt) | [简中安装版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.9/AzurObservatory-1.0.9-x64.exe)<br>[简中便携版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.9/AzurObservatory-1.0.9-portable.exe)<br>[インストール版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.9/AzurObservatory-1.0.9-ja-x64.exe)<br>[ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.9/AzurObservatory-1.0.9-ja-portable.exe) |
| [1.0.8 正式版](https://github.com/BYD76/azur-observatory/releases/tag/v1.0.8)<br>2026-12-30 JST<br>[SHA-256](https://github.com/BYD76/azur-observatory/releases/download/v1.0.8/SHA256SUMS.txt) | [简中安装版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.8/AzurObservatory-1.0.8-x64.exe)<br>[简中便携版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.8/AzurObservatory-1.0.8-portable.exe)<br>[インストール版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.8/AzurObservatory-1.0.8-ja-x64.exe)<br>[ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.8/AzurObservatory-1.0.8-ja-portable.exe) |
| [1.0.7 正式版](https://github.com/BYD76/azur-observatory/releases/tag/v1.0.7)<br>2026-12-30 JST<br>[SHA-256](https://github.com/BYD76/azur-observatory/releases/download/v1.0.7/SHA256SUMS.txt) | [简中安装版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.7/AzurObservatory-1.0.7-x64.exe)<br>[简中便携版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.7/AzurObservatory-1.0.7-portable.exe)<br>[インストール版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.7/AzurObservatory-1.0.7-ja-x64.exe)<br>[ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.7/AzurObservatory-1.0.7-ja-portable.exe) |
| [1.0.6 正式版](https://github.com/BYD76/azur-observatory/releases/tag/v1.0.6)<br>2026-12-29 JST<br>[SHA-256](https://github.com/BYD76/azur-observatory/releases/download/v1.0.6/SHA256SUMS.txt) | [简中安装版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.6/AzurObservatory-1.0.6-x64.exe)<br>[简中便携版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.6/AzurObservatory-1.0.6-portable.exe)<br>[インストール版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.6/AzurObservatory-1.0.6-ja-x64.exe)<br>[ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.6/AzurObservatory-1.0.6-ja-portable.exe) |
| [0.1.0.3 Beta](https://github.com/BYD76/azur-observatory/releases/tag/v0.1.0.3-Beta)<br>2026-12-29<br>01:12 JST<br>[SHA-256](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/SHA256SUMS.txt) | [简中安装版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-0.1.0.3-Beta-x64.exe)<br>[简中便携版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-0.1.0.3-Beta-portable.exe)<br>[インストール版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-0.1.0.3-Beta-ja-x64.exe)<br>[ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-0.1.0.3-Beta-ja-portable.exe) |
| [0.1.0.2 Beta](https://github.com/BYD76/azur-observatory/releases/tag/v0.1.0.2-Beta)<br>2026-12-28<br>23:25 JST<br>[SHA-256](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/SHA256SUMS.txt) | [安装版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/AzurObservatory-0.1.0.2-Beta-x64.exe) · [便携版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/AzurObservatory-0.1.0.2-Beta-portable.exe)<br>[インストール版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/AzurObservatory-0.1.0.2-Beta-x64.exe)<br>[ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/AzurObservatory-0.1.0.2-Beta-portable.exe) |
| [0.0.9.8 Beta](https://github.com/BYD76/azur-observatory/releases/tag/v0.9.8)<br>2026-12-28<br>03:36 JST<br>[SHA-256](https://github.com/BYD76/azur-observatory/releases/download/v0.9.8/SHA256SUMS.txt) | [安装版](https://github.com/BYD76/azur-observatory/releases/download/v0.9.8/AzurObservatory-0.9.8-x64.exe) · [便携版](https://github.com/BYD76/azur-observatory/releases/download/v0.9.8/AzurObservatory-0.9.8-portable.exe)<br>[インストール版](https://github.com/BYD76/azur-observatory/releases/download/v0.9.8/AzurObservatory-0.9.8-x64.exe)<br>[ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v0.9.8/AzurObservatory-0.9.8-portable.exe) |

[所有发布记录 · リリース一覧](https://github.com/BYD76/azur-observatory/releases) · [从旧版迁移 · 旧版からの移行](https://github.com/BYD76/azur-observatory/blob/v1.0.9/docs/GUIDE.md#backup)

</details>

<details>
<summary><strong>数据、图片和使用许可 · データと画像、利用条件</strong></summary>

履历和截图在本机处理。同意使用说明后，应用会联网获取公告、图鉴和攻略，默认向 GitHub 检查更新。接收请求的网站能看到 IP 地址等信息。

履歴と画像は PC 上で処理します。利用条件への同意後、お知らせ・図鑑・攻略情報を取得し、既定では GitHub で更新を確認します。接続先には IP アドレスなどの通信情報が伝わります。

[MIT 许可](LICENSE)只适用于公开的算法和测试。桌面应用按[随包许可](https://github.com/BYD76/azur-observatory/blob/v1.0.9/docs/RIGHTS.md#license)供个人免费、非商业使用。项目含 AI 辅助创作及二创，原作相关权利归黄鸡公司及相应权利人所有。

[MIT ライセンス](LICENSE)の対象は公開した計算コードとテストのみです。アプリは[同梱の利用条件](https://github.com/BYD76/azur-observatory/blob/v1.0.9/docs/RIGHTS.md#license)に従い、個人で非営利目的に限り無料で利用できます。AI を活用した作品や二次創作を含み、原作の権利は Manjuu および各権利者に帰属します。

[数据来源 · データの出典](https://github.com/BYD76/azur-observatory/blob/v1.0.9/docs/SOURCES.md#data) · [美术与版权 · 画像と権利](https://github.com/BYD76/azur-observatory/blob/v1.0.9/docs/RIGHTS.md#art)

</details>

<br>

**作者 / 制作　[白叶](https://github.com/BYD76)**　[使用指南 · 使い方](https://github.com/BYD76/azur-observatory/blob/v1.0.9/docs/GUIDE.md)　[常见问题 · よくある質問](https://github.com/BYD76/azur-observatory/blob/v1.0.9/docs/GUIDE.md#faq)　[反馈问题 · 不具合の報告](https://github.com/BYD76/azur-observatory/issues)

反馈时请用虚构数据，别公开 UID、真实履历或备份。

報告には架空のデータを使い、UID・実際の履歴・バックアップは添付しないでください。
