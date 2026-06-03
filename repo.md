# Visual Studio Code Repository

## Overview
This is the official Visual Studio Code repository - a modern, open-source code editor built with TypeScript, web APIs, and Electron.

## Key Directories
- `src/` - Main TypeScript source code organized by architectural layers
  - `src/vs/base/` - Foundation utilities and cross-platform abstractions
  - `src/vs/platform/` - Platform services and dependency injection
  - `src/vs/editor/` - Text editor implementation
  - `src/vs/workbench/` - Main application workbench
  - `src/vs/code/` - Electron main process
  - `src/vs/server/` - Server-specific implementation
  - `src/vs/sessions/` - Agent sessions window
- `extensions/` - Built-in extensions that ship with VS Code
- `build/` - Build scripts and CI/CD tools
- `test/` - Integration tests and test infrastructure
- `scripts/` - Development and build scripts
- `resources/` - Static resources (icons, themes, etc.)
- `out/` - Compiled JavaScript output (generated during build)

## Architecture Principles
- **Layered architecture** - from `base`, `platform`, `editor`, to `workbench`
- **Dependency injection** - Services injected through constructor parameters
- **Contribution model** - Features contribute to registries and extension points
- **Cross-platform compatibility** - Abstractions separate platform-specific code

## Development & Contribution
- **Getting Started**: See CONTRIBUTING.md and AGENTS.md
- **Coding Guidelines**: Follow the conventions in .github/copilot-instructions.md
- **Build & Test**: Use npm scripts and provided test infrastructure
- **TypeScript Validation**: Use `npm run compile-check-ts-native` or gulp tasks

## Documentation
- `README.md` - Project overview
- `CONTRIBUTING.md` - Contribution guidelines
- `AGENTS.md` - AI agent instructions
- `.github/copilot-instructions.md` - Detailed coding guidelines
- `SECURITY.md` - Security policy

## License
Licensed under the MIT License. See LICENSE.txt for details.
