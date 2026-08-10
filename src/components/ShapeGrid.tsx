import React, { useRef, useEffect } from 'react';

type CanvasStrokeStyle = string | CanvasGradient | CanvasPattern;

interface GridOffset {
  x: number;
  y: number;
}

export interface ShapeGridProps {
  direction?: 'diagonal' | 'up' | 'right' | 'down' | 'left';
  speed?: number;
  borderColor?: CanvasStrokeStyle;
  squareSize?: number;
  hoverFillColor?: CanvasStrokeStyle;
  shape?: 'square' | 'hexagon' | 'circle' | 'triangle';
  hoverTrailAmount?: number;
  vignetteColor?: string;
  className?: string;
  enableRandomPulse?: boolean;
  randomPulseFrequency?: number;
  randomPulseMaxCount?: number;
  randomPulseFillColor?: CanvasStrokeStyle;
  randomPulseStrokeColor?: CanvasStrokeStyle;
}

interface RandomCellState {
  col: number;
  row: number;
  life: number;
  maxLife: number;
  maxOpacity: number;
  color?: CanvasStrokeStyle;
}

export const ShapeGrid: React.FC<ShapeGridProps> = ({
  direction = 'right',
  speed = 1,
  borderColor = '#999',
  squareSize = 40,
  hoverFillColor = '#222',
  shape = 'square',
  hoverTrailAmount = 0,
  vignetteColor,
  className = '',
  enableRandomPulse = false,
  randomPulseFrequency = 0.04,
  randomPulseMaxCount = 10,
  randomPulseFillColor = 'rgba(18, 18, 21, 0.65)',
  randomPulseStrokeColor = 'rgba(12, 12, 15, 0.85)',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number | null>(null);
  const numSquaresX = useRef<number>(0);
  const numSquaresY = useRef<number>(0);
  const gridOffset = useRef<GridOffset>({ x: 0, y: 0 });
  const hoveredSquareRef = useRef<GridOffset | null>(null);
  const trailCells = useRef<GridOffset[]>([]);
  const cellOpacities = useRef<Map<string, number>>(new Map());
  const randomCellsRef = useRef<Map<string, RandomCellState>>(new Map());

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const isHex = shape === 'hexagon';
    const isTri = shape === 'triangle';
    const hexHoriz = squareSize * 1.5;
    const hexVert = squareSize * Math.sqrt(3);

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      const width = parent?.clientWidth || canvas.offsetWidth || window.innerWidth;
      const height = parent?.clientHeight || canvas.offsetHeight || window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      numSquaresX.current = Math.ceil(width / squareSize) + 1;
      numSquaresY.current = Math.ceil(height / squareSize) + 1;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const drawHex = (cx: number, cy: number, size: number) => {
      if (!ctx) return;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        const vx = cx + size * Math.cos(angle);
        const vy = cy + size * Math.sin(angle);
        if (i === 0) ctx.moveTo(vx, vy);
        else ctx.lineTo(vx, vy);
      }
      ctx.closePath();
    };

    const drawHexNodes = (cx: number, cy: number, size: number, alpha: number) => {
      if (!ctx || alpha < 0.25) return;
      ctx.save();
      ctx.fillStyle = randomPulseStrokeColor;
      ctx.globalAlpha = Math.min(1, alpha * 1.2);
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        const vx = cx + size * Math.cos(angle);
        const vy = cy + size * Math.sin(angle);
        ctx.beginPath();
        ctx.arc(vx, vy, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const drawCircle = (cx: number, cy: number, size: number) => {
      if (!ctx) return;
      ctx.beginPath();
      ctx.arc(cx, cy, size / 2, 0, Math.PI * 2);
      ctx.closePath();
    };

    const drawTriangle = (cx: number, cy: number, size: number, flip: boolean) => {
      if (!ctx) return;
      ctx.beginPath();
      if (flip) {
        ctx.moveTo(cx, cy + size / 2);
        ctx.lineTo(cx + size / 2, cy - size / 2);
        ctx.lineTo(cx - size / 2, cy - size / 2);
      } else {
        ctx.moveTo(cx, cy - size / 2);
        ctx.lineTo(cx + size / 2, cy + size / 2);
        ctx.lineTo(cx - size / 2, cy + size / 2);
      }
      ctx.closePath();
    };

    const drawGrid = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (isHex) {
        const colShift = Math.floor(gridOffset.current.x / hexHoriz);
        const offsetX = ((gridOffset.current.x % hexHoriz) + hexHoriz) % hexHoriz;
        const offsetY = ((gridOffset.current.y % hexVert) + hexVert) % hexVert;

        const cols = Math.ceil(canvas.width / hexHoriz) + 3;
        const rows = Math.ceil(canvas.height / hexVert) + 3;

        for (let col = -2; col < cols; col++) {
          for (let row = -2; row < rows; row++) {
            const cx = col * hexHoriz + offsetX;
            const cy = row * hexVert + ((col + colShift) % 2 !== 0 ? hexVert / 2 : 0) + offsetY;

            const cellKey = `${col},${row}`;
            const hoverAlpha = cellOpacities.current.get(cellKey) || 0;
            const randomCell = randomCellsRef.current.get(cellKey);
            let randomAlpha = 0;

            if (randomCell) {
              const progress = randomCell.life / randomCell.maxLife;
              randomAlpha = Math.sin(progress * Math.PI) * randomCell.maxOpacity;
            }

            const activeAlpha = Math.max(hoverAlpha, randomAlpha);

            if (activeAlpha > 0) {
              ctx.globalAlpha = activeAlpha;
              drawHex(cx, cy, squareSize);
              ctx.fillStyle = randomAlpha > hoverAlpha ? (randomCell?.color || randomPulseFillColor) : hoverFillColor;
              ctx.fill();
              ctx.globalAlpha = 1;
            }

            drawHex(cx, cy, squareSize);
            if (randomAlpha > 0.1) {
              ctx.strokeStyle = randomPulseStrokeColor;
            } else {
              ctx.strokeStyle = borderColor;
            }
            ctx.stroke();

            if (isHex && randomAlpha > 0.2) {
              drawHexNodes(cx, cy, squareSize, randomAlpha);
            }
          }
        }
      } else if (isTri) {
        const halfW = squareSize / 2;
        const colShift = Math.floor(gridOffset.current.x / halfW);
        const rowShift = Math.floor(gridOffset.current.y / squareSize);
        const offsetX = ((gridOffset.current.x % halfW) + halfW) % halfW;
        const offsetY = ((gridOffset.current.y % squareSize) + squareSize) % squareSize;

        const cols = Math.ceil(canvas.width / halfW) + 4;
        const rows = Math.ceil(canvas.height / squareSize) + 4;

        for (let col = -2; col < cols; col++) {
          for (let row = -2; row < rows; row++) {
            const cx = col * halfW + offsetX;
            const cy = row * squareSize + squareSize / 2 + offsetY;
            const flip = ((col + colShift + row + rowShift) % 2 + 2) % 2 !== 0;

            const cellKey = `${col},${row}`;
            const hoverAlpha = cellOpacities.current.get(cellKey) || 0;
            const randomCell = randomCellsRef.current.get(cellKey);
            let randomAlpha = 0;

            if (randomCell) {
              const progress = randomCell.life / randomCell.maxLife;
              randomAlpha = Math.sin(progress * Math.PI) * randomCell.maxOpacity;
            }

            const activeAlpha = Math.max(hoverAlpha, randomAlpha);

            if (activeAlpha > 0) {
              ctx.globalAlpha = activeAlpha;
              drawTriangle(cx, cy, squareSize, flip);
              ctx.fillStyle = randomAlpha > hoverAlpha ? (randomCell?.color || randomPulseFillColor) : hoverFillColor;
              ctx.fill();
              ctx.globalAlpha = 1;
            }

            drawTriangle(cx, cy, squareSize, flip);
            ctx.strokeStyle = randomAlpha > 0.1 ? randomPulseStrokeColor : borderColor;
            ctx.stroke();
          }
        }
      } else if (shape === 'circle') {
        const offsetX = ((gridOffset.current.x % squareSize) + squareSize) % squareSize;
        const offsetY = ((gridOffset.current.y % squareSize) + squareSize) % squareSize;

        const cols = Math.ceil(canvas.width / squareSize) + 3;
        const rows = Math.ceil(canvas.height / squareSize) + 3;

        for (let col = -2; col < cols; col++) {
          for (let row = -2; row < rows; row++) {
            const cx = col * squareSize + squareSize / 2 + offsetX;
            const cy = row * squareSize + squareSize / 2 + offsetY;

            const cellKey = `${col},${row}`;
            const hoverAlpha = cellOpacities.current.get(cellKey) || 0;
            const randomCell = randomCellsRef.current.get(cellKey);
            let randomAlpha = 0;

            if (randomCell) {
              const progress = randomCell.life / randomCell.maxLife;
              randomAlpha = Math.sin(progress * Math.PI) * randomCell.maxOpacity;
            }

            const activeAlpha = Math.max(hoverAlpha, randomAlpha);

            if (activeAlpha > 0) {
              ctx.globalAlpha = activeAlpha;
              drawCircle(cx, cy, squareSize);
              ctx.fillStyle = randomAlpha > hoverAlpha ? (randomCell?.color || randomPulseFillColor) : hoverFillColor;
              ctx.fill();
              ctx.globalAlpha = 1;
            }

            drawCircle(cx, cy, squareSize);
            ctx.strokeStyle = randomAlpha > 0.1 ? randomPulseStrokeColor : borderColor;
            ctx.stroke();
          }
        }
      } else {
        const offsetX = ((gridOffset.current.x % squareSize) + squareSize) % squareSize;
        const offsetY = ((gridOffset.current.y % squareSize) + squareSize) % squareSize;

        const cols = Math.ceil(canvas.width / squareSize) + 3;
        const rows = Math.ceil(canvas.height / squareSize) + 3;

        for (let col = -2; col < cols; col++) {
          for (let row = -2; row < rows; row++) {
            const sx = col * squareSize + offsetX;
            const sy = row * squareSize + offsetY;

            const cellKey = `${col},${row}`;
            const hoverAlpha = cellOpacities.current.get(cellKey) || 0;
            const randomCell = randomCellsRef.current.get(cellKey);
            let randomAlpha = 0;

            if (randomCell) {
              const progress = randomCell.life / randomCell.maxLife;
              randomAlpha = Math.sin(progress * Math.PI) * randomCell.maxOpacity;
            }

            const activeAlpha = Math.max(hoverAlpha, randomAlpha);

            if (activeAlpha > 0) {
              ctx.globalAlpha = activeAlpha;
              ctx.fillStyle = randomAlpha > hoverAlpha ? (randomCell?.color || randomPulseFillColor) : hoverFillColor;
              ctx.fillRect(sx, sy, squareSize, squareSize);
              ctx.globalAlpha = 1;
            }

            ctx.strokeStyle = randomAlpha > 0.1 ? randomPulseStrokeColor : borderColor;
            ctx.strokeRect(sx, sy, squareSize, squareSize);
          }
        }
      }

      if (vignetteColor && vignetteColor !== 'transparent') {
        const gradient = ctx.createRadialGradient(
          canvas.width / 2,
          canvas.height / 2,
          0,
          canvas.width / 2,
          canvas.height / 2,
          Math.sqrt(canvas.width ** 2 + canvas.height ** 2) / 2
        );
        gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
        gradient.addColorStop(1, vignetteColor);

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    };

    const updateAnimation = () => {
      const effectiveSpeed = Math.max(speed, 0);
      const wrapX = isHex ? hexHoriz * 2 : squareSize;
      const wrapY = isHex ? hexVert : isTri ? squareSize * 2 : squareSize;

      switch (direction) {
        case 'right':
          gridOffset.current.x = (gridOffset.current.x - effectiveSpeed + wrapX) % wrapX;
          break;
        case 'left':
          gridOffset.current.x = (gridOffset.current.x + effectiveSpeed + wrapX) % wrapX;
          break;
        case 'up':
          gridOffset.current.y = (gridOffset.current.y + effectiveSpeed + wrapY) % wrapY;
          break;
        case 'down':
          gridOffset.current.y = (gridOffset.current.y - effectiveSpeed + wrapY) % wrapY;
          break;
        case 'diagonal':
          gridOffset.current.x = (gridOffset.current.x - effectiveSpeed + wrapX) % wrapX;
          gridOffset.current.y = (gridOffset.current.y - effectiveSpeed + wrapY) % wrapY;
          break;
        default:
          break;
      }

      // Random cell pulse logic
      if (enableRandomPulse) {
        if (Math.random() < randomPulseFrequency && randomCellsRef.current.size < randomPulseMaxCount) {
          const stepX = isHex ? hexHoriz : squareSize;
          const stepY = isHex ? hexVert : squareSize;
          const cols = Math.ceil(canvas.width / stepX) + 2;
          const rows = Math.ceil(canvas.height / stepY) + 2;

          const randomCol = Math.floor(Math.random() * (cols + 3)) - 2;
          const randomRow = Math.floor(Math.random() * (rows + 3)) - 2;
          const cellKey = `${randomCol},${randomRow}`;

          if (!randomCellsRef.current.has(cellKey)) {
            const colors = [
              'rgba(18, 18, 21, 0.75)',  // Deep Coal Black
              'rgba(24, 24, 30, 0.70)',  // Charcoal Coal
              'rgba(12, 12, 16, 0.80)',  // Rich Jet Coal
              'rgba(35, 35, 42, 0.65)',  // Slate Coal
            ];
            randomCellsRef.current.set(cellKey, {
              col: randomCol,
              row: randomRow,
              life: 0,
              maxLife: Math.floor(Math.random() * 80) + 60, // 60-140 frames
              maxOpacity: Math.random() * 0.4 + 0.55,
              color: colors[Math.floor(Math.random() * colors.length)],
            });
          }
        }

        // Update active random cells
        for (const [key, cell] of randomCellsRef.current.entries()) {
          cell.life += 1;
          if (cell.life >= cell.maxLife) {
            randomCellsRef.current.delete(key);
          }
        }
      }

      updateCellOpacities();
      drawGrid();
      requestRef.current = requestAnimationFrame(updateAnimation);
    };

    const updateCellOpacities = () => {
      const targets = new Map<string, number>();

      if (hoveredSquareRef.current) {
        targets.set(`${hoveredSquareRef.current.x},${hoveredSquareRef.current.y}`, 1);
      }

      if (hoverTrailAmount > 0) {
        for (let i = 0; i < trailCells.current.length; i++) {
          const t = trailCells.current[i];
          const key = `${t.x},${t.y}`;
          if (!targets.has(key)) {
            targets.set(key, (trailCells.current.length - i) / (trailCells.current.length + 1));
          }
        }
      }

      for (const [key] of targets) {
        if (!cellOpacities.current.has(key)) {
          cellOpacities.current.set(key, 0);
        }
      }

      for (const [key, opacity] of cellOpacities.current) {
        const target = targets.get(key) || 0;
        const next = opacity + (target - opacity) * 0.15;
        if (next < 0.005) {
          cellOpacities.current.delete(key);
        } else {
          cellOpacities.current.set(key, next);
        }
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = event.clientX - rect.left;
      const mouseY = event.clientY - rect.top;

      if (mouseX < -squareSize || mouseX > rect.width + squareSize || mouseY < -squareSize || mouseY > rect.height + squareSize) {
        return;
      }

      if (isHex) {
        const colShift = Math.floor(gridOffset.current.x / hexHoriz);
        const offsetX = ((gridOffset.current.x % hexHoriz) + hexHoriz) % hexHoriz;
        const offsetY = ((gridOffset.current.y % hexVert) + hexVert) % hexVert;
        const adjustedX = mouseX - offsetX;
        const adjustedY = mouseY - offsetY;

        const col = Math.round(adjustedX / hexHoriz);
        const rowOffset = (col + colShift) % 2 !== 0 ? hexVert / 2 : 0;
        const row = Math.round((adjustedY - rowOffset) / hexVert);

        if (
          !hoveredSquareRef.current ||
          hoveredSquareRef.current.x !== col ||
          hoveredSquareRef.current.y !== row
        ) {
          if (hoveredSquareRef.current && hoverTrailAmount > 0) {
            trailCells.current.unshift({ ...hoveredSquareRef.current });
            if (trailCells.current.length > hoverTrailAmount) trailCells.current.length = hoverTrailAmount;
          }
          hoveredSquareRef.current = { x: col, y: row };
        }
      } else if (isTri) {
        const halfW = squareSize / 2;
        const offsetX = ((gridOffset.current.x % halfW) + halfW) % halfW;
        const offsetY = ((gridOffset.current.y % squareSize) + squareSize) % squareSize;

        const adjustedX = mouseX - offsetX;
        const adjustedY = mouseY - offsetY;

        const col = Math.round(adjustedX / halfW);
        const row = Math.floor(adjustedY / squareSize);

        if (
          !hoveredSquareRef.current ||
          hoveredSquareRef.current.x !== col ||
          hoveredSquareRef.current.y !== row
        ) {
          if (hoveredSquareRef.current && hoverTrailAmount > 0) {
            trailCells.current.unshift({ ...hoveredSquareRef.current });
            if (trailCells.current.length > hoverTrailAmount) trailCells.current.length = hoverTrailAmount;
          }
          hoveredSquareRef.current = { x: col, y: row };
        }
      } else if (shape === 'circle') {
        const offsetX = ((gridOffset.current.x % squareSize) + squareSize) % squareSize;
        const offsetY = ((gridOffset.current.y % squareSize) + squareSize) % squareSize;

        const adjustedX = mouseX - offsetX;
        const adjustedY = mouseY - offsetY;

        const col = Math.round(adjustedX / squareSize);
        const row = Math.round(adjustedY / squareSize);

        if (
          !hoveredSquareRef.current ||
          hoveredSquareRef.current.x !== col ||
          hoveredSquareRef.current.y !== row
        ) {
          if (hoveredSquareRef.current && hoverTrailAmount > 0) {
            trailCells.current.unshift({ ...hoveredSquareRef.current });
            if (trailCells.current.length > hoverTrailAmount) trailCells.current.length = hoverTrailAmount;
          }
          hoveredSquareRef.current = { x: col, y: row };
        }
      } else {
        const offsetX = ((gridOffset.current.x % squareSize) + squareSize) % squareSize;
        const offsetY = ((gridOffset.current.y % squareSize) + squareSize) % squareSize;

        const adjustedX = mouseX - offsetX;
        const adjustedY = mouseY - offsetY;

        const col = Math.floor(adjustedX / squareSize);
        const row = Math.floor(adjustedY / squareSize);

        if (
          !hoveredSquareRef.current ||
          hoveredSquareRef.current.x !== col ||
          hoveredSquareRef.current.y !== row
        ) {
          if (hoveredSquareRef.current && hoverTrailAmount > 0) {
            trailCells.current.unshift({ ...hoveredSquareRef.current });
            if (trailCells.current.length > hoverTrailAmount) trailCells.current.length = hoverTrailAmount;
          }
          hoveredSquareRef.current = { x: col, y: row };
        }
      }
    };

    const handleMouseLeave = () => {
      if (hoveredSquareRef.current && hoverTrailAmount > 0) {
        trailCells.current.unshift({ ...hoveredSquareRef.current });
        if (trailCells.current.length > hoverTrailAmount) trailCells.current.length = hoverTrailAmount;
      }
      hoveredSquareRef.current = null;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (requestRef.current) cancelAnimationFrame(requestRef.current);
      } else {
        if (requestRef.current) cancelAnimationFrame(requestRef.current);
        requestRef.current = requestAnimationFrame(updateAnimation);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    requestRef.current = requestAnimationFrame(updateAnimation);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [direction, speed, borderColor, hoverFillColor, squareSize, shape, hoverTrailAmount, enableRandomPulse, randomPulseFrequency, randomPulseMaxCount, randomPulseFillColor, randomPulseStrokeColor]);

  return (
    <canvas 
      ref={canvasRef} 
      className={`shape-grid-canvas ${className}`.trim()}
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
        border: 'none',
      }}
    />
  );
};

export default ShapeGrid;
