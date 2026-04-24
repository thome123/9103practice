// 我们需要一个变量来容纳我们的图像
let img;

// 我们将把图像分成几个部分（50 x 50 = 2500）
let numSegments = 50;

// 我们将把分段存储在数组中
let segments = [];

// 在绘制图像和片段之间切换
let drawSegments = true;

function preload() {
  img = loadImage('assets/Mona_Lisa_by_Leonardo_da_Vinci_500_x_700.jpg');
}

function setup() {
  // 使画布与图像大小相同（500 x 700）
  createCanvas(img.width, img.height);

  // 计算每个段的大小：10 x 14
  let segmentWidth = img.width / numSegments;
  let segmentHeight = img.height / numSegments;

  // 将原始图像分成几个部分（嵌套循环）
  for (let segYPos = 0; segYPos < img.height; segYPos += segmentHeight) {
    for (let segXPos = 0; segXPos < img.width; segXPos += segmentWidth) {
      // 从分段中心取色
      let segmentColour = img.get(
        segXPos + segmentWidth / 2,
        segYPos + segmentHeight / 2
      );

      let segment = new ImageSegment(
        segXPos,
        segYPos,
        segmentWidth,
        segmentHeight,
        segmentColour
      );

      segments.push(segment);
    }
  }
}

function draw() {
  background(0);

  if (drawSegments) {
    // 画分段，并根据与鼠标距离设置缩放
    for (const segment of segments) {
      segment.scale = dist(
        segment.srcImgSegXPos,
        segment.srcImgSegYPos,
        mouseX,
        mouseY
      ) / 100;

      segment.draw();
    }
  } else {
    // 画原图
    image(img, 0, 0);
  }
}

function keyPressed() {
  // 空格键切换显示
  if (key === ' ') {
    drawSegments = !drawSegments;
  }
}

// 图像分段类
class ImageSegment {
  constructor(
    srcImgSegXPosInPrm,
    srcImgSegYPosInPrm,
    srcImgSegWidthInPrm,
    srcImgSegHeightInPrm,
    srcImgSegColourInPrm
  ) {
    this.srcImgSegXPos = srcImgSegXPosInPrm;
    this.srcImgSegYPos = srcImgSegYPosInPrm;
    this.srcImgSegWidth = srcImgSegWidthInPrm;
    this.srcImgSegHeight = srcImgSegHeightInPrm;
    this.srcImgSegColour = srcImgSegColourInPrm;
    this.scale = 1;
  }

  draw() {
    stroke(0);
    fill(this.srcImgSegColour);

    rect(
      this.srcImgSegXPos,
      this.srcImgSegYPos,
      this.srcImgSegWidth * this.scale,
      this.srcImgSegHeight * this.scale
    );
  }
}
