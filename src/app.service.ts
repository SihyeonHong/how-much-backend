import { Injectable } from '@nestjs/common';
import * as sharp from 'sharp';
import * as fs from 'fs';

@Injectable()
export class AppService {
  async splitImageGrid() {
    const inputPath = 'test.png';
    const outDir = 'out';

    if (!fs.existsSync(outDir)) {
      fs.mkdirSync(outDir);
    }

    const metadata = await sharp(inputPath).metadata();
    if (!metadata.width || !metadata.height) {
      throw new Error('이미지 메타데이터를 읽을 수 없습니다.');
    }

    const width = metadata.width;
    const height = metadata.height;

    // 절취선 예시 (수직 2개, 수평 2개)
    const verticalCuts = [200, 400]; // x 좌표
    const horizontalCuts = [150, 300]; // y 좌표

    // 경계값 배열 생성
    const xCoords = [0, ...verticalCuts, width];
    const yCoords = [0, ...horizontalCuts, height];

    let index = 0;

    // 격자 조각 잘라내기
    for (let row = 0; row < yCoords.length - 1; row++) {
      for (let col = 0; col < xCoords.length - 1; col++) {
        const left = xCoords[col];
        const top = yCoords[row];
        const w = xCoords[col + 1] - left;
        const h = yCoords[row + 1] - top;

        await sharp(inputPath)
          .extract({ left, top, width: w, height: h })
          .toFile(`${outDir}/part_${index + 1}.png`);

        index++;
      }
    }

    return '이미지 격자 분할 완료';
  }
}
