# 蓝色星原观测所 · 自动抽卡统计与分析

**星原観測所 · 観測履歴の自動集計と分析**　｜　[白叶Lucet](https://github.com/BYD76) · Windows x64 · 日服 / 日本版

**[下载 0.9.7 Beta 早期公开测试版](https://github.com/BYD76/azur-observatory/releases/tag/v0.9.7)**　·　[安装与导入](docs/GUIDE.md#start)　·　[更新说明](docs/RELEASE-0.9.7.md)　·　[问题反馈](https://github.com/BYD76/azur-observatory/issues)

**[0.9.7 Beta 早期公開テスト版をダウンロード](https://github.com/BYD76/azur-observatory/releases/tag/v0.9.7)**　·　[導入手順](docs/GUIDE.md#start)　·　[リリースノート](docs/RELEASE-0.9.7.md)　·　[不具合の報告](https://github.com/BYD76/azur-observatory/issues)

我为自己的《蓝色星原：旅谣》日服账号做了这个非官方工具，想知道一共抽了多少次、离保底还有多远，以及手里的资源够不够抽下一个角色。现在也开放给其他玩家免费试用。它能读取和整理履历，抽卡始终由玩家自己操作。

『アズールプロミリア』日本版で、これまで何回引いたのか、天井まであと何回か、次のキャラに手持ちが足りるかを知りたくて作った非公式ツールです。自分用に作ったものを無料で公開しています。履歴の読み取りと集計は自動化できますが、観測はプレイヤー自身が行います。

> **建议先[手动导入截图或文本](docs/GUIDE.md#import)。** 新增的 Esc 画面核对仍待日服实机验证。单次自动翻页和[持续自动采集](docs/GUIDE.md#capture)都会模拟键鼠，可能误操作或导致账号受限、停用。持续自动采集默认关闭。
>
> **まずは[画像やテキストの手動取り込み](docs/GUIDE.md#import)をおすすめします。** 新しい Esc キーによる画面確認は日本版の実機で未検証です。一括取得も[継続的な自動取得](docs/GUIDE.md#capture)もキーやマウスを操作するため、誤操作やアカウントの制限・停止につながるおそれがあります。継続的な自動取得は初期設定でオフです。

## 下载与更新 · ダウンロードと更新

打开[发布页](https://github.com/BYD76/azur-observatory/releases/tag/v0.9.7)的 **Assets**，安装版选 `-x64.exe`，便携版选 `-portable.exe`。只需下载其中一个。两份程序均未使用 Windows 代码签名，请按[指南](docs/GUIDE.md#start)核对 SHA-256。Beta 需手动下载，应用内更新只检查正式版。

[リリースページ](https://github.com/BYD76/azur-observatory/releases/tag/v0.9.7)の **Assets** から、インストール版は `-x64.exe`、ポータブル版は `-portable.exe` を選びます。どちらか 1 つで十分です。Windows のコード署名はないため、[手順に沿って](docs/GUIDE.md#start) SHA-256 を確認してください。ベータ版は手動で入手します。アプリ内の更新確認は正式版のみが対象です。

只支持一个游戏账号。记录保存在本机，重装或换电脑前请[导出备份](docs/GUIDE.md#backup)。备份未加密，可能保留已删除的记录，切勿上传到公开页面。

管理できるゲームアカウントは 1 つです。記録は PC 内に保存されるので、再インストールや PC の移行前に[バックアップ](docs/GUIDE.md#backup)を作成してください。暗号化されておらず、削除済みの記録も含む場合があるため、公開しないでください。

## 60 抽没出 ★5，接下来呢？ · 60 回連続で ★5 が出なかったら？

以限定灵子池「絆心の観測」为例，第 61 抽出 ★5 的概率是 **3.20%**。之后每次没出，下一抽的概率都会提高。算上这个变化，接下来 10 抽至少出一个 ★5 的概率约为 **73.36%**。[看计算过程](docs/ALGORITHM.md#anima) · [自己运行示例](docs/ALGORITHM.md#run)

「絆心の観測」では、61 回目に ★5 が出る確率は **3.20%**。その後も ★5 が出ないたびに次の確率が上がり、ここから 10 回以内に少なくとも 1 つ出る確率は約 **73.36%** です。[計算の仕組み](docs/ALGORITHM.md#anima) · [サンプルの実行](docs/ALGORITHM.md#run)

## 总抽数和运气怎么算？ · 総回数と運の評価

举个例子，四个常规池共抽了 200 次，新手池抽了 30 次。账本会显示 **总计 230 抽**，五星也全部计入。新手池的保底规则不同，运气总评只看四个常规池中可比较的完整区间。[读懂分析页](docs/GUIDE.md#analysis) · [查看统计口径](docs/SOURCES.md#luck)

たとえば、通常の 4 種類で計 200 回、初心者向けの観測で 30 回引いた場合、**合計は 230 回**。★5 の数にもすべて含めます。初心者向けは天井の仕組みが違うため、運の評価には通常の 4 種類で前後の記録がそろった区間だけを使います。[分析画面の見方](docs/GUIDE.md#analysis) · [集計方法](docs/SOURCES.md#luck)

## 来源与许可 · 出典とライセンス

[MIT 许可](LICENSE)只适用于公开的算法代码与测试。桌面应用按[随包许可](docs/RIGHTS.md#license)供个人免费、非商业使用。原作相关权利归黄鸡及相应权利人所有。反馈问题时请使用虚构数据，别上传个人履历、UID 或备份。[数据来源](docs/SOURCES.md#data) · [美术与版权](docs/RIGHTS.md#art) · [反馈问题](https://github.com/BYD76/azur-observatory/issues)

[MIT ライセンス](LICENSE)は公開した計算コードとテストだけが対象です。アプリは[同梱の利用条件](docs/RIGHTS.md#license)に従い、個人で非営利目的に限り無料で利用できます。原作に関する権利は Manjuu および各権利者に帰属します。不具合の報告には架空のデータを使い、個人の履歴、UID、バックアップを添付しないでください。[データの出典](docs/SOURCES.md#data) · [画像と権利](docs/RIGHTS.md#art) · [問題を報告](https://github.com/BYD76/azur-observatory/issues)
