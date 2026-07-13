# gator

### this was done as an assignment for boot.dev

this is an rss feed aggregator that allows you to follow and browse feeds, and allows for multiple users (not even
slightly authenticated)

u need node.js v22+, npm/pnpm, and a postgres db (url configurated in ~/.gatorconfig.json)

if you have all that then git clone this repo!

configure ~/.gatorconfig.json:

```json
{
  "db_url": "postgres://example"
}
```

then, from the root of the repo:

```bash
npm install
npm run start register {username}
npm run start addfeed {feedName} {feedUrl}
npm run start browse
```
