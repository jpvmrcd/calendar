# Changelog

## [0.2.7](https://github.com/jpvmrcd/calendar/compare/calendar-v0.2.6...calendar-v0.2.7) (2027-01-02)


### Bug Fixes

* format dateISOString with ISO 8601 years ([d837675](https://github.com/jpvmrcd/calendar/commit/d8376754b6f063956d03a23450b6bb82fd240a91)), refs [#66](https://github.com/jpvmrcd/calendar/issues/66)
* restore state on callback errors and use element.ownerDocument ([5d44d35](https://github.com/jpvmrcd/calendar/commit/5d44d353de7465fc2178e9a92e39550b2e4a0aca))


### Miscellaneous

* **deps-dev:** bump ws to 8.23.4 ([5611719](https://github.com/jpvmrcd/calendar/commit/561171925fc74448c9f82f2ea303e951b2de5b66))

## [0.2.6](https://github.com/jpvmrcd/calendar/compare/calendar-v0.2.5...calendar-v0.2.6) (2027-01-02)


### Bug Fixes

* guard render edge cases and click target ([ea41a2d](https://github.com/jpvmrcd/calendar/commit/ea41a2dc2d9250f5a565701182402071c485b0ff))
* handle string args, null startDay, realms ([1febaac](https://github.com/jpvmrcd/calendar/commit/1febaac52d3ae59c8080a82b5051b57e1e0c3e47))
* use UTC date calculations to preserve years 0-99 ([dc6cab4](https://github.com/jpvmrcd/calendar/commit/dc6cab44e737ac850ca436c2996e52624c6998f8)), refs [#64](https://github.com/jpvmrcd/calendar/issues/64)


### Miscellaneous

* auto-bump README CDN version on release ([8604147](https://github.com/jpvmrcd/calendar/commit/86041472caf75e5ed2c0d778302ee4edb068551b))
* **deps-dev:** bump cross-spawn from 7.0.6 to 7.1.2 ([#60](https://github.com/jpvmrcd/calendar/issues/60)) ([d71eee7](https://github.com/jpvmrcd/calendar/commit/d71eee710e7b79ed2da9841b6e2c611876947caa))
* **deps-dev:** bump serialize-javascript from 7.1.1 to 7.1.2 ([#59](https://github.com/jpvmrcd/calendar/issues/59)) ([31ad215](https://github.com/jpvmrcd/calendar/commit/31ad21508d96f901ac81e2cd7359d3dbfcb115c6))
* **deps-dev:** bump ws from 8.18.3 to 8.21.1 ([#53](https://github.com/jpvmrcd/calendar/issues/53)) ([e67b79f](https://github.com/jpvmrcd/calendar/commit/e67b79f9caefd4e285c62c8d3a9cac1038b84324))
* **deps:** update all dependencies ([#45](https://github.com/jpvmrcd/calendar/issues/45)) ([cd8c3e1](https://github.com/jpvmrcd/calendar/commit/cd8c3e1f4729fad0629ee29f0c302129c5a1f027))
* **deps:** update all dependencies ([#52](https://github.com/jpvmrcd/calendar/issues/52)) ([656e92a](https://github.com/jpvmrcd/calendar/commit/656e92adc0db27f1620228e3b1ca14649abe26b3))
* drop IE11 support ([dc6812e](https://github.com/jpvmrcd/calendar/commit/dc6812e3afccc5286e4f628f23b643acf8f33db9))
* harden CI workflow and tidy configs ([2492ad0](https://github.com/jpvmrcd/calendar/commit/2492ad0f3ab932f41618233b394203c8e1a0b749))
* harden tests and add typecheck script ([5840ff0](https://github.com/jpvmrcd/calendar/commit/5840ff0db8b28c0a18c8fd701201737a42acc034))
* migrate tests and build to vitest and vite ([627f1b9](https://github.com/jpvmrcd/calendar/commit/627f1b9bce5bf2de3cdd24214882db1fd5d8d306))
* override vulnerable transitive dev dependencies ([#54](https://github.com/jpvmrcd/calendar/issues/54)) ([c093d44](https://github.com/jpvmrcd/calendar/commit/c093d4433ee389a47fc0e358940d14616d36d00e))
* pin DST highlight and untyped-arg tests ([599eaeb](https://github.com/jpvmrcd/calendar/commit/599eaeb2c33817a0f67de837ac5995da9d3c2f77))
* replace eslint with biome ([e289f52](https://github.com/jpvmrcd/calendar/commit/e289f52f111a2d473ec0127c5f78bc19d9db3d58))
* simplify CI caching and run build ([12a903b](https://github.com/jpvmrcd/calendar/commit/12a903b50de28658f86dec1589e0b13d54847a61))
* tidy tsconfig and enforce LF line endings ([15a0fef](https://github.com/jpvmrcd/calendar/commit/15a0fefc7d0f556fc23d406b97894cd4da94a121))
* update overridden vulnerable transitive dev dependencies ([#56](https://github.com/jpvmrcd/calendar/issues/56)) ([12787a3](https://github.com/jpvmrcd/calendar/commit/12787a39e860c862714c5f943a54e3e067996354))
* update overridden vulnerable transitive dev dependencies ([#57](https://github.com/jpvmrcd/calendar/issues/57)) ([4d1498c](https://github.com/jpvmrcd/calendar/commit/4d1498c99a8d7db486d41913a69dd18fb7d609f9))
* update overridden vulnerable transitive dev dependencies ([#58](https://github.com/jpvmrcd/calendar/issues/58)) ([9fa77ef](https://github.com/jpvmrcd/calendar/commit/9fa77ef25c1559999cbc80f8607098e5b4e60b47))

## [0.2.5](https://github.com/jpvmrcd/calendar/compare/calendar-v0.2.4...calendar-v0.2.5) (2026-05-10)


### Miscellaneous

* fix publish error ([#49](https://github.com/jpvmrcd/calendar/issues/49)) ([bf19d44](https://github.com/jpvmrcd/calendar/commit/bf19d444155ed81f4a0e626300d5a8930d4282c3))

## [0.2.4](https://github.com/jpvmrcd/calendar/compare/calendar-v0.2.3...calendar-v0.2.4) (2026-05-10)


### Miscellaneous

* fix TypeScript 6 errors ([#47](https://github.com/jpvmrcd/calendar/issues/47)) ([83850d2](https://github.com/jpvmrcd/calendar/commit/83850d20a3382426171b987d608d64a2a6213dc0))

## [0.2.3](https://github.com/jpvmrcd/calendar/compare/calendar-v0.2.2...calendar-v0.2.3) (2026-05-10)


### Miscellaneous

* **deps-dev:** bump @babel/plugin-transform-modules-systemjs ([#46](https://github.com/jpvmrcd/calendar/issues/46)) ([bc3a2b6](https://github.com/jpvmrcd/calendar/commit/bc3a2b68f38fe31acefa525d530d8cd573f44442))
* **deps:** update all dependencies ([#41](https://github.com/jpvmrcd/calendar/issues/41)) ([8b8144a](https://github.com/jpvmrcd/calendar/commit/8b8144ad6bfcea519aa61c8db629eb47a1fe7e30))

## [0.2.2](https://github.com/jpvmrcd/calendar/compare/calendar-v0.2.1...calendar-v0.2.2) (2026-04-02)


### Miscellaneous

* update npm-publish.yml to include id-token permission ([#42](https://github.com/jpvmrcd/calendar/issues/42)) ([89eb76b](https://github.com/jpvmrcd/calendar/commit/89eb76b3d780c1595f62b5999a26efabbb0d339e))

## [0.2.1](https://github.com/jpvmrcd/calendar/compare/calendar-v0.2.0...calendar-v0.2.1) (2026-03-31)


### Miscellaneous

* **deps-dev:** bump flatted from 3.2.9 to 3.4.2 ([#38](https://github.com/jpvmrcd/calendar/issues/38)) ([217fe52](https://github.com/jpvmrcd/calendar/commit/217fe52a7f63c5e8bc38e73e14a572c5ca23bbba))
* **deps-dev:** bump form-data from 4.0.0 to 4.0.4 ([#30](https://github.com/jpvmrcd/calendar/issues/30)) ([3279180](https://github.com/jpvmrcd/calendar/commit/327918087b16f67f9678a4551a39ce2f53fc7df2))
* **deps-dev:** bump serialize-javascript from 7.0.4 to 7.0.5 ([#40](https://github.com/jpvmrcd/calendar/issues/40)) ([ec4c54a](https://github.com/jpvmrcd/calendar/commit/ec4c54a9daaf9d1ad9b9108de7d85388b51b8dcf))
* **deps:** bump minimatch ([#36](https://github.com/jpvmrcd/calendar/issues/36)) ([fff48a7](https://github.com/jpvmrcd/calendar/commit/fff48a768ad7d5394a35fd5e9d6a84e0eadf4278))
* **deps:** bump picomatch ([#39](https://github.com/jpvmrcd/calendar/issues/39)) ([1d8a00f](https://github.com/jpvmrcd/calendar/commit/1d8a00f5fcc5b33042e7a57b93f3e632d5ab3f27))
* **deps:** bump serialize-javascript and @rollup/plugin-terser ([#37](https://github.com/jpvmrcd/calendar/issues/37)) ([074800b](https://github.com/jpvmrcd/calendar/commit/074800bb627efdd9f5e087b14e501de2a8cbedce))
* **deps:** bump serialize-javascript from 6.0.1 to 6.0.2 ([#25](https://github.com/jpvmrcd/calendar/issues/25)) ([dbee170](https://github.com/jpvmrcd/calendar/commit/dbee170c30364b2908fa4b9adb0cbb9b190bb783))
* **deps:** update all dependencies ([#20](https://github.com/jpvmrcd/calendar/issues/20)) ([e357835](https://github.com/jpvmrcd/calendar/commit/e3578354d59002b7588b39452b5d736fb690fe57))
* **deps:** update all dependencies ([#26](https://github.com/jpvmrcd/calendar/issues/26)) ([62527be](https://github.com/jpvmrcd/calendar/commit/62527be750c480ad0dfd63a7c83576ebcd7553ae))
* **deps:** update all dependencies ([#29](https://github.com/jpvmrcd/calendar/issues/29)) ([d17a391](https://github.com/jpvmrcd/calendar/commit/d17a39119e840acae908a410814db2b1f37e38bb))
* **deps:** update all dependencies ([#32](https://github.com/jpvmrcd/calendar/issues/32)) ([ab547ee](https://github.com/jpvmrcd/calendar/commit/ab547eea0b6d36e5267276cc286f9684e36f09fc))
* **deps:** update all dependencies ([#33](https://github.com/jpvmrcd/calendar/issues/33)) ([c6dddf0](https://github.com/jpvmrcd/calendar/commit/c6dddf0ad6369dc0e3b482cb4967742682f05822))
* **deps:** update all dependencies ([#34](https://github.com/jpvmrcd/calendar/issues/34)) ([0fc33e2](https://github.com/jpvmrcd/calendar/commit/0fc33e2d9917d5793fcd48672c590bbe3ef3db86))
* **deps:** update dependency rollup to v4.59.0 [security] ([#35](https://github.com/jpvmrcd/calendar/issues/35)) ([b5ac441](https://github.com/jpvmrcd/calendar/commit/b5ac4410110797457fecc68988090d6982572900))
* fix release please permissions ([#31](https://github.com/jpvmrcd/calendar/issues/31)) ([7e4e7bf](https://github.com/jpvmrcd/calendar/commit/7e4e7bf8ee3a54df4d45b1775e2607640c8a00b6))

## [0.2.0](https://github.com/jpvmrcd/calendar/compare/calendar-v0.1.2...calendar-v0.2.0) (2024-10-14)


### Features

* add OnHeaderCellAddedArgs ([#22](https://github.com/jpvmrcd/calendar/issues/22)) ([aa6b8cc](https://github.com/jpvmrcd/calendar/commit/aa6b8cc17902e59b6a52fa0c91c62acebc41215a))

## [0.1.2](https://github.com/jpvmrcd/calendar/compare/v0.1.1...calendar-v0.1.2) (2024-09-24)


### Miscellaneous

* bootstrap releases for path: . ([#16](https://github.com/jpvmrcd/calendar/issues/16)) ([d463341](https://github.com/jpvmrcd/calendar/commit/d46334144f568cb96064a491772329d8a510752b))
* **deps:** update all dependencies ([#13](https://github.com/jpvmrcd/calendar/issues/13)) ([3971342](https://github.com/jpvmrcd/calendar/commit/3971342a2e292de726fa2cafe369411b6acd4996))
* **deps:** update all dependencies ([#15](https://github.com/jpvmrcd/calendar/issues/15)) ([4607dfa](https://github.com/jpvmrcd/calendar/commit/4607dfaa5e95b8df5ada5d092a03b7cf7b5f1f7d))
* **deps:** update all dependencies ([#17](https://github.com/jpvmrcd/calendar/issues/17)) ([92a4e0b](https://github.com/jpvmrcd/calendar/commit/92a4e0bddff86ee6e13f03520a89ab4ccbd9ea15))
* **deps:** update all dependencies ([#18](https://github.com/jpvmrcd/calendar/issues/18)) ([aa02aee](https://github.com/jpvmrcd/calendar/commit/aa02aeeb64ca093bda8c0b8bd492b244a7b14e0f))
* **deps:** update all dependencies ([#19](https://github.com/jpvmrcd/calendar/issues/19)) ([e0955b8](https://github.com/jpvmrcd/calendar/commit/e0955b867ffbb01a6beb183b4b0ff7e740512654))
* **deps:** update dependency rollup to v4.22.4 [security] ([#21](https://github.com/jpvmrcd/calendar/issues/21)) ([6676792](https://github.com/jpvmrcd/calendar/commit/6676792ff6dce959d2a756ba747deea441a518b1))

## [0.1.1](https://github.com/jpvmrcd/calendar/compare/v0.1.0...v0.1.1) (2023-11-01)


### Miscellaneous

* **deps:** update all dependencies ([d484650](https://github.com/jpvmrcd/calendar/commit/d484650c71188a8e7682881fcd47f01b91e376ef))
* **deps:** update all dependencies ([#5](https://github.com/jpvmrcd/calendar/issues/5)) ([ef12d47](https://github.com/jpvmrcd/calendar/commit/ef12d476f76e2e630312c2d1539b2985c86f5be5))
* **deps:** update all dependencies ([#6](https://github.com/jpvmrcd/calendar/issues/6)) ([785baaf](https://github.com/jpvmrcd/calendar/commit/785baaf6fc860fc052718aa512a6354f9c01b580))
* **deps:** update all dependencies ([#7](https://github.com/jpvmrcd/calendar/issues/7)) ([f0b8ad4](https://github.com/jpvmrcd/calendar/commit/f0b8ad466dd22ec00c260c100d03f12a3e9d5aa8))
* **deps:** update all dependencies ([#8](https://github.com/jpvmrcd/calendar/issues/8)) ([906966d](https://github.com/jpvmrcd/calendar/commit/906966d8d2cb3eff8b4cc92d7afd50a384a68f97))
* **deps:** update all dependencies ([#9](https://github.com/jpvmrcd/calendar/issues/9)) ([7691f41](https://github.com/jpvmrcd/calendar/commit/7691f41c511c44b276cffe007461b42538976566))
* **deps:** update typescript-eslint, eslint, & rollup ([a65ba05](https://github.com/jpvmrcd/calendar/commit/a65ba0556fcd71cd38d8035fff07d36b26bf8189))
* resolve package update errors ([040f807](https://github.com/jpvmrcd/calendar/commit/040f807efbb621c2dc158534851de50a54b15e81))
* update README.md ([6bc2e70](https://github.com/jpvmrcd/calendar/commit/6bc2e7066bb4def0239637448347c375fef74d52))

## 0.1.0 (2021-07-25)


### Features

* calendar implementation ([43c9a71](https://www.github.com/jpvmrcd/calendar/commit/43c9a7152b47ba4f39fcf57603cde5a97a6ce3e0))
* configure renovate ([#1](https://www.github.com/jpvmrcd/calendar/issues/1)) ([49c986b](https://www.github.com/jpvmrcd/calendar/commit/49c986b5d89da3c046881d09ffa458e1a45cb4a8))
