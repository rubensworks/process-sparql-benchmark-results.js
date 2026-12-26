# Changelog
All notable changes to this project will be documented in this file.

<a name="v1.5.0"></a>
## [v1.5.0](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.4.2...v1.5.0) - 2026-12-26

### Added
* [Add useCase option to name BSBM update queries (#55)](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/32d6163f79c1af364b7498e941807d41020af333)

<a name="v1.4.2"></a>
## [v1.4.2](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.4.1...v1.4.2) - 2026-11-18

### Fixed
* [Leave failed queries out of query plots (#54)](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/212e73b413b470d8f00e98718b345e814098b970)

<a name="v1.4.1"></a>
## [v1.4.1](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.4.0...v1.4.1) - 2026-11-07

### Fixed
* [Fix fractional query times being truncated (#52)](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/d8cdf96d3e9fef9bcede26ebb4dd198e63f20564)

<a name="v1.4.0"></a>
## [v1.4.0](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.3.5...v1.4.0) - 2026-09-26

### Added
* [Add ghbench option to report failed query instantiations (#51)](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/f1ac5488684a22a08e2f51413728744a9af8e4ca)

### Changed
* [Omit queries that failed for all instantiations in ghbench (#49)](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/0d6f684b7a48fb462aa0e70030342bf2f947eaf2)

### Fixed
* [Fix CLI doing nothing, and tex commands missing fs-extra (#50)](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/d4d612b384c88085229d2cf54b9402a8468b8d6b)

<a name="v1.3.5"></a>
## [v1.3.5](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.3.4...v1.3.5) - 2026-03-04

### Added
* [Add outliers flag to tex query command](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/5eae8b8d412c06023dc5f343d220811d6722ee39)
* [Add shiftColorList option to tex query command](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/b6bcc8c5a524b18ff69fa0b5c9337f6298d00f42)

### Fixed
* [Fix CSV_RECORD_DONT_MATCH_COLUMNS_LENGTH by adding relax_column_count option (#35)](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/4a01873028ad1d9cc4f2420b770e9a3a2a90e14a)

<a name="v1.3.4"></a>
## [v1.3.4](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.3.3...v1.3.4) - 2024-08-29

### Fixed
* [Fix ghbench failing for bsbm](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/2cf432195cb2c0c3905b2a58b4be601e493a5330)

<a name="v1.3.3"></a>
## [v1.3.3](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.3.2...v1.3.3) - 2024-08-29

### Fixed
* [Fix ghbench always producing empty results](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/66aa431a0489763bbc4b9e3d146b35abbc8bd323)

<a name="v1.3.2"></a>
## [v1.3.2](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.3.0...v1.3.2) - 2024-08-29

### Fixed
* [Omit errored values when taking median in ghbench](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/b3b4eb5a187f13f1d5ceebf2adcb70d9aacb7c3c)

<a name="v1.3.1"></a>
## [v1.3.1](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.3.0...v1.3.1) - 2024-08-29

### Fixed
* [Omit errored values when taking median in ghbench](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/b3b4eb5a187f13f1d5ceebf2adcb70d9aacb7c3c)

<a name="v1.3.0"></a>
## [v1.3.0](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.2.2...v1.3.0) - 2024-08-29

### Changed
* [Include details from all runs in ghbench](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/a8cd5f2450065dcacd4d0fc6c51299aa7772357e)

<a name="v1.2.2"></a>
## [v1.2.2](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.2.1...v1.2.2) - 2024-07-09

### Fixed
* [Parse CSV files in relax mode when quotes occur](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/0d31cad08856dc27950c149a0b282850725d5ebe)

<a name="v1.2.1"></a>
## [v1.2.1](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.2.0...v1.2.1) - 2024-06-18

### Fixed
* [Fix handling of undefined during total calc in ghbench](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/c65bcbc5438770c18b6350bc6edd98ca1849c563)

<a name="v1.2.0"></a>
## [v1.2.0](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.1.6...v1.2.0) - 2024-06-18

### Added
* [Add script to postprocess BSBM output](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/3691018e4d67c6b8944f8c717ae0fb17b2c56284)

<a name="v1.1.6"></a>
## [v1.1.6](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.1.5...v1.1.6) - 2024-05-30

### Fixed
* [Fix ghbench details failing with multiple experiments](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/efc22e45555537f33897917a9db1795105af2f31)

<a name="v1.1.5"></a>
## [v1.1.5](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.1.4...v1.1.5) - 2024-05-08

### Fixed
* [Fix tex failing for queries without results](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/3173f24ff771b93ab74e54390264df872753f6a1)

<a name="v1.1.4"></a>
## [v1.1.4](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.1.3...v1.1.4) - 2024-05-07

### Changed
* [Calculate median instead of average in ghbench](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/982029b0cb74d12336b50c47a0c6e05a331974d8)

<a name="v1.1.3"></a>
## [v1.1.3](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.1.2...v1.1.3) - 2024-05-07

### Changed
* [Calculate averages in ghbench](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/92a9d9f33ca06fd4b2d764f7af288a1c93ce8823)

<a name="v1.1.2"></a>
## [v1.1.2](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.1.1...v1.1.2) - 2024-05-05

### Added
* [Allow separate output of ghbench total and detail](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/712b04a4c9326c146b4ec56bde7c312aaad154ef)

<a name="v1.1.1"></a>
## [v1.1.1](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.1.0...v1.1.1) - 2024-05-03

### Changed
* [Avoid zero values in ghbench](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/a116817e70486c838014ec26d22f5cb35671babc)
* [Include total in ghbench](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/e20c6d36ed1cd29b35839943c8644376f2029360)

<a name="v1.1.0"></a>
## [v1.1.0](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.0.1...v1.1.0) - 2024-05-03

### Added
* [Add ghbench command](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/25ae155357575f87bdd51784b974c9d78ef074dd)

### Fixed
* [Fix legend not being disableable](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/57d51b899b5c434dccccf08658110e1b0142d129)

### Changed
* [Rename summary column name to accuracy instead of correctness](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/5e3ae2733f1dc62ac95644c73f9bfd059d719632)

<a name="v1.0.1"></a>
## [v1.0.1](https://github.com/rubensworks/process-sparql-benchmark-results.js/compare/v1.0.0...v1.0.1) - 2022-11-09

### Fixed
* [Include source map files in packed files](https://github.com/rubensworks/process-sparql-benchmark-results.js/commit/30c1f0eb3436100e00929206526ca66f10ab2629)

<a name="v1.0.0"></a>
## [v1.0.0] - 2021-06-28

Initial release
