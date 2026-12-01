#!/usr/bin/env bash

SCRIPTPATH="$(
  cd -- "$(dirname "$0")" >/dev/null 2>&1
  pwd -P
)"

ICON_PATH=$(dirname $SCRIPTPATH)/assets
TMP_PATH=$ICON_PATH/temp
PUBLIC_PATH=$(dirname $(dirname $SCRIPTPATH))/public

mkdir -p $TMP_PATH

magick $ICON_PATH/icon.png -resize 16x16 $TMP_PATH/favicon-16.png
magick $ICON_PATH/icon.png -resize 32x32 $TMP_PATH/favicon-32.png
magick $ICON_PATH/icon.png -resize 64x64 $TMP_PATH/favicon-64.png
magick $ICON_PATH/icon.png -resize 128x128 $TMP_PATH/favicon-128.png
magick $TMP_PATH/favicon-16.png $TMP_PATH/favicon-32.png $TMP_PATH/favicon-64.png $TMP_PATH/favicon-128.png $ICON_PATH/icon.png -colors 256 $PUBLIC_PATH/favicon.ico

rm -rf $TMP_PATH