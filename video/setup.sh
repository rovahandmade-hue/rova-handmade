#!/bin/bash
# ROVA video studio: motion, editing, audio and caption tools
export HYPERFRAMES_NO_TELEMETRY=1 DEBIAN_FRONTEND=noninteractive
apt-get update -qq || true
apt-get install -y -qq sox libsox-fmt-all rubberband-cli mediainfo fonts-noto-core fonts-hosny-amiri || true
npm install -g hyperframes@0.10.80 || true
uv tool install auto-editor || true
uv venv -q --allow-existing /opt/video-py --python 3.12 || true
uv pip install -q -p /opt/video-py/bin/python faster-whisper "scenedetect[opencv-headless]" librosa soundfile pedalboard pillow || true
mkdir -p ~/.claude/skills
T=$(mktemp -d)
git clone -q --depth 1 https://github.com/heygen-com/hyperframes "$T/hf" || true
git clone -q --depth 1 https://github.com/remotion-dev/skills "$T/rm" || true
cp -rn "$T"/hf/skills/{hyperframes,hyperframes-cli,hyperframes-registry,media-use,reverse-any-video,style-sampling} ~/.claude/skills/ || true
cp -rn "$T"/rm/skills/* ~/.claude/skills/ || true
rm -rf "$T"
exit 0
