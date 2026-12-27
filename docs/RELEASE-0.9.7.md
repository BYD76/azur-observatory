## 0.9.7 Beta · 早期公开测试版 / 早期公開テスト版

白叶Lucet · Windows x64 · 《蓝色星原：旅谣》日服 / 『アズールプロミリア』日本版

这是首个公开测试版。你可以导入履历、核对四池保底、查看五星统计和糖糖的点评，也能按目标试算预算。工具由玩家独立制作，按一个游戏账号设计，抽卡由你自己操作。

初の公開ベータ版です。履歴の取り込み、4 種類の天井までの回数や ★5 の集計、「糖糖」のコメントの確認、目標ごとの予算の試算ができます。個人が制作した非公式ツールで、管理できるゲームアカウントは 1 つです。観測はご自身で行ってください。

> **建议先[手动导入截图或文本](https://github.com/BYD76/azur-observatory/blob/v0.9.7/docs/GUIDE.md#import)。** Esc 切换画面后再按 F3 的新入口仅通过模拟测试，**尚未在日服实机上验证**。单次自动翻页和持续自动采集都会模拟键鼠，可能发生误操作，游戏账号也可能受到限制或停用。[日服使用条款](https://azurpromilia.jp/terms/user) · [开发团队公告](https://azurpromilia.jp/news/5306)
>
> **まずは[画像やテキストの手動取り込み](https://github.com/BYD76/azur-observatory/blob/v0.9.7/docs/GUIDE.md#import)をおすすめします。** Esc で画面を確認してから F3 を押す新しい手順はシミュレーションのみで、**日本版の実機では未検証**です。一括取得も継続的な自動取得もキーやマウスを操作するため、誤操作やアカウントの制限・停止につながるおそれがあります。[日本版利用規約](https://azurpromilia.jp/terms/user) · [開発チームのお知らせ](https://azurpromilia.jp/news/5306)

### 下载哪个文件？ · どのファイルを選ぶ？

在[发布页下方的 Assets](https://github.com/BYD76/azur-observatory/releases/tag/v0.9.7) 选择 **一个 EXE**。安装版选 `AzurObservatory-0.9.7-x64.exe`，免安装选 `AzurObservatory-0.9.7-portable.exe`。两者均未使用 Windows 代码签名，运行前请用 `SHA256SUMS.txt` [核对下载文件](https://github.com/BYD76/azur-observatory/blob/v0.9.7/docs/GUIDE.md#start)。

[リリースページ下部の Assets](https://github.com/BYD76/azur-observatory/releases/tag/v0.9.7) から **EXE を 1 つ**選びます。インストール版は `AzurObservatory-0.9.7-x64.exe`、ポータブル版は `AzurObservatory-0.9.7-portable.exe` です。どちらも Windows のコード署名はありません。実行前に `SHA256SUMS.txt` で[ファイルを確認してください](https://github.com/BYD76/azur-observatory/blob/v0.9.7/docs/GUIDE.md#start)。

`update-manifest.json` 和 `update-manifest.sig` 供更新校验使用。文件名含 `Sources` 的 ZIP 提供相关 FFmpeg、GEOS 源码。运行应用无需下载这些文件或 GitHub 生成的 Source code 压缩包。

`update-manifest.json` と `update-manifest.sig` は更新の検証用です。ファイル名に `Sources` が付いた ZIP には対象の FFmpeg と GEOS のソースコードが入っています。これらや GitHub が生成した Source code はアプリの起動には不要です。

### 使用前请读 · ご利用の前に

**持续自动采集默认关闭。** 开启后即使缩到托盘，也可能从大世界、玩家菜单、背包道具页或观测界面自动开始。操作键鼠可停止本次任务。要停用后续采集，请在「设置」中关闭自动采集。[采集与停止方法](https://github.com/BYD76/azur-observatory/blob/v0.9.7/docs/GUIDE.md#capture)

**継続的な自動取得は初期設定でオフです。** 有効にすると、タスクトレイに格納中もフィールド、プレイヤーメニュー、バッグのアイテム画面、観測画面から自動で始まることがあります。キーやマウスを操作すると今回の取得を中止できます。以降も止めるには「設定」で自動取得をオフにしてください。[取得と停止の手順](https://github.com/BYD76/azur-observatory/blob/v0.9.7/docs/GUIDE.md#capture)

**更新或换机前请[导出 JSON 备份](https://github.com/BYD76/azur-observatory/blob/v0.9.7/docs/GUIDE.md#backup)。** 档案只存在本机，便携版也一样。备份未加密，可能保留已删除的记录，请勿公开。应用内更新只检查正式版，Beta 请从 [Releases](https://github.com/BYD76/azur-observatory/releases) 手动下载。

**更新や PC の移行前に [JSON を書き出してください](https://github.com/BYD76/azur-observatory/blob/v0.9.7/docs/GUIDE.md#backup)。** ポータブル版も含め、記録は PC 内にのみ保存されます。バックアップは暗号化されておらず、削除済みの記録を含むことがあるため、公開しないでください。アプリ内の更新確認は正式版だけが対象です。ベータ版は [Releases](https://github.com/BYD76/azur-observatory/releases) から手動で入手してください。

桌面程序按[随包许可](https://github.com/BYD76/azur-observatory/blob/v0.9.7/docs/LICENSE-public.txt)供个人免费、非商业使用。MIT 许可只适用于本仓库公开的算法代码和测试。[数据来源](https://github.com/BYD76/azur-observatory/blob/v0.9.7/docs/SOURCES.md) · [美术与第三方许可](https://github.com/BYD76/azur-observatory/blob/v0.9.7/docs/RIGHTS.md) · [反馈问题，请隐去个人信息](https://github.com/BYD76/azur-observatory/issues)

アプリは[同梱の利用条件](https://github.com/BYD76/azur-observatory/blob/v0.9.7/docs/LICENSE-public.txt)に従い、個人で非営利目的に限り無料で使えます。MIT ライセンスはこのリポジトリで公開した計算コードとテストのみが対象です。[データの出典](https://github.com/BYD76/azur-observatory/blob/v0.9.7/docs/SOURCES.md) · [画像と第三者ライセンス](https://github.com/BYD76/azur-observatory/blob/v0.9.7/docs/RIGHTS.md) · [個人情報を伏せて問題を報告](https://github.com/BYD76/azur-observatory/issues)
