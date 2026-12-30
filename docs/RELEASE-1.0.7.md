## 星原观测所 1.0.7 正式版 · 星原観測所 1.0.7 正式版

开发 / 制作　**[白叶](https://github.com/BYD76)**　·　[BYD76/azur-observatory](https://github.com/BYD76/azur-observatory)　·　[本版许可 / 利用条件](https://github.com/BYD76/azur-observatory/blob/v1.0.7/docs/LICENSE-public.txt)

**历史记录**　此版本已停止单独提供下载。改动已包含在 [1.0.9](https://github.com/BYD76/azur-observatory/releases/tag/v1.0.9)，新安装请使用[最新正式版](https://github.com/BYD76/azur-observatory/releases/latest)。

**更新履歴**　この版の単独配布は終了しました。変更内容は [1.0.9](https://github.com/BYD76/azur-observatory/releases/tag/v1.0.9) に含まれます。新規インストールには[最新の正式版](https://github.com/BYD76/azur-observatory/releases/latest)をご利用ください。

这是非官方工具，供个人免费、非商业使用。可整理《蓝色星原：旅谣》日服一个账号的抽卡履历，查看保底进度和预算。下载一个 EXE 即可，安装版和便携版启动时都会请求管理员权限。EXE 没有 Windows 代码签名。[使用指南](https://github.com/BYD76/azur-observatory/blob/v1.0.7/docs/GUIDE.md) · [许可与隐私](https://github.com/BYD76/azur-observatory/blob/v1.0.7/docs/LICENSE-public.txt)

非公式ツールです。個人で非営利目的に限り無料で使えます。『アズールプロミリア』日本版の 1 アカウント分の観測履歴を整理し、天井までの回数や予算を確認できます。EXE は 1 つだけ選んでください。どちらの形式も起動時に管理者権限を求めます。EXE に Windows のコード署名はありません。[使い方](https://github.com/BYD76/azur-observatory/blob/v1.0.7/docs/GUIDE.md) · [利用条件とプライバシー](https://github.com/BYD76/azur-observatory/blob/v1.0.7/docs/LICENSE-public.txt)

### 本次改动 · 主な変更点

**这次出金花了几抽？** 打开「分析」，看限定角色、限定灵子、常驻角色和常驻灵子这四个池子。金色横条和数字都表示这次出金花了几抽。比如第 93 抽和第 166 抽出金，从第 94 抽数到第 166 抽，正好 **73 抽**。

**今回の ★5 まで何回かかった？** 「分析」で限定キャラ・限定アニマ・恒常キャラ・恒常アニマの金色のバーと数字を見ると、★5 までにかかった回数が分かります。93 回目と 166 回目に ★5 が出たら、94 回目から 166 回目までで **73 回** です。

换期继承保底时，出金间隔也接着数。起始垫抽未知时，首个五星会标明下限，比如「至少 12 抽」。想看当期第几抽出的，仍可到「每一抽」、首页或图鉴查看。[分析页示例](https://github.com/BYD76/azur-observatory/blob/v1.0.7/docs/GUIDE.md#analysis)

天井を引き継ぐ場合は、期間が変わっても続けて数えます。記録開始前の回数が不明なら、最初の ★5 には「12回以上」のように下限を表示します。期間内の何回目かは、引き続き「1回ごと」、ホーム、図鑑で確認できます。[分析の見方](https://github.com/BYD76/azur-observatory/blob/v1.0.7/docs/GUIDE.md#analysis)

本次仅调整分析页的显示。每期总抽数、新手池和特别观测的序号、保底和评级算法均保持不变。已有履历无需重新导入。

変更は分析画面の表示のみです。各期間の合計回数、初心者向けと特別観測の表示、天井や評価の計算方法は変わりません。履歴の取り込み直しも不要です。

### 已安装此版本 · この版をお使いの方へ

请先保存规划并导出 JSON 备份，再到「设置 → 软件更新」检查更新。

プランを保存し、JSON バックアップを書き出してから、「設定 → アプリの更新」で更新を確認してください。

### 使用前请确认 · ご利用の前に

> **单次和持续采集都会模拟键鼠，可能误操作或导致账号受限、封禁。** 窗口采集和 F8 仅支持日服。可改用[手动导入截图、文本或表格](https://github.com/BYD76/azur-observatory/blob/v1.0.7/docs/GUIDE.md#import)。国服中文截图识别仍在试验，不推荐使用，请勿混入日服档案。
>
> **単発でも自動でもキーやマウスを操作するため、誤操作やアカウントの利用制限・停止のおそれがあります。** ゲーム画面の読み取りと F8 は日本版専用です。[画像・テキスト・表の手動取り込み](https://github.com/BYD76/azur-observatory/blob/v1.0.7/docs/GUIDE.md#import)もできます。中国本土版の画像の読み取りは試験中のため非推奨です。日本版の記録と混ぜないでください。

档案和截图在本机处理，观测所不提供云端恢复。同意后会联网获取资料，默认向 GitHub 检查新的正式版。接收方可见 IP 地址等请求信息。[反馈问题](https://github.com/BYD76/azur-observatory/issues)请用虚构数据，不要附上 UID、截图或备份。[第三方组件源码](https://github.com/BYD76/azur-observatory/releases/download/v1.0.9/AzurObservatory-Sources-Electron45.6.1-GEOS3.14.1.zip)

履歴と画像は PC 上で処理します。観測所にクラウド復元機能はありません。同意後は資料を取得し、既定では GitHub で新しい正式版の有無を確認します。接続先には IP アドレスなどの通信情報が伝わります。[不具合の報告](https://github.com/BYD76/azur-observatory/issues)には架空のデータを使い、UID・画像・バックアップを添付しないでください。[第三者のコンポーネントのソースコード](https://github.com/BYD76/azur-observatory/releases/download/v1.0.9/AzurObservatory-Sources-Electron45.6.1-GEOS3.14.1.zip)

分享请转发[最新正式版下载页](https://github.com/BYD76/azur-observatory/releases/latest)。转售、重新打包或再分发前，请查阅本版许可。

紹介には[最新の正式版の配布ページ](https://github.com/BYD76/azur-observatory/releases/latest)をお使いください。転売・再パッケージ化・再配布の前に、この版の利用条件をご確認ください。
