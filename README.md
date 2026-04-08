# npx-aquib

Publish-ready repo for `aquib-cli`.

## Run locally

```bash
npm install
npm run start
```

## Test via npx (local)

```bash
npx .
```

## Publish to npm as aquib-cli

1. Login to npm:

```bash
npm login
```

2. Check name availability:

```bash
npm view aquib-cli version
```

If it returns 404, the name is currently not published and you can publish it.

3. Publish:

```bash
npm publish --access public
```

4. Verify:

```bash
npx aquib-cli@latest
```

## Create GitHub repo named npx-aquib

1. Create a new GitHub repo named `npx-aquib`.
2. Push this folder to it.

Example commands:

```bash
git init
git add .
git commit -m "Initial aquib-cli"
git branch -M main
git remote add origin https://github.com/syedmohammadaquib/npx-aquib.git
git push -u origin main
```
