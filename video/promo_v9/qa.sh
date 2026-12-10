#!/bin/bash
# usage: qa.sh S1 frame [frame...]
c=$1; shift
for fr in "$@"; do npx remotion still src/index.ts $c out/qa/${c}_$fr.png --frame=$fr --log=error 2>&1 | tail -2; done
