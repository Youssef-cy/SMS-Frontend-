---
description: Enforce the NTG team's Git workflow, Angular frontend
  conventions, Spring backend conventions, data-layer boundaries,
  validation, database, environment, and project structure rules when
  inspecting or changing this repository.
name: ntg-team-code-rules
---

# NTG Team Code Rules

## Purpose

Use this skill whenever you inspect, create, modify, refactor, test,
commit, or prepare a pull request for this project. Treat these rules as
repository-level engineering requirements.

## Operating principles

1.  Inspect the existing project structure and implementation before
    changing anything.
2.  Make the smallest change that fully satisfies the requested task.
3.  Preserve existing behavior, naming, design, configuration, and
    conventions unless the task explicitly requires a change.
4.  Reuse existing components, utilities, services, and patterns before
    creating new ones.
5.  Do not introduce breaking changes. If a change causes a regression,
    fix it before considering the task complete.
6.  Never leave the frontend or backend unable to run.
7.  Do not claim that a command, test, build, migration, commit, push,
    or PR succeeded unless its result confirms success.
8.  If a rule conflicts with the requested task or with the current
    repository, stop and explain the conflict rather than silently
    violating the rule.
9.  Any violation must be treated as a bug and fixed by the person who
    introduced it.

## 2. Shared code and configuration

-   Wrap PrimeNG components in reusable wrapper components and place
    wrappers in the shared components folder.
-   Place utility functions in the `SystemUtils` folder, separated by
    topic (for example, string utilities and date utilities).
-   Search for existing components and utilities before creating new
    ones.
-   Team members must use Docker and commit/push the edited Docker
    configuration and ports to the repository as required by the team's
    workflow.
-   Do not push local configuration changes (for example,
    `application.properties` or `angular.json`) to `main` unless the
    change is specifically required by the assigned card.
-   Do not edit `eslint.config.js` or `tsconfig.json`.

## 3. UI and styling

-   Make components translatable and add the required translations for
    every supported language.
-   Use CSS variables for colors, fonts, border radii, shadows, and
    z-index values.
-   Do not use inline `style="..."`.
-   Use `[style.x]` only for genuinely dynamic values that cannot be
    represented by CSS variables or classes.
-   Use Tabler SVG icons. Do not use the Tabler web font.

## 4. Angular and TypeScript

-   Keep business logic in services, not component files.
-   Use `input()`, `output()`, and `model()` instead of `@Input`,
    `@Output`, and `EventEmitter`.
-   Use `viewChild()` and `contentChild()` instead of the corresponding
    decorators.
-   Use `computed()` or `effect()` instead of `ngOnChanges`.
-   Use `host: {}` instead of `@HostBinding` or `@HostListener`.
-   Avoid `NgZone` and `Renderer2` unless they are unavoidable; explain
    why when using them.
-   Prefer `toSignal()` or `rxResource()` over manual `.subscribe()` and
    the async pipe.
-   If subscribing manually, use `takeUntilDestroyed()`.
-   Use `inject()` for dependency injection instead of constructor-based
    injection.

## 5. Angular templates

-   Use `@if`, `@for`, and `@switch`, not `*ngIf`, `*ngFor`, or
    `*ngSwitch`.
-   Every `@for` must have a stable `track` expression. Use `$index`
    only for truly static lists.
-   Use `[class.x]` and `[style.x]`, not `NgClass` or `NgStyle`.
-   Do not call functions from templates except signal reads and event
    handlers. Move derived values into `computed()`.
-   Use `@let` for short local template variables.
-   Use `@defer` for heavy components and provide `@placeholder`,
    `@loading`, and `@error` blocks.
-   Do not use `ng-container` when `@if` or `@for` is sufficient.
-   Provide fallback content for `ng-content` where appropriate.


## 7. Frontend data-layer boundaries

Follow this separation:

-   Only `*-api.service.ts` files may use `HttpClient` or
    `httpResource`.
-   API services perform HTTP calls only. They must not contain business
    logic or data transformation.
-   Mappers must not make HTTP calls and must not contain state or side
    effects.
-   DTOs must not reach components. Convert DTOs to application models
    first.
-   Components call the feature service, never the API service directly.
-   Type every request and response. Do not use `any`.
-   Handle common HTTP errors (401, 403, and 500) in an HTTP
    interceptor.
-   Handle feature-specific errors in the relevant feature service.
-   Do not hardcode API base URLs; read them from environment
    configuration.




## 12. Required agent workflow

For every repository task:

### Before editing

1.  Read the task and identify the affected feature(s).
3.  Inspect the existing feature structure and related implementation.
4.  Search for reusable shared components, utilities, services, models,
    and patterns.
5.  Identify relevant tests, migrations, environment configuration, and
    API contracts.
6.  Report any ambiguity or conflict with these rules before proceeding.

### While editing

1.  Make focused changes only.
2.  Keep business logic in the correct service layer.
3.  Preserve the existing UI and behavior outside the requested scope.
4.  Add or update translations, validation, pagination, migrations, and
    tests where the task requires them.
5.  Never hard-delete data, expose secrets, or modify prohibited
    configuration files.
6.  Do not refactor unrelated code merely for style.

### Before finishing

1.  Review the complete diff for accidental or unrelated changes.
2.  Check that no `.env`, secrets, debugger statements, or prohibited
    configuration changes are included.
3.  Run the relevant frontend/backend tests, lint checks, and builds
    that are available.
4.  Verify that all data lists remain paginated and all delete
    operations remain soft deletes.
5.  Summarize changed files, behavior, and validation results.
6.  Clearly list anything not tested or any unresolved issue.
7.  Do not commit, push, cherry-pick, or open a PR unless explicitly
    authorized.

## 13. Completion checklist

-   [ ] Work is on the correct team branch; no direct push to `main`.
-   [ ] Latest branch changes were checked before editing.
-   [ ] Existing components and utilities were reused where possible.
-   [ ] No unrelated files or user changes were overwritten.
-   [ ] PrimeNG wrappers and utilities follow shared-folder conventions.
-   [ ] UI is translatable and translations were added.
-   [ ] Styling uses CSS variables; no static inline styles.
-   [ ] Angular APIs and template control flow follow the required
    conventions.
-   [ ] Business logic and HTTP responsibilities are in the correct
    layers.
-   [ ] Requests and responses are typed; no `any`.
-   [ ] Backend requests and business rules are validated.
-   [ ] Entities have explicit table and column mappings.
-   [ ] Database changes use new versioned migrations; applied
    migrations were not edited.
-   [ ] Deletes are soft deletes only.
-   [ ] Every data list is paginated.
-   [ ] No debugger statements or secrets are included.
-   [ ] `.env` is not committed and new variables are documented in
    `.env.example`.
-   [ ] Relevant tests/builds were run and results reported.
-   [ ] Commit messages include the card name and a clear change
    description, if a commit was authorized.
-   [ ] No hard reset or remote force push was used.
