import React from 'react';

interface HexagonLogoProps {
  size?: number | string;
  color?: string;
  backgroundColor?: string;
  className?: string;
  strokeWidth?: number;
  variant?: 'point-topped' | 'flat-topped';
  strokeLinejoin?: 'miter' | 'round' | 'bevel';
}

export const HexagonLogo: React.FC<HexagonLogoProps> = ({
  size = 500,
  color = '#000000',
  backgroundColor,
  className = '',
  strokeWidth = 44,
  variant = 'point-topped',
  strokeLinejoin = 'miter',
}) => {
  const points =
    variant === 'point-topped'
      ? '250,40 431.87,145 431.87,355 250,460 68.13,355 68.13,145'
      : '145,68.13 355,68.13 460,250 355,431.87 145,431.87 40,250';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 500 500"
      width={size}
      height={size}
      className={className}
    >
      {/* Optional Background */}
      {backgroundColor && (
        <rect width="500" height="500" fill={backgroundColor} />
      )}

      {/* Standard 2D Sharp Regular Hexagon */}
      <polygon
        points={points}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin={strokeLinejoin}
        strokeMiterlimit={10}
      />
    </svg>
  );
};

export default HexagonLogo;
