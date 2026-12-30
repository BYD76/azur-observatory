## 星原观测所 0.1.0.2 Beta · 星原観測所 0.1.0.2 Beta

开发 / 制作　**[白叶](https://github.com/BYD76)**　·　[BYD76/azur-observatory](https://github.com/BYD76/azur-observatory)　·　[本版许可 / 利用条件](https://github.com/BYD76/azur-observatory/blob/v0.1.0.2-Beta/docs/LICENSE-public.txt)

Windows x64 公开测试版，供个人免费、非商业使用。管理一个《蓝色星原：旅谣》账号的抽卡记录、保底进度和预算。[使用指南](https://github.com/BYD76/azur-observatory/blob/v0.1.0.2-Beta/docs/GUIDE.md) · [许可与隐私](https://github.com/BYD76/azur-observatory/blob/v0.1.0.2-Beta/docs/LICENSE-public.txt)

Windows x64 向けの公開テスト版です。個人で非営利目的に限り無料で使えます。『アズールプロミリア』の 1 アカウント分の観測履歴、天井までの回数、予算を管理できます。[使い方](https://github.com/BYD76/azur-observatory/blob/v0.1.0.2-Beta/docs/GUIDE.md) · [利用条件とプライバシー](https://github.com/BYD76/azur-observatory/blob/v0.1.0.2-Beta/docs/LICENSE-public.txt)

### 下载与迁移 · ダウンロードと移行

[安装版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/AzurObservatory-0.1.0.2-Beta-x64.exe) 和 [便携版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/AzurObservatory-0.1.0.2-Beta-portable.exe) 任选一个。两者启动时都请求管理员权限，EXE 未经 Windows 代码签名。可用 [SHA256SUMS.txt](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/SHA256SUMS.txt) 核对文件。

[インストール版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/AzurObservatory-0.1.0.2-Beta-x64.exe) と [ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/AzurObservatory-0.1.0.2-Beta-portable.exe) から一方を選んでください。どちらも起動時に管理者権限を求めます。EXE に Windows のコード署名はありません。[SHA256SUMS.txt](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/SHA256SUMS.txt) でファイルを照合できます。

**[1.0.0 已撤回](https://github.com/BYD76/azur-observatory/blob/v0.1.0.2-Beta/docs/RELEASE-1.0.0.md)。** 旧版不会提示这次更新。先关闭游戏和自动采集，在「数据」导出 JSON 到安装目录之外，再从托盘退出。用同一个 Windows 账户手动覆盖安装同一渠道的公开版，或换用新版便携 EXE。打开后先核对记录和余额，迁移后请勿降级。[备份与更新](https://github.com/BYD76/azur-observatory/blob/v0.1.0.2-Beta/docs/GUIDE.md#backup)

**[1.0.0 は配布停止中です](https://github.com/BYD76/azur-observatory/blob/v0.1.0.2-Beta/docs/RELEASE-1.0.0.md)。** 旧版には今回の更新が表示されません。ゲームを終了し、自動読み取りをオフにします。「データ」から JSON をインストール先の外に書き出し、トレイから終了してください。同じ Windows アカウントで、同じ配布元の公開版を手動で上書きするか、新しいポータブル版に切り替えます。起動後は履歴と所持数を確認し、旧版には戻さないでください。[バックアップと更新](https://github.com/BYD76/azur-observatory/blob/v0.1.0.2-Beta/docs/GUIDE.md#backup)

### 本次改动 · 主な変更点

**记录与恢复。** 修复了恢复备份后旧采集结果可能再次入账的问题。修正同一分钟内删除、撤销和重新导入时的抽序偏差。旧记录缺少顺序信息时，请对照原履历核实。

**履歴と復元。** バックアップの復元後に以前の取得結果が再登録される問題を修正しました。同じ分の記録を削除・取り消し・再取り込みしたときの順序のずれも修正しました。順序が残っていない古い記録は、元の履歴と照合してください。

**日服采集。** 手动确认后有 2 秒松手时间，切到游戏前台的时间也算在内。调整了翻页后的等待，保留两轮复核。Windows 通知会区分完成、待处理和中途停止。要关闭持续采集，请到「设置」关闭自动采集。

**日本版の読み取り。** 手動で開始すると、確認を押してからゲームへの切り替えを含めて 2 秒待ちます。ページ送り後の待ち時間を調整し、2 回の照合は維持しました。完了・確認待ち・中止を Windows の通知で区別できます。継続的な自動読み取りは「設定」でオフにしてください。

> **单次和持续采集都会模拟键鼠，可能误操作或导致账号受限、封禁。** 窗口采集和 F8 仅支持日服。可改用[手动导入截图、文本或表格](https://github.com/BYD76/azur-observatory/blob/v0.1.0.2-Beta/docs/GUIDE.md#import)。国服中文截图识别仍在试验，不推荐使用，请勿混入日服档案。
>
> **一括取得も自動読み取りもキーやマウスを操作するため、誤操作やアカウント制限・停止のおそれがあります。** ゲーム画面の読み取りと F8 は日本版専用です。[画像・テキスト・表の手動取り込み](https://github.com/BYD76/azur-observatory/blob/v0.1.0.2-Beta/docs/GUIDE.md#import)もできます。中国本土版の画像の読み取りは試験中のため非推奨です。日本版の記録と混ぜないでください。

档案和截图在本机处理，没有云端恢复。同意后会联网获取资料并默认向 GitHub 检查更新，接收方可见 IP 地址等请求信息。[反馈问题](https://github.com/BYD76/azur-observatory/issues)请用虚构数据，不要附上 UID、截图或备份。[第三方组件源码](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/AzurObservatory-Sources-Electron45.6.1-GEOS3.14.1.zip)

履歴と画像は PC 上で処理します。クラウドからの復元はできません。同意後は資料の取得と、既定で GitHub への更新確認を行い、接続先には IP アドレスなどの通信情報が伝わります。[不具合の報告](https://github.com/BYD76/azur-observatory/issues)には架空のデータを使い、UID・画像・バックアップを添付しないでください。[第三者のコンポーネントのソースコード](https://github.com/BYD76/azur-observatory/releases/download/v0.1.0.2-Beta/AzurObservatory-Sources-Electron45.6.1-GEOS3.14.1.zip)

分享请转发[本版下载页](https://github.com/BYD76/azur-observatory/releases/tag/v0.1.0.2-Beta)。转售、重新打包或再分发前，请查阅本版许可。

紹介には[このバージョンの配布ページ](https://github.com/BYD76/azur-observatory/releases/tag/v0.1.0.2-Beta)をお使いください。転売・再パッケージ化・再配布の前に、この版の利用条件をご確認ください。
