#!/usr/bin/env bash
# Run from the site repo with FFmpeg and HyperFrames 0.10.49 available.
set -euo pipefail
cd "$(dirname "$0")/.."
master="$(mktemp -d)/nile-master.mp4"
trap 'rm -f "$master" && rmdir "$(dirname "$master")"' EXIT
(
 cd motion/cairo
 hyperframes lint
 hyperframes check
 hyperframes render --fps 30 --workers 3 --crf 15 --output "$master"
)
ffmpeg -nostdin -loglevel error -y -i "$master" -an -vf scale=1680:840:flags=lanczos -c:v libx264 -crf 21 -preset medium -g 90 -pix_fmt yuv420p -movflags +faststart public/visuals/nile.mp4
ffmpeg -nostdin -loglevel error -y -i "$master" -an -vf crop=1184:864:544:0,scale=888:648:flags=lanczos -c:v libx264 -crf 22 -preset medium -g 90 -pix_fmt yuv420p -movflags +faststart public/visuals/nile-small.mp4
ffmpeg -loglevel error -y -i public/visuals/nile.mp4 -frames:v 1 -quality 87 public/visuals/nile.webp
ffmpeg -loglevel error -y -i public/visuals/nile-small.mp4 -frames:v 1 -quality 85 public/visuals/nile-small.webp
