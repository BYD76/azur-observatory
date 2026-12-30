## 星原观测所 0.1.0.3 Beta · 星原観測所 0.1.0.3 Beta

开发 / 制作　**[白叶](https://github.com/BYD76)**　·　[BYD76/azur-observatory](https://github.com/BYD76/azur-observatory)　·　[本版许可 / 利用条件](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/LICENSE-public.txt)

Windows x64 公开测试版，供个人免费、非商业使用。管理一个《蓝色星原：旅谣》账号的抽卡记录、保底进度和预算。[使用指南](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/GUIDE.md) · [许可与隐私](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/LICENSE-public.txt)

Windows x64 向けの公開テスト版です。個人で非営利目的に限り無料で使えます。『アズールプロミリア』の 1 アカウント分の観測履歴、天井までの回数、予算を管理できます。[使い方](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/GUIDE.md) · [利用条件とプライバシー](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/LICENSE-public.txt)

### 下载与迁移 · ダウンロードと移行

[中文安装版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-0.1.0.3-Beta-x64.exe) 和 [中文便携版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-0.1.0.3-Beta-portable.exe) 任选一个。两者启动时都请求管理员权限，EXE 未经 Windows 代码签名。可用 [SHA256SUMS.txt](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/SHA256SUMS.txt) 核对文件。

[日本語インストール版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-0.1.0.3-Beta-ja-x64.exe) と [日本語ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-0.1.0.3-Beta-ja-portable.exe) から一方を選んでください。どちらも起動時に管理者権限を求めます。EXE に Windows のコード署名はありません。[SHA256SUMS.txt](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/SHA256SUMS.txt) でファイルを照合できます。

**[1.0.0 已撤回](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/RELEASE-1.0.0.md)。** 0.9.x 和 1.0.0 不会提示更新到 Beta。先关闭游戏和自动采集，在「数据」导出 JSON 到安装目录之外，再从托盘退出。用同一个 Windows 账户手动覆盖安装同一渠道的公开版，或换用新版便携 EXE。打开后先核对记录和余额，迁移后请勿降级。[备份与更新](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/GUIDE.md#backup)

**[1.0.0 は配布停止中です](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/RELEASE-1.0.0.md)。** 0.9.x と 1.0.0 では Beta への更新は案内されません。ゲームを終了し、自動読み取りをオフにします。「データ」から JSON をインストール先の外に書き出し、トレイから終了してください。同じ Windows アカウントで、同じ配布元の公開版を手動で上書きするか、新しいポータブル版に切り替えます。起動後は履歴と所持数を確認し、旧版には戻さないでください。[バックアップと更新](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/GUIDE.md#backup)

### 本次改动 · 主な変更点

**安装和卸载**　选择盘符根目录后，向导自动补上程序文件夹，并显示最终安装位置。新版卸载器会请求该目录里的观测所退出，等待程序和相关文件释放。卸载保留当前 Windows 用户的档案。升级前请先从托盘退出旧版，旧卸载器不会随下载自动改变。

**インストールとアンインストール**　ドライブ直下を選ぶと、ウィザードがアプリ用のフォルダー名を補い、保存先を表示します。新版のアンインストーラーは対象フォルダーのアプリに終了を求め、使用中のファイルが解放されるまで待ちます。履歴は残ります。旧版の更新前には通知領域から終了してください。

**履历入口**　手动采集时，避免把首次识别加载和画面切换的等待时间都算进同一个 8 秒时限。保留入口总时限、前台检查及手动停止。

**履歴画面への移動**　手動取得の際に、初回の認識処理と画面の切り替えが同じ 8 秒の制限にかかる問題を修正しました。操作全体の制限時間、前面ウィンドウの確認、手動停止は維持しています。

**默认语言。** 两个入口提供同一款软件，功能、档案和更新渠道相同。选中文或日文，安装向导和首次启动的界面就默认使用该语言。已手动选过界面语言的，程序会沿用原设置。

**初期表示言語。** どちらも同じアプリで、機能・保存データ・更新の配信元は共通です。インストール画面と初回起動時の表示言語は、ダウンロード時に選んだ言語になります。アプリで以前に手動で選んだ言語があれば、その設定が優先されます。

**背包票数**　根据道具图标、排列和位置判断是否到底，即使背包里没有商店货币也能核对。完整读完背包后，限定角色票、限定灵子票、常驻票中已用完的种类会分别记为 **0**。看不清或没有读完时，保留无法确认的旧值。

**バッグ内のチケット枚数**　アイコンの並びと位置を見て一覧の末尾を判定するため、交換用アイテムがなくても確認できます。「煌めく痕跡」「析光の痕跡」「無垢な痕跡」のうち、バッグ全体を読み取って使い切ったと確認できた種類だけを **0 枚** として記録します。読み取りが不確かな項目は前回の値を残します。

> **单次和持续采集都会模拟键鼠，可能误操作或导致账号受限、封禁。** 窗口采集和 F8 仅支持日服。可改用[手动导入截图、文本或表格](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/GUIDE.md#import)。国服中文截图识别仍在试验，不推荐使用，请勿混入日服档案。
>
> **一括取得も自動読み取りもキーやマウスを操作するため、誤操作やアカウント制限・停止のおそれがあります。** ゲーム画面の読み取りと F8 は日本版専用です。[画像・テキスト・表の手動取り込み](https://github.com/BYD76/azur-observatory/blob/v0.1.0.3-Beta/docs/GUIDE.md#import)もできます。中国本土版の画像の読み取りは試験中のため非推奨です。日本版の記録と混ぜないでください。

档案和截图在本机处理，没有云端恢复。同意后会联网获取资料并默认向 GitHub 检查更新，接收方可见 IP 地址等请求信息。[反馈问题](https://github.com/BYD76/azur-observatory/issues)请用虚构数据，不要附上 UID、截图或备份。[第三方组件源码](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-Sources-Electron45.6.1-GEOS3.14.1.zip)

履歴と画像は PC 上で処理します。クラウドからの復元はできません。同意後は資料の取得と、既定で GitHub への更新確認を行い、接続先には IP アドレスなどの通信情報が伝わります。[不具合の報告](https://github.com/BYD76/azur-observatory/issues)には架空のデータを使い、UID・画像・バックアップを添付しないでください。[第三者のコンポーネントのソースコード](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.3-Beta/AzurObservatory-Sources-Electron45.6.1-GEOS3.14.1.zip)

分享请转发[本版下载页](https://github.com/BYD76/azur-observatory/releases/tag/v0.1.0.3-Beta)。转售、重新打包或再分发前，请查阅本版许可。

紹介には[このバージョンの配布ページ](https://github.com/BYD76/azur-observatory/releases/tag/v0.1.0.3-Beta)をお使いください。転売・再パッケージ化・再配布の前に、この版の利用条件をご確認ください。
