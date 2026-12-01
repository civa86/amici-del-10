#!/usr/bin/env bash
set -e

SCRIPTPATH="$(
  cd -- "$(dirname "$0")" >/dev/null 2>&1
  pwd -P
)"

ICON_PATH=$(dirname $SCRIPTPATH)/assets
TMP_PATH=$ICON_PATH/temp
PUBLIC_PATH=$(dirname $(dirname $SCRIPTPATH))/public

mkdir -p $TMP_PATH
rm -rf $PUBLIC_PATH/favicon.ico
find $PUBLIC_PATH -iname "*.png" -exec bash -c 'rm -f $0' {} \;

# Favicon
magick $ICON_PATH/icon.png -resize 16x16 $TMP_PATH/favicon-16.png
magick $ICON_PATH/icon.png -resize 32x32 $TMP_PATH/favicon-32.png
magick $ICON_PATH/icon.png -resize 64x64 $TMP_PATH/favicon-64.png
magick $ICON_PATH/icon.png -resize 128x128 $TMP_PATH/favicon-128.png
magick $ICON_PATH/icon.png -resize 256x256 $TMP_PATH/favicon-256.png
magick $TMP_PATH/favicon-16.png $TMP_PATH/favicon-32.png $TMP_PATH/favicon-64.png $TMP_PATH/favicon-128.png $TMP_PATH/favicon-256.png -colors 256 $PUBLIC_PATH/favicon.ico

# Apple Icon
magick $ICON_PATH/icon.png -resize 180x180 $PUBLIC_PATH/apple-touch-icon.png

# PWA Icons
magick $ICON_PATH/icon.png -resize 192x192 $PUBLIC_PATH/pwa-192x192.png
cp $ICON_PATH/icon.png $PUBLIC_PATH/pwa-512x512.png

rm -rf $TMP_PATH