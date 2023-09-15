[![master](https://github.com/Karmello/ask-the-world-fe/actions/workflows/main.yml/badge.svg)](https://github.com/Karmello/ask-the-world-fe/actions/workflows/main.yml)

# Ask The World App

## Tech stack

- compiler - `Webpack`
- formatter - `Prettier`
- linter - `ESLint`
- typechecking - `TypeScript`
- testing - `Jest`
- main framework - `React.js`
- UI framework - `React Semantic UI`
- styles - `CSS modules`, `Sass`
- translations - `React i18next`
- data management - `React Context` (no Redux)
- API calls - `React Query`
- server - `Node.js`, `Express`

## Dependencies
- `Ask The World Shared` repository

## React components hierarchy

```mermaid
flowchart
ROOT[App] --> A[RootPage]
A --> B1[AuthPage]
A --> B2[HomePage]
A --> B3[ProfilePage]
A --> B4[AboutPage]
A --> B5[CreateQuestionPage]
```
