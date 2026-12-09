import { ImageResponse } from 'next/og';
import fs from 'fs';
import path from 'path';

// Image metadata
export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

export default function Icon() {
  // 1. Read your square image from the public folder
  const imagePath = path.join(process.cwd(), 'public', 'logo.png');
  const imageBuffer = fs.readFileSync(imagePath);
  const base64Image = `data:image/png;base64,${imageBuffer.toString('base64')}`;

  // 2. Render it inside a rounded container
  return new ImageResponse(
    (
      <div
        tw="w-full h-full flex items-center justify-center rounded-full overflow-hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={base64Image}
          alt="Favicon"
          tw="w-full h-full object-cover"
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
