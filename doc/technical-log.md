# FitTrack technical log

Generated from Git diffs for commits reachable from HEAD and local refs. This checkout is non-shallow. Commit paths and statuses come from Git rename detection.

## Working tree snapshot

Adds the root agent instructions, generates this documentation set, and prepares the v1.5.1 release notes.

## `4bb3e83374ac3820895e37ebe0c0a73b3ff53bb9`

Drops screenshot validation and uploads from the native release workflow and updates the release checklist.

- `M` `.github/workflows/native-release.yml`
- `M` `docs/release-checks.md`

## `b7d6e8d6d99006bf8d5426f7730a12e4cdc836a0`

Adds a workflow that syncs CODEOWNERS from repository contributors.

- `A` `.github/CODEOWNERS`
- `A` `.github/workflows/sync-codeowners.yml`

## `f40c59f1bfca3fea5b4c40daacb62a840bbde5d5`

Restores desktop storage paths and installer backup handling after the Android packaging removal.

- `M` `.github/workflows/native-release.yml`
- `M` `frontend/src/features/settings/DataFiles.vue`
- `M` `internal/database/database.go`
- `M` `internal/database/datafiles.go`
- `D` `internal/database/sqlite_desktop.go`
- `M` `main.go`
- `D` `storage_desktop.go`

## `1fcd26ee1110ad7a30d2ade4e189b688e8f23d0b`

Removes Android packaging and prepares desktop release notes and assets for v1.5.0.

- `M` `.github/workflows/native-release.yml`
- `M` `README.md`
- `D` `build/android/FitTrackFiles.java`
- `D` `build/android/data_extraction_rules.xml`
- `M` `build/config.yml`
- `M` `build/darwin/Info.plist`
- `M` `build/linux/nfpm/nfpm.yaml`
- `M` `build/windows/info.json`
- `M` `build/windows/nsis/wails_tools.nsh`
- `M` `docs/release-checks.md`
- `D` `docs/releases/v1.4.0.md`
- `D` `docs/releases/v1.4.1.md`
- `A` `docs/releases/v1.5.0.md`
- `D` `docs/screenshots/v1.4.1/FitTrack-Android-Settings.png`
- `D` `docs/screenshots/v1.4.1/FitTrack-Android-Workouts.png`
- `M` `docs/user-guide.md`
- `M` `frontend/src/features/settings/DataFiles.vue`
- `D` `frontend/src/features/settings/androidFiles.ts`
- `M` `go.mod`
- `M` `go.sum`
- `D` `internal/database/sqlite_android.go`
- `M` `internal/database/sqlite_desktop.go`
- `M` `internal/desktop/datafiles.go`
- `D` `scripts/build-android.mjs`
- `D` `storage_android.go`
- `M` `storage_desktop.go`

## `b342c669932a3a5c8d212db9e8c80a81203a268a`

Updates the Android release workflow and documents supported devices, backup handling, and screenshots.

- `M` `.github/workflows/native-release.yml`
- `M` `README.md`
- `M` `docs/release-checks.md`
- `A` `docs/releases/v1.4.1.md`
- `A` `docs/screenshots/v1.4.1/FitTrack-Android-Settings.png`
- `A` `docs/screenshots/v1.4.1/FitTrack-Android-Workouts.png`
- `M` `docs/user-guide.md`

## `e42960e6de37ec2f7915f8c1814f2d9332c2dfbe`

Makes the copied Android Wails template writable before customization.

- `M` `scripts/build-android.mjs`

## `75a68daa9791c2c7eaa19b74b03230048c46c186`

Installs Wails Linux build dependencies for the Android release job.

- `M` `.github/workflows/native-release.yml`

## `01195be4ad1f0dae77201348aad4b0d2c25d9e77`

Adjusts Linux release build steps for the Ubuntu runner.

- `M` `.github/workflows/native-release.yml`

## `399578f5aa468c85f6cfbce3322d14df84f4574e`

Adds Android SDK command-line tool installation to CI.

- `M` `.github/workflows/native-release.yml`

## `f8aebd1852fb506e2144431c545b1230c65ce030`

Adds an offline Android build with private SQLite storage and system-picker backup export and restore.

- `M` `.github/workflows/native-release.yml`
- `M` `README.md`
- `A` `build/android/FitTrackFiles.java`
- `A` `build/android/data_extraction_rules.xml`
- `M` `docs/release-checks.md`
- `A` `docs/releases/v1.4.0.md`
- `M` `frontend/src/features/settings/DataFiles.vue`
- `A` `frontend/src/features/settings/androidFiles.ts`
- `M` `go.mod`
- `M` `go.sum`
- `M` `internal/database/database.go`
- `M` `internal/database/datafiles.go`
- `A` `internal/database/sqlite_android.go`
- `A` `internal/database/sqlite_desktop.go`
- `M` `internal/desktop/datafiles.go`
- `M` `main.go`
- `A` `scripts/build-android.mjs`
- `A` `storage_android.go`
- `A` `storage_desktop.go`

