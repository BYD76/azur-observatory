## 1.0.0 正式版 · 星原観測所

白叶Lucet · Windows x64 · 《蓝色星原：旅谣》日服 PC 版 / 『アズールプロミリア』日本版 PC クライアント

我为自己的日服账号做了这个非官方工具，用来整理履历、查看保底进度和估算预算。记录只保存在本机，换号不会切换档案。

日本版で自分用に作った非公式ツールです。観測履歴、天井までの回数、手持ちで引ける回数を確認できます。記録は PC 内に保存し、管理できるのは 1 アカウントのみです。

**日服专用，不建议用于国服。** 1.0.0 实测了 14 张国服宽屏履历截图，覆盖五类卡池，均未识别出可导入的记录。未测试国服 PC 客户端的自动采集。

**日本版専用です。中国本土版での使用は推奨しません。** 1.0.0 で中国本土版の全 5 種類の履歴画面（横長のスクリーンショット 14 枚）を試しましたが、取り込める記録はありませんでした。中国本土版 PC クライアントでの自動取得は未検証です。

> **采集可能导致封号。** 单次和持续采集都会模拟键鼠，有误操作和账号受限风险。也可以[手动导入截图、文本或表格](https://github.com/BYD76/azur-observatory/blob/v1.0.0/docs/GUIDE.md#import)。[日服使用条款](https://azurpromilia.jp/terms/user) · [开发团队公告](https://azurpromilia.jp/news/5306)
>
> **アカウント停止のおそれがあります。** 一括取得も自動取得もキー入力やマウス操作を送るため、誤操作やアカウント制限のリスクがあります。[画像・テキスト・表の手動取り込み](https://github.com/BYD76/azur-observatory/blob/v1.0.0/docs/GUIDE.md#import)も利用できます。[日本版利用規約](https://azurpromilia.jp/terms/user) · [開発チームのお知らせ](https://azurpromilia.jp/news/5306)

### 下载与升级 · ダウンロードと更新

**首次安装**　在下方 Assets 选一个 EXE。安装版选 `AzurObservatory-1.0.0-x64.exe`，免安装选 `AzurObservatory-1.0.0-portable.exe`。两者均未使用 Windows 代码签名，启动会请求管理员权限。运行前请用 `SHA256SUMS.txt` [核对文件](https://github.com/BYD76/azur-observatory/blob/v1.0.0/docs/GUIDE.md#start)。

**初めて使う場合**　下の Assets からインストール版 `AzurObservatory-1.0.0-x64.exe` かポータブル版 `AzurObservatory-1.0.0-portable.exe` を選んでください。どちらも Windows のコード署名がなく、起動時に管理者権限を求めます。実行前に `SHA256SUMS.txt` で[ファイルを確認してください](https://github.com/BYD76/azur-observatory/blob/v1.0.0/docs/GUIDE.md#start)。

**从 0.9.8 Beta 升级**　先停止采集并[导出 JSON 备份](https://github.com/BYD76/azur-observatory/blob/v1.0.0/docs/GUIDE.md#backup)，再到「设置 → 检查更新」下载正式版。安装版确认后覆盖安装并重启，便携版退出旧版后手动替换。升级后需重新同意[使用说明](https://github.com/BYD76/azur-observatory/blob/v1.0.0/docs/LICENSE-public.txt)，持续自动采集默认关闭。

**0.9.8 ベータ版からの更新**　読み取りを止め、[JSON を書き出して](https://github.com/BYD76/azur-observatory/blob/v1.0.0/docs/GUIDE.md#backup)から「設定 → 更新を確認」で正式版をダウンロードしてください。インストール版は確認後に上書きして再起動します。ポータブル版は旧版を終了してから手動で入れ替えます。更新後は改訂された[利用条件](https://github.com/BYD76/azur-observatory/blob/v1.0.0/docs/LICENSE-public.txt)への同意が必要です。自動取得はオフに戻ります。

### 本版变化 · 変更点

**界面异常退出时立即停止采集。** 若看到提示，请点「退出」后重新打开观测所，核对已保存的记录和余额。

**画面が異常終了した場合は、すぐに読み取りを停止します。** メッセージが出たら「終了」を押し、アプリを起動し直して保存済みの履歴と所持数を確認してください。

**新建空档时，旧余额、待核记录和同步时间不会混入。** 已有旧档案仍可在升级时迁移这些数据。

**新規作成時に前の所持数、確認待ちの履歴、同期時刻が残らなくなりました。** 旧版の記録をそのまま開く場合は、これらのデータを引き継げます。

### 采集环境与用时 · 読み取り環境と所要時間

[窗口采集](https://github.com/BYD76/azur-observatory/blob/v1.0.0/docs/GUIDE.md#capture)仅支持 **16:9 普通窗口**。0.9.8 在两台电脑上分别从角色页和奇波页开始，首次读取五类履历共约 100 页，连同背包核对用时 **6 分 7 秒**和 **5 分 20 秒**。页数、设备性能和游戏响应都会影响实际用时。

[ゲーム画面からの読み取り](https://github.com/BYD76/azur-observatory/blob/v1.0.0/docs/GUIDE.md#capture)は **16:9 の通常ウィンドウ** のみ対応しています。0.9.8 で 2 台の PC を使い、キャラクター画面とキボ画面からそれぞれ 5 種類の履歴（計約 100 ページ）を初めて読み取りました。バッグの確認までにかかった時間は **6 分 7 秒** と **5 分 20 秒** です。ページ数、PC の性能、ゲームの応答速度によって変わります。

桌面应用限个人免费、非商业使用。MIT 许可只适用于公开的算法代码与测试。[数据来源](https://github.com/BYD76/azur-observatory/blob/v1.0.0/docs/SOURCES.md) · [AI 辅助创作、二创及第三方许可](https://github.com/BYD76/azur-observatory/blob/v1.0.0/docs/RIGHTS.md) · [反馈问题，请隐去个人信息](https://github.com/BYD76/azur-observatory/issues)

アプリは個人で非営利目的に限り無料で利用できます。MIT ライセンスは公開された計算コードとテストのみが対象です。[データの出典](https://github.com/BYD76/azur-observatory/blob/v1.0.0/docs/SOURCES.md) · [AI 活用・二次創作・第三者ライセンス](https://github.com/BYD76/azur-observatory/blob/v1.0.0/docs/RIGHTS.md) · [個人情報を伏せて問題を報告](https://github.com/BYD76/azur-observatory/issues)
