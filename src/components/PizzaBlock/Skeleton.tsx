import React from 'react';
import ContentLoader from 'react-content-loader';

const Skeleton: React.FC = () => {
  return (
    <ContentLoader
      speed={2}
      width={280}
      height={400}
      viewBox="0 0 280 400"
      backgroundColor="#f3f3f3"
      foregroundColor="#ecebeb"
    >
      <circle cx="139" cy="119" r="112" />
      <rect x="35" y="243" rx="0" ry="0" width="214" height="16" />
      <rect x="32" y="272" rx="0" ry="0" width="223" height="63" />
      <rect x="149" y="342" rx="0" ry="0" width="109" height="50" />
      <rect x="35" y="350" rx="0" ry="0" width="91" height="30" />
    </ContentLoader>
  );
};

export default Skeleton;
