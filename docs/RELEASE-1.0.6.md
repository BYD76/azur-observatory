## 星原观测所 1.0.6 正式版 · 星原観測所 1.0.6 正式版

开发 / 制作　**[白叶](https://github.com/BYD76)**　·　[BYD76/azur-observatory](https://github.com/BYD76/azur-observatory)　·　[本版许可 / 利用条件](https://github.com/BYD76/azur-observatory/blob/v1.0.6/docs/LICENSE-public.txt)

**Windows x64**　[简体中文安装版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.6/AzurObservatory-1.0.6-x64.exe) · [简体中文便携版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.6/AzurObservatory-1.0.6-portable.exe) · [SHA-256](https://github.com/BYD76/azur-observatory/releases/download/v1.0.6/SHA256SUMS.txt)

**Windows x64**　[日本語インストール版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.6/AzurObservatory-1.0.6-ja-x64.exe) · [日本語ポータブル版](https://github.com/BYD76/azur-observatory/releases/download/v1.0.6/AzurObservatory-1.0.6-ja-portable.exe) · [SHA-256](https://github.com/BYD76/azur-observatory/releases/download/v1.0.6/SHA256SUMS.txt)

这是非官方工具，供个人免费、非商业使用。可整理《蓝色星原：旅谣》日服一个账号的抽卡履历，查看保底进度和预算。下载一个 EXE 即可，安装版和便携版启动时都会请求管理员权限。EXE 没有 Windows 代码签名。[使用指南](https://github.com/BYD76/azur-observatory/blob/v1.0.6/docs/GUIDE.md) · [许可与隐私](https://github.com/BYD76/azur-observatory/blob/v1.0.6/docs/LICENSE-public.txt)

非公式ツールです。個人で非営利目的に限り無料で使えます。『アズールプロミリア』日本版の 1 アカウント分の観測履歴を整理し、天井までの回数や予算を確認できます。EXE は 1 つだけ選んでください。どちらの形式も起動時に管理者権限を求めます。EXE に Windows のコード署名はありません。[使い方](https://github.com/BYD76/azur-observatory/blob/v1.0.6/docs/GUIDE.md) · [利用条件とプライバシー](https://github.com/BYD76/azur-observatory/blob/v1.0.6/docs/LICENSE-public.txt)

### 更新前先备份 · 更新前にバックアップを

**0.1.x Beta 用户需手动更新一次。** 这些版本不会提示正式版更新。请关闭游戏和自动采集，保存计划，在旧版「数据 → 导出备份（JSON）」中把备份存到安装目录外，确认文件已保存后再从托盘退出。原先放在安装目录里的备份也请先复制出来。

**0.1.x Beta をお使いの方は初回のみ手動で更新してください。** この系列には正式版の更新通知が届きません。ゲームを閉じて自動読み取りをオフにし、計画を保存します。旧版の「データ → バックアップを書き出す（JSON）」でインストール先の外に保存し、ファイルを確認してからトレイで終了してください。以前にインストール先に保存したバックアップも別の場所にコピーしてください。

用原 Windows 账户覆盖安装公开版，或换用新的便携 EXE。首次启动时请重新确认使用说明，核对总抽数、最近几条记录、余额和计划后再开启自动采集。若档案看起来为空，先暂停导入和恢复。恢复会替换当前档案，迁移后请勿降级。[备份与迁移步骤](https://github.com/BYD76/azur-observatory/blob/v1.0.6/docs/GUIDE.md#backup)

同じ Windows アカウントで公開版を上書きインストールするか、新しいポータブル版の EXE に切り替えます。初回起動時に利用条件を改めて確認し、総回数・直近の履歴・所持数・計画を確かめてから必要に応じて自動読み取りを有効にしてください。履歴が空に見える場合は、取り込みや復元を控えてください。復元すると現在のデータが置き換わります。移行後は旧版に戻さないでください。[バックアップと移行手順](https://github.com/BYD76/azur-observatory/blob/v1.0.6/docs/GUIDE.md#backup)

### 本次改动 · 主な変更点

**日服窗口采集**　改进了从农园、玩家菜单等画面进入观测的步骤。连接中、载入中或出现通信错误时会暂停操作。核对玩家菜单时，程序可能点击退出图标，识别到「ゲーム終了」后按 Esc 取消。**若采集停止后弹窗仍在，请按 Esc 取消，不要点「確認」。**

**日本版のゲーム画面の読み取り**　農園やプレイヤーメニューなどから観測を開く手順を見直しました。接続中、読み込み中、通信エラーの表示中は操作を控えます。メニューの確認で終了アイコンをクリックする場合があります。「ゲーム終了」を認識すると Esc でキャンセルします。**読み取りが止まってもダイアログが残っていたら、「確認」を押さず、Esc でキャンセルしてください。**

**背包余额**　修复低分辨率下漏读票数的问题。数字不清时会在同一张图上复核。若同一项在背包中读出不同数量，会舍弃该项的背包读数，其他已确认的余额照常更新。

**バッグの所持数**　低解像度でチケットの枚数を読み落とすことがある問題を修正しました。数字が不鮮明な場合は同じ画像で再確認します。バッグ内で同じ項目の読み取り結果が食い違った場合はその結果を使わず、確認できた項目だけを更新します。

**CSV / TSV 导入**　增加日文列名。时间、星级、名称或卡池有多个同义列时，预检会提示只保留一列。还修复了时间精度不同或物品名相似时可能多算、漏算的问题。已保存的记录不会自动改写，请对照原表[核对和修正](https://github.com/BYD76/azur-observatory/blob/v1.0.6/docs/GUIDE.md#import)。

**CSV / TSV の取り込み**　使える日本語の列名を増やしました。日時、レアリティ、名前、観測の種類に同じ意味の列が複数ある場合は、事前確認で 1 列に絞るよう案内します。時刻の精度の違いや似た名前による二重計上や取り込み漏れも修正しました。保存済みの履歴は自動では変わりません。元の表と照らし合わせて[確認・修正してください](https://github.com/BYD76/azur-observatory/blob/v1.0.6/docs/GUIDE.md#import)。

**保存与备份**　改进保存失败后的重试和备份目录检查。手动导出的 JSON 会另存到 Windows「文档」下的 `Azur Observatory Backups`。备份未加密，可能随 OneDrive 等服务同步，请妥善保管。

**保存とバックアップ**　保存に失敗したときの再試行とバックアップ先の確認を改善しました。手動で書き出す JSON は Windows の「ドキュメント」内の `Azur Observatory Backups` に別のファイルとして保存します。暗号化されず、OneDrive などで同期される場合があるので、取り扱いにご注意ください。

### 使用前请确认 · ご利用の前に

> **单次和持续采集都会模拟键鼠，可能误操作或导致账号受限、封禁。** 窗口采集和 F8 仅支持日服。可改用[手动导入截图、文本或表格](https://github.com/BYD76/azur-observatory/blob/v1.0.6/docs/GUIDE.md#import)。国服中文截图识别仍在试验，不推荐使用，请勿混入日服档案。
>
> **単発でも自動でもキーやマウスを操作するため、誤操作やアカウントの利用制限・停止のおそれがあります。** ゲーム画面の読み取りと F8 は日本版専用です。[画像・テキスト・表の手動取り込み](https://github.com/BYD76/azur-observatory/blob/v1.0.6/docs/GUIDE.md#import)もできます。中国本土版の画像の読み取りは試験中のため非推奨です。日本版の記録と混ぜないでください。

档案和截图在本机处理，观测所不提供云端恢复。同意后会联网获取资料，默认向 GitHub 检查新的正式版。接收方可见 IP 地址等请求信息。[反馈问题](https://github.com/BYD76/azur-observatory/issues)请用虚构数据，不要附上 UID、截图或备份。[第三方组件源码](https://github.com/BYD76/azur-observatory/releases/download/v1.0.6/AzurObservatory-Sources-Electron45.6.1-GEOS3.14.1.zip)

履歴と画像は PC 上で処理します。観測所にクラウド復元機能はありません。同意後は資料を取得し、既定では GitHub で新しい正式版の有無を確認します。接続先には IP アドレスなどの通信情報が伝わります。[不具合の報告](https://github.com/BYD76/azur-observatory/issues)には架空のデータを使い、UID・画像・バックアップを添付しないでください。[第三者のコンポーネントのソースコード](https://github.com/BYD76/azur-observatory/releases/download/v1.0.6/AzurObservatory-Sources-Electron45.6.1-GEOS3.14.1.zip)

分享请转发[本版下载页](https://github.com/BYD76/azur-observatory/releases/tag/v1.0.6)。转售、重新打包或再分发前，请查阅本版许可。

紹介には[このバージョンの配布ページ](https://github.com/BYD76/azur-observatory/releases/tag/v1.0.6)をお使いください。転売・再パッケージ化・再配布の前に、この版の利用条件をご確認ください。
