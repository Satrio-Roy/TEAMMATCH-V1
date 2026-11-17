# Tasks: Feature Revisions V2

## Phase 1: Domain Models & Repositories
- [x] Task 1.1: Project model `posterUrl`
  - Description: Add `posterUrl` to `Project`, update `copyWith`, `toJson`, `fromJson`, and tests.
  - Acceptance: Field serializes correctly as `poster_url`.
  - Files: `lib/features/projects/domain/models/project.dart`, `test/features/projects/domain/project_test.dart`
- [x] Task 1.2: JoinRequest model `responseNote`
  - Description: Add `responseNote` to `JoinRequest`, update `toJson`, `fromJson`, `copyWith`, update `updateJoinRequestStatus` in repository & provider.
  - Acceptance: Field serializes as `response_note`, optional note passed on accept/reject.
  - Files: `lib/features/projects/domain/models/join_request.dart`, `lib/features/projects/domain/repositories/join_request_repository.dart`, `lib/features/projects/data/repositories/mock_join_request_repository.dart`, `lib/features/projects/presentation/providers/project_provider.dart`
- [x] Task 1.3: StudentProfile model `avatarUrl`
  - Description: Add `avatarUrl` to `StudentProfile`, update `toJson`, `fromJson`, `copyWith`, and tests.
  - Acceptance: Field serializes as `avatar_url`.
  - Files: `lib/features/profile/domain/models/student_profile.dart`, `test/core/models_test.dart`

## Phase 2: Home Screen & Recommendation Cleanups
- [x] Task 2.1: Recommendation Card "Kecocokan"
  - Description: Replace "Skor SAW" label with "Kecocokan".
  - Acceptance: UI displays "Kecocokan" below the percentage.
  - Files: `lib/features/recommendations/presentation/widgets/recommendation_card.dart`, `test/features/recommendation_flow_test.dart`
- [x] Task 2.2: Remove "Status Sistem & Engine"
  - Description: Remove status widget and helper method from `main_shell.dart`.
  - Acceptance: Home screen no longer displays the system status card.
  - Files: `lib/app/presentation/main_shell.dart`

## Phase 3: Profile Photo Upload Feature
- [x] Task 3.1: Profile photo picker & display
  - Description: Add avatar preview and picker in `EditProfileScreen`, show avatar in `ProfileScreen`.
  - Acceptance: User can set/change avatar, preview it, and see it reflected in profile.
  - Files: `lib/features/profile/presentation/screens/edit_profile_screen.dart`, `lib/features/profile/presentation/screens/profile_screen.dart`

## Phase 4: Project Poster & Pamphlet Feature
- [x] Task 4.1: Optional poster in ProjectFormScreen
  - Description: Add poster input & visual preview in `ProjectFormScreen`.
  - Acceptance: Field is optional, displays preview if chosen/entered.
  - Files: `lib/features/projects/presentation/screens/project_form_screen.dart`
- [x] Task 4.2: Display poster in ProjectDetailScreen
  - Description: Render poster banner on top of `ProjectDetailScreen` when `posterUrl` is present.
  - Acceptance: Project banner renders neatly without breaking layout.
  - Files: `lib/features/projects/presentation/screens/project_detail_screen.dart`

## Phase 5: Centralized Join Requests & Direct Chat
- [x] Task 5.1: Incoming requests provider support
  - Description: Add `incomingJoinRequests` getter & fetching in `ProjectProvider`.
  - Acceptance: Retrieves requests for projects owned by current user.
  - Files: `lib/features/projects/presentation/providers/project_provider.dart`
- [x] Task 5.2: Revamp `MyProjectsScreen` Pengajuan Bergabung tab
  - Description: Add toggle for Permohonan Masuk vs Pengajuan Saya.
  - Acceptance: Owner can see applicants in Permohonan Masuk tab.
  - Files: `lib/features/projects/presentation/screens/my_projects_screen.dart`
- [x] Task 5.3: Add "Chat Langsung" button
  - Description: Button opens 1-on-1 chat with applicant directly.
  - Acceptance: Navigates to `AppRoutes.chatRoom` with applicant.
  - Files: `lib/features/projects/presentation/screens/my_projects_screen.dart`
- [x] Task 5.4: Accept/Reject dialog with optional note
  - Description: Modal dialog prompting for optional note before accepting/rejecting.
  - Acceptance: Note is saved into `JoinRequest` and displayed in card.
  - Files: `lib/features/projects/presentation/screens/my_projects_screen.dart`
- [x] Task 5.5: Clean up ProjectDetailScreen applicant section
  - Description: Replace inline applicant cards with summary link to Pengajuan Bergabung.
  - Acceptance: Detail screen is cleaner and points to central management.
  - Files: `lib/features/projects/presentation/screens/project_detail_screen.dart`

## Phase 6: Testing & Quality Gate
- [x] Task 6.1: Widget tests for revisions v2
  - Description: Write comprehensive tests in `test/features/feature_revisions_v2_test.dart`.
  - Acceptance: Tests for all 5 revised features pass.
- [x] Task 6.2: Quality Gate
  - Description: Run `dart format`, `flutter analyze`, and `flutter test`.
  - Acceptance: 0 issues, 100% tests green (97/97 passed).
