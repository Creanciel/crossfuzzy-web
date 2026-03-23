#!/bin/bash
this_directory="$(cd "$(dirname "${BASH_SOURCE:-$0}")" && pwd)"
project_directory="$this_directory/.."

_ci() {
  cd "$project_directory/frontend" || {
    echo "Error: apps/frontend directory not found" >&2
    return 1
  }

  pnpm build
}

_ci "$@"
