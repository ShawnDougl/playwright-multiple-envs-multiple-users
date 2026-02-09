# playwright-workshop

This is my repository for a Playwright workshop.

# Install Playwright

✅ 2. Initialize a Node.js Project
`npm init -y`
This creates your package.json.

✅ 3. Install Playwright
You can install Playwright with the recommended browsers:

`npm install -D @playwright/test`
`npx playwright install`
Or install only specific browsers:
`npx playwright install chromium`

✅ 4. Run the Playwright Generator (optional but recommended)
This sets up everything for you—including tests, config, and examples.
`npm init playwright@latest`
Choose:
✔ TypeScript or JavaScript
✔ Add GitHub Actions?
✔ Add example tests?

✅ 5. Project Structure (Recommended)
A standard Playwright repo looks like:

````my-playwright-project/
│
├── tests/
│   ├── example.spec.ts
│
├── playwright.config.ts
├── package.json
└── node_modules/```
````

I put something in the readme.
