## 0.0.9.8 Beta · 早期公开测试版 / 早期公開テスト版

开发 / 制作　**[白叶](https://github.com/BYD76)**　·　[BYD76/azur-observatory](https://github.com/BYD76/azur-observatory)　·　[本版许可 / 利用条件](https://github.com/BYD76/azur-observatory/blob/v0.9.8/docs/LICENSE-public.txt)

> 为统一版本列表，原 0.9.8 现显示为 **0.0.9.8 Beta**。程序和下载文件没有变化，Git 标签、文件名和软件内仍显示 0.9.8。已安装的用户无需重新下载。
>
> バージョン一覧の表記を統一し、旧 0.9.8 を **0.0.9.8 Beta** と表示しています。配布ファイルに変更はなく、Git タグ、ファイル名、アプリ内の表記は 0.9.8 のままです。再ダウンロードは不要です。

Windows x64 · 《蓝色星原：旅谣》日服 / 『アズールプロミリア』日本版

[0.9.7 因玩家菜单超时而撤回](https://github.com/BYD76/azur-observatory/blob/v0.9.8/docs/RELEASE-0.9.7.md)。本次调整了从游戏进入观测履历的步骤。升级前请关闭自动采集，导出备份并从托盘退出旧版。无需清空档案。

プレイヤーメニューでタイムアウトする問題があり、[0.9.7 の配布を停止しました](https://github.com/BYD76/azur-observatory/blob/v0.9.8/docs/RELEASE-0.9.7.md)。今回は観測履歴を開く手順を変更しました。更新前に自動取得をオフにし、バックアップを作成してからタスクトレイで旧版を終了してください。記録を消す必要はありません。

> **采集可能导致封号。** 单次和持续采集都会模拟键鼠，可能发生误操作，游戏账号也可能受到限制或停用。可以改用[手动导入截图或文本](https://github.com/BYD76/azur-observatory/blob/v0.9.8/docs/GUIDE.md#import)。[日服使用条款](https://azurpromilia.jp/terms/user) · [开发团队公告](https://azurpromilia.jp/news/5306)
>
> **アカウント停止のおそれがあります。** 一括取得も自動取得もキーボードとマウスを操作するため、誤操作やアカウントの制限・停止につながるおそれがあります。[画像やテキストの手動取り込み](https://github.com/BYD76/azur-observatory/blob/v0.9.8/docs/GUIDE.md#import)も利用できます。[日本版利用規約](https://azurpromilia.jp/terms/user) · [開発チームのお知らせ](https://azurpromilia.jp/news/5306)

**采集要多久？** 本机用 2560×1440 普通窗口实测，五个池合计约 100 页，首次完整采集连同背包核对约 **6 分钟**。履历越长，翻页和复核通常越久。电脑性能和游戏响应也会影响耗时。之后只读新增记录时通常更快。

**取得にかかる時間**　2560×1440 の通常ウィンドウで、5 種類の観測履歴が合計約 100 ページの場合、初回はバッグの確認を含めて **約 6 分** かかりました。履歴のページ数が多いほど読み取りと再確認に時間がかかります。PC の性能やゲームの応答速度によっても変わります。次回以降の差分取得は通常、より短時間で済みます。

### 本版变化 · 今回の変更点

**仅支持 16:9 普通窗口采集。** 全屏、无边框或最大化时，请先切回窗口模式并还原窗口大小。

**読み取り対象は 16:9 の通常ウィンドウのみです。** フルスクリーン、ボーダーレス、最大化の場合は、通常のウィンドウ表示に戻してください。

**手动点「开始采集」后，程序先试按 F3。** 若未打开观测且可继续，会按一次 Esc，再试 F3。仍未打开时，只在能识别的画面继续核对。若已在观测详情或履历页，则直接读取履历，跳过按键测试和背包。

**「履歴を読み取る」を押すと、まず F3 を試します。** 観測が開かず操作を続けられる場合は、Esc で一度戻って F3 を再度試します。それでも開かない場合は、認識できた画面に限って確認を続けます。すでに観測の詳細や履歴を開いている場合は、キーの試し押しやバッグの確認をせず、履歴だけを読み取ります。

**安装版和便携版都会在启动时请求管理员权限。** Windows 是否显示 UAC 提示取决于当前权限和系统设置。权限覆盖整个应用，拒绝会取消本次启动。

**インストール版とポータブル版のどちらも起動時に管理者権限を求めます。** UAC の表示は、現在の権限と Windows の設定によって異なります。権限はアプリ全体に適用されます。拒否すると起動は中止されます。

### 下载哪个文件？ · どのファイルを選ぶ？

在[发布页下方的 Assets](https://github.com/BYD76/azur-observatory/releases/tag/v0.9.8) 选择 **一个 EXE**。安装版选 `AzurObservatory-0.9.8-x64.exe`，免安装选 `AzurObservatory-0.9.8-portable.exe`。两者均未使用 Windows 代码签名，运行前请用 `SHA256SUMS.txt` [核对下载文件](https://github.com/BYD76/azur-observatory/blob/v0.9.8/docs/GUIDE.md#start)。

[リリースページ下部の Assets](https://github.com/BYD76/azur-observatory/releases/tag/v0.9.8) から **EXE を 1 つ**選びます。インストール版は `AzurObservatory-0.9.8-x64.exe`、ポータブル版は `AzurObservatory-0.9.8-portable.exe` です。どちらも Windows のコード署名はありません。実行前に `SHA256SUMS.txt` で[ファイルを確認してください](https://github.com/BYD76/azur-observatory/blob/v0.9.8/docs/GUIDE.md#start)。

`update-manifest.json` 和 `update-manifest.sig` 供更新校验使用。文件名含 `Sources` 的 ZIP 提供相关 FFmpeg、GEOS 源码。运行应用无需下载这些文件或 GitHub 生成的 Source code 压缩包。

`update-manifest.json` と `update-manifest.sig` は更新の検証用です。ファイル名に `Sources` が付いた ZIP には対象の FFmpeg と GEOS のソースコードが入っています。これらや GitHub が生成した Source code はアプリの起動には不要です。

### 使用前请读 · ご利用の前に

**持续自动采集默认关闭。** 开启后，程序识别到可采集的画面时，即使缩到托盘也可能自动开始。操作键鼠可停止本次任务。要停用后续采集，请在「设置」中关闭自动采集。[采集与停止方法](https://github.com/BYD76/azur-observatory/blob/v0.9.8/docs/GUIDE.md#capture)

**継続的な自動取得は初期設定でオフです。** 有効にすると、タスクトレイに格納中も、対象の画面を認識した時点で自動的に始まることがあります。キーやマウスを操作すると今回の取得を中止できます。以降も止めるには「設定」で自動取得をオフにしてください。[取得と停止の手順](https://github.com/BYD76/azur-observatory/blob/v0.9.8/docs/GUIDE.md#capture)

**更新或换机前请[导出 JSON 备份](https://github.com/BYD76/azur-observatory/blob/v0.9.8/docs/GUIDE.md#backup)。** 档案只存在本机，便携版也一样。备份未加密，可能保留已删除的记录，请勿公开。应用内更新只检查正式版，Beta 请从 [Releases](https://github.com/BYD76/azur-observatory/releases) 手动下载。

**更新や PC の移行前に [JSON を書き出してください](https://github.com/BYD76/azur-observatory/blob/v0.9.8/docs/GUIDE.md#backup)。** ポータブル版も含め、記録は PC 内にのみ保存されます。バックアップは暗号化されておらず、削除済みの記録を含むことがあるため、公開しないでください。アプリ内の更新確認は正式版だけが対象です。ベータ版は [Releases](https://github.com/BYD76/azur-observatory/releases) から手動で入手してください。

桌面程序按[随包许可](https://github.com/BYD76/azur-observatory/blob/v0.9.8/docs/LICENSE-public.txt)供个人免费、非商业使用。MIT 许可只适用于本仓库公开的算法代码和测试。[数据来源](https://github.com/BYD76/azur-observatory/blob/v0.9.8/docs/SOURCES.md) · [美术与第三方许可](https://github.com/BYD76/azur-observatory/blob/v0.9.8/docs/RIGHTS.md) · [反馈问题，请隐去个人信息](https://github.com/BYD76/azur-observatory/issues)

アプリは[同梱の利用条件](https://github.com/BYD76/azur-observatory/blob/v0.9.8/docs/LICENSE-public.txt)に従い、個人で非営利目的に限り無料で使えます。MIT ライセンスはこのリポジトリで公開した計算コードとテストのみが対象です。[データの出典](https://github.com/BYD76/azur-observatory/blob/v0.9.8/docs/SOURCES.md) · [画像と第三者ライセンス](https://github.com/BYD76/azur-observatory/blob/v0.9.8/docs/RIGHTS.md) · [個人情報を伏せて問題を報告](https://github.com/BYD76/azur-observatory/issues)

分享请转发[本版下载页](https://github.com/BYD76/azur-observatory/releases/tag/v0.9.8)。转售、重新打包或再分发前，请查阅本版许可。

紹介には[このバージョンの配布ページ](https://github.com/BYD76/azur-observatory/releases/tag/v0.9.8)をお使いください。転売・再パッケージ化・再配布の前に、この版の利用条件をご確認ください。
