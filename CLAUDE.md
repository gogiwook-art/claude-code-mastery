# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository state

This is a small, non-git folder with no build system, package manifest, linter, or test suite. There are no build, lint, or test commands to run. Check for these files before assuming otherwise.

Files:
- `login.html`: a self-contained static login page (inline CSS and JS). Open it directly in a browser to run it. The demo credentials are `admin` / `1234`, hardcoded in the script. The check runs entirely in the browser, so it is not real authentication.
- `welcome.txt`: a one-line text file ("Hello, Terminal").
- `Claud.code-workspace`: a VS Code workspace that points its only folder at `../Claud`. That folder does not exist on this machine, so the workspace will not open correctly here.

## Guidance for changes

- Keep `login.html` self-contained unless the user asks for a build step or separate files.
- Do not present the client-side login check as secure. If authentication is needed, it has to be enforced by a server that stores password hashes, not plaintext or client-side values.
