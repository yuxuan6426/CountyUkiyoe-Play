# 静态站点部署

正式入口为 [card.yuxuan.wiki](https://card.yuxuan.wiki/)。用 Python 3.13 构建正式站点所需的静态文件。构建读取固定版本的公开图鉴，并校验 427 张原版肖像。

```sh
git clone --filter=blob:none --sparse https://github.com/yuxuan6426/CountyUkiyoe.git .gallery-source
git -C .gallery-source checkout --detach 6c4154d4f5bf903d3ce6e944507a6106e23bc854
git -C .gallery-source sparse-checkout set gallery
python build.py --base-url https://card.yuxuan.wiki/
```

把 `dist/` 下的文件发布到站点根目录。服务器应为 `.mjs` 提供 JavaScript MIME 类型，为 `.jpg` 提供 `image/jpeg`，并开启 HTTPS 以启用系统剪贴板与分享功能。

通用静态版可运行 `python build.py` 构建，网页会按访问地址生成回填和分享链接。固定其他站点的公开地址时，传入对应的 `--base-url`。需要压缩交付时可显式传入 `--zip artifacts/CountyUkiyoe-Play.zip`。

部署后验证首页、候选目录、肖像、复制提示词、新旧回执、分享文案，以及下载 PNG 的二维码和角色链接是否一致。正式域名由宝塔静态站提供服务，GitHub Pages 独立发布。

## 领卡处与示例页

[GitHub Pages](https://yuxuan6426.github.io/CountyUkiyoe-Play/)从[独立发布分支](https://github.com/yuxuan6426/CountyUkiyoe-Play/tree/gh-pages)根目录发布。默认分支上的工作流只检查应用、回执和两个部署版本。以下步骤需要在 `main` 的根目录操作。为每个构建单独准备空目录。

```sh
node --test tests/*.test.mjs
python -m unittest discover -s tests
python build.py --base-url https://yuxuan6426.github.io/CountyUkiyoe-Play/
python build.py --base-url https://card.yuxuan.wiki/ --output artifacts/wiki
node tools/card.mjs verify
(cd dist && sha256sum --strict --quiet -c release.sha256)
(cd artifacts/wiki && sha256sum --strict --quiet -c release.sha256)
```

1. 另行检出发布分支，审核并复制 `guide/` 下的 index.html、app.js、course.js、entries.js 和 styles.css 到 dist/guide/。任务变化时同步更新 entries.js、源码链接和命令。
2. 把源码根目录中的 agent.json、llms.txt、llms-full.txt 和空的 .nojekyll 放进 dist 根目录。复制 examples/market.json 到 dist/market.json。
3. 运行 `python tools/assemble_pages.py dist`，将示例放入导览、更换应用内的导览链接并重新生成整站清单。此命令只接受一次全新构建。再次用上面的校验命令检查 dist。
4. 通过 HTTP 打开领卡处和导览，验证两种取材范围、玩家和 AI 的 V3 回执、旧链接、同名角色和分享图二维码。二维码只应打开相应平台的角色链接。向发布分支提交审核过的产物，保留历史，再核对已部署版本。
5. Wiki 使用独立的应用版和随附的本地回执指南。不要混用两个站点的站际地址。

## English

The public app lives at the project root. Its English tour is at [guide](https://yuxuan6426.github.io/CountyUkiyoe-Play/guide/?lang=en). Rebuild both applications in empty directories with the pinned gallery above. Verify the two inventories independently. Stage the five reviewed guide files from the existing Pages branch, the three discovery files from main, an empty .nojekyll and the fixture as market.json before running the assembly command. Check the new manifest, consent changes, V1–V3 receipts, links and PNG QR codes. Publish only the reviewed output on gh-pages. Keep wiki output separate.