## `cb6fb227d919b5495e9f75eaa0967a321d1e14b1`

Adapts navigation and forms to narrow windows and adds exercise filters and catalog instructions.

- `A` `docs/releases/v1.3.0.md`
- `M` `frontend/src/App.vue`
- `M` `frontend/src/components/DateRangeFields.vue`
- `M` `frontend/src/components/ui/button/index.ts`
- `M` `frontend/src/components/ui/dialog/DialogContent.vue`
- `M` `frontend/src/components/ui/input/Input.vue`
- `M` `frontend/src/features/analytics/AnalyticsView.vue`
- `M` `frontend/src/features/dashboard/DashboardView.vue`
- `M` `frontend/src/features/nutrition/NutritionView.vue`
- `M` `frontend/src/features/weight/WeightView.vue`
- `A` `frontend/src/features/workouts/ExerciseLibrary.test.ts`
- `M` `frontend/src/features/workouts/ExerciseLibrary.vue`
- `M` `frontend/src/features/workouts/WorkoutCalendar.vue`
- `M` `frontend/src/features/workouts/WorkoutsView.vue`
- `M` `frontend/src/style.css`
- `A` `internal/database/migrations/006_exercise_instructions.sql`
- `M` `internal/database/portable.go`
- `M` `internal/workouts/workouts_test.go`

## `4f699d3267c110e80bdbe5ff1358f5a61825b2db`

Adds Windows installer storage and initial restore options and expands the built-in exercise catalog.

- `M` `.github/workflows/native-release.yml`
- `M` `build/windows/nsis/project.nsi`
- `M` `docs/release-checks.md`
- `A` `docs/releases/v1.0.0.md`
- `A` `docs/releases/v1.2.0.md`
- `M` `docs/user-guide.md`
- `M` `frontend/src/App.test.ts`
- `M` `frontend/src/App.vue`
- `M` `frontend/src/features/workouts/ExerciseLibrary.vue`
- `M` `go.mod`
- `A` `internal/config/installer_other.go`
- `A` `internal/config/installer_windows.go`
- `M` `internal/config/paths.go`
- `M` `internal/database/datafiles.go`
- `M` `internal/database/datafiles_test.go`
- `A` `internal/database/migrations/005_exercise_catalog.sql`
- `M` `internal/desktop/datafiles.go`
- `M` `internal/desktop/settings.go`
- `M` `internal/workouts/workouts_test.go`
- `M` `main.go`
- `M` `scripts/check-windows-package.ps1`
- `M` `scripts/smoke-windows.mjs`

## `802529cfee79054e9ee9cfdfaae4402f99958b32`

Adds comments explaining data flow across the frontend, services, and storage.

- `M` `docs/architecture.md`
- `M` `frontend/src/App.vue`
- `M` `frontend/src/components/MetricChart.vue`
- `M` `frontend/src/features/dashboard/DashboardView.vue`
- `M` `frontend/src/features/settings/DataFiles.vue`
- `M` `frontend/src/features/weight/WeightView.vue`
- `M` `frontend/src/features/workouts/SetEditor.vue`
- `M` `frontend/src/features/workouts/WorkoutCalendar.vue`
- `M` `frontend/src/features/workouts/WorkoutSession.vue`
- `M` `frontend/src/features/workouts/WorkoutsView.vue`
- `M` `frontend/src/lib/format.ts`
- `M` `internal/analytics/analytics.go`
- `M` `internal/database/database.go`
- `M` `internal/database/datafiles.go`
- `M` `internal/desktop/datafiles.go`
- `M` `internal/nutrition/nutrition.go`
- `M` `internal/workouts/sessions.go`
- `M` `main.go`

## `353815f109c27863398c0c7616bc6cbb49f9ad1a`

Documents installer and package verification steps for native releases.

- `M` `.github/workflows/native-release.yml`
- `M` `docs/release-checks.md`
- `M` `scripts/check-deb-package.sh`

## `b5acb48b7c74fe10af5e65a1e57531fcc7fc6b4b`

Repairs Debian package validation and macOS packaging checks in CI.

- `M` `.github/workflows/native-release.yml`
- `M` `scripts/check-deb-package.sh`

## `573de4e309b7b9d1e026ec12e5684bb0b835c4ec`

Adds commitlint configuration and CI enforcement for Conventional Commits.

- `A` `.github/workflows/commitlint.yml`
- `M` `CONTRIBUTING.md`
- `M` `README.md`
- `M` `frontend/bun.lock`
- `A` `frontend/commitlint.config.mjs`
- `M` `frontend/package.json`

## `3dfe6ac8f2372d36a7c52f3d36359ed0827f9b50`

Adds workout calendar and history tools, then derives installer versions from release tags.

