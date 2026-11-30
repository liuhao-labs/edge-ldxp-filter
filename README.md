# 链动小铺货源增强筛选 浏览器扩展

这是一个不依赖油猴的本地浏览器扩展，兼容 Microsoft Edge 和 Google Chrome（基于 Manifest V3）。打开链动小铺相关页面后，扩展会自动显示一个悬浮小胶囊；点击胶囊展开筛选面板后，可以通过原站接口拉取数据，并在浏览器本地做筛选、排序和分页展示。

项目地址：[liuhao-labs/edge-ldxp-filter](https://github.com/liuhao-labs/edge-ldxp-filter)

本项目基于 [WowJokerH/edge-ldxp-filter](https://github.com/WowJokerH/edge-ldxp-filter) 的公开 Fork，保留原作者署名和提交历史。当前版本 `1.0.22` 修复搜索结果缺少详情链接时按钮消失的问题，支持新域名 `wzyp.cn`、售价排序与常用默认筛选。

## 视频演示

【链动小铺货源筛选浏览器插件】https://www.bilibili.com/video/BV1kyLb6fEWa/?share_source=copy_web&vd_source=9da43d789b00645889be19bc71b290cc

## 安装

从本仓库的 [Releases](https://github.com/liuhao-labs/edge-ldxp-filter/releases/latest) 下载扩展 ZIP 并解压，也可以点击 `Code → Download ZIP` 下载源码。已经加载本地扩展的用户，更新文件后在扩展管理页点击“重新加载”，再刷新站点页面。

### Microsoft Edge

1. 打开 Edge，访问 `edge://extensions/`。
2. 打开左侧的 `开发人员模式`。
3. 点击 `加载解压缩的扩展`。
4. 选择下载并解压后的插件文件夹：`edge-ldxp-filter`。

### Google Chrome

1. 打开 Chrome，访问 `chrome://extensions/`。
2. 打开右上角的 `开发者模式`。
3. 点击左上角的 `加载已解压的扩展程序`。
4. 选择下载并解压后的插件文件夹：`edge-ldxp-filter`。

### 使用前置条件

登录链动小铺后台，打开 `https://wzyp.cn/` 下的页面（兼容 `www.wzyp.cn` 及旧版 `www.ldxp.cn`、`pay.ldxp.cn`）；识别到站点后会先显示右上角悬浮小胶囊，点击后展开完整面板。开放货源搜索可进入 `https://wzyp.cn/merchant/my_parent/source_square`；指定货源商/非公开货源可进入 `https://wzyp.cn/merchant/my_parent/apply`，在插件里填写货源对接码后读取。

## 使用

- 默认筛选为 `状态：正常`、`库存：仅有库存`、`排序：售价升序`；首次打开和点击 `重置` 都使用这组默认值。
- `售价升序 / 售价降序`：按商品售价 `price` 进行数值排序，未知售价排在末尾；仍可选择成本价、库存、销量排序或原始顺序。
- `数据来源`：`开放货源搜索` 调用 `/merchantApi/MyParent/searchGoodsList`；`指定货源商` 调用 `/merchantApi/MyParent/parentGoodsList`，需要填写货源对接码 / `agent_key`。
- `请求间隔(秒)`：默认每页真实请求间隔 1 秒，最小可调到 0.2 秒；第 1 页立即请求，从第 2 页开始等待。遇到平台限流或风控提示时，建议临时调到 5-10 秒，严重时再调到 10-30 秒。
- `开始拉取`：按设置的页数调用当前数据来源对应接口；第 1 页立即请求，从第 2 页开始按请求间隔等待。
- 识别到 `wzyp.cn`、`www.wzyp.cn`、`pay.ldxp.cn` 或 `www.ldxp.cn` 后会自动显示可拖拽悬浮小胶囊，不会默认展开遮挡页面。
- 店铺域名兼容新旧地址：`https://pay.ldxp.cn/shop/ldxp` 会自动按相同店铺后缀替换为 `https://wzyp.cn/shop/ldxp`。
- `筛选当前数据`：不重新请求接口，只对已经拉取的数据重新筛选。
- `停止拉取`：拉取过程中再次点击按钮会中止请求。
- 关键词、分类关键词和商家名称筛选都不区分大小写。
- 面板标题栏可以拖动，右下角的斜纹手柄可以调整大小，右上角可以最小化成悬浮小图标或关闭；当前界面已压缩筛选区，把更多空间留给下方结果表格。
- 最小化后的悬浮小图标也可以拖拽移动，单击小图标恢复完整面板。
- 扩展图标和最小化悬浮图标使用同一套本地 `assets/icon-*.png` 图标；每页显示可选 `5/10/15/20/25/30`，默认 `10`。
- 未对接商品可以直接点表格里的 `对接` 打开对接配置弹窗；这个流程复用原站接口，确认后调用 `/merchantApi/MyParent/connectGoods`。已对接商品会显示 `查看`，跳转到原站返回的已对接商品链接。
- 作者卡网和感谢小纸条固定在面板底栏，不会被结果表格或窗口缩放挤没。
- 已按真实接口字段精简：商品名 `name/title`、分类 `category.name/category_name`、商家 `user.nickname/nickname/shop_name`、库存 `stock_count`、对接状态 `child`、上架状态 `status`、价格 `price/cost_price`。
- 当前版本会尝试从 `localStorage` 读取 `auth-token` 作为 `Merchant-Token`，所以必须先在原站登录。

## 作者小纸条

觉得好用的话，下次可以来哇咔咔这里补一单小小感谢；挑最便宜的商品也完全 OK，主要是让哇咔咔开心一下。

作者卡网：`https://wzyp.cn/shop/V2YZIFWM`

## 可调整项

如果链动小铺接口字段发生变化，优先修改 `content.js` 里的这些函数：

- `buildRequestBody`
- `normalizeList`
- `getProductTitle`
- `getMerchant`
- `getCostPrice`
- `getConnectedLabel`

## 本地检查

`1.0.22` 的详情入口始终显示：接口返回 `link` 时打开原站详情页；缺少链接但有 `goods_key` 时，按原站 `/item/:goodsKey` 路由打开完整商品页；两者均缺失时，弹窗展示搜索结果中的商品信息和说明，并明确提示链接缺失。不会将已对接商品的 `child.link` 当作货源商品详情地址。商品说明以纯文本展示。详情列保留固定宽度，窄面板中固定在表格右侧。

无需安装依赖，使用 Node.js 运行：

```powershell
node --check content.js
node --test
```

可选浏览器回归测试依赖 Playwright（`npm install --no-save --package-lock=false playwright`）。Windows 使用本机 Edge，其他系统需先运行 `npx playwright install chromium`。安装后 `node --test` 会同时验证缺少链接、有链接、无说明、HTML 安全展示和不同面板宽度；未安装 Playwright 时会明确跳过浏览器测试。

问题反馈：[本仓库 Issues](https://github.com/liuhao-labs/edge-ldxp-filter/issues)。
