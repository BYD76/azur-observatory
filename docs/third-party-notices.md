# 星原观测所 · 第三方组件告知 / 星原観測所 · 第三者のソフトウェアと権利表示

本版桌面程序与公开算法的许可范围见随包的 `LICENSE.txt`。安装版的告知目录位于 `resources/notices`。便携版运行时，会把相同资源解压到临时目录。下文路径从程序所在目录算起。各组件的版权归各自权利人，原许可继续有效。

本アプリと公開アルゴリズムの利用条件は同梱の `LICENSE.txt` をご覧ください。各コンポーネントの権利は各権利者に帰属し、それぞれのライセンスが適用されます。以下のパスはアプリのあるフォルダーを起点とします。インストール版は `resources/notices` に、ポータブル版は実行中に展開される一時フォルダーの同じ場所に文書を収録しています。

## 运行环境和界面

- Electron 及 Chromium 的声明分别见 `LICENSE.electron.txt` 和 `LICENSES.chromium.html`。
- React、React DOM、Scheduler、Vite 运行时代码、Tesseract.js、Tesseract.js Core 和浏览器识别依赖的声明汇编在 `resources/notices/web-licenses.txt`。英文及日文语言包的许可见 `resources/web/ocr-assets/LICENSE-tessdata_fast.txt`。
- Tesseract.js 已编译的浏览器脚本含有其他开源代码。随附的两份单独许可来自 [buffer v6.0.3](https://github.com/feross/buffer/blob/v6.0.3/LICENSE) 和 [ieee754 v1.2.1](https://github.com/feross/ieee754/blob/v1.2.1/LICENSE)。其他依赖按本地安装包保留声明。所列版本用于定位告知文本，预编译脚本中各依赖的确切修订号仍需上游构建记录确认。

Electron と Chromium の権利表示はそれぞれ `LICENSE.electron.txt` と `LICENSES.chromium.html` に、React、Vite、Tesseract.js などのライセンスは `resources/notices/web-licenses.txt` に収録しています。日本語・英語の言語データについては `resources/web/ocr-assets/LICENSE-tessdata_fast.txt` をご覧ください。

## 离线文字识别

- Python 许可见 `resources/ocr-runtime/python/LICENSE.txt`。各软件包、版本及许可文件位置见 `resources/notices/ocr-licenses.txt`，该清单中的包路径相对于 `resources/ocr-runtime/python/Lib/site-packages`。
- RapidOCR 框架与 PaddleOCR 权重的版权归属分别记录在 RapidOCR 的 LICENSE 和 MODEL_LICENSES.md 中。PP-OCRv6 small 的检测、识别权重由 RapidOCR 从官方 PaddleOCR 模型转换为 ONNX 格式。上游来源和校验值以随附的 MODEL_LICENSES.md 第 6 节为准。
- Python 版 [FlatBuffers](https://github.com/google/flatbuffers/blob/master/LICENSE) 的源码声明和 Apache 2.0 正文收录在 `ocr-licenses.txt`。ONNX Runtime 另附 ThirdPartyNotices.txt。OpenCV 随附第三方告知，Shapely 含 [GEOS](https://libgeos.org/) 动态库，其许可见 LICENSE_GEOS。
- Microsoft Visual C++ 运行库适用 [Microsoft 的再分发条款](https://learn.microsoft.com/en-us/cpp/windows/redistributing-visual-cpp-files)。若识别组件因缺少运行库而无法启动，可安装 [Microsoft 官方 x64 运行库](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist)。本告知不授予额外授权。

Python のライセンスは `resources/ocr-runtime/python/LICENSE.txt` にあります。OCR 関連パッケージのバージョンとライセンスの場所は `resources/notices/ocr-licenses.txt` に記載しています。RapidOCR と PaddleOCR のモデルについては RapidOCR の LICENSE と MODEL_LICENSES.md を、Shapely に含まれる GEOS については LICENSE_GEOS をご確認ください。Visual C++ ランタイムがなく OCR が起動しない場合は [Microsoft の x64 版ランタイム](https://learn.microsoft.com/ja-jp/cpp/windows/latest-supported-vc-redist) をインストールしてください。

## 游戏与美术素材 / ゲームとイラスト

[© Manjuu © Yostar](https://shop.yostar.co.jp/products/detail/6760) · [日服使用条款 / Japanese terms](https://azurpromilia.jp/terms/user) · [日服二次创作指南 / Japanese fan work guidelines](https://home.azurpromilia.jp/terms/guidelines)

本项目为非官方玩家工具。程序中的美术素材包括 AI 辅助生成的图片和同人二次创作，部分作品兼具两者。原作角色、奇波、世界观、立绘和美术设计等原有内容的权利归黄鸡公司（Manjuu）及相应权利人所有。日服相关权利由 Yostar 等权利人保留。游戏名称、商标及联网获取的公告、图鉴、攻略等资料归各自权利人。

白叶Lucet 不主张独占美术素材、AI 辅助内容或同人作品，也不限制他人依法遵循权利方指南进行二次创作。本项目未声称新增内容（包括借助 AI 完成的部分）已获官方授权或已完成版权转让。公开算法和测试的 MIT 许可不涵盖图片或第三方资料。使用现有图片时，请按具体作品核对适用法律和授权。

本ツールは非公式のファンプロジェクトです。画像には AI を活用した作品、二次創作、および両方に当たる作品があります。原作のキャラクター、キボ、世界観、イラストやデザインなどの権利は Manjuu ほか各権利者に、日本版に関する権利は Yostar ほか各権利者に帰属します。ゲーム名、商標、外部サイトのお知らせ、図鑑や攻略情報はそれぞれの権利者に帰属します。

白叶Lucet は画像や二次創作に独占的な権利を主張せず、法令と権利者のガイドラインに沿った創作を妨げません。AI を活用した作品を含む新たな表現について、公式の許諾や著作権の譲渡があったとは主張しません。公開アルゴリズムとテストの MIT ライセンスは、画像や第三者の資料には適用されません。既存の画像の利用にあたっては作品ごとに適用法と許諾範囲をご確認ください。

This unofficial fan project includes AI-assisted images and fan art. Some works fall into both categories. Manjuu and the respective rights holders retain their rights in the original characters, Kibo, worldbuilding, illustrations and designs. Yostar and other rights holders retain their rights in the Japanese service. Game names, trademarks, online announcements, catalog entries and guides belong to their respective rights holders.

白叶Lucet claims no exclusive rights to artwork, AI-assisted content or fan works. This project places no restrictions on others creating fan works in accordance with applicable law and the rights holders' guidelines. No official authorization or copyright transfer is asserted for new elements, including those made with AI. The MIT license for the published algorithms and tests does not cover images or third-party materials. Use of an existing image depends on the law and permissions applicable to that work.