- `M` `.github/workflows/native-release.yml`
- `A` `CODE_OF_CONDUCT.md`
- `A` `CONTRIBUTING.md`
- `M` `README.md`
- `M` `docs/FitTrack_Project_Sheet_Updated.md`
- `A` `docs/README.md`
- `A` `docs/architecture.md`
- `M` `docs/release-checks.md`
- `A` `docs/screenshots/dashboard.png`
- `A` `docs/screenshots/nutrition.png`
- `A` `docs/screenshots/weight.png`
- `A` `docs/screenshots/workout.png`
- `M` `docs/user-guide.md`
- `M` `frontend/src/features/workouts/ExerciseLibrary.vue`
- `A` `frontend/src/features/workouts/WorkoutCalendar.vue`
- `M` `frontend/src/features/workouts/WorkoutsView.vue`
- `A` `scripts/set-release-version.mjs`

## `e801917a23860878a7154383a0b41212ccccbb5c`

Adds portable import and export, SQLite backup and restore, and native package verification.

- `A` `.github/workflows/native-release.yml`
- `M` `README.md`
- `M` `build/Taskfile.yml`
- `D` `build/appicon.icon/Assets/wails_icon_vector.svg`
- `D` `build/appicon.icon/icon.json`
- `M` `build/appicon.png`
- `M` `build/config.yml`
- `D` `build/darwin/Assets.car`
- `M` `build/darwin/Info.dev.plist`
- `M` `build/darwin/Info.plist`
- `M` `build/darwin/Taskfile.yml`
- `D` `build/darwin/dmg-file-icon.icns`
- `D` `build/darwin/dmg-file-icon.png`
- `M` `build/darwin/icons.icns`
- `M` `build/linux/Taskfile.yml`
- `M` `build/linux/nfpm/nfpm.yaml`
- `M` `build/windows/Taskfile.yml`
- `M` `build/windows/icon.ico`
- `M` `build/windows/info.json`
- `M` `build/windows/msix/app_manifest.xml`
- `M` `build/windows/msix/template.xml`
- `M` `build/windows/nsis/project.nsi`
- `M` `build/windows/nsis/wails_tools.nsh`
- `A` `docs/release-checks.md`
- `A` `docs/user-guide.md`
- `M` `frontend/index.html`
- `M` `frontend/src/App.test.ts`
- `M` `frontend/src/App.vue`
- `A` `frontend/src/features/settings/DataFiles.vue`
- `M` `frontend/src/style.css`
- `M` `frontend/vite.config.ts`
- `A` `internal/database/archive.go`
- `M` `internal/database/database.go`
- `A` `internal/database/datafiles.go`
- `A` `internal/database/datafiles_test.go`
- `A` `internal/database/portable.go`
- `A` `internal/desktop/datafiles.go`
- `M` `internal/desktop/settings.go`
- `M` `main.go`
- `A` `scripts/check-deb-package.sh`
- `A` `scripts/check-windows-package.ps1`
- `M` `scripts/smoke-windows.mjs`

## `04b7d4c76f7170f037a2af57cbecf6b9a9b2b51c`

Adds persisted weight history and analytics for training, nutrition, and weight.

- `M` `README.md`
- `M` `frontend/bun.lock`
- `M` `frontend/package.json`
- `M` `frontend/src/App.test.ts`
- `M` `frontend/src/App.vue`
- `A` `frontend/src/components/DateRangeFields.vue`
- `A` `frontend/src/components/MetricChart.vue`
- `A` `frontend/src/features/analytics/AnalyticsView.vue`
- `M` `frontend/src/features/dashboard/DashboardView.vue`
- `A` `frontend/src/features/weight/WeightTrend.vue`
- `A` `frontend/src/features/weight/WeightView.vue`
- `M` `frontend/src/lib/format.ts`
- `A` `frontend/src/lib/weight.ts`
- `A` `frontend/src/services/analytics.ts`
- `A` `frontend/src/services/weight.ts`
- `A` `internal/analytics/analytics.go`
- `A` `internal/analytics/analytics_test.go`
- `A` `internal/calendar/date.go`
- `A` `internal/database/dbquery/analytics.sql.go`
- `M` `internal/database/dbquery/models.go`
- `A` `internal/database/dbquery/weight.sql.go`
- `A` `internal/database/migrations/004_weight.sql`
- `A` `internal/database/queries/analytics.sql`
- `A` `internal/database/queries/weight.sql`
- `A` `internal/desktop/analytics.go`
- `A` `internal/desktop/weight.go`
- `M` `internal/nutrition/nutrition.go`
- `A` `internal/units/weight.go`
- `A` `internal/weight/weight.go`
- `A` `internal/weight/weight_test.go`
- `M` `internal/workouts/sessions.go`
- `M` `main.go`
- `M` `scripts/smoke-windows.mjs`

## `c04379a65c5863f1cce99aef1be072c1899e68e7`

Adds workout routines and session logging alongside food presets and a dated nutrition journal.

