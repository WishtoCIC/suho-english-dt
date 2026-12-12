import * as ort from './assets/pen-ocr/ort.wasm.min.mjs';

const assets = new URL('./assets/pen-ocr/', import.meta.url);
ort.env.wasm.wasmPaths = assets.href;
ort.env.wasm.numThreads = 1;
let model;

async function loadModel() {
  const dictionary = await fetch(new URL('dict.txt', assets));
  if (!dictionary.ok) throw Error('글자 목록을 불러올 수 없어요.');
  const characters = ['', ...(await dictionary.text()).trimEnd().split(/\r?\n/), ' '];
  const session = await ort.InferenceSession.create(new URL('rec.onnx', assets).href, {
    executionProviders: ['wasm']
  });
  return {session, characters};
}

// PP-OCR reads a single line, normalized to RGB [-1, 1] with zero right padding.
function imageTensor(strokes) {
  let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
  for (const stroke of strokes) {
    for (const [x, y] of stroke) {
      left = Math.min(left, x); right = Math.max(right, x);
      top = Math.min(top, y); bottom = Math.max(bottom, y);
    }
  }
  const margin = 4;
  const height = 48;
  const scale = Math.min(height / (bottom - top + 2 * margin), 800 / (right - left + 2 * margin));
  const width = Math.max(1, Math.ceil((right - left + 2 * margin) * scale));
  const padded = Math.max(320, Math.ceil(width / 8) * 8);
  const ctx = new OffscreenCanvas(width, height).getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, width, height);
  ctx.scale(scale, scale);
  ctx.translate(margin - left, margin - top);
  ctx.strokeStyle = ctx.fillStyle = '#111';
  ctx.lineJoin = ctx.lineCap = 'round';
  ctx.lineWidth = 2.4;
  for (const stroke of strokes) {
    ctx.beginPath();
    ctx.moveTo(...stroke[0]);
    for (const point of stroke.slice(1)) ctx.lineTo(...point);
    ctx.stroke();
    if (stroke.length === 1) {
      ctx.beginPath();
      ctx.arc(...stroke[0], 1.2, 0, 2 * Math.PI);
      ctx.fill();
    }
  }
  const pixels = ctx.getImageData(0, 0, width, height).data;
  const plane = height * padded;
  const data = new Float32Array(3 * plane);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * padded + x;
      data[i] = data[plane+i] = data[2*plane+i] = pixels[4*(y*width+x)]/127.5-1;
    }
  }
  return new ort.Tensor('float32', data, [1, 3, height, padded]);
}

self.onmessage = async ({data: strokes}) => {
  try {
    model ||= loadModel();
    const {session, characters} = await model;
    const input = imageTensor(strokes);
    const outputs = await session.run({[session.inputNames[0]]: input});
    const scores = outputs[session.outputNames[0]];
    const size = scores.dims[2];
    if (size !== characters.length) throw Error('글자 목록과 모델 크기가 달라요.');
    let text = '', confidence = 1, last = 0;
    for (let offset = 0; offset < scores.data.length; offset += size) {
      let best = 0;
      for (let c = 1; c < size; c++) {
        if (scores.data[offset+c] > scores.data[offset+best]) best = c;
      }
      if (best && last !== best) {
        text += characters[best];
        confidence = Math.min(confidence, scores.data[offset+best]);
      }
      last = best;
    }
    input.dispose();
    scores.dispose();
    self.postMessage({text:text.normalize('NFC').trim(), confidence});
  } catch (error) {
    self.postMessage({error:String(error)});
  }
};
