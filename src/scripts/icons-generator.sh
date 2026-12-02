#!/usr/bin/env bash
set -e

SCRIPTPATH="$(
  cd -- "$(dirname "$0")" >/dev/null 2>&1
  pwd -P
)"

ICON_PATH=$(dirname $SCRIPTPATH)/assets
TMP_PATH=$ICON_PATH/temp
PUBLIC_PATH=$(dirname $(dirname $SCRIPTPATH))/public

find $PUBLIC_PATH -iname "*.png" -exec bash -c 'rm -f $0' {} \;

# Icons
magick $ICON_PATH/icon.png -resize 32x32 $PUBLIC_PATH/icon-32.png
magick $ICON_PATH/icon.png -resize 192x192 $PUBLIC_PATH/icon-192.png

# Apple Icon
magick $ICON_PATH/icon.png -resize 180x180 $PUBLIC_PATH/apple-touch-icon.png

# PWA Icons
magick $ICON_PATH/icon.png -resize 192x192 $PUBLIC_PATH/pwa-192x192.png
cp $ICON_PATH/icon.png $PUBLIC_PATH/pwa-512x512.png