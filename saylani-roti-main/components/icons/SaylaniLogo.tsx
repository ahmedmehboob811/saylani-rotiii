
import React from 'react';

const SaylaniLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 200 50"
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
  >
    <text
      x="10"
      y="35"
      fontFamily="Inter, Arial, sans-serif"
      fontSize="30"
      fontWeight="bold"
    >
      <tspan fill="#0A6522">SAYLANI</tspan>
      <tspan fill="#6b7280"> WELFARE</tspan>
    </text>
  </svg>
);

export default SaylaniLogo;
