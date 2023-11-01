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
A --> B5[...]
```
## UI building blocks

All components inside `/src/client/ui-building-blocks` are wrappers around `Semantic UI React`. These components create a layer, which functions as a bridge between page components or other high level components and the current UI framework. This way it's possible to manage all UI related code inside a single folder and it'd be relatively easy to completely replace UI framework for another one. When doing so, the only place where changes would have to be introduced would be inside a building block component. Its location, name and interface (props) would stay untouched. New logic would just have to be aligned with the existing interface. That's all.

- [localhost:3100/ui](http://localhost:3100/ui)
