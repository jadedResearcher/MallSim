#!/bin/bash
for f in *.gif
do
  tempfile="${f##*/}"

  ## display filename
  fileName="${f%.*}"
  echo "Processing $f file...I think it should be ${fileName}"

  # take action on each file. $f store current file name 

ffmpeg -i ${f} -vf "format=rgba,atadenoise=0a=0.25:0b=0.1:1a=0.25:1b=0.1:2a=0.25:2b=0.1,split[s0][s1];[s0]palettegen=reserve_transparent=1:stats_mode=full[p];[s1][p]paletteuse=alpha_threshold=128:dither=bayer:bayer_scale=3" -gifflags -offsetting -loop 0 clean_${fileName}.gif


done