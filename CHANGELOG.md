# Changelog

## [9.7.0](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v9.6.0...v9.7.0) (2026-12-25)


### Features

* added retries for server errors ([#347](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/347)) ([73f9c5f](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/73f9c5fa764f2e2efa00386f45eda44454c261ea))


### Dependency Updates

* **Security:** Drop the unused npm and install dev dependencies [SECURITY] ([#346](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/346)) ([e11807c](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/e11807cc01415caaed8dd14e7094df488656e851))
* Update dependency semver to v7.8.6 [SECURITY] ([#344](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/344)) ([38ff5b8](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/38ff5b8f3e01a1e75a6a8fa6086b57e8183e3af6))

## [9.6.0](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v9.5.0...v9.6.0) (2026-12-08)


### Features

* add InMemoryHandler for offline handlers without a filesystem ([#299](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/299)) ([35436f2](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/35436f26e976a85cb6eba46ffb6d1f65ec1cb834))


### CI

* Add explicit GITHUB_TOKEN permissions to pull request workflow ([#340](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/340)) ([7868f40](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/7868f401b90f267e172c058b0179a1d98cf4711c))
* Publish from a protected environment and pin actions ([#341](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/341)) ([c8b84ab](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/c8b84abf5ee2f0f48e27c9a484a66aede09f1281))
* Update sdk-spec to v0.10.1 ([#342](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/342)) ([1d09d82](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/1d09d8277f43df66de500165721ea8735793e634))


### Dependency Updates

* update dependency vite to ~8.1.0 [security] ([#338](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/338)) ([b8f1390](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/b8f13900cc732da4295c323c9b79ae17aec2816d))


### Other

* remove release-please workflow ([#333](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/333)) ([6a85759](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/6a8575921431b7bec53ce10c25275a0946596185))
* Use the shared Renovate preset ([#337](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/337)) ([f77b974](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/f77b97413d26e82ed7519e7f338d490885bb8d4a))

## [9.5.0](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v9.4.0...v9.5.0) (2026-11-20)


### Features

* Every SDK includes `reason` in responses for identity and environment flags ([#327](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/327)) ([957b1e8](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/957b1e8c3eb54191b76d6c0dee40df379a526a10))

## [9.4.0](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v9.3.0...v9.4.0) (2026-11-13)


### Features

* Deliver events with retries, a bounded buffer and a close timeout ([#325](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/325)) ([0a9b9ed](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/0a9b9ed953b7b9f2b9f169d354228bd24b94fad6))


### Other

* **deps-dev:** bump source-map-js from 1.2.1 to 1.2.2 ([#306](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/306)) ([65ae046](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/65ae0466921b811ffde835c275cb545518115b4a))

## [9.3.0](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v9.2.0...v9.3.0) (2026-11-06)


### Features

* Record exposures under local evaluation ([#318](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/318)) ([467dc54](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/467dc54dad6c7dfd03461e50169dfdc37208e68b))


### Other

* **deps-dev:** bump undici from 6.28.0 to 6.29.1 ([#312](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/312)) ([0cc92c2](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/0cc92c2388685c479581fc4b4fd70f7315055cad))
* Let Renovate keep updating spec bumps the webhook handler commits to ([#319](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/319)) ([ee89f5a](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/ee89f5a5ba3fadad0a2a89ca902534f597187cda))

## [9.2.0](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v9.1.0...v9.2.0) (2026-11-02)


### Features

* Evaluate flags that depend on other flags in local evaluation ([#314](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/314)) ([40ea291](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/40ea29161bc369bd2f1bcd3b753ca5e94305f4bb))


### CI

* Benchmark the SDK with CodSpeed ([#313](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/313)) ([c386862](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/c3868627b539ae7a1dc72eb65c7d73995ad4030b))
* Compile benchmarked code before CodSpeed measures it ([#315](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/315)) ([7b2bd9a](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/7b2bd9a01d6b33ddac9a7f0e05bf3ecae5e65add))
* Label Renovate's SDK spec bump PRs ([#309](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/309)) ([c9f5df1](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/c9f5df1a337f8b5d3e8efb275e071ee62c2daa7e))
* Run the Flagsmith SDK behavioural spec ([#307](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/307)) ([089838b](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/089838b3d84e56a1e7f46d6fc09f151a79352b04))

## [9.1.0](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v9.0.3...v9.1.0) (2026-09-25)


### Features

* experimentation support ([#301](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/301)) ([650acb7](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/650acb754a8718fa0b260c8bae1fcb8855ec5b58))


### Other

* **deps-dev:** bump js-yaml from 4.3.1 to 4.3.2 ([#298](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/298)) ([4a55b18](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/4a55b1823d456bf396507ad5c1054a74d560982d))

## [9.0.3](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v9.0.2...v9.0.3) (2026-09-02)


### Bug Fixes

* fall back to unknown version if SDK_VERSION is unavailable ([#296](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/296)) ([3c1fd29](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/3c1fd29f5e689a9bfb63653aceca5b488e393e17))

## [9.0.2](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v9.0.1...v9.0.2) (2026-09-02)


### Bug Fixes

* inline SDK version instead of reading package.json at runtime ([#294](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/294)) ([2afee6c](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/2afee6c816dbcfaf675e15bf002062b21bda9dbd))

## [9.0.1](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v9.0.0...v9.0.1) (2026-08-28)


### CI

* track engine-test-data semver tags via Renovate ([#283](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/283)) ([49849f1](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/49849f1f0b147ee7564f448b2e7a5bdb2b47112d))


### Dependency Updates

* Patch vite and brace-expansion advisories ([#291](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/291)) ([48e57c1](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/48e57c11fda4478d4a0708526127f6adea879bb5))


### Other

* **deps-dev:** bump js-yaml from 4.2.0 to 4.3.1 ([#289](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/289)) ([17f2da9](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/17f2da980ac145cb10628bd971ed028a0187d4ee))
* **deps-dev:** bump postcss from 8.5.15 to 8.5.26 ([#290](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/290)) ([21b80a4](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/21b80a4fe55ebf02c96841a7add81f0803f7e880))
* **deps-dev:** bump undici from 6.27.0 to 6.28.0 ([#288](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/288)) ([ebf292f](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/ebf292fc97b63449bdd5cb7a23d72eef9d77bc86))

## [9.0.0](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v8.1.2...v9.0.0) (2026-07-08)


### ⚠ BREAKING CHANGES

* migrate npm package to @flagsmith organization scope ([#270](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/270))

### Features

* migrate npm package to [@flagsmith](https://github.com/flagsmith) organization scope ([#270](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/270)) ([29ffeb1](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/29ffeb18be4ebeef3c568dc0e4761971024efcb0))

## [8.1.2](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v8.1.1...v8.1.2) (2026-07-08)


### Other

* **deps-dev:** bump esbuild from 0.28.0 to 0.28.1 ([#281](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/281)) ([1f4f811](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/1f4f8114d69d52d9d18996c03aaaa081be6b9545))
* **deps-dev:** bump undici from 6.24.0 to 6.27.0 ([#275](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/275)) ([a7682af](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/a7682af343c06c8ca333210ece7f347935b994e8))
* **deps:** bump vite, @vitest/coverage-v8 and vitest ([#261](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/261)) ([8b43434](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/8b43434e983228ccda401d098a18fd1d2ca62527))

## [8.1.1](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v8.1.0...v8.1.1) (2026-06-25)


### Bug Fixes

* handle BigInt variant priority in local evaluation of multivariate identity overrides ([#279](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/279)) ([7d2b2fd](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/7d2b2fdd9e46f87588ffd78a08b51e28b787a0b5))
* respect rule type for sub-rules in segment evaluation ([#266](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/266)) ([468c2b5](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/468c2b57f44edcd7a735859b6ce6d23436ac9c5a))


### CI

* setup Renovate for engine-test-data tracking ([#264](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/264)) ([8743f06](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/8743f06437954283ba29be962bab6a4a2883d659))


### Other

* **deps-dev:** bump js-yaml from 4.1.1 to 4.2.0 ([#276](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/276)) ([a483d62](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/a483d626d5d2f8c1cf239758bf92a14db39bb4d3))
* **deps:** bump postcss from 8.5.1 to 8.5.15 ([#269](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/269)) ([d5e1a6f](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/d5e1a6fbfc7fd0d48a0ce81c0c9bee57cb7e7cd6))
* **deps:** bump tar and npm ([#274](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/274)) ([dda4000](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/dda4000d9077043f6d9f2ea512dc2304490be6a1))

## [8.1.0](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v8.0.2...v8.1.0) (2026-04-20)


### Bug Fixes

* include-identity-traits-in-cache-key ([#262](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/262)) ([1526afc](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/1526afc68c69608efb4df6ec7ce2a7b9713d2693))


### Other

* **deps-dev:** bump lodash from 4.17.21 to 4.18.1 ([#260](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/260)) ([9c2e12c](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/9c2e12cb122da8202bfe317634505bf00ee3c3c8))
* **deps-dev:** bump undici from 6.21.2 to 6.24.0 ([#251](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/251)) ([4edd7a9](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/4edd7a9f02f5020472761dde77f1d0dfcd057156))
* **deps:** bump picomatch ([#258](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/258)) ([a84227b](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/a84227b26ef26f08cd20de62c6fd4eaedb4fa77b))
* **deps:** bump rollup from 4.34.6 to 4.59.0 ([#249](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/249)) ([90d3a0e](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/90d3a0e0b1fbdcfd8d27a4ebddc860fd745ebd2a))
* release 8.1.0 ([#263](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/263)) ([c7f625e](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/c7f625e859c4d5c6b3ef85558201500cd6e9b5cf))

## [8.0.2](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v8.0.1...v8.0.2) (2026-03-19)


### Bug Fixes

* Missing variants in feature engine context ([#257](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/257)) ([7e191b8](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/7e191b8fff2634e58ff4ade92d4729b0b51ed6dc))


### Other

* **deps:** bump minimatch and npm ([#255](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/255)) ([c18c3b3](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/c18c3b357243df72708fdc3e0184589b25efa8a1))

## [8.0.1](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v8.0.0...v8.0.1) (2026-03-16)


### Bug Fixes

* unwrap TraitConfig values in local evaluation before segment matching ([#252](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/252)) ([4e37994](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/4e37994829bb741665a26aa38d543bebe51231d8))

## [8.0.0](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v7.0.3...v8.0.0) (2026-02-25)


### ⚠ BREAKING CHANGES

* remove node18 support and update pino ([#220](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/220))

### Bug Fixes

* **CVE-2026-1615:** Replace jsonpath with jsonpath-plus to fix security vulnerability ([#247](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/247)) ([56a285c](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/56a285c610a51f1fe3f7d2cd561566d3aa1c6018))


### Dependency Updates

* remove node18 support and update pino ([#220](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/220)) ([a246c06](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/a246c066b062d5897abead34c0f1b8ee1d687d20))


### Other

* Remove amannn/action-semantic-pull-request workflow ([#243](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/243)) ([980728a](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/980728a380518e123e7ce8f6ede98842c915fcae))

## [7.0.3](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v7.0.2...v7.0.3) (2026-01-21)


### Dependency Updates

* bump glob and npm ([#233](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/233)) ([17802df](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/17802dfafc10874a17dbb3804c0a4e91722864d8))
* bump js-yaml from 4.1.0 to 4.1.1 ([#223](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/223)) ([7235792](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/7235792a10bb1a8ca3ffc1144697cd7654ec5c4e))
* bump tar and npm ([#232](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/232)) ([bb34fb5](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/bb34fb5e53dff9003794df9d476674bf9fbb2e10))

## [7.0.2](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v7.0.1...v7.0.2) (2025-12-02)


### CI

* use-nvmrc-for-version ([#236](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/236)) ([a56f073](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/a56f0736f6c31d3c273932ede8204710de7cf853))

## [7.0.1](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v7.0.0...v7.0.1) (2025-12-02)


### CI

* use-latest-npm ([#234](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/234)) ([6a741f3](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/6a741f3b12af3bea31150561dee1e6f7c7045e56))

## [7.0.0](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v6.2.0...v7.0.0) (2025-12-02)


### ⚠ BREAKING CHANGES

* implement context values ([#203](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/203))

### Features

* implement context values ([#203](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/203)) ([41258f2](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/41258f2e24ef7e89207a0f10116ffbd1229c0a30))
* removed-feature-key-and-segment-key-from-schema ([#210](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/210)) ([014f38b](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/014f38bf33af77fb706e4e130e8a571914632408))


### Bug Fixes

* exclude-identities-when-traits-is-undefined ([#230](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/230)) ([f7488e1](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/f7488e17fe524111dd18c06a30be1c44ae15ec5d))
* fix-mv-evaluation ([#222](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/222)) ([ae1fb7e](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/ae1fb7eb0551defd0823c94d37b860be7eb88a5d))
* properly-map-environment-name ([#226](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/226)) ([3c1d200](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/3c1d200e656ec9926fdc6d4627bb259963d06a2e))
* removed-dango-id-usage-in-mapper ([#229](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/229)) ([29c7613](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/29c761370a7e8d6d733a45293c60297843e7e1e7))
* use-default-on-jsonpath-import ([#231](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/231)) ([7a8d949](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/7a8d9498fbc0297c881b3f32fc8d0d024fe8366f))


### CI

* use NPM trusted publishing ([#217](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/217)) ([7d01563](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/7d015635f4bc41246519799dddaea7ff8da2c50a))

## [6.2.0](https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v6.1.0...v6.2.0) (2025-11-04)


### Features

* add user agent to requests ([#206](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/206)) ([ef2b97a](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/ef2b97a3022a5feeb96c3ccdb8009ae89b582d0b))

### Bug Fixes

* handle environment documentation pagination ([#205](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/205)) ([a83d3a5](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/a83d3a5789abbc47abc2a95d07a19756ab7befbb))


### CI

* add release please configuration ([#190](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/190)) ([946f911](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/946f911e3c9d7df21bd7e5c6df5f9f92927e5e59))


### Docs

* removing hero image from SDK readme ([#194](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/194)) ([bc71d40](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/bc71d40bdfa319b5333c18f4f9eacbe90b6fad0d))


### Other

* add root CODEOWNERS ([#200](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/200)) ([e81cc00](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/e81cc00f1de35e0884b2cfc70c6cf54a75a3426c))
* versioned test data ([#197](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/197)) ([9fb5c12](https://github.com/Flagsmith/flagsmith-nodejs-client/commit/9fb5c127a2b56503ba876da2466c24e5ceff1d3f))

<a id="v6.1.0"></a>

## [v6.1.0](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v6.1.0) - 2025-06-18

## What's Changed

-   Bump undici from 6.21.1 to 6.21.2 by [@dependabot](https://github.com/dependabot) in [#184](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/184)
-   feat: Export FeatureModel to enable custom offline handler by [@phiggins](https://github.com/phiggins) in [#187](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/187)
-   Update test running instructions in README and other housekeeping by [@phiggins](https://github.com/phiggins) in [#186](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/186)
-   Bump vite from 5.4.18 to 5.4.19 by [@dependabot](https://github.com/dependabot) in [#185](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/185)
-   feat: Export BaseFlag, FlagsmithConfig, FlagsmithValue, TraitConfig types by [@rolodato](https://github.com/rolodato) in [#188](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/188)

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v6.0.1...v6.1.0

[Changes][v6.1.0]

<a id="v6.0.1"></a>

## [v6.0.1](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v6.0.1) - 2025-04-24

## What's Changed

-   Remove uses of `any` in models.ts by [@phiggins](https://github.com/phiggins) in [#180](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/180)
-   Bump esbuild from 0.14.54 to 0.25.0 by [@dependabot](https://github.com/dependabot) in [#175](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/175)
-   Bump vite from 5.4.14 to 5.4.18 by [@dependabot](https://github.com/dependabot) in [#182](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/182)

## New Contributors

-   [@phiggins](https://github.com/phiggins) made their first contribution in [#180](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/180)

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v6.0.0...v6.0.1

[Changes][v6.0.1]

<a id="v6.0.0"></a>

## [v6.0.0](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v6.0.0) - 2025-03-24

## What's Changed

### BREAKING CHANGES

-   `Flagsmith.environment` was removed. Use `getEnvironment` instead. This returns a Promise, and not a reference to the environment which could be uninitialised.
-   `onEnvironmentChange` handlers can now be invoked with an `undefined` environment if an error occurred.
-   The `Flagsmith` client now returns an error if initialised with local evaluation enabled but without a server-side SDK key. Previously, it would log an error and continue.

### New features

-   Added a new `requestRetryDelayMilliseconds` which controls how long the SDK will wait before retrying any failed HTTP requests. Previously, this was hard-coded to always be 1 second.
-   Added a `getEnvironment` method which returns the SDK's current local environment state as a Promise.

### Bug fixes

-   `getIdentityFlags` now uses any provided default flag handler if it fails, instead of just returning an error.
-   Setting `environmentRefreshInterval` to `0` now prevents any environment polling from happening.
-   Fixed a bug where if the SDK initially failed to fetch the environment document, then `getIdentityFlags` would always fail with an error even if the environment was later fetched successfully (https://github.com/Flagsmith/flagsmith-nodejs-client/issues/177).

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v5.1.1...v6.0.0

[Changes][v6.0.0]

<a id="v5.1.1"></a>

## [v5.1.1](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v5.1.1) - 2025-02-10

## What's Changed

-   Bump undici from 6.19.8 to 6.21.1 by [@dependabot](https://github.com/dependabot) in [#170](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/170)
-   Bump vite from 5.4.8 to 5.4.14 by [@dependabot](https://github.com/dependabot) in [#171](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/171)
-   Bump vitest and @vitest/coverage-v8 by [@dependabot](https://github.com/dependabot) in [#173](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/173)

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v5.1.0...v5.1.1

[Changes][v5.1.1]

<a id="v5.1.0"></a>

## [v5.1.0](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v5.1.0) - 2025-01-20

## What's Changed

-   feat: Allow configuring analytics API endpoint separate from flags API by [@rolodato](https://github.com/rolodato) in [#168](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/168)
-   ci: Run tests on currently maintained Node LTS versions by [@rolodato](https://github.com/rolodato) in [#169](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/169)

## Deprecated

The [`baseApiUrl` constructor argument of `AnalyticsProcessor`](https://www.tsdocs.dev/docs/flagsmith-nodejs/5.0.1/classes/AnalyticsProcessor.html#constructor) is now deprecated. Instead, pass the full URL to the analytics endpoint using the `analyticsUrl` parameter. This deprecation only affects you if you are manually managing analytics, rather than having the SDK do it for you using the `enableAnalytics` option.

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v5.0.1...v5.1.0

[Changes][v5.1.0]

<a id="v5.0.1"></a>

## [v5.0.1](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v5.0.1) - 2025-01-14

## What's Changed

-   fix: Return 0 as number flag value instead of undefined by [@rolodato](https://github.com/rolodato) in [#167](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/167)

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v5.0.0...v5.0.1

[Changes][v5.0.1]

<a id="v5.0.0"></a>

## [v5.0.0](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v5.0.0) - 2024-11-28

## What's Changed

-   fix: Export offline handler types by [@rolodato](https://github.com/rolodato) in [#166](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/166)
-   feat!: Simplify FlagsmithCache interface by [@rolodato](https://github.com/rolodato) in [#165](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/165)

## BREAKING CHANGES

The `FlagsmithCache` interface has been simplified. In practice, this will not affect most users:

-   Removed `has` method
-   Removed `ttl` parameter from `set`
-   Changed `set` return type to `Promise<void>`
-   Changed `get` return type to `Promise<Flags | undefined>`

`FlagsmithCache` since 5.0.0: https://www.tsdocs.dev/docs/flagsmith-nodejs/5.0.0/interfaces/FlagsmithCache.html
`FlagsmithCache` prior to 5.0.0: https://www.tsdocs.dev/docs/flagsmith-nodejs/4.0.0/interfaces/FlagsmithCache.html

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v4.0.0...v5.0.0

[Changes][v5.0.0]

<a id="v4.0.0"></a>

## [v4.0.0](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v4.0.0) - 2024-11-07

## What's Changed

-   feat: Support transient identities and traits by [@novakzaballa](https://github.com/novakzaballa) in [#158](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/158)
-   feat!: Custom fetch support, remove node-fetch, ESM+CJS dual build, migrate to vitest, TS fixes, test improvements by [@rolodato](https://github.com/rolodato) in [#162](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/162)
-   feat!: Remove all uses of CJS, add named Flagsmith export by [@rolodato](https://github.com/rolodato) in [#163](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/163)

### BREAKING CHANGES

Node.js 18 or later is now required.

`Flagsmith` is now a named export and not a default export. This only changes how you import the Flagsmith Node.js SDK and not how you use it.

In 3.x and earlier, `Flagsmith` is the default export:

```js
// ES modules
import Flagsmith from 'flagsmith-nodejs';
```

```js
// CommonJS
const Flagsmith = require('flagsmith-nodejs');
```

In 4.x, you must use the named export:

```js
// ES modules
import { Flagsmith } from 'flagsmith-nodejs';
```

```js
// CommonJS
const { Flagsmith } = require('flagsmith-nodejs');
```

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v3.3.3...v4.0.0

[Changes][v4.0.0]

<a id="v3.3.3"></a>

## [v3.3.3](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v3.3.3) - 2024-07-12

## What's Changed

-   Cancel timeout when it is no longer needed by [@wheineman-sunrun](https://github.com/wheineman-sunrun) in [#141](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/141)

## New Contributors

-   [@wheineman-sunrun](https://github.com/wheineman-sunrun) made their first contribution in [#141](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/141)

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v3.3.2...v3.3.3

[Changes][v3.3.3]

<a id="v3.3.2"></a>

## [v3.3.2](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v3.3.2) - 2024-05-23

## What's Changed

-   fix: handle null traits for regex evaluations by [@matthewelwell](https://github.com/matthewelwell) in [#152](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/152)

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v3.3.1...v3.3.2

[Changes][v3.3.2]

<a id="v3.3.1"></a>

## [v3.3.1](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v3.3.1) - 2024-05-08

## What's Changed

-   fix: only flush analytics once if requested concurrently by [@rolodato](https://github.com/rolodato) in [#148](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/148)
-   fix: error evaluating CONTAINS / NOT_CONTAINS for null traits by [@matthewelwell](https://github.com/matthewelwell) in [#150](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/150)
-   Bump version 3.3.1 by [@matthewelwell](https://github.com/matthewelwell) in [#151](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/151)

## New Contributors

-   [@rolodato](https://github.com/rolodato) made their first contribution in [#148](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/148)

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v3.3.0...v3.3.1

[Changes][v3.3.1]

<a id="v3.3.0"></a>

## [Version 3.3.0 (v3.3.0)](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v3.3.0) - 2024-04-19

## What's Changed

-   feat: Identity overrides in local evaluation mode by [@khvn26](https://github.com/khvn26) in [#143](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/143)
-   Bump @babel/traverse from 7.17.3 to 7.23.2 by [@dependabot](https://github.com/dependabot) in [#137](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/137)
-   chore: export FlagsmithConfig from index by [@novakzaballa](https://github.com/novakzaballa) in [#139](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/139)
-   chore: remove examples by [@dabeeeenster](https://github.com/dabeeeenster) in [#145](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/145)

## New Contributors

-   [@khvn26](https://github.com/khvn26) made their first contribution in [#143](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/143)

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v3.2.0...v3.3.0

[Changes][v3.3.0]

<a id="v3.2.0"></a>

## [Version 3.2.0 (v3.2.0)](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v3.2.0) - 2023-10-25

## What's Changed

-   feat: offline-mode by [@novakzaballa](https://github.com/novakzaballa) in [#136](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/136)

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v3.1.1...v3.2.0

[Changes][v3.2.0]

<a id="v3.1.1"></a>

## [Version 3.1.1 (v3.1.1)](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v3.1.1) - 2023-08-21

## What's Changed

-   fix: Default requestTimeout by [@novakzaballa](https://github.com/novakzaballa) in [#133](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/133)

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v3.1.0...v3.1.1

[Changes][v3.1.1]

<a id="v3.1.0"></a>

## [Version 3.1.0 (v3.1.0)](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v3.1.0) - 2023-08-07

## What's Changed

-   Add 10 secs by default to requestTimeoutSeconds by [@novakzaballa](https://github.com/novakzaballa) in [#128](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/128)
-   Bump version to 3.1.0 by [@novakzaballa](https://github.com/novakzaballa) in [#129](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/129)
-   Bump word-wrap from 1.2.3 to 1.2.4 by [@dependabot](https://github.com/dependabot) in [#127](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/127)
-   Bump tough-cookie from 4.0.0 to 4.1.3 by [@dependabot](https://github.com/dependabot) in [#125](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/125)
-   Lazily calculate the hash by [@eldar-gamisoniya](https://github.com/eldar-gamisoniya) in [#130](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/130)

## New Contributors

-   [@novakzaballa](https://github.com/novakzaballa) made their first contribution in [#128](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/128)
-   [@eldar-gamisoniya](https://github.com/eldar-gamisoniya) made their first contribution in [#130](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/130)

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v3.0.1...v3.1.0

[Changes][v3.1.0]

<a id="v3.0.1"></a>

## [Version 3.0.1 (v3.0.1)](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v3.0.1) - 2023-06-27

## What's Changed

-   Fix deploy action by [@kyle-ssg](https://github.com/kyle-ssg) in [#121](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/121)
-   Bump semver from 7.3.7 to 7.5.2 by [@dependabot](https://github.com/dependabot) in [#122](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/122)

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v3.0.0...v3.0.1

[Changes][v3.0.1]

<a id="v3.0.0"></a>

## [Version 3.0.0 (v3.0.0)](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v3.0.0) - 2023-06-15

## What's Changed

-   **BREAKING CHANGE**: Ensure percentage split evaluations are consistent by [@matthewelwell](https://github.com/matthewelwell) in [#119](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/119)

WARNING: We modified the local evaluation behaviour. You may see different flags returned to identities attributed to your percentage split-based segments after upgrading to this version.

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v2.5.2...v3.0.0

[Changes][v3.0.0]

<a id="v2.5.2"></a>

## [Version 2.5.2 (v2.5.2)](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v2.5.2) - 2023-03-07

## What's Changed

-   Fix timeout not using default flags by [@matthewelwell](https://github.com/matthewelwell) in [#112](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/112)
-   Release 2.5.2 by [@matthewelwell](https://github.com/matthewelwell) in [#111](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/111)

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v2.5.1...v2.5.2

[Changes][v2.5.2]

<a id="v2.5.1"></a>

## [Version 2.5.1 (v2.5.1)](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v2.5.1) - 2023-01-06

## What's Changed

-   Ensure local evaluation returns consistent MV values by [@matthewelwell](https://github.com/matthewelwell) in [#103](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/103)
-   Add logic to check for empty identifiers in `getIdentity___` methods by [@matthewelwell](https://github.com/matthewelwell) in [#104](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/104)
-   Bump json5 from 2.2.0 to 2.2.3 by [@dependabot](https://github.com/dependabot) in [#101](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/101)
-   Release 2.5.1 by [@matthewelwell](https://github.com/matthewelwell) in [#102](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/102)

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v2.5.0...v2.5.1

[Changes][v2.5.1]

<a id="v2.5.0"></a>

## [Version 2.5.0 (v2.5.0)](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v2.5.0) - 2023-01-05

## What's Changed

-   Bump json5 from 2.1.0 to 2.2.3 in /examples/caching by [@dependabot](https://github.com/dependabot) in [#100](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/100)
-   Bump json5 from 2.1.0 to 2.2.3 in /examples/local-evaluation by [@dependabot](https://github.com/dependabot) in [#99](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/99)
-   Bump json5 from 2.1.0 to 2.2.3 in /examples/custom-fetch-agent by [@dependabot](https://github.com/dependabot) in [#98](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/98)
-   Bump json5 from 2.1.0 to 2.2.3 in /examples/api-proxy by [@dependabot](https://github.com/dependabot) in [#97](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/97)
-   Bump json5 from 2.1.0 to 2.2.3 in /examples/basic by [@dependabot](https://github.com/dependabot) in [#96](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/96)
-   Bump minimatch from 3.0.4 to 3.1.2 in /examples/basic by [@dependabot](https://github.com/dependabot) in [#91](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/91)
-   Bump decode-uri-component from 0.2.0 to 0.2.2 in /examples/basic by [@dependabot](https://github.com/dependabot) in [#90](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/90)
-   Bump decode-uri-component from 0.2.0 to 0.2.2 in /examples/api-proxy by [@dependabot](https://github.com/dependabot) in [#89](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/89)
-   Bump minimatch from 3.0.4 to 3.1.2 in /examples/api-proxy by [@dependabot](https://github.com/dependabot) in [#88](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/88)
-   Swallow errors arising from fetch in analytics by [@matthewelwell](https://github.com/matthewelwell) in [#95](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/95)
-   Release/2.5.0 by [@matthewelwell](https://github.com/matthewelwell) in [#84](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/84)

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v2.4.1...v2.5.0

[Changes][v2.5.0]

<a id="v2.4.1"></a>

## [Version 2.4.1 (v2.4.1)](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v2.4.1) - 2023-01-05

## What's Changed

-   Fix issue with local evaluation of multivariate flags by [@matthewelwell](https://github.com/matthewelwell) in [#87](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/87)
-   Release 2.4.1 by [@matthewelwell](https://github.com/matthewelwell) in [#86](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/86)

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v2.4.0...v2.4.1

[Changes][v2.4.1]

<a id="v2.4.0"></a>

## [Version 2.4.0 (v2.4.0)](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v2.4.0) - 2022-11-01

## What's Changed

-   Bump glob-parent and @babel/cli in /examples/local-evaluation by [@dependabot](https://github.com/dependabot) in [#67](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/67)
-   Bump ajv from 6.10.2 to 6.12.6 in /examples/local-evaluation by [@dependabot](https://github.com/dependabot) in [#69](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/69)
-   Bump ansi-regex from 3.0.0 to 3.0.1 in /examples/local-evaluation by [@dependabot](https://github.com/dependabot) in [#68](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/68)
-   Bump glob-parent and @babel/cli in /examples/custom-fetch-agent by [@dependabot](https://github.com/dependabot) in [#70](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/70)
-   Bump ajv from 6.10.2 to 6.12.6 in /examples/custom-fetch-agent by [@dependabot](https://github.com/dependabot) in [#73](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/73)
-   Bump browserslist from 4.6.6 to 4.21.3 in /examples/custom-fetch-agent by [@dependabot](https://github.com/dependabot) in [#72](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/72)
-   Bump ansi-regex from 3.0.0 to 3.0.1 in /examples/custom-fetch-agent by [@dependabot](https://github.com/dependabot) in [#71](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/71)
-   Feature/403/modulo segment operators by [@EdsnLoor](https://github.com/EdsnLoor) in [#76](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/76)
-   Feature/1145/is set is not set segment operators by [@EdsnLoor](https://github.com/EdsnLoor) in [#75](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/75)
-   Bump glob-parent and @babel/cli in /examples/caching by [@dependabot](https://github.com/dependabot) in [#74](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/74)
-   Release 2.4.0 by [@matthewelwell](https://github.com/matthewelwell) in [#77](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/77)

## New Contributors

-   [@EdsnLoor](https://github.com/EdsnLoor) made their first contribution in [#76](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/76)

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v2.3.0...v2.4.0

[Changes][v2.4.0]

<a id="v2.3.0"></a>

## [2.3.0 - Allow custom fetch agents, improve examples and types (v2.3.0)](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v2.3.0) - 2022-08-31

Allows people to supply a custom agent when initialising Flagsmith, allowing for

-   Network-related config such as keep-alive / socket timeouts
-   Proxies such as https://www.npmjs.com/package/https-proxy-agent

Exports Flagsmith constructor arguments as a type.

Adds a few examples concentrating on common use cases.

Closes [#29](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/29), [#20](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/20)

[Changes][v2.3.0]

<a id="2.1.0"></a>

## [2.1.0 ES import support](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/2.1.0) - 2022-07-22

Closes [#42](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/42) - you can now import Flagsmith as such

```
import Flagsmith, {...types} from 'flagsmith-nodejs'
```

[Changes][2.1.0]

<a id="v2.0.4"></a>

## [Version 2.0.4 (v2.0.4)](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v2.0.4) - 2022-07-13

## What's Changed

-   Use featureName for analytics by [@matthewelwell](https://github.com/matthewelwell) in [#48](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/48)
-   Bump minimist from 1.2.5 to 1.2.6 by [@dependabot](https://github.com/dependabot) in [#38](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/38)
-   Bump node-fetch from 2.1.2 to 2.6.7 by [@dependabot](https://github.com/dependabot) in [#39](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/39)
-   Bump handlebars from 4.7.3 to 4.7.7 in /example by [@dependabot](https://github.com/dependabot) in [#17](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/17)
-   Release 2.0.4 by [@matthewelwell](https://github.com/matthewelwell) in [#47](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/47)

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/2.0.3...v2.0.4

[Changes][v2.0.4]

<a id="2.0.3"></a>

## [2.0.3](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/2.0.3) - 2022-07-11

Closes [#43](https://github.com/Flagsmith/flagsmith-nodejs-client/issues/43)

[Changes][2.0.3]

<a id="v2.0.0"></a>

## [Version 2.0.0 (v2.0.0)](https://github.com/Flagsmith/flagsmith-nodejs-client/releases/tag/v2.0.0) - 2022-06-07

## What's Changed

-   Removes console.log of response by [@muddylemon](https://github.com/muddylemon) in [#1](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/1)
-   Make bullet-train flags stateless, fix binding. by [@kyle-ssg](https://github.com/kyle-ssg) in [#2](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/2)
-   Adds getUserIdentity(), getTrait() and setTrait(). Promise rejection if identity not provided by [@lukefanning](https://github.com/lukefanning) in [#3](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/3)
-   Update client to use new api endpoints by [@matthewelwell](https://github.com/matthewelwell) in [#4](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/4)
-   Update index.js by [@obax](https://github.com/obax) in [#6](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/6)
-   Update config.js by [@obax](https://github.com/obax) in [#5](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/5)
-   Solving error in Function by [@palazari19](https://github.com/palazari19) in [#8](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/8)
-   Bump handlebars from 4.0.12 to 4.7.3 in /example by [@dependabot](https://github.com/dependabot) in [#9](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/9)
-   feat: renamed type file to vscode automatically detect bullet-train type by [@raryson](https://github.com/raryson) in [#11](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/11)
-   Rebrand by [@kyle-ssg](https://github.com/kyle-ssg) in [#14](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/14)
-   Preventing errors while using this SDK by [@eilgin](https://github.com/eilgin) in [#15](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/15)
-   Add a cache options to reduce latency by [@eilgin](https://github.com/eilgin) in [#16](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/16)
-   fallback to require('node-fetch').default by [@kyle-ssg](https://github.com/kyle-ssg) in [#21](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/21)
-   Fix setTrait Return Type by [@beeme1mr](https://github.com/beeme1mr) in [#26](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/26)
-   WIP: Node SDK v2 by [@dabeeeenster](https://github.com/dabeeeenster) in [#23](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/23)
-   Update default URL to point to Edge API by [@matthewelwell](https://github.com/matthewelwell) in [#36](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/36)
-   feat: add semver support for segment condition by [@yuriihorodnyi21](https://github.com/yuriihorodnyi21) in [#37](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/37)
-   Release 2.0.0 by [@matthewelwell](https://github.com/matthewelwell) in [#35](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/35)

## New Contributors

-   [@muddylemon](https://github.com/muddylemon) made their first contribution in [#1](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/1)
-   [@lukefanning](https://github.com/lukefanning) made their first contribution in [#3](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/3)
-   [@obax](https://github.com/obax) made their first contribution in [#6](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/6)
-   [@palazari19](https://github.com/palazari19) made their first contribution in [#8](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/8)
-   [@dependabot](https://github.com/dependabot) made their first contribution in [#9](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/9)
-   [@raryson](https://github.com/raryson) made their first contribution in [#11](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/11)
-   [@eilgin](https://github.com/eilgin) made their first contribution in [#15](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/15)
-   [@beeme1mr](https://github.com/beeme1mr) made their first contribution in [#26](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/26)
-   [@dabeeeenster](https://github.com/dabeeeenster) made their first contribution in [#23](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/23)
-   [@yuriihorodnyi21](https://github.com/yuriihorodnyi21) made their first contribution in [#37](https://github.com/Flagsmith/flagsmith-nodejs-client/pull/37)

**Full Changelog**: https://github.com/Flagsmith/flagsmith-nodejs-client/commits/v2.0.0

[Changes][v2.0.0]

[v6.1.0]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v6.0.1...v6.1.0
[v6.0.1]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v6.0.0...v6.0.1
[v6.0.0]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v5.1.1...v6.0.0
[v5.1.1]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v5.1.0...v5.1.1
[v5.1.0]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v5.0.1...v5.1.0
[v5.0.1]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v5.0.0...v5.0.1
[v5.0.0]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v4.0.0...v5.0.0
[v4.0.0]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v3.3.3...v4.0.0
[v3.3.3]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v3.3.2...v3.3.3
[v3.3.2]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v3.3.1...v3.3.2
[v3.3.1]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v3.3.0...v3.3.1
[v3.3.0]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v3.2.0...v3.3.0
[v3.2.0]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v3.1.1...v3.2.0
[v3.1.1]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v3.1.0...v3.1.1
[v3.1.0]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v3.0.1...v3.1.0
[v3.0.1]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v3.0.0...v3.0.1
[v3.0.0]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v2.5.2...v3.0.0
[v2.5.2]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v2.5.1...v2.5.2
[v2.5.1]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v2.5.0...v2.5.1
[v2.5.0]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v2.4.1...v2.5.0
[v2.4.1]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v2.4.0...v2.4.1
[v2.4.0]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v2.3.0...v2.4.0
[v2.3.0]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/2.1.0...v2.3.0
[2.1.0]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v2.0.4...2.1.0
[v2.0.4]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/2.0.3...v2.0.4
[2.0.3]: https://github.com/Flagsmith/flagsmith-nodejs-client/compare/v2.0.0...2.0.3
[v2.0.0]: https://github.com/Flagsmith/flagsmith-nodejs-client/tree/v2.0.0

<!-- Generated by https://github.com/rhysd/changelog-from-release v3.9.0 -->