- `M` `README.md`
- `M` `docs/foundation.md`
- `M` `frontend/src/App.test.ts`
- `M` `frontend/src/App.vue`
- `A` `frontend/src/components/ConfirmAction.vue`
- `M` `frontend/src/features/dashboard/DashboardView.vue`
- `A` `frontend/src/features/nutrition/EntryEditor.vue`
- `A` `frontend/src/features/nutrition/FoodFields.vue`
- `A` `frontend/src/features/nutrition/NutritionTotals.vue`
- `A` `frontend/src/features/nutrition/NutritionView.vue`
- `A` `frontend/src/features/nutrition/food.ts`
- `A` `frontend/src/features/workouts/ExerciseLibrary.vue`
- `A` `frontend/src/features/workouts/RoutineEditor.vue`
- `A` `frontend/src/features/workouts/SetEditor.vue`
- `A` `frontend/src/features/workouts/WorkoutSession.vue`
- `A` `frontend/src/features/workouts/WorkoutsView.vue`
- `A` `frontend/src/features/workouts/tracking.ts`
- `A` `frontend/src/lib/format.ts`
- `A` `frontend/src/services/nutrition.ts`
- `A` `frontend/src/services/workouts.ts`
- `M` `frontend/src/style.css`
- `M` `internal/database/database_test.go`
- `M` `internal/database/dbquery/models.go`
- `A` `internal/database/dbquery/nutrition.sql.go`
- `A` `internal/database/dbquery/workouts.sql.go`
- `A` `internal/database/migrations/002_workouts.sql`
- `A` `internal/database/migrations/003_nutrition.sql`
- `A` `internal/database/queries/nutrition.sql`
- `A` `internal/database/queries/workouts.sql`
- `A` `internal/desktop/nutrition.go`
- `A` `internal/desktop/workouts.go`
- `A` `internal/nutrition/nutrition.go`
- `A` `internal/nutrition/nutrition_test.go`
- `M` `internal/settings/settings_test.go`
- `A` `internal/workouts/sessions.go`
- `A` `internal/workouts/workouts.go`
- `A` `internal/workouts/workouts_test.go`
- `M` `main.go`
- `M` `scripts/smoke-windows.mjs`

## `ed94b7a6bfe9c7de98923d656c91c17180d15eb2`

Initializes the Wails and Vue app, SQLite settings, packaging tasks, and Windows smoke checks.

