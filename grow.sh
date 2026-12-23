#!/usr/bin/env bash
# Grows the tree and publishes tree.svg and planted.txt as the only commit of a branch of their own.
set -euo pipefail
here=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
server=${GITHUB_SERVER_URL:-https://github.com}
remote=${OMT_REMOTE:-$server/$GITHUB_REPOSITORY.git}
git check-ref-format "refs/heads/$OMT_BRANCH" || { echo "::error::not a valid branch name: $OMT_BRANCH"; exit 1; }

# The token goes through the environment, so it never shows up in a command line or on disk.
if [ -n "${OMT_TOKEN:-}" ]; then
  export GIT_CONFIG_COUNT=1
  export GIT_CONFIG_KEY_0="http.$server/.extraheader"
  GIT_CONFIG_VALUE_0="AUTHORIZATION: basic $(printf 'x-access-token:%s' "$OMT_TOKEN" | base64 | tr -d '\n')"
  export GIT_CONFIG_VALUE_0
fi

work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cd "$work"
git init -q

old=""
status=0
git ls-remote --exit-code "$remote" "refs/heads/$OMT_BRANCH" >/dev/null || status=$?
if [ "$status" -eq 0 ]; then
  git fetch -q --depth 1 "$remote" "refs/heads/$OMT_BRANCH"
  # The branch gets overwritten, so refuse one that holds anything else, such as main.
  other=$(git ls-tree -r --name-only FETCH_HEAD | grep -vxE 'tree\.svg|planted\.txt' || true)
  if [ -n "$other" ]; then
    echo "::error::branch '$OMT_BRANCH' holds other files; pick a branch that is only for the tree"
    exit 1
  fi
  old=$(git rev-parse "FETCH_HEAD^{tree}")
  git show FETCH_HEAD:planted.txt >planted.txt 2>/dev/null || rm -f planted.txt
elif [ "$status" -ne 2 ]; then
  echo "::error::could not read $remote"
  exit 1
fi

node "$here/grow.mjs"

git -c core.autocrlf=false add tree.svg planted.txt
new=$(git write-tree)
if [ "$new" = "$old" ]; then
  echo "nothing new since last time"
  exit 0
fi
export GIT_AUTHOR_NAME="github-actions[bot]" GIT_AUTHOR_EMAIL="41898282+github-actions[bot]@users.noreply.github.com"
export GIT_COMMITTER_NAME=$GIT_AUTHOR_NAME GIT_COMMITTER_EMAIL=$GIT_AUTHOR_EMAIL
commit=$(git commit-tree "$new" -m "Grow the tree")
git push -q --force "$remote" "$commit:refs/heads/$OMT_BRANCH"
echo "published to $OMT_BRANCH"
