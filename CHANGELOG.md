# Changelog

## [2.47.0](https://github.com/statisticsnorway/mimir/compare/v2.46.0...v2.47.0) (2026-12-14)


### Features

* ended statistics from statregAPI [MIM-3295] ([#3940](https://github.com/statisticsnorway/mimir/issues/3940)) ([a2cba85](https://github.com/statisticsnorway/mimir/commit/a2cba851db319133065a1df18e754e9617dc405f))
* Publiseringssarkiv bruker nye statreg-api som kilde [MIM-3285] ([#3937](https://github.com/statisticsnorway/mimir/issues/3937)) ([b3d99bf](https://github.com/statisticsnorway/mimir/commit/b3d99bf98709da65bdaa6d0810a0fd843bf47aea))
* Use kortnavn in publish statistics job for jobblogg [MIM-3228] ([#3921](https://github.com/statisticsnorway/mimir/issues/3921)) ([20942d3](https://github.com/statisticsnorway/mimir/commit/20942d3903e7014959a0d4a4b6ac3c75f4765248))
* Use new statreg as source for shortNameMapping service [MIM-3288] ([#3936](https://github.com/statisticsnorway/mimir/issues/3936)) ([c1764e3](https://github.com/statisticsnorway/mimir/commit/c1764e3a67992a56c5cc847551b8024d09932626))
* Use statreg api as source for subjectStructurStatistic service [MIM-3286] ([#3935](https://github.com/statisticsnorway/mimir/issues/3935)) ([1e2fb07](https://github.com/statisticsnorway/mimir/commit/1e2fb07c4cc7c5caab5acb1c1725f5a2a063e520))
* Use statregApi as source for statbankSubjectTree part [MIM-3287] ([#3938](https://github.com/statisticsnorway/mimir/issues/3938)) ([9aadf34](https://github.com/statisticsnorway/mimir/commit/9aadf34d64bd5994443ffa10c1771ce1cb070c74))


### Bug Fixes

* removal of servertime (kommende publiseringer) ([#3927](https://github.com/statisticsnorway/mimir/issues/3927)) ([2a32431](https://github.com/statisticsnorway/mimir/commit/2a32431d25d641b1d403a45d465460b61514e87a))


### Code Refactoring

* Add comment for encryption key ([a754b12](https://github.com/statisticsnorway/mimir/commit/a754b122d9ab95037aacc3315fa85491aee49ff6))
* Add comment for encryption key [MIM-3296] ([#3939](https://github.com/statisticsnorway/mimir/issues/3939)) ([a754b12](https://github.com/statisticsnorway/mimir/commit/a754b122d9ab95037aacc3315fa85491aee49ff6))
* publicationArchive part adjustments (statregApi as source) [MIM-3285] ([#3961](https://github.com/statisticsnorway/mimir/issues/3961)) ([7a77554](https://github.com/statisticsnorway/mimir/commit/7a7755440a546a1963e1c09c30cf2939331c7673))


### Build System and dependencies

* Bump dawidd6/action-download-artifact from 21 to 28 ([#3916](https://github.com/statisticsnorway/mimir/issues/3916)) ([089da21](https://github.com/statisticsnorway/mimir/commit/089da21110cf50769b1f3e3691055dd0fc5d4292))
* Bump dependencies 30-11-26 ([#3947](https://github.com/statisticsnorway/mimir/issues/3947)) ([9df9448](https://github.com/statisticsnorway/mimir/commit/9df9448452c6ed20491a4dcd6508551187333489))
* Bump docker/login-action from 4.4.0 to 4.8.0 ([#3917](https://github.com/statisticsnorway/mimir/issues/3917)) ([093b71e](https://github.com/statisticsnorway/mimir/commit/093b71e51db6011c7c2ac50a4563974084bc819f))
* Bump googleapis/release-please-action from 5.0.0 to 5.0.2 ([#3966](https://github.com/statisticsnorway/mimir/issues/3966)) ([0f40d8e](https://github.com/statisticsnorway/mimir/commit/0f40d8e8c1390dd78b49e02979e59e09a4846a28))
* Bump nais/deploy/actions/deploy ([3af8b07](https://github.com/statisticsnorway/mimir/commit/3af8b0716dba3e2c6b7fb49cf8dbdf3bc2d8ff6b))
* Bump nais/deploy/actions/deploy ([b0bee3b](https://github.com/statisticsnorway/mimir/commit/b0bee3b32bfb21e6e76c3667c5d648ce3db7b2c0))
* Bump nais/deploy/actions/deploy ([05e591d](https://github.com/statisticsnorway/mimir/commit/05e591d176feab9c6dc8f89be07b7fbd8bbed6ae))
* Bump nais/deploy/actions/deploy from 1de80da70ad26556ecdc5964a8b7ec3bbed98120 to 6fe576e10c7a325643bad96566bd6cb180a2f782 ([#3932](https://github.com/statisticsnorway/mimir/issues/3932)) ([05e591d](https://github.com/statisticsnorway/mimir/commit/05e591d176feab9c6dc8f89be07b7fbd8bbed6ae))
* Bump nais/deploy/actions/deploy from 366155d39100be89109902c3c86e9559320240c0 to 92b98b553310e3c9b581006f6c5fa969efd3d3e0 ([#3964](https://github.com/statisticsnorway/mimir/issues/3964)) ([3af8b07](https://github.com/statisticsnorway/mimir/commit/3af8b0716dba3e2c6b7fb49cf8dbdf3bc2d8ff6b))
* Bump nais/deploy/actions/deploy from 6fe576e10c7a325643bad96566bd6cb180a2f782 to 366155d39100be89109902c3c86e9559320240c0 ([#3950](https://github.com/statisticsnorway/mimir/issues/3950)) ([b0bee3b](https://github.com/statisticsnorway/mimir/commit/b0bee3b32bfb21e6e76c3667c5d648ce3db7b2c0))
* Bump pnpm/setup from 2.0.2 to 3.2.0 ([#3928](https://github.com/statisticsnorway/mimir/issues/3928)) ([11dfe11](https://github.com/statisticsnorway/mimir/commit/11dfe11097ee5ddd4865b2960b30665719fbc15c))
* Bump shell-quote from 1.10.0 to 1.12.0 ([#3943](https://github.com/statisticsnorway/mimir/issues/3943)) ([636c6fc](https://github.com/statisticsnorway/mimir/commit/636c6fc9d0efd92f8b35b68ce43968e0c55d086c))
* Bump slackapi/slack-github-action from 3.0.3 to 4.1.0 ([#3941](https://github.com/statisticsnorway/mimir/issues/3941)) ([656f8f6](https://github.com/statisticsnorway/mimir/commit/656f8f612f885257518b808e90ae7fda01bc0c7c))
* Bump the dependencies-minor-updates group across 1 directory with 10 updates ([#3953](https://github.com/statisticsnorway/mimir/issues/3953)) ([0f69c0b](https://github.com/statisticsnorway/mimir/commit/0f69c0b6ae6ef2db045b9f81c543ea7dabbd13e9))
* Bump the dependencies-patch-updates group across 1 directory with 8 updates ([#3942](https://github.com/statisticsnorway/mimir/issues/3942)) ([49bb854](https://github.com/statisticsnorway/mimir/commit/49bb8545f445e1477ce721f81816721d49348e8a))
* Bump the dependencies-patch-updates group with 4 updates ([#3952](https://github.com/statisticsnorway/mimir/issues/3952)) ([09ecea5](https://github.com/statisticsnorway/mimir/commit/09ecea5bde4e64c5c9b21ab7c0e959959046008c))
* Upgrade Cross-spawn, Remove unused package ([#3949](https://github.com/statisticsnorway/mimir/issues/3949)) ([23011df](https://github.com/statisticsnorway/mimir/commit/23011df98292847f10dd9d5d2b80a6bdafba09f2))

## [2.46.0](https://github.com/statisticsnorway/mimir/compare/v2.45.0...v2.46.0) (2026-11-09)


### Features

* Add toggable Dashboard alert [MIM-3258] ([#3922](https://github.com/statisticsnorway/mimir/issues/3922)) ([28062ca](https://github.com/statisticsnorway/mimir/commit/28062ca3506ebb83562a63cebaad83cccd8d9eea))
* Mim 3227 dashboard uses statreg upcoming pub [MIM-3227] ([#3909](https://github.com/statisticsnorway/mimir/issues/3909)) ([09f74e2](https://github.com/statisticsnorway/mimir/commit/09f74e269b975483d6c1e8d24cf8fe0c866a91ae))


### Bug Fixes

* Disable refresh statreg task ([748eab7](https://github.com/statisticsnorway/mimir/commit/748eab7d8143db909657bf161b6d9043b3991441))
* Disable refresh statreg task [MIM-3226] ([#3913](https://github.com/statisticsnorway/mimir/issues/3913)) ([748eab7](https://github.com/statisticsnorway/mimir/commit/748eab7d8143db909657bf161b6d9043b3991441))
* Fix color typo for dashboard alert ([#3923](https://github.com/statisticsnorway/mimir/issues/3923)) ([558609a](https://github.com/statisticsnorway/mimir/commit/558609a39b3aaaf36cfc9121e1db5ed8f8e12321))
* Hide statistic search list ([1f9c174](https://github.com/statisticsnorway/mimir/commit/1f9c1748c7f3d558576b6dc7203a0a4f8f075ec0))
* Hide statistic search list [MIM-3224] ([#3914](https://github.com/statisticsnorway/mimir/issues/3914)) ([1f9c174](https://github.com/statisticsnorway/mimir/commit/1f9c1748c7f3d558576b6dc7203a0a4f8f075ec0))
* Hide statreg refresh options for new statreg [MIM-3224][MIM-3225] ([#3910](https://github.com/statisticsnorway/mimir/issues/3910)) ([accecdb](https://github.com/statisticsnorway/mimir/commit/accecdb1d14d07c3caac1544b283ac44b7f114ac))
* Remove serverOffset for getReleaseDatesFromStatregAPI ([5f108ac](https://github.com/statisticsnorway/mimir/commit/5f108aca8b8043ff2f082969eeb41d3f68430be4))
* Remove serverOffset for getReleaseDatesFromStatregAPI [MIM-3255] ([#3915](https://github.com/statisticsnorway/mimir/issues/3915)) ([5f108ac](https://github.com/statisticsnorway/mimir/commit/5f108aca8b8043ff2f082969eeb41d3f68430be4))
* Remove serverOffset for publish job for new statreg [MIM-3255] ([#3912](https://github.com/statisticsnorway/mimir/issues/3912)) ([a3f1164](https://github.com/statisticsnorway/mimir/commit/a3f1164c84be313f49c306a121fea2017574178e))

## [2.45.0](https://github.com/statisticsnorway/mimir/compare/v2.44.0...v2.45.0) (2026-10-30)


### Features

* Add Custom Selector for Statistics Listing from Statreg API ([#3860](https://github.com/statisticsnorway/mimir/issues/3860)) ([58f84ad](https://github.com/statisticsnorway/mimir/commit/58f84ad2b95254b73e805adb8031f6de4e9d4451))
* Add feature toggle for new Statreg [MIM-3040] ([#3848](https://github.com/statisticsnorway/mimir/issues/3848)) ([2d191ee](https://github.com/statisticsnorway/mimir/commit/2d191ee609fa9a2a0e964606f1b9ed00e59015fd))
* Add fetch statistic by shortname from api ([b9abaf6](https://github.com/statisticsnorway/mimir/commit/b9abaf67bcf0e5fbe2d160afd0f1a70b785741ae))
* Add fetch statistic by shortname from api [MIM-3078] ([#3868](https://github.com/statisticsnorway/mimir/issues/3868)) ([b9abaf6](https://github.com/statisticsnorway/mimir/commit/b9abaf67bcf0e5fbe2d160afd0f1a70b785741ae))
* Add statisticHeader and statisticContact to part cache [MIM-3077] ([#3885](https://github.com/statisticsnorway/mimir/issues/3885)) ([d570693](https://github.com/statisticsnorway/mimir/commit/d5706938973a8472710e185c82f2e0a00410d493))
* Add statreg API as source for rss news ([#3847](https://github.com/statisticsnorway/mimir/issues/3847)) ([dbb5f15](https://github.com/statisticsnorway/mimir/commit/dbb5f159311639ab16c89ebee9d7f94e3c00e0d7))
* Fetch previous and next release dates from statreg API [MIM-3151] ([#3871](https://github.com/statisticsnorway/mimir/issues/3871)) ([606c96d](https://github.com/statisticsnorway/mimir/commit/606c96de849aa325dfcd879d4758e5676ae610f4))
* Kommende publiseringer bruker statreg-api data ([#3852](https://github.com/statisticsnorway/mimir/issues/3852)) ([a345b67](https://github.com/statisticsnorway/mimir/commit/a345b6706a0b7af1eddc330fd83cf0aeb037d504))
* rssStatkal from Statreg API [MIM-3041] ([#3867](https://github.com/statisticsnorway/mimir/issues/3867)) ([5facb03](https://github.com/statisticsnorway/mimir/commit/5facb03ddbdb5f2e6bf49418bdbe018eb0bbc1ff))
* Statreg api som kilde for ny stat på forsiden [MIM-3127] ([#3869](https://github.com/statisticsnorway/mimir/issues/3869)) ([5723d48](https://github.com/statisticsnorway/mimir/commit/5723d4845128fdd0629624ea8bae234ad4426723))
* Use contacts from statreg-api  [MIM-3152] ([#3873](https://github.com/statisticsnorway/mimir/issues/3873)) ([0bed161](https://github.com/statisticsnorway/mimir/commit/0bed161a20cd813f9cb94519bb2f988fd1924368))


### Bug Fixes

* Clear part cache publish dataset [MIM-3209] ([#3891](https://github.com/statisticsnorway/mimir/issues/3891)) ([3bd6bfa](https://github.com/statisticsnorway/mimir/commit/3bd6bfa2b1e5cb8e7318eaa28dfe0868435adb41))
* Create temporary migrate task for Statistics content type for shortname [MIM-3075] ([#3861](https://github.com/statisticsnorway/mimir/issues/3861)) ([0748198](https://github.com/statisticsnorway/mimir/commit/07481980ae7b039367e8a97cdc986b7f58cc9cc0))
* Fix language for statkal service and add fallback ([feb2e1e](https://github.com/statisticsnorway/mimir/commit/feb2e1e3dccbd994911d93df2bbbaea38b05dc7e))
* Fix language for statkal service and add fallback [MIM-3167] ([#3896](https://github.com/statisticsnorway/mimir/issues/3896)) ([feb2e1e](https://github.com/statisticsnorway/mimir/commit/feb2e1e3dccbd994911d93df2bbbaea38b05dc7e))
* phone link for article contacts [MIM-3034] ([#3839](https://github.com/statisticsnorway/mimir/issues/3839)) ([8cb4c4f](https://github.com/statisticsnorway/mimir/commit/8cb4c4ff90e2e0e370012f7583a18af7937ad849))
* Remove revision text for upcoming releases ([63956de](https://github.com/statisticsnorway/mimir/commit/63956de266cc61fc4cf0997f0aff18ac25f0bf81))
* Remove revision text for upcoming releases [MIM-3140] ([#3859](https://github.com/statisticsnorway/mimir/issues/3859)) ([63956de](https://github.com/statisticsnorway/mimir/commit/63956de266cc61fc4cf0997f0aff18ac25f0bf81))
* Sort by descending publish_time for rssNews ([#3897](https://github.com/statisticsnorway/mimir/issues/3897)) ([94e723f](https://github.com/statisticsnorway/mimir/commit/94e723f5c49bf26bd2f3bee143b19796dfab05b4))
* Update survey text and link for Popup component ([060db6c](https://github.com/statisticsnorway/mimir/commit/060db6c22d00d1129526e4de645b96a26a2706bc))
* Update survey text and link for Popup component [MIM-3236] ([#3899](https://github.com/statisticsnorway/mimir/issues/3899)) ([060db6c](https://github.com/statisticsnorway/mimir/commit/060db6c22d00d1129526e4de645b96a26a2706bc))
* Use shortname for publishDataset task ([a6e031d](https://github.com/statisticsnorway/mimir/commit/a6e031d2c9d9b6f750a7cdf3ec72a70dbe293e9c))
* Use shortname for publishStatisticsDataset task [MIM-3192] ([#3890](https://github.com/statisticsnorway/mimir/issues/3890)) ([a6e031d](https://github.com/statisticsnorway/mimir/commit/a6e031d2c9d9b6f750a7cdf3ec72a70dbe293e9c))
* Use statistics shortname instead of id for rssNews and rssStatkal ([#3872](https://github.com/statisticsnorway/mimir/issues/3872)) ([3ffd0ee](https://github.com/statisticsnorway/mimir/commit/3ffd0ee35b5f0bc6b961074bdf1b7e6b5c6079e5))


### Code Refactoring

* Import and apply types to data coming from Statistikkregisteret [MIM-3113] ([#3851](https://github.com/statisticsnorway/mimir/issues/3851)) ([471d139](https://github.com/statisticsnorway/mimir/commit/471d139fa3d49b75c9a04b2c5a8b65ec4acd33b0))
* Remove cache for statreg fetch functions ([#3870](https://github.com/statisticsnorway/mimir/issues/3870)) ([b4c91af](https://github.com/statisticsnorway/mimir/commit/b4c91af44d70ebfc19d98b9c26a43b089d4b7077))


### Tests

* Mim 3169 tester for rss feed [MIM-3169] ([#3898](https://github.com/statisticsnorway/mimir/issues/3898)) ([9555067](https://github.com/statisticsnorway/mimir/commit/9555067bea922599a861d5bfdd5ed7af5d7218a7))


### Build System and dependencies

* brace expansion override ([#3841](https://github.com/statisticsnorway/mimir/issues/3841)) ([afadcd6](https://github.com/statisticsnorway/mimir/commit/afadcd6e5411dcdb06322f8ae76bcd5718e64575))
* Bump @enonic/mock-xp from 2.0.0-beta.2 to 2.0.0 ([#3795](https://github.com/statisticsnorway/mimir/issues/3795)) ([5cd71ef](https://github.com/statisticsnorway/mimir/commit/5cd71ef7f6d02f9fd371df038365ba721b4641db))
* Bump brace-expansion through override ([#3825](https://github.com/statisticsnorway/mimir/issues/3825)) ([f1aae7d](https://github.com/statisticsnorway/mimir/commit/f1aae7de6b29a11a518b80c51cfa1e26aea84e25))
* Bump brace-expression and immutable ([#3824](https://github.com/statisticsnorway/mimir/issues/3824)) ([a9995dc](https://github.com/statisticsnorway/mimir/commit/a9995dc80cb89474565fa8b10ce5ab22ce115d0b))
* Bump docker/build-push-action from 7.2.0 to 7.3.0 ([#3780](https://github.com/statisticsnorway/mimir/issues/3780)) ([9b730a2](https://github.com/statisticsnorway/mimir/commit/9b730a21e81fdba06230c555e9c7e07b4a900c66))
* Bump docker/login-action from 4.2.0 to 4.4.0 ([#3784](https://github.com/statisticsnorway/mimir/issues/3784)) ([c70fca4](https://github.com/statisticsnorway/mimir/commit/c70fca468bfa9b1d8ecead7abf97e4e860518a07))
* Bump docker/metadata-action from 6.1.0 to 6.2.0 ([#3781](https://github.com/statisticsnorway/mimir/issues/3781)) ([715ca3b](https://github.com/statisticsnorway/mimir/commit/715ca3b88fdc8a789ba96fde3de7ce77adbfbdf0))
* Bump docker/setup-buildx-action from 4.1.0 to 4.2.0 ([#3783](https://github.com/statisticsnorway/mimir/issues/3783)) ([dbb8942](https://github.com/statisticsnorway/mimir/commit/dbb8942b1428d1db468009858fffe778cf84919b))
* Bump engine.io from 6.6.4 to 6.6.9 ([#3815](https://github.com/statisticsnorway/mimir/issues/3815)) ([6aeee73](https://github.com/statisticsnorway/mimir/commit/6aeee73e77946e4dd1e3ed7736f08a98641cb5ab))
* Bump fast-uri ([#3827](https://github.com/statisticsnorway/mimir/issues/3827)) ([4f80720](https://github.com/statisticsnorway/mimir/commit/4f80720596fee63ae13af1f5bd55ecfce4245f7e))
* Bump fast-uri from 3.1.2 to 3.1.4 ([#3809](https://github.com/statisticsnorway/mimir/issues/3809)) ([4a7be1f](https://github.com/statisticsnorway/mimir/commit/4a7be1f5aba8016fd2f963de4028ccbfbb8157d0))
* Bump nais/deploy/actions/deploy ([591ca0c](https://github.com/statisticsnorway/mimir/commit/591ca0cadb4a3d1ef4c9186b632f3beebcdc1228))
* Bump nais/deploy/actions/deploy from 2d18f050f07b6a007864c6a57070ed915d571beb to 1de80da70ad26556ecdc5964a8b7ec3bbed98120 ([#3855](https://github.com/statisticsnorway/mimir/issues/3855)) ([591ca0c](https://github.com/statisticsnorway/mimir/commit/591ca0cadb4a3d1ef4c9186b632f3beebcdc1228))
* Bump shell-quote from 1.8.4 to 1.10.0 ([#3810](https://github.com/statisticsnorway/mimir/issues/3810)) ([0f3fd67](https://github.com/statisticsnorway/mimir/commit/0f3fd678bd7f8b67acfec0971c709621118690bc))
* Bump socket.io-parser from 4.2.4 to 4.2.7 ([#3826](https://github.com/statisticsnorway/mimir/issues/3826)) ([5c3977e](https://github.com/statisticsnorway/mimir/commit/5c3977e5085fdfc9d5cbd7a54d4519df6cdc46d4))
* Bump svgo from 4.0.1 to 4.0.2 ([#3808](https://github.com/statisticsnorway/mimir/issues/3808)) ([22dafe5](https://github.com/statisticsnorway/mimir/commit/22dafe53fa37fc7c6d5cd880fd23b9cf9fcfe775))
* Bump the dependencies-minor-updates group across 1 directory with 3 updates ([#3790](https://github.com/statisticsnorway/mimir/issues/3790)) ([33a7a59](https://github.com/statisticsnorway/mimir/commit/33a7a59341854fadbed7646e56390e3cbeda8b63))
* Bump the dependencies-patch-updates group across 1 directory with 8 updates ([#3814](https://github.com/statisticsnorway/mimir/issues/3814)) ([a7dc9b3](https://github.com/statisticsnorway/mimir/commit/a7dc9b34df096a3231e1b38415ae752c473da021))
* Bump the dependencies-patch-updates group with 4 updates ([#3820](https://github.com/statisticsnorway/mimir/issues/3820)) ([137a291](https://github.com/statisticsnorway/mimir/commit/137a291aaf661608711974bd84a0c83257d6189c))
* Bump the dependencies-patch-updates group with 6 updates ([#3789](https://github.com/statisticsnorway/mimir/issues/3789)) ([2952f6b](https://github.com/statisticsnorway/mimir/commit/2952f6b97985ff93fc3ef15b4d07da8869f0def9))
* Bump ws, engine.io-client and socket.io-adapter ([#3816](https://github.com/statisticsnorway/mimir/issues/3816)) ([b4c869e](https://github.com/statisticsnorway/mimir/commit/b4c869e0d011d20f362e0f3d12343781d9d75b0f))
* fix babel vulnerability ([#3802](https://github.com/statisticsnorway/mimir/issues/3802)) ([6979566](https://github.com/statisticsnorway/mimir/commit/69795669099932a29eef9e6ead93ca10a2991028))
* Migrate to pnpm ([#3858](https://github.com/statisticsnorway/mimir/issues/3858)) ([8ae94a2](https://github.com/statisticsnorway/mimir/commit/8ae94a2300e12f29ccb9ff8c29f2e85d2d577ee3))
* override Fast-uri because of CVE-2026-75931 ([#3850](https://github.com/statisticsnorway/mimir/issues/3850)) ([9a3d535](https://github.com/statisticsnorway/mimir/commit/9a3d535a0fe5e6010f5ce0cebdfff9c6d963eb20))
* Override Nanoid version, fixes security issue [MIM-2991] ([#3833](https://github.com/statisticsnorway/mimir/issues/3833)) ([64efbf3](https://github.com/statisticsnorway/mimir/commit/64efbf317e3b436f03a58c401c0e3d7a37dabe50))
* set excact version numbers in package.json ([9d278d7](https://github.com/statisticsnorway/mimir/commit/9d278d727cc3a050681599dba166c83305951b68))
* set excact version numbers in package.json [MIM-2983] ([#3828](https://github.com/statisticsnorway/mimir/issues/3828)) ([9d278d7](https://github.com/statisticsnorway/mimir/commit/9d278d727cc3a050681599dba166c83305951b68))
* upgrade adm-zip ([#3838](https://github.com/statisticsnorway/mimir/issues/3838)) ([b547ff5](https://github.com/statisticsnorway/mimir/commit/b547ff559ce862c63d86c1c7425c381da5b6bd86))
* Upgrade packages, respecting cooldown ([#3866](https://github.com/statisticsnorway/mimir/issues/3866)) ([b7ee02d](https://github.com/statisticsnorway/mimir/commit/b7ee02d2eca884a31ddc51c7e611f5c069b41205))

## [2.44.0](https://github.com/statisticsnorway/mimir/compare/v2.43.2...v2.44.0) (2026-07-02)


### Features

* Highcharts with PxApi as source (k-kommuner) [MIM-2529] ([#3739](https://github.com/statisticsnorway/mimir/issues/3739)) ([427659a](https://github.com/statisticsnorway/mimir/commit/427659a0829459b998903bacbac93a485f0eb47b))
* PXapi v2 [MIM-2472] ([#3688](https://github.com/statisticsnorway/mimir/issues/3688)) ([c8ca9c1](https://github.com/statisticsnorway/mimir/commit/c8ca9c1ff60fd8e8fbb681535c3f363e605e00dc))
* Test new solr in Nais [MIM-2755] ([#3740](https://github.com/statisticsnorway/mimir/issues/3740)) ([93c80cc](https://github.com/statisticsnorway/mimir/commit/93c80cc2576593285b0dfeb337adc040b06e3242))


### Bug Fixes

* Add help-text to xAxis and yAxis label for PxApi v2 as datasource ([e133230](https://github.com/statisticsnorway/mimir/commit/e13323097df3ef7322b635dff394e8dece1d4428))
* Add help-text to xAxis and yAxis label for PxApi v2 as datasource [MIM-2472] ([#3776](https://github.com/statisticsnorway/mimir/issues/3776)) ([e133230](https://github.com/statisticsnorway/mimir/commit/e13323097df3ef7322b635dff394e8dece1d4428))
* Bugfix for key figures with k-kommuner ([e842ae9](https://github.com/statisticsnorway/mimir/commit/e842ae9089a8b97179f965e4b9093585d85eee34))
* Bugfix for key figures with k-kommuner [MIM-2843] ([#3768](https://github.com/statisticsnorway/mimir/issues/3768)) ([e842ae9](https://github.com/statisticsnorway/mimir/commit/e842ae9089a8b97179f965e4b9093585d85eee34))
* Bugfix for simpleStatbank with pxapi v2 as data source [MIM-2839] ([#3767](https://github.com/statisticsnorway/mimir/issues/3767)) ([32915e8](https://github.com/statisticsnorway/mimir/commit/32915e80a3f7f36ec37d72d3664b1e4d10ef0984))
* feature toggle and URL for experimental search ([#3756](https://github.com/statisticsnorway/mimir/issues/3756)) ([61b3db1](https://github.com/statisticsnorway/mimir/commit/61b3db168968bed9105ce56c6a7387a195ef059b))
* Fetch language from page for keyFigureText macro [MIM-2812] ([#3748](https://github.com/statisticsnorway/mimir/issues/3748)) ([ad538b6](https://github.com/statisticsnorway/mimir/commit/ad538b63459bf060653403cd5bb10cf0cc1aebba))
* Fix Highcharts statbank data source types [MIM-2529] ([#3747](https://github.com/statisticsnorway/mimir/issues/3747)) ([8d6da9b](https://github.com/statisticsnorway/mimir/commit/8d6da9b158aeddffd73f61f39ef2a3ee1ffc4b54))
* Update cookie banner text ([#3766](https://github.com/statisticsnorway/mimir/issues/3766)) ([80b8ec5](https://github.com/statisticsnorway/mimir/commit/80b8ec5861ab401e1f5c33133b59c1a9ad4652b5))


### Tests

* added unit tests for highcharts with statbank api as source [MIM-2747] ([#3757](https://github.com/statisticsnorway/mimir/issues/3757)) ([984abb6](https://github.com/statisticsnorway/mimir/commit/984abb6e61e424ca0cd0a6fb06a6c29b1f697f85))
* adding unit tests for simpleStatbank dataset [MIM-2839] ([#3769](https://github.com/statisticsnorway/mimir/issues/3769)) ([eacd442](https://github.com/statisticsnorway/mimir/commit/eacd4425d1d029a77463da392e75bb37f8411ecf))


### Build System and dependencies

* Bump actions/checkout from 6.0.3 to 7.0.0 ([#3774](https://github.com/statisticsnorway/mimir/issues/3774)) ([e1957ca](https://github.com/statisticsnorway/mimir/commit/e1957ca5811239e01b9ffbaa160ec51f4ad2d652))
* Bump axios from 1.16.1 to 1.17.0 in the dependencies-minor-updates group ([#3750](https://github.com/statisticsnorway/mimir/issues/3750)) ([c12aad1](https://github.com/statisticsnorway/mimir/commit/c12aad1122024e3ae6db928752fc32905f2c45c1))
* Bump axios in the dependencies-minor-updates group ([c12aad1](https://github.com/statisticsnorway/mimir/commit/c12aad1122024e3ae6db928752fc32905f2c45c1))
* Bump cssnano from 7.1.3 to 8.0.1 ([#3724](https://github.com/statisticsnorway/mimir/issues/3724)) ([0098bfe](https://github.com/statisticsnorway/mimir/commit/0098bfe5f3eb818e8fa08ddfc9e08359aa128928))
* Bump docker/build-push-action from 6 to 7 ([#3653](https://github.com/statisticsnorway/mimir/issues/3653)) ([d95c7b0](https://github.com/statisticsnorway/mimir/commit/d95c7b0d0ec2d253937a57447fd536afb94f0cd7))
* Bump eslint-plugin-jsdoc from 62.9.0 to 63.0.2 ([#3753](https://github.com/statisticsnorway/mimir/issues/3753)) ([eeebeb4](https://github.com/statisticsnorway/mimir/commit/eeebeb43c05751ad6a56b58637447594614198a3))
* Bump form-data from 4.0.5 to 4.0.6 ([#3758](https://github.com/statisticsnorway/mimir/issues/3758)) ([86b4ee3](https://github.com/statisticsnorway/mimir/commit/86b4ee3c3ef9c8834d7d70b09b35012c7be19ecc))
* Bump googleapis/release-please-action from 4.4.1 to 5.0.0 ([#3773](https://github.com/statisticsnorway/mimir/issues/3773)) ([9ceef81](https://github.com/statisticsnorway/mimir/commit/9ceef81c8f68f7fc3fd41fe1630d177dffcb43dd))
* Bump highcharts from 12.4.0 to 13.0.0 ([#3764](https://github.com/statisticsnorway/mimir/issues/3764)) ([59478cc](https://github.com/statisticsnorway/mimir/commit/59478ccaff1f800334c606eb40ee9028b51f517e))
* Bump jquery from 3.7.1 to 4.0.0 ([#3612](https://github.com/statisticsnorway/mimir/issues/3612)) ([7fcb7d8](https://github.com/statisticsnorway/mimir/commit/7fcb7d8139c0bc32a397540b3d162f04e9c073a4))
* Bump nais/deploy/actions/deploy ([557963b](https://github.com/statisticsnorway/mimir/commit/557963bb8f90eed60a87c15d37764d5c325e191a))
* Bump nais/deploy/actions/deploy from 5fdd91aaf69bb0d6dd5e5118cdacb639f487b93b to 2d18f050f07b6a007864c6a57070ed915d571beb ([#3770](https://github.com/statisticsnorway/mimir/issues/3770)) ([557963b](https://github.com/statisticsnorway/mimir/commit/557963bb8f90eed60a87c15d37764d5c325e191a))
* Bump org.json:json from 20251224 to 20260522 ([#3722](https://github.com/statisticsnorway/mimir/issues/3722)) ([aafc9d8](https://github.com/statisticsnorway/mimir/commit/aafc9d8a740439dfd0eb89729840226a6590f978))
* Bump react-helmet-async from 2.0.5 to 3.0.0 ([#3671](https://github.com/statisticsnorway/mimir/issues/3671)) ([3214635](https://github.com/statisticsnorway/mimir/commit/3214635fdd3a0631c9ff50f86ae33acd28ce6911))
* Bump react-is from 19.2.6 to 19.2.7 in the dependencies-patch-updates group ([#3749](https://github.com/statisticsnorway/mimir/issues/3749)) ([e160a21](https://github.com/statisticsnorway/mimir/commit/e160a21067e32e6fec0edcf65abe56f1c545fa80))
* Bump react-is in the dependencies-patch-updates group ([e160a21](https://github.com/statisticsnorway/mimir/commit/e160a21067e32e6fec0edcf65abe56f1c545fa80))
* Bump schema-dts from 1.1.5 to 2.0.0 ([#3735](https://github.com/statisticsnorway/mimir/issues/3735)) ([e6a4ea7](https://github.com/statisticsnorway/mimir/commit/e6a4ea76871dbb9a2168ceb4033230a6b3626c20))
* Bump shell-quote from 1.8.3 to 1.8.4 ([#3746](https://github.com/statisticsnorway/mimir/issues/3746)) ([d4c6bc5](https://github.com/statisticsnorway/mimir/commit/d4c6bc5ad7fc99b7d3f0bc22cba338f4f60deb02))
* Bump the dependencies-minor-updates group across 1 directory with 2 updates ([#3762](https://github.com/statisticsnorway/mimir/issues/3762)) ([bc33309](https://github.com/statisticsnorway/mimir/commit/bc33309a6c499d1563934951da6f9f725bf1b5e6))
* Bump the dependencies-minor-updates group across 1 directory with 8 updates ([#3743](https://github.com/statisticsnorway/mimir/issues/3743)) ([ce8bf62](https://github.com/statisticsnorway/mimir/commit/ce8bf6208d64a4e6c4d4abab8e542c86634c7e0e))
* Bump the dependencies-patch-updates group across 1 directory with 3 updates ([#3775](https://github.com/statisticsnorway/mimir/issues/3775)) ([0b729a3](https://github.com/statisticsnorway/mimir/commit/0b729a3716b5cb9daecabe50bb72ec1e99c5e38f))
* Bump the dependencies-patch-updates group across 1 directory with 6 updates ([#3742](https://github.com/statisticsnorway/mimir/issues/3742)) ([c6c4689](https://github.com/statisticsnorway/mimir/commit/c6c46891a3540fe98e615ffe26ced8164f7813ff))
* Pin all GH actions refsand replace some actions [MIM-2773] ([#3765](https://github.com/statisticsnorway/mimir/issues/3765)) ([547b584](https://github.com/statisticsnorway/mimir/commit/547b5840b90fbbdc1b57ce3e6345798f4a8c21ce))

## [2.43.2](https://github.com/statisticsnorway/mimir/compare/v2.43.1...v2.43.2) (2026-06-02)


### Build System and dependencies

* Bump @reduxjs/toolkit from 2.11.2 to 2.12.0 in the dependencies-minor-updates group ([#3723](https://github.com/statisticsnorway/mimir/issues/3723)) ([91e8ae2](https://github.com/statisticsnorway/mimir/commit/91e8ae247cac8f958299e0be4b6a00145fa4158d))
* Bump @reduxjs/toolkit in the dependencies-minor-updates group ([91e8ae2](https://github.com/statisticsnorway/mimir/commit/91e8ae247cac8f958299e0be4b6a00145fa4158d))
* Bump @xmldom/xmldom and speech-rule-engine ([#3701](https://github.com/statisticsnorway/mimir/issues/3701)) ([768b05e](https://github.com/statisticsnorway/mimir/commit/768b05e38edd9100c40dce767a933e21c6360a3c))
* Bump commons-codec:commons-codec from 1.21.0 to 1.22.0 ([#3704](https://github.com/statisticsnorway/mimir/issues/3704)) ([f3c2b85](https://github.com/statisticsnorway/mimir/commit/f3c2b85dd3c90aaa7eaed1616c97c312418b8cf2))
* Bump dawidd6/action-download-artifact from 19 to 21 ([#3707](https://github.com/statisticsnorway/mimir/issues/3707)) ([41c3dee](https://github.com/statisticsnorway/mimir/commit/41c3dee6291e7ccf9f66b4fa6ec5e4f100456ff2))
* Bump fast-uri from 3.0.6 to 3.1.2 ([#3712](https://github.com/statisticsnorway/mimir/issues/3712)) ([0eab548](https://github.com/statisticsnorway/mimir/commit/0eab5486db1350f8f4b9a6b577b795b2685b147a))
* Bump fast-xml-builder from 1.1.4 to 1.2.0 ([#3711](https://github.com/statisticsnorway/mimir/issues/3711)) ([d101eb9](https://github.com/statisticsnorway/mimir/commit/d101eb96ca1f64c8ca0e96902b3a87722ffc2413))
* Bump fast-xml-parser from 5.5.7 to 5.8.0 ([#3702](https://github.com/statisticsnorway/mimir/issues/3702)) ([e409edd](https://github.com/statisticsnorway/mimir/commit/e409edd8a9e0c5d09baff2a43b08e9f08a5973ac))
* Bump follow-redirects from 1.15.11 to 1.16.0 ([#3698](https://github.com/statisticsnorway/mimir/issues/3698)) ([56cfb82](https://github.com/statisticsnorway/mimir/commit/56cfb82b793eebf6cfd4566cb4633c62f2e0050b))
* Bump no.item:lib-xp-time from 1.5.0 to 1.6.1 ([#3684](https://github.com/statisticsnorway/mimir/issues/3684)) ([4913392](https://github.com/statisticsnorway/mimir/commit/4913392b374927f9caad07de2f231af81dd334b2))
* Bump node-forge from 1.3.3 to 1.4.0 ([#3682](https://github.com/statisticsnorway/mimir/issues/3682)) ([1562bbc](https://github.com/statisticsnorway/mimir/commit/1562bbce317e5d0ca3f67dd18c3c45a6f14b254e))
* Bump the dependencies-minor-updates group across 1 directory with 11 updates ([#3721](https://github.com/statisticsnorway/mimir/issues/3721)) ([c42c9fc](https://github.com/statisticsnorway/mimir/commit/c42c9fc9d3924d12bb3ce60cd9666a17b0318bdd))
* Bump the dependencies-patch-updates group across 1 directory with 6 updates ([#3720](https://github.com/statisticsnorway/mimir/issues/3720)) ([58a1a9d](https://github.com/statisticsnorway/mimir/commit/58a1a9dcbcc391a6ef69430e8d3e6a2c9e26fa79))
* update enonic mock ([9751d3d](https://github.com/statisticsnorway/mimir/commit/9751d3d19e6ed347b141a97d72144fbc1e45cddc))
* update enonic mock lib ([#3731](https://github.com/statisticsnorway/mimir/issues/3731)) ([9751d3d](https://github.com/statisticsnorway/mimir/commit/9751d3d19e6ed347b141a97d72144fbc1e45cddc))

## [2.43.1](https://github.com/statisticsnorway/mimir/compare/v2.43.0...v2.43.1) (2026-05-12)


### Bug Fixes

* Add function for deleting joblogs for jobs, and ensure it runs daily.  [MIM-2669] ([#3709](https://github.com/statisticsnorway/mimir/issues/3709)) ([b51b2cf](https://github.com/statisticsnorway/mimir/commit/b51b2cf7ccd11df91593905415b145212862128a))
* Fix pubDate format for rss statkal service [MIM-2603] ([#3685](https://github.com/statisticsnorway/mimir/issues/3685)) ([570f959](https://github.com/statisticsnorway/mimir/commit/570f9596f965599dd0937728742879e2a6b74afb))


### Build System and dependencies

* Bump axios from 1.13.2 to 1.15.0 ([#3692](https://github.com/statisticsnorway/mimir/issues/3692)) ([fab7792](https://github.com/statisticsnorway/mimir/commit/fab77920f7489ba806125208c844f853c41556ec))
* Bump dawidd6/action-download-artifact from 18 to 19 ([#3666](https://github.com/statisticsnorway/mimir/issues/3666)) ([260f0d0](https://github.com/statisticsnorway/mimir/commit/260f0d0d80c8698dd01c83b4709037df318f7def))
* Bump docker/login-action from 3 to 4 ([#3654](https://github.com/statisticsnorway/mimir/issues/3654)) ([8740af7](https://github.com/statisticsnorway/mimir/commit/8740af7f842c76372f8e5a811532a60fdd70da2c))
* Bump docker/metadata-action from 5 to 6 ([#3652](https://github.com/statisticsnorway/mimir/issues/3652)) ([028bc23](https://github.com/statisticsnorway/mimir/commit/028bc23b74ada96ef6191e2eecfa4d0b1045bf05))
* Bump docker/setup-buildx-action from 3 to 4 ([#3651](https://github.com/statisticsnorway/mimir/issues/3651)) ([8c4600e](https://github.com/statisticsnorway/mimir/commit/8c4600e4b6fe574c6c3e93ac9b677a034a85ebe3))
* Bump immutable ([#3691](https://github.com/statisticsnorway/mimir/issues/3691)) ([66d95fc](https://github.com/statisticsnorway/mimir/commit/66d95fc7b225e20d25dabfe6509b67f2f8c07c6e))
* Bump lodash from 4.17.23 to 4.18.1 ([#3689](https://github.com/statisticsnorway/mimir/issues/3689)) ([0c9f14c](https://github.com/statisticsnorway/mimir/commit/0c9f14c3b3ad8467d1bca31b0a40faae3b9cb85b))
* Bump picomatch from 2.3.1 to 2.3.2 ([#3677](https://github.com/statisticsnorway/mimir/issues/3677)) ([b83c104](https://github.com/statisticsnorway/mimir/commit/b83c104efc63027982a024e1f8dd46db8ce0fada))
* Bump slackapi/slack-github-action from 2 to 3 ([#3657](https://github.com/statisticsnorway/mimir/issues/3657)) ([660215c](https://github.com/statisticsnorway/mimir/commit/660215cf86078acf9bc0d1f83c08b2513b7b6a47))
* Bump svgo from 4.0.0 to 4.0.1 ([#3649](https://github.com/statisticsnorway/mimir/issues/3649)) ([1ce3c2d](https://github.com/statisticsnorway/mimir/commit/1ce3c2d67eee2a4d3bb6837a3b15b8da353bbf0f))
* Bump the dependencies-minor-updates group with 3 updates ([#3669](https://github.com/statisticsnorway/mimir/issues/3669)) ([deb7fc0](https://github.com/statisticsnorway/mimir/commit/deb7fc0023b93fbe79996aa23e801f14b4c8a6ae))
* Bump the dependencies-patch-updates group across 1 directory with 10 updates ([#3687](https://github.com/statisticsnorway/mimir/issues/3687)) ([ac0e8f9](https://github.com/statisticsnorway/mimir/commit/ac0e8f97a36fd05133e6a9a90337c524a990c0c7))
* Bump yaml ([#3676](https://github.com/statisticsnorway/mimir/issues/3676)) ([baa404a](https://github.com/statisticsnorway/mimir/commit/baa404adcb52766342a7f3f252dcd886f3f39041))

## [2.43.0](https://github.com/statisticsnorway/mimir/compare/v2.42.0...v2.43.0) (2026-03-26)


### Features

* PXAPI V2 Support – KeyFigure, Table and Highcharts ([#3637](https://github.com/statisticsnorway/mimir/issues/3637)) ([1c54e02](https://github.com/statisticsnorway/mimir/commit/1c54e02b18b94b5771ef76766ec1fa714e51a543))


### Bug Fixes

* bug in rss news and statkal pubdate offset calculation [Mim-2447 ] ([#3644](https://github.com/statisticsnorway/mimir/issues/3644)) ([f5f5314](https://github.com/statisticsnorway/mimir/commit/f5f5314371cb2131a8d087af83bc98767f0fa7a6))
* Fix typing error on cookie-banner [MIM-2588] ([#3675](https://github.com/statisticsnorway/mimir/issues/3675)) ([c78e9d0](https://github.com/statisticsnorway/mimir/commit/c78e9d04cc54aa6a287a0ce4f7db071318d52ba4))
* Fixed correct table header override in highcharts ([341041d](https://github.com/statisticsnorway/mimir/commit/341041d7cdfd77cf691d99ccb50ab65b8f917a11))
* Fixed correct table header override in highcharts [MIM-2562] ([#3662](https://github.com/statisticsnorway/mimir/issues/3662)) ([341041d](https://github.com/statisticsnorway/mimir/commit/341041d7cdfd77cf691d99ccb50ab65b8f917a11))
* **statbankSaved:** ensure English URLs return English tables [MIM-2567] ([#3650](https://github.com/statisticsnorway/mimir/issues/3650)) ([c370ea0](https://github.com/statisticsnorway/mimir/commit/c370ea0cf3aee1dded29e589c2778f525bd40dd7))
* **statbankSaved:** return English data for /en/ saved query URLs ([c370ea0](https://github.com/statisticsnorway/mimir/commit/c370ea0cf3aee1dded29e589c2778f525bd40dd7))


### Code Refactoring

* dataSource.xml navn endringerer [MIM-2472] ([#3656](https://github.com/statisticsnorway/mimir/issues/3656)) ([4368d49](https://github.com/statisticsnorway/mimir/commit/4368d4928d08943d5de7df676621b80c87b16417))
* Revert Px api  ([#3679](https://github.com/statisticsnorway/mimir/issues/3679)) ([0272e2c](https://github.com/statisticsnorway/mimir/commit/0272e2cd027130a98f4f65683c27833eaeed9b9b))


### Build System and dependencies

* Bump actions/download-artifact from 7 to 8 ([#3642](https://github.com/statisticsnorway/mimir/issues/3642)) ([87ab5b4](https://github.com/statisticsnorway/mimir/commit/87ab5b4e31cdccf112882f66e3fc09d8f27f28cc))
* Bump actions/upload-artifact from 6 to 7 ([#3643](https://github.com/statisticsnorway/mimir/issues/3643)) ([32640fb](https://github.com/statisticsnorway/mimir/commit/32640fb5a7fdf10b7e44c2b3efea8348d9cd7a2f))
* Bump dawidd6/action-download-artifact from 14 to 18 ([#3658](https://github.com/statisticsnorway/mimir/issues/3658)) ([c2ffb9e](https://github.com/statisticsnorway/mimir/commit/c2ffb9ed9738cb1f6f08cd247dde62295e18e543))
* Bump fast-xml-parser from 5.3.0 to 5.5.7 ([#3664](https://github.com/statisticsnorway/mimir/issues/3664)) ([aed4b5b](https://github.com/statisticsnorway/mimir/commit/aed4b5b760dbdc33fedc19fde25d6c19eee53d2d))
* Bump flatted from 3.3.3 to 3.4.2 ([#3665](https://github.com/statisticsnorway/mimir/issues/3665)) ([8f90771](https://github.com/statisticsnorway/mimir/commit/8f907713d153a033c2a0ad4b5df8c624bd7a155f))
* Bump no.item:lib-xp-time from 1.2.1 to 1.5.0 ([#3660](https://github.com/statisticsnorway/mimir/issues/3660)) ([2929430](https://github.com/statisticsnorway/mimir/commit/2929430109d71c0df1a641c9f4f26cc943120c3c))
* Bump rollup from 4.48.0 to 4.59.0 ([#3639](https://github.com/statisticsnorway/mimir/issues/3639)) ([b76eeb3](https://github.com/statisticsnorway/mimir/commit/b76eeb3c97bed65dfb7e09ab5544759d8c2bc1d8))
* Bump the dependencies-minor-updates group across 1 directory with 8 updates ([#3661](https://github.com/statisticsnorway/mimir/issues/3661)) ([d353629](https://github.com/statisticsnorway/mimir/commit/d3536290d58814de7171185370a5b68c66dfad8a))
* Bump webfactory/ssh-agent from 0.9.1 to 0.10.0 ([#3659](https://github.com/statisticsnorway/mimir/issues/3659)) ([e7375bb](https://github.com/statisticsnorway/mimir/commit/e7375bb0e6dad54d54bca62fc8b8baeace42c755))

## [2.42.0](https://github.com/statisticsnorway/mimir/compare/v2.41.0...v2.42.0) (2026-03-03)


### Features

* **statbankSaved:** fetch saved queries via pxweb v2 API [MIM-2530] ([#3634](https://github.com/statisticsnorway/mimir/issues/3634)) ([d4d787d](https://github.com/statisticsnorway/mimir/commit/d4d787da8a8a13185f8744efd2529cb955b34f45))


### Bug Fixes

* Corrected default value in schema, improved default logic. [MIM-2526] ([#3636](https://github.com/statisticsnorway/mimir/issues/3636)) ([1ff82de](https://github.com/statisticsnorway/mimir/commit/1ff82dea241d8049ecf6a3f52c1a367781ec4918))
* correctly handle multiple variants for same statistic on same day [MIM-2523] ([#3629](https://github.com/statisticsnorway/mimir/issues/3629)) ([b1053dd](https://github.com/statisticsnorway/mimir/commit/b1053dd058044679b2130bd7fd8e5bcb92467946))
* preserve multiple variants per statistic and ensure unique day keys ([b1053dd](https://github.com/statisticsnorway/mimir/commit/b1053dd058044679b2130bd7fd8e5bcb92467946))


### Build System and dependencies

* Bump commons-codec:commons-codec from 1.20.0 to 1.21.0 ([#3618](https://github.com/statisticsnorway/mimir/issues/3618)) ([e8be79e](https://github.com/statisticsnorway/mimir/commit/e8be79e85a3d72de6ed5a08667eb1622a6fcfef0))
* Bump dawidd6/action-download-artifact from 12 to 14 ([#3617](https://github.com/statisticsnorway/mimir/issues/3617)) ([fed95e0](https://github.com/statisticsnorway/mimir/commit/fed95e0f0458b8f365c20a5cc779b10b66175902))

## [2.41.0](https://github.com/statisticsnorway/mimir/compare/v2.40.0...v2.41.0) (2026-02-17)


### Features

* **charts:** show time period for Highchart and Highmap [MIM-2196] ([#3623](https://github.com/statisticsnorway/mimir/issues/3623)) ([c5c7736](https://github.com/statisticsnorway/mimir/commit/c5c7736080d5e94f80abc8e031959d6453a6ffae))


### Bug Fixes

* Use new config for old statbank url [MIM-2530] ([#3622](https://github.com/statisticsnorway/mimir/issues/3622)) ([1e42e5a](https://github.com/statisticsnorway/mimir/commit/1e42e5aa121f21cde28e98f801f6ba68e53ab761))


### Code Refactoring

* Mim 2506 remove highcharts jquery [MIM-2506] ([#3626](https://github.com/statisticsnorway/mimir/issues/3626)) ([9836bc5](https://github.com/statisticsnorway/mimir/commit/9836bc53f286b14bfa75e7d01c150833c20f348e))

## [2.40.0](https://github.com/statisticsnorway/mimir/compare/v2.39.0...v2.40.0) (2026-01-29)


### Features

* Add option to show table as default for Highcharts React [MIM-2399] ([#3606](https://github.com/statisticsnorway/mimir/issues/3606)) ([ea31fd6](https://github.com/statisticsnorway/mimir/commit/ea31fd6367f0c499d99277ee0cd74ca8e80e918a))
* Change url to be used for making the Statbank url list ([13c3796](https://github.com/statisticsnorway/mimir/commit/13c3796d7a27d75957fafcb557708c4c9405e469))


### Bug Fixes

* **banner:** prevent image distortion in Safari [MIM-2503] ([#3604](https://github.com/statisticsnorway/mimir/issues/3604)) ([d312863](https://github.com/statisticsnorway/mimir/commit/d3128636fa6ebf38db40b2d1cb7b71447a0ba3a1))
* Fix broken axis bugs for Highcharts React [MIM-2444] ([#3596](https://github.com/statisticsnorway/mimir/issues/3596)) ([c91b459](https://github.com/statisticsnorway/mimir/commit/c91b459c645e6d6251f52c93bd412144449c5efd))
* Fix broken yAxis tick label for Highcharts React during resize [MIM-2444] ([#3598](https://github.com/statisticsnorway/mimir/issues/3598)) ([4b989b5](https://github.com/statisticsnorway/mimir/commit/4b989b5c8109ee60aa1d1feed3adf33d616b9179))
* Fix bugs for Highcharts React [MIM-2444] ([#3593](https://github.com/statisticsnorway/mimir/issues/3593)) ([95bc199](https://github.com/statisticsnorway/mimir/commit/95bc1992fa926d2fe2db6062431fe7cb608f7532))
* Fix show draft for Highcharts (React component) with tbprocessor as source ([#3589](https://github.com/statisticsnorway/mimir/issues/3589)) ([1ec4c1e](https://github.com/statisticsnorway/mimir/commit/1ec4c1e7afd77403c1c81bff74f0e40ffe09aadc))
* remove faulty toggle to hide title in highcharts ([f34014f](https://github.com/statisticsnorway/mimir/commit/f34014f1ae46dd8140c0dfd89118e5fb61850310))
* remove faulty toggle to hide title in highcharts [MIM-2161] ([#3597](https://github.com/statisticsnorway/mimir/issues/3597)) ([f34014f](https://github.com/statisticsnorway/mimir/commit/f34014f1ae46dd8140c0dfd89118e5fb61850310))
* Return when highchartWrapperElement is undefined to prevent undefined is not iterable errors ([95bc199](https://github.com/statisticsnorway/mimir/commit/95bc1992fa926d2fe2db6062431fe7cb608f7532))
* Revert broken y-axis symbol destroy changes and refactor [MIM-2444] ([#3607](https://github.com/statisticsnorway/mimir/issues/3607)) ([367457e](https://github.com/statisticsnorway/mimir/commit/367457e7e287e7fe04ff0d9ef5b3b932b6cb14b5))


### Code Refactoring

* remove unused functions and types ([#3613](https://github.com/statisticsnorway/mimir/issues/3613)) ([9beb913](https://github.com/statisticsnorway/mimir/commit/9beb91366382b956572303644ea89d411c02f1f3))
* **time:** compute server offset dynamically instead of config [MIM-2383] ([#3595](https://github.com/statisticsnorway/mimir/issues/3595)) ([07644d4](https://github.com/statisticsnorway/mimir/commit/07644d411fad7735aa10b7725adcc189524def15))


### Tests

* setup xp mock for repos and nodes ([#3579](https://github.com/statisticsnorway/mimir/issues/3579)) ([bda5000](https://github.com/statisticsnorway/mimir/commit/bda5000a3f61016e1ab4ce9c6804b567f9e8cc63))


### Build System and dependencies

* Bump actions/download-artifact from 6 to 7 ([#3575](https://github.com/statisticsnorway/mimir/issues/3575)) ([2ad65c4](https://github.com/statisticsnorway/mimir/commit/2ad65c4a91fc86229a354686641bcc06729277a2))
* Bump actions/upload-artifact from 5 to 6 ([#3574](https://github.com/statisticsnorway/mimir/issues/3574)) ([110ce16](https://github.com/statisticsnorway/mimir/commit/110ce1690b744ce7cac9e620ba204f4cdc9246a7))
* Bump com.enonic.lib:lib-react4xp from 5.1.1 to 5.1.2 ([#3599](https://github.com/statisticsnorway/mimir/issues/3599)) ([0c9fa7b](https://github.com/statisticsnorway/mimir/commit/0c9fa7bda4df723759f4134b5d4d9849a2f50b9b))
* Bump dawidd6/action-download-artifact from 11 to 12 ([#3584](https://github.com/statisticsnorway/mimir/issues/3584)) ([96e72e8](https://github.com/statisticsnorway/mimir/commit/96e72e8693bf89a71513a886ee2aece65c278080))
* Bump eslint-plugin-jsdoc from 61.5.0 to 62.0.0 ([#3602](https://github.com/statisticsnorway/mimir/issues/3602)) ([ebd9fcc](https://github.com/statisticsnorway/mimir/commit/ebd9fcccee9fb7528d978e0ebcc03e0b5b3d9031))
* Bump lodash from 4.17.21 to 4.17.23 ([#3605](https://github.com/statisticsnorway/mimir/issues/3605)) ([5b9a2e6](https://github.com/statisticsnorway/mimir/commit/5b9a2e6875c576280a7191df157d6f71f3bb6782))
* Bump node-forge from 1.3.1 to 1.3.3 ([#3577](https://github.com/statisticsnorway/mimir/issues/3577)) ([f43dac3](https://github.com/statisticsnorway/mimir/commit/f43dac30685f7c125757b94f4b49c34822f0924a))
* Bump org.json:json from 20250517 to 20251224 ([#3585](https://github.com/statisticsnorway/mimir/issues/3585)) ([cfda42d](https://github.com/statisticsnorway/mimir/commit/cfda42d64d188f91768d55e5ae6dc5ea5d46c6bc))
* Bump the dependencies-minor-updates group across 1 directory with 3 updates ([#3608](https://github.com/statisticsnorway/mimir/issues/3608)) ([d04a04f](https://github.com/statisticsnorway/mimir/commit/d04a04f2f9eeafaac2666ae71b5649c48ec015e2))
* Bump the dependencies-minor-updates group across 1 directory with 5 updates ([#3586](https://github.com/statisticsnorway/mimir/issues/3586)) ([8499984](https://github.com/statisticsnorway/mimir/commit/8499984a7efd7c0ebf8a75770ca798cbba0cc04c))
* Bump the dependencies-patch-updates group across 1 directory with 13 updates ([#3609](https://github.com/statisticsnorway/mimir/issues/3609)) ([e8762b4](https://github.com/statisticsnorway/mimir/commit/e8762b47670393514ecd81a2f636c7c6f55829c2))

## [2.39.0](https://github.com/statisticsnorway/mimir/compare/v2.38.0...v2.39.0) (2026-01-08)


### Features

* support Highmap and CombinedGraph in attachment tables and figures [MIM-2484] ([#3588](https://github.com/statisticsnorway/mimir/issues/3588)) ([eda3341](https://github.com/statisticsnorway/mimir/commit/eda3341eb5ebd4bb208b3e79c800c141a7eefbca))


### Bug Fixes

* Fixes incorrect year displayed in weekly period labels [MIM-2500] ([#3587](https://github.com/statisticsnorway/mimir/issues/3587)) ([419170c](https://github.com/statisticsnorway/mimir/commit/419170c4a287e74a1555f570611a63d34c67d6ae))
* use ISO week year for week calculation ([419170c](https://github.com/statisticsnorway/mimir/commit/419170c4a287e74a1555f570611a63d34c67d6ae))


### Code Refactoring

* Fix remaining enonic-types changes in default.ts ([965a06c](https://github.com/statisticsnorway/mimir/commit/965a06cfebf8dcd95b57d5c891dcb73ddc31bb48))
* Fix remaining enonic-types changes in default.ts [MIM-2423] ([#3578](https://github.com/statisticsnorway/mimir/issues/3578)) ([965a06c](https://github.com/statisticsnorway/mimir/commit/965a06cfebf8dcd95b57d5c891dcb73ddc31bb48))
* Refactor Highcharts React to Typescript [MIM-2444] ([#3583](https://github.com/statisticsnorway/mimir/issues/3583)) ([8784e91](https://github.com/statisticsnorway/mimir/commit/8784e917a848bd4c2190652d460ac5bd39f2eb85))
* Update deprecated XP Enonic types [MIM-2423] ([#3572](https://github.com/statisticsnorway/mimir/issues/3572)) ([bae91bb](https://github.com/statisticsnorway/mimir/commit/bae91bb35e793a11075daa7471c67d8e07808ee2))
* Update Highcharts React component to prep for use  [MIM-2444] ([#3568](https://github.com/statisticsnorway/mimir/issues/3568)) ([07b3382](https://github.com/statisticsnorway/mimir/commit/07b338261f9e1609df4c256dbae72c4651cccb7a))


### Tests

* Test setup xp mock server for xp and added tests for imageUtils ([#3544](https://github.com/statisticsnorway/mimir/issues/3544)) ([ec102f9](https://github.com/statisticsnorway/mimir/commit/ec102f9e348cb6a45ba9f4a4dc318bc0f2ccad60))


### Build System and dependencies

* Add recommended extensions for VSCode ([#3571](https://github.com/statisticsnorway/mimir/issues/3571)) ([d88ecfd](https://github.com/statisticsnorway/mimir/commit/d88ecfd276d1312d2cc6a8f8bcc049be0a3158f6))
* Fix syntax slack messages ([#3573](https://github.com/statisticsnorway/mimir/issues/3573)) ([5c8a750](https://github.com/statisticsnorway/mimir/commit/5c8a750c7c5b31118f50cb00276d45464337144d))
* set correct environment in workflows ([#3570](https://github.com/statisticsnorway/mimir/issues/3570)) ([6751306](https://github.com/statisticsnorway/mimir/commit/67513060779cedd3f365470b0c8b3e7fb80ef9fd))
* updates to env in workflows ([#3569](https://github.com/statisticsnorway/mimir/issues/3569)) ([042d3c8](https://github.com/statisticsnorway/mimir/commit/042d3c800d3db80ad8f7eb9a7524428310769ffa))

## [2.38.0](https://github.com/statisticsnorway/mimir/compare/v2.37.0...v2.38.0) (2025-12-10)


### Features

* Jubileumslogo feature toggle  ([#3562](https://github.com/statisticsnorway/mimir/issues/3562)) ([305e680](https://github.com/statisticsnorway/mimir/commit/305e680e3133081760c0456f30905eca13ddee1b))
* upgrade highcharts to v12 [MIM-796] ([#3527](https://github.com/statisticsnorway/mimir/issues/3527)) ([4d90554](https://github.com/statisticsnorway/mimir/commit/4d905546be0bb9eb7e308fbc8b675243f2768f93))


### Bug Fixes

* adjust translations to husleie calculator ([#3540](https://github.com/statisticsnorway/mimir/issues/3540)) ([4ed15b3](https://github.com/statisticsnorway/mimir/commit/4ed15b31677ecc06e4c9b301f391f92b02a1e1a0))
* change release notes settings ([#3548](https://github.com/statisticsnorway/mimir/issues/3548)) ([bef291d](https://github.com/statisticsnorway/mimir/commit/bef291d539453b7065851e8153892637493532b7))
* corrected language codes for highcharts ([f49128d](https://github.com/statisticsnorway/mimir/commit/f49128db8e933d45d068ec2f67e02c78e63aa747))
* corrected language codes for highcharts [MIM-796] ([#3542](https://github.com/statisticsnorway/mimir/issues/3542)) ([f49128d](https://github.com/statisticsnorway/mimir/commit/f49128db8e933d45d068ec2f67e02c78e63aa747))
* Fixed &lt;sup&gt; styling and containd to table-part ([c1966ff](https://github.com/statisticsnorway/mimir/commit/c1966ff8b1e0f45b399dcd4a1a13bd9d95efaef5))
* Fixed &lt;sup&gt; styling and contained to table-part [MIM-2441] ([#3560](https://github.com/statisticsnorway/mimir/issues/3560)) ([c1966ff](https://github.com/statisticsnorway/mimir/commit/c1966ff8b1e0f45b399dcd4a1a13bd9d95efaef5))
* Getting display name in page title [MIM-2465] ([#3551](https://github.com/statisticsnorway/mimir/issues/3551)) ([ba841c4](https://github.com/statisticsnorway/mimir/commit/ba841c48a4a308075cc9bec20e74abcf78af45c5))
* Getting disply name in page title ([ba841c4](https://github.com/statisticsnorway/mimir/commit/ba841c48a4a308075cc9bec20e74abcf78af45c5))
* Remove overflow styling override for Expansion Box in Timeline component [MIM-2400] ([#3565](https://github.com/statisticsnorway/mimir/issues/3565)) ([654fe95](https://github.com/statisticsnorway/mimir/commit/654fe95180ec7c0019bdd169fd800fae7bef16b8))
* render macros in timeline component [MIM-2400] ([#3547](https://github.com/statisticsnorway/mimir/issues/3547)) ([b4f9e05](https://github.com/statisticsnorway/mimir/commit/b4f9e0560af1db664b0b7f08e5fffc916099eefa))
* show correct modifiedDate on relatedArticles cards ([ce384e4](https://github.com/statisticsnorway/mimir/commit/ce384e4ba1761db11a1686654d3d5aa90bb3563d))
* show correct modifiedDate on relatedArticles cards [MIM-2461] ([#3538](https://github.com/statisticsnorway/mimir/issues/3538)) ([ce384e4](https://github.com/statisticsnorway/mimir/commit/ce384e4ba1761db11a1686654d3d5aa90bb3563d))
* showing decimal point and thousand separator correct in table [MIM-796] ([#3535](https://github.com/statisticsnorway/mimir/issues/3535)) ([1d272aa](https://github.com/statisticsnorway/mimir/commit/1d272aac3d1fe6e50937feb6117aa425af59e87c))
* use component-library v3.0.1 and fix breaking changes ([#3561](https://github.com/statisticsnorway/mimir/issues/3561)) ([04203c9](https://github.com/statisticsnorway/mimir/commit/04203c90d5f67a2d2eb4517426a2725031729d66))


### Code Refactoring

* refactored getImageCaption and getImageAlt in imageUtils ([#3543](https://github.com/statisticsnorway/mimir/issues/3543)) ([e94ec52](https://github.com/statisticsnorway/mimir/commit/e94ec52df6ae5d5d31f2a2ab750f6040ed9b824f))
* Remove lib-cron and feature toggle [MIM-2464] ([#3559](https://github.com/statisticsnorway/mimir/issues/3559)) ([984361f](https://github.com/statisticsnorway/mimir/commit/984361f76a47dc90f23caf246dba2ab2cdaf7d47))


### Build System and dependencies

* Add cooldown of 7 days by default to dependabot setup ([#3550](https://github.com/statisticsnorway/mimir/issues/3550)) ([90b72ad](https://github.com/statisticsnorway/mimir/commit/90b72ad9346dd82a71669e7254b7926f6b39a5a6))
* Bump @eslint/compat from 1.4.1 to 2.0.0 ([#3555](https://github.com/statisticsnorway/mimir/issues/3555)) ([8a323e0](https://github.com/statisticsnorway/mimir/commit/8a323e0c63f6f0acc6f526ced19a7e721cf70afb))
* Bump actions/checkout from 5 to 6 ([#3545](https://github.com/statisticsnorway/mimir/issues/3545)) ([4f7f307](https://github.com/statisticsnorway/mimir/commit/4f7f307e483d006aeb614f070d9ad03728b5e8ce))
* Bump commons-codec:commons-codec from 1.19.0 to 1.20.0 ([#3528](https://github.com/statisticsnorway/mimir/issues/3528)) ([52dd37b](https://github.com/statisticsnorway/mimir/commit/52dd37b10fb06fe59cbc0674650d036f921b679e))
* Bump glob from 11.0.3 to 11.1.0 ([#3541](https://github.com/statisticsnorway/mimir/issues/3541)) ([e702314](https://github.com/statisticsnorway/mimir/commit/e702314c5657af00e1a5ed20f3f1af0cde180f97))
* Bump glob from 11.1.0 to 13.0.0 ([#3556](https://github.com/statisticsnorway/mimir/issues/3556)) ([45734f7](https://github.com/statisticsnorway/mimir/commit/45734f77eb036e25fb616cdd7251077c5bf31126))
* Bump js-yaml from 3.14.1 to 3.14.2 ([#3539](https://github.com/statisticsnorway/mimir/issues/3539)) ([42b0c4a](https://github.com/statisticsnorway/mimir/commit/42b0c4ab469d61b6483c4a8b2a1d6492dc5ffaf3))
* Bump the dependencies-minor-updates group across 1 directory with 7 updates ([#3552](https://github.com/statisticsnorway/mimir/issues/3552)) ([fb39e77](https://github.com/statisticsnorway/mimir/commit/fb39e77aa22b49ec7b80612dffe54cc6ef854587))
* Bump the dependencies-patch-updates group with 6 updates ([#3554](https://github.com/statisticsnorway/mimir/issues/3554)) ([776a092](https://github.com/statisticsnorway/mimir/commit/776a092f597dca75ea04d8a87ffb56681d6e3028))
* Bump webpack-bundle-analyzer from 4.10.2 to 5.0.1 ([#3557](https://github.com/statisticsnorway/mimir/issues/3557)) ([215d637](https://github.com/statisticsnorway/mimir/commit/215d6376f324c6d55146c3250749cd7770bc7478))
* Remove dependabot workflow, preventing auto merging ([#3549](https://github.com/statisticsnorway/mimir/issues/3549)) ([e16aa40](https://github.com/statisticsnorway/mimir/commit/e16aa403d1d73116637fcf8d30186cbbf727191f))

## [2.37.0](https://github.com/statisticsnorway/mimir/compare/v2.36.0...v2.37.0) (2025-11-11)


### Features

* add axis markings for broken y axis on highcharts [MIM-1957] ([#3502](https://github.com/statisticsnorway/mimir/issues/3502)) ([61431a3](https://github.com/statisticsnorway/mimir/commit/61431a3cfad12f24776a146ba25178eb182bfaed))
* Update Popup.tsx with new url [MIM-2457] ([#3530](https://github.com/statisticsnorway/mimir/issues/3530)) ([3286569](https://github.com/statisticsnorway/mimir/commit/32865699b82007183b054a36b6a35d7ad0d60846))


### Bug Fixes

* get latest release from correct variant [MIM-2445] ([#3517](https://github.com/statisticsnorway/mimir/issues/3517)) ([056be77](https://github.com/statisticsnorway/mimir/commit/056be77223744a12488410cc48fbcfdc9081ee78))
* Revert removal of fetchStatisticsWithReleaseToday (function in use) ([#3521](https://github.com/statisticsnorway/mimir/issues/3521)) ([21bcfea](https://github.com/statisticsnorway/mimir/commit/21bcfea30213b864f29cd4f19b967307fe0262cb))
* Revert removal of fetchStatisticsWithReleaseToday. Function in use ([21bcfea](https://github.com/statisticsnorway/mimir/commit/21bcfea30213b864f29cd4f19b967307fe0262cb))


### Build System and dependencies

* Bump actions/download-artifact from 5 to 6 ([#3515](https://github.com/statisticsnorway/mimir/issues/3515)) ([a894415](https://github.com/statisticsnorway/mimir/commit/a8944150814709049689b466e496f4551c224639))
* Bump actions/setup-node from 5 to 6 ([#3493](https://github.com/statisticsnorway/mimir/issues/3493)) ([a290a7f](https://github.com/statisticsnorway/mimir/commit/a290a7fa793d56361b6e71fdd19bd813b7234fbf))
* Bump actions/upload-artifact from 4 to 5 ([#3516](https://github.com/statisticsnorway/mimir/issues/3516)) ([947d426](https://github.com/statisticsnorway/mimir/commit/947d4268ee8fb99b5ef1e206cc3f51689bee794f))
* Bump eslint-plugin-jsdoc from 60.4.0 to 61.1.4 ([#3496](https://github.com/statisticsnorway/mimir/issues/3496)) ([8631291](https://github.com/statisticsnorway/mimir/commit/86312919cc2f7d553247d291cd7c78a765aca8c1))
* Bump the dependencies-minor-updates group across 1 directory with 6 updates ([#3520](https://github.com/statisticsnorway/mimir/issues/3520)) ([5bed0ea](https://github.com/statisticsnorway/mimir/commit/5bed0eae8ac69fbf121f086e0c5849f854e1f555))
* Bump the dependencies-patch-updates group with 9 updates ([#3523](https://github.com/statisticsnorway/mimir/issues/3523)) ([0bffd42](https://github.com/statisticsnorway/mimir/commit/0bffd4200ee845ef3dcb200fed180ab30bf31e76))
* Bump validator from 13.15.15 to 13.15.20 ([#3519](https://github.com/statisticsnorway/mimir/issues/3519)) ([c84cd3d](https://github.com/statisticsnorway/mimir/commit/c84cd3db41efb2546ccd06759bc748dd7fb22fa6))
* fix label and release notes for release please ([#3513](https://github.com/statisticsnorway/mimir/issues/3513)) ([bf05d4a](https://github.com/statisticsnorway/mimir/commit/bf05d4ad6f984bb61cfa52b419b2f2539143276a))

## [2.36.0](https://github.com/statisticsnorway/mimir/compare/v2.35.1...v2.36.0) (2025-10-21)


### Features

* Add Show As Table feature to Highmaps [MIM-1831] ([#3453](https://github.com/statisticsnorway/mimir/issues/3453)) ([2502078](https://github.com/statisticsnorway/mimir/commit/25020788f1fb915a317b31ad5b1b93b1c73b7ef3))
* Enable MathJax accessibility plugin [MIM-2187] ([#3461](https://github.com/statisticsnorway/mimir/issues/3461)) ([c56ab61](https://github.com/statisticsnorway/mimir/commit/c56ab61690cabb31c8dbb5a4c694626ddf664143))


### Bug Fixes

* add column header fields for highmap table ([#3473](https://github.com/statisticsnorway/mimir/issues/3473)) ([aece443](https://github.com/statisticsnorway/mimir/commit/aece443abeede0640a632147836ee9e9ca27a9c8))
* add municipality to html title for kommunefakta [MIM-2325] ([#3462](https://github.com/statisticsnorway/mimir/issues/3462)) ([5692e6e](https://github.com/statisticsnorway/mimir/commit/5692e6e5a587cfd822a7daeb8fd2c65dd3bf36a4))
* Adjust tabindex to scrollable region (table) for Highmap [MIM-1831] ([#3463](https://github.com/statisticsnorway/mimir/issues/3463)) ([b9793c9](https://github.com/statisticsnorway/mimir/commit/b9793c9feaf1ceb6b532a0d59f74d73ac2b48bf9))
* capitalize first letter in municipality title ([ffd6ae4](https://github.com/statisticsnorway/mimir/commit/ffd6ae4147b2290b3c4ee588d0efa0f270a43f52))
* capitalize first letter in municipality title [MIM-2325] ([#3477](https://github.com/statisticsnorway/mimir/issues/3477)) ([ffd6ae4](https://github.com/statisticsnorway/mimir/commit/ffd6ae4147b2290b3c4ee588d0efa0f270a43f52))
* Disable context menu for MathJax [MIM-2187] ([#3472](https://github.com/statisticsnorway/mimir/issues/3472)) ([d3e1772](https://github.com/statisticsnorway/mimir/commit/d3e1772a282095bc1abe68b6b8a7cb122319701c))
* Fix fetch tbml data try catch for internal and new public tables [MIM-2431] ([#3469](https://github.com/statisticsnorway/mimir/issues/3469)) ([eb391cc](https://github.com/statisticsnorway/mimir/commit/eb391cc80b365294944f257a542e55e7eb98e51d))
* Highmap shows correct decimal point and some code cleanup [MIM-1831] ([#3476](https://github.com/statisticsnorway/mimir/issues/3476)) ([956e2be](https://github.com/statisticsnorway/mimir/commit/956e2beb5c5261b99e903fe7e3c8178c78d86aff))
* higmap small adjustment after testing [MIM-1831] ([#3479](https://github.com/statisticsnorway/mimir/issues/3479)) ([eb81dc2](https://github.com/statisticsnorway/mimir/commit/eb81dc29ee2e3a7e70c69355901198c40e57a3e3))
* remove commit message from slack on mabl fail ([#3466](https://github.com/statisticsnorway/mimir/issues/3466)) ([9626174](https://github.com/statisticsnorway/mimir/commit/9626174198104d617863f53e61699488951efda3))
* remove old pageContributions for tableExport ([#3499](https://github.com/statisticsnorway/mimir/issues/3499)) ([e12b36f](https://github.com/statisticsnorway/mimir/commit/e12b36fceb34367247ef60dcf8a50725f7419f7d))
* Show 0 value correct in highmap tooltip ([#3486](https://github.com/statisticsnorway/mimir/issues/3486)) ([b1db3c5](https://github.com/statisticsnorway/mimir/commit/b1db3c5b540399ffed645ba0abdd466a62b056d8))
* show highmap table when on same page as highchart ([e770468](https://github.com/statisticsnorway/mimir/commit/e770468f319c5a04b13b404441584b768126d833))
* show highmap table when on same page as highchart [MIM-1831] ([#3497](https://github.com/statisticsnorway/mimir/issues/3497)) ([e770468](https://github.com/statisticsnorway/mimir/commit/e770468f319c5a04b13b404441584b768126d833))
* Show Statbank Box component for StatisticsFigure part even if there are no tables [MIM-2334] ([#3483](https://github.com/statisticsnorway/mimir/issues/3483)) ([15c9a47](https://github.com/statisticsnorway/mimir/commit/15c9a472e8dcf502e718f34c836bcec79e1232e1))


### Build System and dependencies

* Bump @eslint/js from 9.35.0 to 9.36.0 ([#3457](https://github.com/statisticsnorway/mimir/issues/3457)) ([c9fe3f1](https://github.com/statisticsnorway/mimir/commit/c9fe3f1df4c9594d76868c1696acae0442e6f491))
* Bump com.enonic.xp.app from 3.6.1 to 3.6.2 ([#3481](https://github.com/statisticsnorway/mimir/issues/3481)) ([0aff7ce](https://github.com/statisticsnorway/mimir/commit/0aff7ce68f44ca255c8270931bd80fceb9498ad5))
* Bump eslint from 9.35.0 to 9.36.0 ([#3458](https://github.com/statisticsnorway/mimir/issues/3458)) ([64a7555](https://github.com/statisticsnorway/mimir/commit/64a755545316cee832e14fea0d8a72198838e427))
* Bump eslint-plugin-jsdoc from 54.6.0 to 60.1.0 ([#3460](https://github.com/statisticsnorway/mimir/issues/3460)) ([9c7d13c](https://github.com/statisticsnorway/mimir/commit/9c7d13c03956d1435e7fa678331475752703fc8f))
* Bump node to v22 in build.gradle and testOnPr workflow [MIM-2419] ([#3464](https://github.com/statisticsnorway/mimir/issues/3464)) ([6a3968e](https://github.com/statisticsnorway/mimir/commit/6a3968e8ac42d6063168d2e9b9805b0ea5edda05))
* Bump ramda ([9478863](https://github.com/statisticsnorway/mimir/commit/9478863dca931b3b616ac483794a507d2dbe6c8a))
* Bump ramda from 0.31.3 to 0.32.0 in the dependencies-minor-updates group across 1 directory ([#3492](https://github.com/statisticsnorway/mimir/issues/3492)) ([9478863](https://github.com/statisticsnorway/mimir/commit/9478863dca931b3b616ac483794a507d2dbe6c8a))
* Bump sass from 1.92.1 to 1.93.0 ([#3459](https://github.com/statisticsnorway/mimir/issues/3459)) ([6d0b2b9](https://github.com/statisticsnorway/mimir/commit/6d0b2b9ace18742b034aa6bb8cadc7b3109e38d9))
* Bump the dependencies-patch-updates group with 2 updates ([#3494](https://github.com/statisticsnorway/mimir/issues/3494)) ([e916a4b](https://github.com/statisticsnorway/mimir/commit/e916a4b33aec39b2d3fe18f4a48fcdd971cf9380))
* remove label on release-please ([#3490](https://github.com/statisticsnorway/mimir/issues/3490)) ([a139bbe](https://github.com/statisticsnorway/mimir/commit/a139bbedf36b6748f51894b67bd020ca7569ff21))

## [2.35.1](https://github.com/statisticsnorway/mimir/compare/v2.35.0...v2.35.1) (2025-09-19)


### Bug Fixes

* fix bootstrap overrides ([#3454](https://github.com/statisticsnorway/mimir/issues/3454)) ([35f25f6](https://github.com/statisticsnorway/mimir/commit/35f25f6f1077de3fd4983bd5b9172d2cdbf38027))
* Replace all & with &amp; for statbankSavedRequest ([818cd11](https://github.com/statisticsnorway/mimir/commit/818cd118402dc31f12df63f8cf669ba8047b21a7))
* Replace all & with &amp; for statbankSavedRequest [MIM-2136] ([#3449](https://github.com/statisticsnorway/mimir/issues/3449)) ([818cd11](https://github.com/statisticsnorway/mimir/commit/818cd118402dc31f12df63f8cf669ba8047b21a7))

## [2.35.0](https://github.com/statisticsnorway/mimir/compare/v2.34.0...v2.35.0) (2025-09-17)


### Features

* Add "Show less" functionality to Pagination Hooks [MIM-2312] ([#3309](https://github.com/statisticsnorway/mimir/issues/3309)) ([f99b67d](https://github.com/statisticsnorway/mimir/commit/f99b67d34b216f66fdded3d91f411fe3e4cee689))


### Bug Fixes

* Fix simpleStatbank part bug introduced by part cache ([9a797e3](https://github.com/statisticsnorway/mimir/commit/9a797e34e728a488d7714b17b94a037eb9c31cb7))
* Fix simpleStatbank part bug introduced by part cache [MIM-2396] ([#3442](https://github.com/statisticsnorway/mimir/issues/3442)) ([9a797e3](https://github.com/statisticsnorway/mimir/commit/9a797e34e728a488d7714b17b94a037eb9c31cb7))
* format article modified date without "oslo/europe" [MIM-2336] ([#3437](https://github.com/statisticsnorway/mimir/issues/3437)) ([1155ac1](https://github.com/statisticsnorway/mimir/commit/1155ac12dde5bbb8249d0c224971f45dfe3c8e1a))
* format modified date without "oslo/europe" ([1155ac1](https://github.com/statisticsnorway/mimir/commit/1155ac12dde5bbb8249d0c224971f45dfe3c8e1a))
* set date as iso in article modified date ([50a30af](https://github.com/statisticsnorway/mimir/commit/50a30af356711bdeb4c5b0eabd62d77ca36da4dd))
* set date as iso in article modified date [MIM-2336] ([#3436](https://github.com/statisticsnorway/mimir/issues/3436)) ([50a30af](https://github.com/statisticsnorway/mimir/commit/50a30af356711bdeb4c5b0eabd62d77ca36da4dd))
* Use date-fns lib instead of manually subtracting the dates ourselves for delete expired event log logic [MIM-2376] ([#3440](https://github.com/statisticsnorway/mimir/issues/3440)) ([d8c4b42](https://github.com/statisticsnorway/mimir/commit/d8c4b42a889c3715201c0406d9795c07bc1f9bc9))


### Build System and dependencies

* Bump @types/ramda from 0.31.0 to 0.31.1 in the dependencies-patch-updates group ([#3443](https://github.com/statisticsnorway/mimir/issues/3443)) ([4a46390](https://github.com/statisticsnorway/mimir/commit/4a463901ddf496cf13d3e0fc961433618a693c7a))
* Bump @types/ramda in the dependencies-patch-updates group ([4a46390](https://github.com/statisticsnorway/mimir/commit/4a463901ddf496cf13d3e0fc961433618a693c7a))
* Bump actions/setup-node from 4 to 5 ([#3428](https://github.com/statisticsnorway/mimir/issues/3428)) ([f2ecd10](https://github.com/statisticsnorway/mimir/commit/f2ecd10026ae6b084eff9085e18ce778e8a3198c))
* Bump google-github-actions/auth from 2.1.12 to 3.0.0 ([#3416](https://github.com/statisticsnorway/mimir/issues/3416)) ([b1cfc63](https://github.com/statisticsnorway/mimir/commit/b1cfc63743cb876b941558160a60fd1715f56767))
* Bump the dependencies-minor-updates group with 6 updates ([#3430](https://github.com/statisticsnorway/mimir/issues/3430)) ([ce6c3ba](https://github.com/statisticsnorway/mimir/commit/ce6c3ba06180f92d0af5bccdd9a63baf8941af29))
* Bump uuid from 11.1.0 to 12.0.0 ([#3431](https://github.com/statisticsnorway/mimir/issues/3431)) ([60fe0fd](https://github.com/statisticsnorway/mimir/commit/60fe0fde09584847de12bc8cbfd68d0407d307c8))
* remove unused dependencies ([229c1d7](https://github.com/statisticsnorway/mimir/commit/229c1d7f170e703460a9ce2250780b7fd9ad2902))
* remove unused dependencies [MIM-2378] ([#3435](https://github.com/statisticsnorway/mimir/issues/3435)) ([229c1d7](https://github.com/statisticsnorway/mimir/commit/229c1d7f170e703460a9ce2250780b7fd9ad2902))
* remove unused npm packages ([#3447](https://github.com/statisticsnorway/mimir/issues/3447)) ([065821d](https://github.com/statisticsnorway/mimir/commit/065821deb13455085e9fff05bd46e050d6d888e8))

## [2.34.0](https://github.com/statisticsnorway/mimir/compare/v2.33.0...v2.34.0) (2025-09-08)


### Features

* Support Key Figure Text macro for articles in RSS news [MIM-2355] ([#3412](https://github.com/statisticsnorway/mimir/issues/3412)) ([6bf4ff4](https://github.com/statisticsnorway/mimir/commit/6bf4ff4395883170420a640b30a226218fbb388e))


### Bug Fixes

* Add fallback for empty keyFigureData ([20684ee](https://github.com/statisticsnorway/mimir/commit/20684ee7b6fd3aa235cb3d7f5d979f793c0bfaa2))
* Add fallback for empty keyFigureData [MIM-2355] ([#3423](https://github.com/statisticsnorway/mimir/issues/3423)) ([20684ee](https://github.com/statisticsnorway/mimir/commit/20684ee7b6fd3aa235cb3d7f5d979f793c0bfaa2))
* Fix sub title conditions for Profiled Box part [MIM-2379] ([#3424](https://github.com/statisticsnorway/mimir/issues/3424)) ([b44e1a4](https://github.com/statisticsnorway/mimir/commit/b44e1a4a4603bb6cb9456fbb10070d659eaf6b66))
* improve logging of errors in mimir app [MIM-2297] ([#3420](https://github.com/statisticsnorway/mimir/issues/3420)) ([756d028](https://github.com/statisticsnorway/mimir/commit/756d0283638c4b41b94f1d52e4e1125ebd00ae7b))
* set correct timezone in article metadata [MIM-2336] ([#3426](https://github.com/statisticsnorway/mimir/issues/3426)) ([2cb9608](https://github.com/statisticsnorway/mimir/commit/2cb9608085450df87398605ad10c9bc2c48c1cad))


### Build System and dependencies

* bump actions/checkout from 4 to 5 ([#3390](https://github.com/statisticsnorway/mimir/issues/3390)) ([1be9751](https://github.com/statisticsnorway/mimir/commit/1be975135b802c6527cde40a4761401b7c71ab7b))
* bump eslint-plugin-jsdoc from 52.0.4 to 54.1.0 ([#3389](https://github.com/statisticsnorway/mimir/issues/3389)) ([671779a](https://github.com/statisticsnorway/mimir/commit/671779ae12c1108a4f7afcf32c888cbfc40624fb))
* Bump jsonstat-toolkit from 1.6.0 to 2.0.0 ([#3331](https://github.com/statisticsnorway/mimir/issues/3331)) ([8221fa8](https://github.com/statisticsnorway/mimir/commit/8221fa802bb7f334ea7a90329fe494005bff32e5))
* bump the dependencies-minor-updates group across 1 directory with 3 updates ([#3410](https://github.com/statisticsnorway/mimir/issues/3410)) ([57244f5](https://github.com/statisticsnorway/mimir/commit/57244f53df3f636ca899096e6b2f0ac61f6ba5f8))
* Bump the dependencies-minor-updates group with 2 updates ([#3417](https://github.com/statisticsnorway/mimir/issues/3417)) ([fb23e04](https://github.com/statisticsnorway/mimir/commit/fb23e0490d66e2157c1f389282308b899b8db3bf))
* Bump the dependencies-patch-updates group with 5 updates ([#3429](https://github.com/statisticsnorway/mimir/issues/3429)) ([f5cf24d](https://github.com/statisticsnorway/mimir/commit/f5cf24d09faf17cf27d1d1335c0bb6baab734a3c))

## [2.33.0](https://github.com/statisticsnorway/mimir/compare/v2.32.0...v2.33.0) (2025-08-27)


### Features

* Improve change text phrasing for Key Figure Text macro [MIM-2368] ([#3407](https://github.com/statisticsnorway/mimir/issues/3407)) ([586bb69](https://github.com/statisticsnorway/mimir/commit/586bb69a1493887032239ec7e2d1ca5e344a9ae0))
* SolrArchive (url service) [MIM-2333] ([#3348](https://github.com/statisticsnorway/mimir/issues/3348)) ([be1d294](https://github.com/statisticsnorway/mimir/commit/be1d294e4efef525aac79c7a7ad59c837fdcfe50))


### Bug Fixes

* npm run dev [MIM-2371] ([#3409](https://github.com/statisticsnorway/mimir/issues/3409)) ([fda51f7](https://github.com/statisticsnorway/mimir/commit/fda51f74ae2e5e2c95f9c1a5e63f692f99eaf88c))
* Set lowercase to time not change period for keyFigureText macro ([e92906e](https://github.com/statisticsnorway/mimir/commit/e92906e0c91bcfdc66508eaabde8ceaf351f0588))
* Set lowercase to time not change period for keyFigureText macro [MIM-2368] ([#3411](https://github.com/statisticsnorway/mimir/issues/3411)) ([e92906e](https://github.com/statisticsnorway/mimir/commit/e92906e0c91bcfdc66508eaabde8ceaf351f0588))


### Build System and dependencies

* Adjustments to release-please after first deploy [MIM-2227] ([#3396](https://github.com/statisticsnorway/mimir/issues/3396)) ([2c2de01](https://github.com/statisticsnorway/mimir/commit/2c2de016299b597db4152c514252a9118e40b451))
* Release please looking for wrong tag [MIM-2227] ([#3402](https://github.com/statisticsnorway/mimir/issues/3402)) ([ed9c413](https://github.com/statisticsnorway/mimir/commit/ed9c4130e1e247a8f23dd6c207519b38d12fa9e1))

## [2.32.0](https://github.com/statisticsnorway/mimir/compare/mimir-v2.31.0...mimir-v2.32.0) (2025-08-19)


### Features

* Add support for macro in article ingress [MIM-2353] ([#3386](https://github.com/statisticsnorway/mimir/issues/3386)) ([a72986e](https://github.com/statisticsnorway/mimir/commit/a72986e69fdba39fc746df5853360c839c431c83))
* Fetch XP Content data for Editorial Cards part [MIM-2058] ([#3341](https://github.com/statisticsnorway/mimir/issues/3341)) ([c1ec251](https://github.com/statisticsnorway/mimir/commit/c1ec251d9e2901803c89170c9afb4c2e0f62053b))
* Support ingress with macro ingress for profiledBox part [MIM-2352] ([#3392](https://github.com/statisticsnorway/mimir/issues/3392)) ([69e02aa](https://github.com/statisticsnorway/mimir/commit/69e02aa5139557468f62f0aa7dcb07ab29556d15))


### Bug Fixes

* Setting correct release please output variable ([a794c49](https://github.com/statisticsnorway/mimir/commit/a794c49935b3151fb199c326284f635706eda859))
* Setting correct release please output variable [MIM-2227] ([#3368](https://github.com/statisticsnorway/mimir/issues/3368)) ([a794c49](https://github.com/statisticsnorway/mimir/commit/a794c49935b3151fb199c326284f635706eda859))


### Build System and dependencies

* [MIM-2227] Modify prod deploy action to use generated changelog.md ([#3307](https://github.com/statisticsnorway/mimir/issues/3307)) ([9b8bd8b](https://github.com/statisticsnorway/mimir/commit/9b8bd8bf6785c775c800a932a21bf31f6c5e9611))
* bump @eslint/compat from 1.3.1 to 1.3.2 in the dependencies-patch-updates group ([#3374](https://github.com/statisticsnorway/mimir/issues/3374)) ([891be11](https://github.com/statisticsnorway/mimir/commit/891be113029d22a6da66a7f2480d8310197ab5ca))
* bump @eslint/compat in the dependencies-patch-updates group ([891be11](https://github.com/statisticsnorway/mimir/commit/891be113029d22a6da66a7f2480d8310197ab5ca))
* bump actions/download-artifact from 4 to 5 ([#3364](https://github.com/statisticsnorway/mimir/issues/3364)) ([d3c2558](https://github.com/statisticsnorway/mimir/commit/d3c2558db5abc097f25f5a4d690545a2f1fec5c7))
* bump commons-codec:commons-codec from 1.18.0 to 1.19.0 ([#3344](https://github.com/statisticsnorway/mimir/issues/3344)) ([63577f4](https://github.com/statisticsnorway/mimir/commit/63577f49587210269b9838205d3ca23909586489))
* bump cross-env from 7.0.3 to 10.0.0 ([#3347](https://github.com/statisticsnorway/mimir/issues/3347)) ([0dc97aa](https://github.com/statisticsnorway/mimir/commit/0dc97aa7b4b770ed045c69c64bf870295654401b))
* bump the dependencies-minor-updates group across 1 directory with 6 updates ([#3367](https://github.com/statisticsnorway/mimir/issues/3367)) ([fe0f66e](https://github.com/statisticsnorway/mimir/commit/fe0f66e6a88bee12a7b768ef0775daa675558c86))
* bump the dependencies-minor-updates group with 2 updates ([#3375](https://github.com/statisticsnorway/mimir/issues/3375)) ([c9278bd](https://github.com/statisticsnorway/mimir/commit/c9278bde0a49b3c15ba64901eb0900a9671c556a))
* bump the dependencies-patch-updates group across 1 directory with 3 updates ([#3366](https://github.com/statisticsnorway/mimir/issues/3366)) ([1a5f542](https://github.com/statisticsnorway/mimir/commit/1a5f5427e59b8dacf9ce96656e48310527be851c))
* bump the dependencies-patch-updates group with 7 updates ([#3387](https://github.com/statisticsnorway/mimir/issues/3387)) ([cd31394](https://github.com/statisticsnorway/mimir/commit/cd3139478995deeeb4b9238818a73600d2ae45ef))
* fix PR creation syntax ([60ab29e](https://github.com/statisticsnorway/mimir/commit/60ab29ed587c316bc563359c95656456a893f45c))
* fix PR creation syntax [MIM-2227] ([#3380](https://github.com/statisticsnorway/mimir/issues/3380)) ([60ab29e](https://github.com/statisticsnorway/mimir/commit/60ab29ed587c316bc563359c95656456a893f45c))
* fix syntax for output in GitHub workflow [MIM-2227] ([#3376](https://github.com/statisticsnorway/mimir/issues/3376)) ([5c17dd0](https://github.com/statisticsnorway/mimir/commit/5c17dd04b29a635125a12c86ee1310a3ce1c1171))
* fix typo in step reference in release workflow [MIM-2227] ([#3378](https://github.com/statisticsnorway/mimir/issues/3378)) ([7e0efc9](https://github.com/statisticsnorway/mimir/commit/7e0efc93a26249c71fed14565f6e74f9307a5ccd))
* fixed release workflow ([cbe9ddb](https://github.com/statisticsnorway/mimir/commit/cbe9ddbe7f937ff1d1831c920dbfe05749f89cc6))
* Fixed release workflow [MIM-2227] ([#3363](https://github.com/statisticsnorway/mimir/issues/3363)) ([90f0c8d](https://github.com/statisticsnorway/mimir/commit/90f0c8d345e95676446799ed634309a02defae92))
* tweak release workflow [MIM-2227] ([#3372](https://github.com/statisticsnorway/mimir/issues/3372)) ([cbe9ddb](https://github.com/statisticsnorway/mimir/commit/cbe9ddbe7f937ff1d1831c920dbfe05749f89cc6))