- `A` `.editorconfig`
- `A` `.gitattributes`
- `A` `.gitignore`
- `A` `LICENSE`
- `A` `README.md`
- `A` `Taskfile.yml`
- `A` `build/Taskfile.yml`
- `A` `build/appicon.icon/Assets/wails_icon_vector.svg`
- `A` `build/appicon.icon/icon.json`
- `A` `build/appicon.png`
- `A` `build/config.yml`
- `A` `build/darwin/Assets.car`
- `A` `build/darwin/Info.dev.plist`
- `A` `build/darwin/Info.plist`
- `A` `build/darwin/Taskfile.yml`
- `A` `build/darwin/dmg-background.png`
- `A` `build/darwin/dmg-file-icon.icns`
- `A` `build/darwin/dmg-file-icon.png`
- `A` `build/darwin/icons.icns`
- `A` `build/linux/Taskfile.yml`
- `A` `build/linux/appimage/build.sh`
- `A` `build/linux/desktop`
- `A` `build/linux/nfpm/nfpm.yaml`
- `A` `build/linux/nfpm/scripts/postinstall.sh`
- `A` `build/linux/nfpm/scripts/postremove.sh`
- `A` `build/linux/nfpm/scripts/preinstall.sh`
- `A` `build/linux/nfpm/scripts/preremove.sh`
- `A` `build/windows/Taskfile.yml`
- `A` `build/windows/icon.ico`
- `A` `build/windows/info.json`
- `A` `build/windows/msix/app_manifest.xml`
- `A` `build/windows/msix/template.xml`
- `A` `build/windows/nsis/project.nsi`
- `A` `build/windows/nsis/wails_tools.nsh`
- `A` `build/windows/wails.exe.manifest`
- `A` `docs/FitTrack_Project_Sheet_Updated.md`
- `A` `docs/foundation.md`
- `A` `frontend/.prettierignore`
- `A` `frontend/.prettierrc.json`
- `A` `frontend/bun.lock`
- `A` `frontend/components.json`
- `A` `frontend/eslint.config.js`
- `A` `frontend/index.html`
- `A` `frontend/package.json`
- `A` `frontend/src/App.test.ts`
- `A` `frontend/src/App.vue`
- `A` `frontend/src/components/ui/alert/Alert.vue`
- `A` `frontend/src/components/ui/alert/AlertAction.vue`
- `A` `frontend/src/components/ui/alert/AlertDescription.vue`
- `A` `frontend/src/components/ui/alert/AlertTitle.vue`
- `A` `frontend/src/components/ui/alert/index.ts`
- `A` `frontend/src/components/ui/badge/Badge.vue`
- `A` `frontend/src/components/ui/badge/index.ts`
- `A` `frontend/src/components/ui/button/Button.vue`
- `A` `frontend/src/components/ui/button/index.ts`
- `A` `frontend/src/components/ui/card/Card.vue`
- `A` `frontend/src/components/ui/card/CardAction.vue`
- `A` `frontend/src/components/ui/card/CardContent.vue`
- `A` `frontend/src/components/ui/card/CardDescription.vue`
- `A` `frontend/src/components/ui/card/CardFooter.vue`
- `A` `frontend/src/components/ui/card/CardHeader.vue`
- `A` `frontend/src/components/ui/card/CardTitle.vue`
- `A` `frontend/src/components/ui/card/index.ts`
- `A` `frontend/src/components/ui/checkbox/Checkbox.vue`
- `A` `frontend/src/components/ui/checkbox/index.ts`
- `A` `frontend/src/components/ui/dialog/Dialog.vue`
- `A` `frontend/src/components/ui/dialog/DialogClose.vue`
- `A` `frontend/src/components/ui/dialog/DialogContent.vue`
- `A` `frontend/src/components/ui/dialog/DialogDescription.vue`
- `A` `frontend/src/components/ui/dialog/DialogFooter.vue`
- `A` `frontend/src/components/ui/dialog/DialogHeader.vue`
- `A` `frontend/src/components/ui/dialog/DialogOverlay.vue`
- `A` `frontend/src/components/ui/dialog/DialogScrollContent.vue`
- `A` `frontend/src/components/ui/dialog/DialogTitle.vue`
- `A` `frontend/src/components/ui/dialog/DialogTrigger.vue`
- `A` `frontend/src/components/ui/dialog/index.ts`
- `A` `frontend/src/components/ui/input/Input.vue`
- `A` `frontend/src/components/ui/input/index.ts`
- `A` `frontend/src/components/ui/label/Label.vue`
- `A` `frontend/src/components/ui/label/index.ts`
- `A` `frontend/src/components/ui/progress/Progress.vue`
- `A` `frontend/src/components/ui/progress/index.ts`
- `A` `frontend/src/components/ui/select/Select.vue`
- `A` `frontend/src/components/ui/select/SelectContent.vue`
- `A` `frontend/src/components/ui/select/SelectGroup.vue`
- `A` `frontend/src/components/ui/select/SelectItem.vue`
- `A` `frontend/src/components/ui/select/SelectItemText.vue`
- `A` `frontend/src/components/ui/select/SelectLabel.vue`
- `A` `frontend/src/components/ui/select/SelectScrollDownButton.vue`
- `A` `frontend/src/components/ui/select/SelectScrollUpButton.vue`
- `A` `frontend/src/components/ui/select/SelectSeparator.vue`
- `A` `frontend/src/components/ui/select/SelectTrigger.vue`
- `A` `frontend/src/components/ui/select/SelectValue.vue`
- `A` `frontend/src/components/ui/select/index.ts`
- `A` `frontend/src/components/ui/switch/Switch.vue`
- `A` `frontend/src/components/ui/switch/index.ts`
- `A` `frontend/src/components/ui/tabs/Tabs.vue`
- `A` `frontend/src/components/ui/tabs/TabsContent.vue`
- `A` `frontend/src/components/ui/tabs/TabsList.vue`
- `A` `frontend/src/components/ui/tabs/TabsTrigger.vue`
- `A` `frontend/src/components/ui/tabs/index.ts`
- `A` `frontend/src/components/ui/tooltip/Tooltip.vue`
- `A` `frontend/src/components/ui/tooltip/TooltipContent.vue`
- `A` `frontend/src/components/ui/tooltip/TooltipProvider.vue`
- `A` `frontend/src/components/ui/tooltip/TooltipTrigger.vue`
- `A` `frontend/src/components/ui/tooltip/index.ts`
- `A` `frontend/src/features/dashboard/DashboardView.vue`
- `A` `frontend/src/features/settings/SettingsForm.vue`
- `A` `frontend/src/lib/utils.ts`
- `A` `frontend/src/main.ts`
- `A` `frontend/src/services/settings.ts`
- `A` `frontend/src/style.css`
- `A` `frontend/tsconfig.app.json`
- `A` `frontend/tsconfig.json`
- `A` `frontend/tsconfig.node.json`
- `A` `frontend/vite.config.ts`
- `A` `go.mod`
- `A` `go.sum`
- `A` `internal/config/paths.go`
- `A` `internal/database/database.go`
- `A` `internal/database/database_test.go`
- `A` `internal/database/dbquery/db.go`
- `A` `internal/database/dbquery/models.go`
- `A` `internal/database/dbquery/settings.sql.go`
- `A` `internal/database/migrations/001_settings.sql`
- `A` `internal/database/queries/settings.sql`
- `A` `internal/desktop/settings.go`
- `A` `internal/settings/settings.go`
- `A` `internal/settings/settings_test.go`
- `A` `main.go`
- `A` `scripts/smoke-windows.mjs`
- `A` `smoke_options_windows.go`
- `A` `sqlc.yaml`

## `2fac428e2a06dc2e2d50f30050e0e3710ca9eb22`

Adds workout calendar and history tools, then derives installer versions from release tags.

