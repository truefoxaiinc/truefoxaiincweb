module.exports = {
  ci: {
    collect: {
      startServerCommand: "npm run start -- -H 127.0.0.1 -p 4174",
      startServerReadyPattern: "Ready in",
      url: ["http://127.0.0.1:4174/", "http://127.0.0.1:4174/services"],
      numberOfRuns: 2,
      settings: { onlyCategories: ["performance", "accessibility", "best-practices", "seo"] },
    },
    assert: {
      assertions: {
        "categories:accessibility": ["error", { minScore: 0.9 }],
        "categories:seo": ["error", { minScore: 0.9 }],
        "categories:performance": ["warn", { minScore: 0.8 }],
        "categories:best-practices": ["warn", { minScore: 0.9 }],
        "cumulative-layout-shift": ["warn", { maxNumericValue: 0.1 }],
      },
    },
    upload: { target: "filesystem", outputDir: "./lighthouse-report" },
  },
};
