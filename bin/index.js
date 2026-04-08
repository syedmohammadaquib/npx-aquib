#!/usr/bin/env node

const VERSION = "1.0.0";

const args = process.argv.slice(2);

if (args.includes("-v") || args.includes("--version")) {
    console.log(VERSION);
    process.exit(0);
}

if (args.includes("-h") || args.includes("--help")) {
    console.log("aquib-cli");
    console.log("");
    console.log("Usage:");
    console.log("  npx aquib-cli@latest");
    console.log("  npx aquib-cli@latest --version");
    console.log("  npx aquib-cli@latest --help");
    process.exit(0);
}

console.log("Aquib CLI is running.");
console.log("Welcome to SYED MOHAMMAD AQUIB's CLI.");
console.log("GitHub: https://github.com/syedmohammadaquib");
console.log("LinkedIn: https://www.linkedin.com/in/syedmohammadaquib/");
