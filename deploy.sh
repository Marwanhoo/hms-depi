#!/bin/bash
# Publish the deck to Firebase Hosting  →  https://hms-depi.web.app
#   ./deploy.sh
# Uploads the public/ folder to the Hosting site "hms-depi" of project hms-93fe6.
# (If that site does not exist yet it is created first.)

set -e
cd "$(dirname "$0")"

PROJECT="hms-93fe6"
SITE="hms-depi"                 # must match "site" in firebase.json

if ! firebase hosting:sites:get "$SITE" --project "$PROJECT" >/dev/null 2>&1; then
  echo "Creating Hosting site \"$SITE\" in project $PROJECT …"
  if ! firebase hosting:sites:create "$SITE" --project "$PROJECT"; then
    echo
    echo "Could not create the site \"$SITE\" — the name is probably taken or reserved."
    echo "Pick another id, put it in firebase.json (\"site\") and"
    echo "in SITE above, then run ./deploy.sh again."
    echo "Or remove the \"site\" line from firebase.json to publish on https://$PROJECT.web.app"
    exit 1
  fi
fi

firebase deploy --only hosting --project "$PROJECT"
echo
echo "Live at: https://$SITE.web.app"
