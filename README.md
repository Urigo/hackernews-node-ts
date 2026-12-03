# hackernews-node-ts

The step-by-step solution of the [GraphQL Yoga tutorial](https://the-guild.dev/graphql/yoga-server/tutorial/basic):
a Hacker News clone API with Node.js, TypeScript, GraphQL Yoga, Prisma and SQLite.

Every step of the tutorial is a commit, named `Step <chapter>.<n>: <what it does>`, so you can compare
your code with the solution after each step, or check out any step and continue from there.

## Versions

| Package                                    | Version                 |
| ------------------------------------------ | ----------------------- |
| Node.js                                    | 22.12+ (tested with 26) |
| `typescript`                               | 7.0.2                   |
| `tsx`                                      | 4.23.15                 |
| `@types/node`                              | 26.6.11                 |
| `cross-env`                                | 10.1.0                  |
| `prettier`                                 | 3.10.1                  |
| `graphql`                                  | 17.1.0                  |
| `graphql-yoga`                             | 6.1.1                   |
| `prisma`, `@prisma/client`                 | 7.10.1                  |
| `@prisma/adapter-better-sqlite3`           | 7.10.1                  |
| `@graphql-codegen/cli`                     | 8.0.0                   |
| `@eddeee888/gcg-typescript-resolver-files` | 0.21.0                  |
| `jsonwebtoken`                             | 9.0.3                   |
| `bcryptjs`                                 | 3.0.3                   |

## Branches

- **`main`** has the basic tutorial, chapters 1 to 11.
- **[`advanced`](https://github.com/Urigo/hackernews-node-ts/tree/advanced)** has the advanced
  tutorial (authentication, subscriptions and sorting). The advanced chapters build on the single
  `src/schema.ts` of chapter 10, not on the GraphQL Code Generator setup of chapter 11, so this branch
  starts from the last commit of chapter 10 (`Step 10.3`) and continues with `Step A1.1`.
- **[`chapter-8-exercise`](https://github.com/Urigo/hackernews-node-ts/tree/chapter-8-exercise)** has
  the solution of the optional exercise of chapter 8 (`Query.link` and `Comment.link`), `Step 8.7`,
  on top of `Step 8.6`. Like the tutorial, the next chapters continue without it.

## Running a step

```sh
git checkout <commit of the step>
npm ci
npx prisma migrate dev  # from chapter 6 on: creates dev.db and applies the migrations
npx prisma generate     # from chapter 6 on: generates Prisma Client
npx graphql-codegen     # from chapter 11 on: generates the *.generated.* files
npm run dev
```

Then open http://localhost:4000/graphql. The SQLite database (`dev.db`), Prisma Client
(`src/generated/prisma`) and the GraphQL Code Generator output (`*.generated.*`) are not committed,
the commands above create them.

## Steps

### Basic tutorial (`main`)

| Chapter                                                                                                                         | Steps                                                                                                                                                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [1. Project setup](https://the-guild.dev/graphql/yoga-server/tutorial/basic/01-project-setup)                                   | 1.1 `npm init` · 1.2 install TypeScript, tsx and cross-env · 1.3 configure TypeScript · 1.4 Hello World · 1.5 Prettier                                                                                                                                                                                                  |
| [2. Getting started](https://the-guild.dev/graphql/yoga-server/tutorial/basic/02-getting-started)                               | 2.1 install `graphql` and `graphql-yoga` · 2.2 initial schema · 2.3 first resolver · 2.4 executable schema · 2.5 first query                                                                                                                                                                                            |
| [3. GraphQL server](https://the-guild.dev/graphql/yoga-server/tutorial/basic/03-graphql-server)                                 | 3.1 run a GraphQL Yoga server                                                                                                                                                                                                                                                                                           |
| [4. A simple query](https://the-guild.dev/graphql/yoga-server/tutorial/basic/04-a-simple-query)                                 | 4.1 `feed` query and `Link` type                                                                                                                                                                                                                                                                                        |
| [5. A simple mutation](https://the-guild.dev/graphql/yoga-server/tutorial/basic/05-a-simple-mutation)                           | 5.1 `postLink` in the schema · 5.2 `postLink` resolver                                                                                                                                                                                                                                                                  |
| [6. Adding a database](https://the-guild.dev/graphql/yoga-server/tutorial/basic/06-adding-a-database)                           | 6.1 install Prisma · 6.2 `prisma init` · 6.3 config and `Link` model · 6.4 first migration · 6.5 query the empty database · 6.6 create a link                                                                                                                                                                           |
| [7. Connecting server and database](https://the-guild.dev/graphql/yoga-server/tutorial/basic/07-connecting-server-and-database) | 7.1 empty context · 7.2 Prisma Client in the context and the resolvers                                                                                                                                                                                                                                                  |
| [8. Graph relations](https://the-guild.dev/graphql/yoga-server/tutorial/basic/08-graph-relations)                               | 8.1 `Comment` model · 8.2 migration · 8.3 GraphQL schema · 8.4 `postCommentOnLink` · 8.5 `Query.comment` · 8.6 `Link.comments`                                                                                                                                                                                          |
| [9. Error handling](https://the-guild.dev/graphql/yoga-server/tutorial/basic/09-error-handling)                                 | 9.1 catch comments on non-existing links · 9.2 sanitize `linkId`                                                                                                                                                                                                                                                        |
| [10. Filtering and pagination](https://the-guild.dev/graphql/yoga-server/tutorial/basic/10-filtering-and-pagination)            | 10.1 filter · 10.2 pagination · 10.3 sanitize `take`                                                                                                                                                                                                                                                                    |
| [11. GraphQL Code Generator](https://the-guild.dev/graphql/yoga-server/tutorial/basic/11-setting-up-graphql-code-generator)     | 11.1 install · 11.2 `schema.graphql` · 11.3 `codegen.ts` · 11.4 first run · 11.5 `feed` · 11.6 `Link` mapper · 11.7 `Link.comments` · 11.8 `Comment` resolver file · 11.9 `Comment` mapper · 11.10 `Comment.createdAt` · 11.11–11.14 the other resolvers · 11.15 generated resolvers map · 11.16 ignore generated files |

### Advanced tutorial (`advanced`)

| Chapter                                                                                             | Steps                                                                                                                                                   |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Authentication](https://the-guild.dev/graphql/yoga-server/tutorial/advanced/01-authentication)     | A1.1 `User` model · A1.2 migration · A1.3 jsonwebtoken and bcryptjs · A1.4 `signup` · A1.5 `login`, current user, `me`, protected `postLink`, relations |
| [Subscriptions](https://the-guild.dev/graphql/yoga-server/tutorial/advanced/02-subscriptions)       | A2.1 PubSub · A2.2 `newLink` · A2.3 `Vote` model · A2.4 migration · A2.5 `vote` and `newVote`                                                           |
| [Advanced sorting](https://the-guild.dev/graphql/yoga-server/tutorial/advanced/03-advanced-sorting) | A3.1 sort the feed                                                                                                                                      |

## Differences from the tutorial

- `.gitignore` ignores `node_modules` from step 1.1 and `dev.db` from step 6.4, and the
  `*.generated.*` files are never committed, although the tutorial only adds them to `.gitignore` in
  step 11.16.

## Type errors in chapter 11

From step 11.4 to step 11.13, `npx tsc --noEmit` reports errors, as the chapter explains: the resolver
files that codegen generates are empty until their implementation is moved over, and `Link.comments`
returns Prisma's `Comment`, whose `createdAt` is a `Date`, until the `Comment` mapper is added. The
server still runs at these steps, because `src/schema.ts` keeps serving the previous implementation
until step 11.15. Every other commit type checks.
