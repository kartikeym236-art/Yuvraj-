#!/bin/bash
# sheet.sh DIR OUT COLS : time-sorted contact sheet
D=$1; O=$2; C=${3:-7}
mapfile -t F < <(ls $D/f_*.jpg | sort -t_ -k2 -g)
N=${#F[@]}; args=(); fc=""; st=""
for i in "${!F[@]}"; do args+=(-i "${F[$i]}"); fc+="[$i]scale=216:384[s$i];"; st+="[s$i]"; done
lay=$(python3 -c "print('|'.join(f'{(i%$C)*216}_{(i//$C)*384}' for i in range($N)))")
ffmpeg -loglevel error -y "${args[@]}" -filter_complex "${fc}${st}xstack=inputs=$N:layout=$lay:fill=black" $O