- `M` `.github/workflows/native-release.yml`
- `A` `CODE_OF_CONDUCT.md`
- `A` `CONTRIBUTING.md`
- `M` `README.md`
- `M` `docs/FitTrack_Project_Sheet_Updated.md`
- `A` `docs/README.md`
- `A` `docs/architecture.md`
- `M` `docs/release-checks.md`
- `A` `docs/screenshots/dashboard.png`
- `A` `docs/screenshots/nutrition.png`
- `A` `docs/screenshots/weight.png`
- `A` `docs/screenshots/workout.png`
- `M` `docs/user-guide.md`
- `M` `frontend/src/features/workouts/ExerciseLibrary.vue`
- `A` `frontend/src/features/workouts/WorkoutCalendar.vue`
- `M` `frontend/src/features/workouts/WorkoutsView.vue`
- `A` `scripts/set-release-version.mjs`

## `6dd3f4ecfb90c09032b41e5a0ce01e989768b1b1`

Adds portable import and export, SQLite backup and restore, and native package verification.

- `A` `.github/workflows/native-release.yml`
- `M` `README.md`
- `M` `build/Taskfile.yml`
- `D` `build/appicon.icon/Assets/wails_icon_vector.svg`
- `D` `build/appicon.icon/icon.json`
- `M` `build/appicon.png`
- `M` `build/config.yml`
- `D` `build/darwin/Assets.car`
- `M` `build/darwin/Info.dev.plist`
- `M` `build/darwin/Info.plist`
- `M` `build/darwin/Taskfile.yml`
- `D` `build/darwin/dmg-file-icon.icns`
- `D` `build/darwin/dmg-file-icon.png`
- `M` `build/darwin/icons.icns`
- `M` `build/linux/Taskfile.yml`
- `M` `build/linux/nfpm/nfpm.yaml`
- `M` `build/windows/Taskfile.yml`
- `M` `build/windows/icon.ico`
- `M` `build/windows/info.json`
- `M` `build/windows/msix/app_manifest.xml`
- `M` `build/windows/msix/template.xml`
- `M` `build/windows/nsis/project.nsi`
- `M` `build/windows/nsis/wails_tools.nsh`
- `A` `docs/release-checks.md`
- `A` `docs/user-guide.md`
- `M` `frontend/index.html`
- `M` `frontend/src/App.test.ts`
- `M` `frontend/src/App.vue`
- `A` `frontend/src/features/settings/DataFiles.vue`
- `M` `frontend/src/style.css`
- `M` `frontend/vite.config.ts`
- `A` `internal/database/archive.go`
- `M` `internal/database/database.go`
- `A` `internal/database/datafiles.go`
- `A` `internal/database/datafiles_test.go`
- `A` `internal/database/portable.go`
- `A` `internal/desktop/datafiles.go`
- `M` `internal/desktop/settings.go`
- `M` `main.go`
- `A` `scripts/check-deb-package.sh`
- `A` `scripts/check-windows-package.ps1`
- `M` `scripts/smoke-windows.mjs`

## `3194592d0bb645568fbe368b7156b3ad39665485`

Adds persisted weight history and analytics for training, nutrition, and weight.

- `M` `README.md`
- `M` `frontend/bun.lock`
- `M` `frontend/package.json`
- `M` `frontend/src/App.test.ts`
- `M` `frontend/src/App.vue`
- `A` `frontend/src/components/DateRangeFields.vue`
- `A` `frontend/src/components/MetricChart.vue`
- `A` `frontend/src/features/analytics/AnalyticsView.vue`
- `M` `frontend/src/features/dashboard/DashboardView.vue`
- `A` `frontend/src/features/weight/WeightTrend.vue`
- `A` `frontend/src/features/weight/WeightView.vue`
- `M` `frontend/src/lib/format.ts`
- `A` `frontend/src/lib/weight.ts`
- `A` `frontend/src/services/analytics.ts`
- `A` `frontend/src/services/weight.ts`
- `A` `internal/analytics/analytics.go`
- `A` `internal/analytics/analytics_test.go`
- `A` `internal/calendar/date.go`
- `A` `internal/database/dbquery/analytics.sql.go`
- `M` `internal/database/dbquery/models.go`
- `A` `internal/database/dbquery/weight.sql.go`
- `A` `internal/database/migrations/004_weight.sql`
- `A` `internal/database/queries/analytics.sql`
- `A` `internal/database/queries/weight.sql`
- `A` `internal/desktop/analytics.go`
- `A` `internal/desktop/weight.go`
- `M` `internal/nutrition/nutrition.go`
- `A` `internal/units/weight.go`
- `A` `internal/weight/weight.go`
- `A` `internal/weight/weight_test.go`
- `M` `internal/workouts/sessions.go`
- `M` `main.go`
- `M` `scripts/smoke-windows.mjs`

## `3fa08274696c134b276dfdedd5e13f5ae13bd89c`

Adds workout routines and session logging alongside food presets and a dated nutrition journal.

