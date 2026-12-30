#!/bin/bash
# t.sh cols width times...
c=$1;w=$2;shift 2
python3 build.py && node --check x.js 2>&1 | cut -c1-300 | head -4
node --check x.js 2>/dev/null || exit 1
rm -f s_*; (time timeout 560 python3 r.py s "$@") 2>&1 | grep -E "ERR|CON|Error|real" | cut -c1-600
ls s_*.jpg >/dev/null 2>&1 || exit 1
ffmpeg -y -loglevel error -pattern_type glob -i 's_*.jpg' -vf scale=$w:-1,tile=${c}x$((($#+c-1)/c)) -frames:v 1 m.jpg && echo tamam
