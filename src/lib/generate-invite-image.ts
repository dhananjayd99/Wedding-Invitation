import QRCode from "qrcode";
import { WEDDING_CONFIG } from "@/config/wedding";

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Generates a high-resolution (1080x1520) WhatsApp-ready PNG keepsake card
 * of Aayush Joshi & Pooja Pathak's wedding invitation with Rangwali Pichora
 * borders, couple portrait, full 6-ceremony schedule, contacts, and live QR code.
 */
export async function generateDigitalInvitePng(
  targetUrl: string
): Promise<Blob> {
  if (typeof document !== "undefined" && "fonts" in document) {
    await document.fonts.ready;
  }

  const width = 1080;
  const height = 1520;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D context unavailable");
  }

  // 1. Rangwali Pichora outer fabric frame (#EE8419 + dense crimson bandhani dots)
  ctx.fillStyle = "#EE8419";
  ctx.fillRect(0, 0, width, height);

  const dotSpacing = 28;
  for (let row = 0; row * dotSpacing <= height + dotSpacing; row++) {
    const offset = row % 2 === 0 ? 0 : dotSpacing / 2;
    for (let col = -1; col * dotSpacing <= width + dotSpacing; col++) {
      ctx.beginPath();
      ctx.arc(col * dotSpacing + offset, row * dotSpacing, 5.2, 0, Math.PI * 2);
      ctx.fillStyle = row % 2 === 0 ? "#9E1114" : "#A81417";
      ctx.fill();
    }
  }

  // Outer golden border line
  ctx.strokeStyle = "#F4C452";
  ctx.lineWidth = 6;
  drawRoundedRect(ctx, 22, 22, width - 44, height - 44, 34);
  ctx.stroke();

  // 2. Inner Biswar Ivory parchment card
  const cardX = 48;
  const cardY = 48;
  const cardW = width - 96;
  const cardH = height - 96;

  ctx.save();
  ctx.shadowColor = "rgba(62, 8, 10, 0.35)";
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = "#F8F3EA";
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 28);
  ctx.fill();
  ctx.restore();

  // Fine inner Geru border
  ctx.strokeStyle = "rgba(154, 42, 29, 0.35)";
  ctx.lineWidth = 2.5;
  drawRoundedRect(ctx, cardX + 18, cardY + 18, cardW - 36, cardH - 36, 20);
  ctx.stroke();

  // Resolve typography families from computed body / CSS variables if loaded
  const serifFamily =
    getComputedStyle(document.documentElement)
      .getPropertyValue("--font-cormorant")
      .trim() || "Georgia, serif";
  const sansFamily =
    getComputedStyle(document.documentElement)
      .getPropertyValue("--font-jakarta")
      .trim() || "system-ui, sans-serif";

  // 3. Load assets (couple portrait, Ganesh emblem, QR code)
  const qrDataUrl = await QRCode.toDataURL(targetUrl, {
    width: 240,
    margin: 1,
    color: { dark: "#8D181B", light: "#F8F3EA" },
  });

  const [portraitImg, ganeshImg, qrImg] = await Promise.all([
    loadImage(WEDDING_CONFIG.photos[5].src),
    loadImage("/photos/ganesh-emblem.png").catch(() => null),
    loadImage(qrDataUrl),
  ]);

  const centerX = width / 2;

  // 4. Ganesh Emblem + Sacred Header
  let cursorY = 104;
  if (ganeshImg) {
    const iconH = 62;
    const iconW = (ganeshImg.width / ganeshImg.height) * iconH;
    ctx.drawImage(ganeshImg, centerX - iconW / 2, cursorY, iconW, iconH);
    cursorY += iconH + 16;
  }

  ctx.textAlign = "center";
  ctx.fillStyle = "#9A2A1D";
  ctx.font = `600 22px ${sansFamily}`;
  ctx.fillText("॥ शुभ विवाह निमंत्रण ॥", centerX, cursorY + 18);

  cursorY += 46;
  ctx.fillStyle = "#6B5A50";
  ctx.font = `600 17px ${sansFamily}`;
  ctx.fillText("JOSHI & PATHAK FAMILIES", centerX, cursorY);

  // 5. Framed Couple Portrait
  cursorY += 28;
  const frameW = 280;
  const frameH = 355;
  const frameX = centerX - frameW / 2;
  const frameY = cursorY;

  ctx.save();
  ctx.fillStyle = "#13221C";
  drawRoundedRect(ctx, frameX - 6, frameY - 6, frameW + 12, frameH + 12, 22);
  ctx.fill();
  ctx.strokeStyle = "#D99B26";
  ctx.lineWidth = 3;
  ctx.stroke();

  drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 16);
  ctx.clip();

  // Cover-crop portrait aligned toward top so heads are cleanly framed
  const imgRatio = portraitImg.width / portraitImg.height;
  const boxRatio = frameW / frameH;
  let drawW = frameW;
  let drawH = frameH;
  let drawX = frameX;
  let drawY = frameY;
  if (imgRatio > boxRatio) {
    drawW = frameH * imgRatio;
    drawX = frameX - (drawW - frameW) / 2;
  } else {
    drawH = frameW / imgRatio;
    drawY = frameY;
  }
  ctx.drawImage(portraitImg, drawX, drawY, drawW, drawH);
  ctx.restore();

  // 6. Couple Names & Dates
  cursorY = frameY + frameH + 46;
  ctx.fillStyle = "#9A2A1D";
  ctx.font = `600 16px ${sansFamily}`;
  ctx.fillText("CORDIALLY INVITE YOU TO CELEBRATE", centerX, cursorY);

  cursorY += 62;
  ctx.fillStyle = "#1A1614";
  ctx.font = `500 58px ${serifFamily}`;
  ctx.fillText("Aayush Joshi  &  Pooja Pathak", centerX, cursorY);

  cursorY += 40;
  ctx.fillStyle = "#4E423B";
  ctx.font = `600 20px ${sansFamily}`;
  ctx.fillText(
    `${WEDDING_CONFIG.weddingDatesDisplay.toUpperCase()}  •  ${WEDDING_CONFIG.locationDisplay.toUpperCase()}`,
    centerX,
    cursorY
  );

  // Divider line
  cursorY += 28;
  ctx.strokeStyle = "rgba(154, 42, 29, 0.25)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 56, cursorY);
  ctx.lineTo(cardX + cardW - 56, cursorY);
  ctx.stroke();

  // 7. 6-Ceremony Directory (2 balanced columns)
  cursorY += 42;
  const colLeftX = cardX + 64;
  const colRightX = centerX + 28;
  const colWidth = 396;
  const rowStep = 88;

  ctx.textAlign = "left";
  WEDDING_CONFIG.events.forEach((ev, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = col === 0 ? colLeftX : colRightX;
    const y = cursorY + row * rowStep;

    ctx.fillStyle = "#9A2A1D";
    ctx.font = `700 21px ${sansFamily}`;
    ctx.fillText(ev.name, x, y);

    const shortDate = ev.dateLabel.split(",")[1]?.trim() ?? ev.dateLabel;
    ctx.textAlign = "right";
    ctx.fillStyle = "#4E423B";
    ctx.font = `600 17px ${sansFamily}`;
    ctx.fillText(`${shortDate} · ${ev.timeLabel}`, x + colWidth, y);

    ctx.textAlign = "left";
    ctx.fillStyle = "#6B5A50";
    ctx.font = `400 17px ${sansFamily}`;
    ctx.fillText(ev.venue, x, y + 27);
  });

  // Bottom divider
  const footerLineY = cursorY + 3 * rowStep - 12;
  ctx.strokeStyle = "rgba(154, 42, 29, 0.25)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 56, footerLineY);
  ctx.lineTo(cardX + cardW - 56, footerLineY);
  ctx.stroke();

  // 8. Contacts (left) + QR Code (right)
  const bottomY = footerLineY + 46;
  ctx.textAlign = "left";
  ctx.fillStyle = "#9A2A1D";
  ctx.font = `700 17px ${sansFamily}`;
  ctx.fillText("FAMILY CONTACTS", colLeftX, bottomY);

  ctx.fillStyle = "#1A1614";
  ctx.font = `600 22px ${sansFamily}`;
  ctx.fillText(
    `${WEDDING_CONFIG.contacts[0].phone}   •   ${WEDDING_CONFIG.contacts[1].phone}`,
    colLeftX,
    bottomY + 36
  );

  ctx.fillStyle = "#6B5A50";
  ctx.font = `italic 22px ${serifFamily}`;
  ctx.fillText(
    "EK PAHADI KAHANI  ·  Kathgodam 2027",
    colLeftX,
    bottomY + 80
  );

  // QR Box on right
  const qrSize = 112;
  const qrX = cardX + cardW - 64 - qrSize;
  const qrY = bottomY - 20;
  ctx.strokeStyle = "rgba(154, 42, 29, 0.35)";
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, qrX - 8, qrY - 8, qrSize + 16, qrSize + 16, 12);
  ctx.stroke();
  ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);

  ctx.textAlign = "center";
  ctx.fillStyle = "#9A2A1D";
  ctx.font = `700 12px ${sansFamily}`;
  ctx.fillText("SCAN FOR LIVE MAP", qrX + qrSize / 2, qrY + qrSize + 26);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error("Failed to encode PNG image"));
      }
    }, "image/png");
  });
}