- `M` `README.md`
- `M` `docs/foundation.md`
- `M` `frontend/src/App.test.ts`
- `M` `frontend/src/App.vue`
- `A` `frontend/src/components/ConfirmAction.vue`
- `M` `frontend/src/features/dashboard/DashboardView.vue`
- `A` `frontend/src/features/nutrition/EntryEditor.vue`
- `A` `frontend/src/features/nutrition/FoodFields.vue`
- `A` `frontend/src/features/nutrition/NutritionTotals.vue`
- `A` `frontend/src/features/nutrition/NutritionView.vue`
- `A` `frontend/src/features/nutrition/food.ts`
- `A` `frontend/src/features/workouts/ExerciseLibrary.vue`
- `A` `frontend/src/features/workouts/RoutineEditor.vue`
- `A` `frontend/src/features/workouts/SetEditor.vue`
- `A` `frontend/src/features/workouts/WorkoutSession.vue`
- `A` `frontend/src/features/workouts/WorkoutsView.vue`
- `A` `frontend/src/features/workouts/tracking.ts`
- `A` `frontend/src/lib/format.ts`
- `A` `frontend/src/services/nutrition.ts`
- `A` `frontend/src/services/workouts.ts`
- `M` `frontend/src/style.css`
- `M` `internal/database/database_test.go`
- `M` `internal/database/dbquery/models.go`
- `A` `internal/database/dbquery/nutrition.sql.go`
- `A` `internal/database/dbquery/workouts.sql.go`
- `A` `internal/database/migrations/002_workouts.sql`
- `A` `internal/database/migrations/003_nutrition.sql`
- `A` `internal/database/queries/nutrition.sql`
- `A` `internal/database/queries/workouts.sql`
- `A` `internal/desktop/nutrition.go`
- `A` `internal/desktop/workouts.go`
- `A` `internal/nutrition/nutrition.go`
- `A` `internal/nutrition/nutrition_test.go`
- `M` `internal/settings/settings_test.go`
- `A` `internal/workouts/sessions.go`
- `A` `internal/workouts/workouts.go`
- `A` `internal/workouts/workouts_test.go`
- `M` `main.go`
- `M` `scripts/smoke-windows.mjs`

## `bf2b8b72d5a19aa7c88c8d74a1af81395512d38b`

Initializes the Wails and Vue app, SQLite settings, packaging tasks, and Windows smoke checks.

