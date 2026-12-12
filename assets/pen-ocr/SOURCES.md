The worksheet loads these assets in a browser worker when handwriting recognition is requested. Ink is processed on the device.

- Korean PP-OCRv5 mobile recognition model and vocabulary from PaddleOCR, Apache 2.0. The ONNX conversion and dictionary are distributed by [monkt](https://huggingface.co/monkt/paddleocr-onnx) and pinned to [this byte-identical mirror](https://huggingface.co/Rheechan/paddleocr-v5-korean-onnx/tree/02ece2d4bb944e9b398a04470a672fc7d5fa4acb). See PADDLE-LICENSE.txt.
- [ONNX Runtime Web 1.22.0](https://www.npmjs.com/package/onnxruntime-web/v/1.22.0), WASM distribution by Microsoft. See ORT-LICENSE.txt and ORT-NOTICES.txt.
