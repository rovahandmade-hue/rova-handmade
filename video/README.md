# ROVA video studio

- `setup.sh`: installs the tools (HyperFrames, auto-editor, faster-whisper, sox, fonts, skills).
- `demo/gen.py`: writes `demo/index.html`, the 12.5 s vertical demo.

Render: `cd video/demo && python3 gen.py && hyperframes check && hyperframes render --output out.mp4 --quality high`

Captions: set `HF_HUB_DISABLE_XET=1` before running faster-whisper, so the model downloads through the allowed hosts.
