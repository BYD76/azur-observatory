## 星原观测所 1.0.4 正式版 · 星原観測所 1.0.4 正式版

Windows x64 非官方工具，由白叶Lucet 制作，供个人免费、非商业使用。管理一个《蓝色星原：旅谣》账号的抽卡记录、保底进度和预算。[使用指南](https://github.com/BYD76/azur-observatory/blob/v1.0.4/docs/GUIDE.md) · [许可与隐私](https://github.com/BYD76/azur-observatory/blob/v1.0.4/docs/LICENSE-public.txt)

白叶Lucet が制作した Windows x64 向けの非公式ツールです。個人で非営利目的に限り無料で使えます。『アズールプロミリア』の 1 アカウント分の観測履歴、天井までの回数、予算を管理できます。[使い方](https://github.com/BYD76/azur-observatory/blob/v1.0.4/docs/GUIDE.md) · [利用条件とプライバシー](https://github.com/BYD76/azur-observatory/blob/v1.0.4/docs/LICENSE-public.txt)

### 下载与迁移 · ダウンロードと移行

[中文安装版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.4/AzurObservatory-1.0.4-x64.exe) 和 [中文便携版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.4/AzurObservatory-1.0.4-portable.exe) 任选一个。两者启动时都请求管理员权限，EXE 未经 Windows 代码签名。可用 [SHA256SUMS.txt](https://github.com/BYD76/azur-observatory/releases/download/v1.0.4/SHA256SUMS.txt) 核对文件。

[日本語インストール版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.4/AzurObservatory-1.0.4-ja-x64.exe) と [日本語ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.4/AzurObservatory-1.0.4-ja-portable.exe) から一方を選んでください。どちらも起動時に管理者権限を求めます。EXE に Windows のコード署名はありません。[SHA256SUMS.txt](https://github.com/BYD76/azur-observatory/releases/download/v1.0.4/SHA256SUMS.txt) でファイルを照合できます。

**Beta 用户请手动切换一次。** Beta 只检查 Beta 更新。关闭游戏和自动采集，在旧版「数据」里将 JSON 备份保存到安装目录外，再从托盘退出。请把以前放在安装目录内的备份也先复制出来。

**Beta をお使いの方は初回のみ手動で切り替えてください。** Beta の更新確認は Beta のみが対象です。ゲームを閉じて自動読み取りをオフにし、旧版の「データ」から JSON をインストール先の外に書き出して、トレイで終了します。以前のバックアップもインストール先から別の場所にコピーしてください。

用原 Windows 账户覆盖安装同一渠道的公开版，无需先卸载。便携版用户改用新的 EXE。首次启动时请重新确认使用说明。程序会沿用原档案，请核对总抽数、近期履历和余额，迁移后请勿降级。后续只接收正式版更新提示。[备份与迁移步骤](https://github.com/BYD76/azur-observatory/blob/v1.0.4/docs/GUIDE.md#backup)

同じ Windows アカウントで公開版を上書きインストールしてください。事前のアンインストールは不要です。ポータブル版は新しい EXE に切り替えます。初回起動時に利用条件を改めて確認してください。以前のデータが引き継がれるので、総回数・直近の履歴・所持数を確認し、移行後は旧版に戻さないでください。以後は新しい正式版のみを案内します。[バックアップと移行手順](https://github.com/BYD76/azur-observatory/blob/v1.0.4/docs/GUIDE.md#backup)

### 本次改动 · 主な変更点

**CSV 导入**　修复两种可能导致抽数不准的情况。同一分钟内，时间写作 `10:00` 和 `10:00:15` 的记录混在一起时，去重结果曾受行序影响。同一秒抽到名称相似、图鉴中明确为不同物品的两条记录时，也可能漏计其中一条。

**CSV の取り込み**　集計がずれる 2 つの問題を修正しました。同じ分に `10:00` と `10:00:15` のように時刻の精度が異なる行があると、行の順序によって重複判定が変わる場合がありました。また、同じ秒に名前の似たアイテムが出た際、図鑑で別のものと判別できても、片方を重複として除外する場合がありました。

**已保存的记录不会自动改写。** 如果以前导入的表格有上述情况，请对照游戏履历或原始表格，在「分析 → 每一抽」或「数据」中补录漏项或删除多计的单抽。[手动核对与修正](https://github.com/BYD76/azur-observatory/blob/v1.0.4/docs/GUIDE.md#import)

**保存済みの履歴は自動では変更されません。** 以前に取り込んだ表が上記に該当する場合は、ゲーム内履歴や元の表と照合してください。「分析 → 1回ごと」または「データ」で、不足分の追加や余分な記録の削除ができます。[確認と修正](https://github.com/BYD76/azur-observatory/blob/v1.0.4/docs/GUIDE.md#import)

**手动备份**　点击「导出备份（JSON）」后，程序会在 Windows「文档」下自动创建 `Azur Observatory Backups` 文件夹并另存新文件，避免把备份放在更新或卸载时会清理的安装目录。已有同名文件会保留。JSON 未加密。如果 OneDrive 等服务正在同步「文档」，备份也可能随之同步。

**手動バックアップ**　「バックアップを書き出す（JSON）」を押すと、Windows の「ドキュメント」に `Azur Observatory Backups` フォルダーが自動で作成されます。更新やアンインストール時に削除されるインストール先を避け、同名のファイルがあっても上書きせず、別のファイルに保存します。JSON は暗号化されません。OneDrive などで「ドキュメント」を同期している場合、バックアップも同期されることがあります。

### 使用前请确认 · ご利用の前に

> **单次和持续采集都会模拟键鼠，可能误操作或导致账号受限、封禁。** 窗口采集和 F8 仅支持日服。可改用[手动导入截图、文本或表格](https://github.com/BYD76/azur-observatory/blob/v1.0.4/docs/GUIDE.md#import)。国服中文截图识别仍在试验，不推荐使用，请勿混入日服档案。
>
> **一括取得も自動読み取りもキーやマウスを操作するため、誤操作やアカウント制限・停止のおそれがあります。** ゲーム画面の読み取りと F8 は日本版専用です。[画像・テキスト・表の手動取り込み](https://github.com/BYD76/azur-observatory/blob/v1.0.4/docs/GUIDE.md#import)もできます。中国本土版の画像の読み取りは試験中のため非推奨です。日本版の記録と混ぜないでください。

档案和截图在本机处理，观测所不提供云端恢复。同意后会联网获取资料并默认向 GitHub 检查更新，接收方可见 IP 地址等请求信息。[反馈问题](https://github.com/BYD76/azur-observatory/issues)请用虚构数据，不要附上 UID、截图或备份。[第三方组件源码](https://github.com/BYD76/azur-observatory/releases/download/v1.0.4/AzurObservatory-Sources-Electron45.6.1-GEOS3.14.1.zip)

履歴と画像は PC 上で処理します。観測所にクラウド復元機能はありません。同意後は資料の取得と、既定で GitHub への更新確認を行い、接続先には IP アドレスなどの通信情報が伝わります。[不具合の報告](https://github.com/BYD76/azur-observatory/issues)には架空のデータを使い、UID・画像・バックアップを添付しないでください。[第三者のコンポーネントのソースコード](https://github.com/BYD76/azur-observatory/releases/download/v1.0.4/AzurObservatory-Sources-Electron45.6.1-GEOS3.14.1.zip)
