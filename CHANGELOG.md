## 1.5.4

- Fix for..
- Move to pnpm

## 1.5.3

- Bumped mongoose version in peer deps.

## 1.5.2

- Better placeholder resolution for nested ObjectIds.

## 1.5.1

- Fixed issue with circular refences in siblings.

## 1.5.0

- Hint for private uploads in fixture filename.

## 1.4.9

- Need to add lodash-es -> lodash mapper for CJS due to idiocy.

## 1.4.8

- lodash -> lodash-es
- Package bumps.

## 1.4.7

- Better local file check for clearer errors.

## 1.4.6

- Improved admin check for bootstrap.

## 1.4.5

- Loosened peer deps.

## 1.4.4

- Fix for attempting to bootstrap db if admin was deleted.

## 1.4.3

- Fix for importing fixtures with recursive references.

## 1.4.2

- Do not transform firstName/lastName if name is set on User.

## 1.4.1

- Support AVIF in fixtures.

## 1.4.0

- Added `cloneFixtures` facility.

## 1.3.4

- Detect `isFixture` by id not by reference.

## 1.3.3

- Bumped to latest glob.

## 1.3.2

- Fixed issue with unknown roles.

## 1.3.1

- Better errors.
- Removed `@bedrockio/config` dependency.
- Added options for warning on circular references and showing placeholders.
- Avoiding save hooks in placeholder resolves.
- Fix for mixed content ending in file extension.
- Fix for URLs being interpreted as files.
- Fix for env references in `findOrCreateUser`.

## 1.0.0

- Initial release.
