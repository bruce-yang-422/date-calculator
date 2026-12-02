export type ResultLines = readonly [headline: string, caption: string, ...details: string[]];

export async function downloadResultImage(
  [display, caption, ...details]: ResultLines,
  format: 'png' | 'jpg',
  labels: { title: string; mode: string; basis: string },
  mode: 'diff' | 'offset',
) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas is unavailable');

  const width = 1080;
  canvas.width = canvas.height = width;
  const padding = 88;
  const contentWidth = width - 2 * padding;
  const firstDetailBaseline = 811;
  const lastDetailBaseline = 917;
  const family = '"Noto Sans TC", system-ui, sans-serif';
  const font = `34px ${family}`;
  context.font = font;
  const lines = details.flatMap((paragraph) => {
    const wrapped: string[] = [];
    let line = '';
    for (const character of paragraph) {
      if (line && context.measureText(line + character).width > width - 2 * padding) {
        wrapped.push(line);
        line = '';
      }
      line += character;
    }
    return [...wrapped, line];
  });

  context.fillStyle = '#f5f3ea';
  context.fillRect(0, 0, width, width);

  const drawRule = (y: number) => {
    context.fillStyle = '#abbdb0';
    context.fillRect(padding, y, contentWidth, 2);
  };

  context.fillStyle = '#174a38';
  context.font = `700 30px ${family}`;
  context.fillText(labels.title, padding, 110, contentWidth / 2 - 12);
  context.textAlign = 'right';
  context.fillText(labels.mode, width - padding, 110, contentWidth / 2 - 12);
  context.textAlign = 'left';
  drawRule(145);

  context.fillStyle = '#123e30';
  context.beginPath();
  context.roundRect(padding, 187, contentWidth, 438, 28);
  context.fill();

  const heroPadding = 48;
  const heroWidth = contentWidth - 2 * heroPadding;
  const maxSize = /^\d+ 天$/.test(display) ? 166 : 104;
  context.font = `800 ${maxSize}px ${family}`;
  const headlineSize = Math.floor(maxSize * Math.min(1, heroWidth / Math.max(1, context.measureText(display).width)));
  context.fillStyle = '#fbfaf4';
  context.font = `800 ${headlineSize}px ${family}`;
  context.textBaseline = 'middle';
  context.fillText(display, padding + heroPadding, caption ? 389 : 406, heroWidth);
  context.textBaseline = 'alphabetic';
  if (caption) {
    context.font = font;
    context.fillStyle = '#cbe6d6';
    context.fillText(caption, padding + heroPadding, 543, heroWidth);
  }

  context.fillStyle = '#174a38';
  context.font = `700 30px ${family}`;
  context.fillText(labels.basis, padding, 720, contentWidth);
  drawRule(750);
  context.font = font;
  context.fillStyle = '#243a31';
  const lineHeight = Math.min(54, (lastDetailBaseline - firstDetailBaseline) / Math.max(1, lines.length - 1));
  context.font = `${Math.min(34, lineHeight * 0.75)}px ${family}`;
  lines.forEach((line, index) => context.fillText(line, padding, firstDetailBaseline + index * lineHeight));

  const website = 'date-calculator.stack-base.com';
  const right = width - padding;
  const logoSize = 30;
  context.textAlign = 'right';
  context.fillStyle = '#52685e';
  context.font = `600 18px ${family}`;
  const titleWidth = context.measureText(labels.title).width;
  context.fillText(labels.title, right, 968);
  context.font = `15px ${family}`;
  const websiteWidth = context.measureText(website).width;
  context.fillText(website, right, 988);
  const logo = new Image();
  logo.src = new URL('./assets/logo.svg', document.baseURI).href;
  await logo.decode();
  context.save();
  context.globalAlpha = 0.72;
  context.drawImage(logo, right - Math.max(titleWidth, websiteWidth) - 10 - logoSize, 958, logoSize, logoSize);
  context.restore();

  const mimeType = format === 'png' ? 'image/png' : 'image/jpeg';
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, mimeType, 0.92));
  if (!blob || blob.type !== mimeType) throw new Error('Image format is unavailable');

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  const randomBytes = crypto.getRandomValues(new Uint8Array(6));
  const id = Array.from(randomBytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  link.download = `date-calculator_${mode}_${id}.${format}`;
  document.body.append(link);
  try {
    link.click();
  } finally {
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
  }
}