- `A` `.editorconfig`
- `A` `.gitattributes`
- `A` `.gitignore`
- `A` `LICENSE`
- `A` `README.md`
- `A` `Taskfile.yml`
- `A` `build/Taskfile.yml`
- `A` `build/appicon.icon/Assets/wails_icon_vector.svg`
- `A` `build/appicon.icon/icon.json`
- `A` `build/appicon.png`
- `A` `build/config.yml`
- `A` `build/darwin/Assets.car`
- `A` `build/darwin/Info.dev.plist`
- `A` `build/darwin/Info.plist`
- `A` `build/darwin/Taskfile.yml`
- `A` `build/darwin/dmg-background.png`
- `A` `build/darwin/dmg-file-icon.icns`
- `A` `build/darwin/dmg-file-icon.png`
- `A` `build/darwin/icons.icns`
- `A` `build/linux/Taskfile.yml`
- `A` `build/linux/appimage/build.sh`
- `A` `build/linux/desktop`
- `A` `build/linux/nfpm/nfpm.yaml`
- `A` `build/linux/nfpm/scripts/postinstall.sh`
- `A` `build/linux/nfpm/scripts/postremove.sh`
- `A` `build/linux/nfpm/scripts/preinstall.sh`
- `A` `build/linux/nfpm/scripts/preremove.sh`
- `A` `build/windows/Taskfile.yml`
- `A` `build/windows/icon.ico`
- `A` `build/windows/info.json`
- `A` `build/windows/msix/app_manifest.xml`
- `A` `build/windows/msix/template.xml`
- `A` `build/windows/nsis/project.nsi`
- `A` `build/windows/nsis/wails_tools.nsh`
- `A` `build/windows/wails.exe.manifest`
- `A` `docs/FitTrack_Project_Sheet_Updated.md`
- `A` `docs/foundation.md`
- `A` `frontend/.prettierignore`
- `A` `frontend/.prettierrc.json`
- `A` `frontend/bun.lock`
- `A` `frontend/components.json`
- `A` `frontend/eslint.config.js`
- `A` `frontend/index.html`
- `A` `frontend/package.json`
- `A` `frontend/src/App.test.ts`
- `A` `frontend/src/App.vue`
- `A` `frontend/src/components/ui/alert/Alert.vue`
- `A` `frontend/src/components/ui/alert/AlertAction.vue`
- `A` `frontend/src/components/ui/alert/AlertDescription.vue`
- `A` `frontend/src/components/ui/alert/AlertTitle.vue`
- `A` `frontend/src/components/ui/alert/index.ts`
- `A` `frontend/src/components/ui/badge/Badge.vue`
- `A` `frontend/src/components/ui/badge/index.ts`
- `A` `frontend/src/components/ui/button/Button.vue`
- `A` `frontend/src/components/ui/button/index.ts`
- `A` `frontend/src/components/ui/card/Card.vue`
- `A` `frontend/src/components/ui/card/CardAction.vue`
- `A` `frontend/src/components/ui/card/CardContent.vue`
- `A` `frontend/src/components/ui/card/CardDescription.vue`
- `A` `frontend/src/components/ui/card/CardFooter.vue`
- `A` `frontend/src/components/ui/card/CardHeader.vue`
- `A` `frontend/src/components/ui/card/CardTitle.vue`
- `A` `frontend/src/components/ui/card/index.ts`
- `A` `frontend/src/components/ui/checkbox/Checkbox.vue`
- `A` `frontend/src/components/ui/checkbox/index.ts`
- `A` `frontend/src/components/ui/dialog/Dialog.vue`
- `A` `frontend/src/components/ui/dialog/DialogClose.vue`
- `A` `frontend/src/components/ui/dialog/DialogContent.vue`
- `A` `frontend/src/components/ui/dialog/DialogDescription.vue`
- `A` `frontend/src/components/ui/dialog/DialogFooter.vue`
- `A` `frontend/src/components/ui/dialog/DialogHeader.vue`
- `A` `frontend/src/components/ui/dialog/DialogOverlay.vue`
- `A` `frontend/src/components/ui/dialog/DialogScrollContent.vue`
- `A` `frontend/src/components/ui/dialog/DialogTitle.vue`
- `A` `frontend/src/components/ui/dialog/DialogTrigger.vue`
- `A` `frontend/src/components/ui/dialog/index.ts`
- `A` `frontend/src/components/ui/input/Input.vue`
- `A` `frontend/src/components/ui/input/index.ts`
- `A` `frontend/src/components/ui/label/Label.vue`
- `A` `frontend/src/components/ui/label/index.ts`
- `A` `frontend/src/components/ui/progress/Progress.vue`
- `A` `frontend/src/components/ui/progress/index.ts`
- `A` `frontend/src/components/ui/select/Select.vue`
- `A` `frontend/src/components/ui/select/SelectContent.vue`
- `A` `frontend/src/components/ui/select/SelectGroup.vue`
- `A` `frontend/src/components/ui/select/SelectItem.vue`
- `A` `frontend/src/components/ui/select/SelectItemText.vue`
- `A` `frontend/src/components/ui/select/SelectLabel.vue`
- `A` `frontend/src/components/ui/select/SelectScrollDownButton.vue`
- `A` `frontend/src/components/ui/select/SelectScrollUpButton.vue`
- `A` `frontend/src/components/ui/select/SelectSeparator.vue`
- `A` `frontend/src/components/ui/select/SelectTrigger.vue`
- `A` `frontend/src/components/ui/select/SelectValue.vue`
- `A` `frontend/src/components/ui/select/index.ts`
- `A` `frontend/src/components/ui/switch/Switch.vue`
- `A` `frontend/src/components/ui/switch/index.ts`
- `A` `frontend/src/components/ui/tabs/Tabs.vue`
- `A` `frontend/src/components/ui/tabs/TabsContent.vue`
- `A` `frontend/src/components/ui/tabs/TabsList.vue`
- `A` `frontend/src/components/ui/tabs/TabsTrigger.vue`
- `A` `frontend/src/components/ui/tabs/index.ts`
- `A` `frontend/src/components/ui/tooltip/Tooltip.vue`
- `A` `frontend/src/components/ui/tooltip/TooltipContent.vue`
- `A` `frontend/src/components/ui/tooltip/TooltipProvider.vue`
- `A` `frontend/src/components/ui/tooltip/TooltipTrigger.vue`
- `A` `frontend/src/components/ui/tooltip/index.ts`
- `A` `frontend/src/features/dashboard/DashboardView.vue`
- `A` `frontend/src/features/settings/SettingsForm.vue`
- `A` `frontend/src/lib/utils.ts`
- `A` `frontend/src/main.ts`
- `A` `frontend/src/services/settings.ts`
- `A` `frontend/src/style.css`
- `A` `frontend/tsconfig.app.json`
- `A` `frontend/tsconfig.json`
- `A` `frontend/tsconfig.node.json`
- `A` `frontend/vite.config.ts`
- `A` `go.mod`
- `A` `go.sum`
- `A` `internal/config/paths.go`
- `A` `internal/database/database.go`
- `A` `internal/database/database_test.go`
- `A` `internal/database/dbquery/db.go`
- `A` `internal/database/dbquery/models.go`
- `A` `internal/database/dbquery/settings.sql.go`
- `A` `internal/database/migrations/001_settings.sql`
- `A` `internal/database/queries/settings.sql`
- `A` `internal/desktop/settings.go`
- `A` `internal/settings/settings.go`
- `A` `internal/settings/settings_test.go`
- `A` `main.go`
- `A` `scripts/smoke-windows.mjs`
- `A` `smoke_options_windows.go`
- `A` `sqlc.yaml`
