import React from 'react';
import { SVGProps } from 'react';

interface IconProps extends SVGProps<SVGSVGElement> {
  name: 'home' | 'settings' | 'user';
}

const icons = {
  home: <path d="M10 20v-6h4v6a2 2 0 002 2h4a2 2 0 002-2V10a1 1 0 00-.293-.707l-10-10a1 1 0 00-1.414 0l-10 10A1 1 0 001 10v10a2 2 0 002 2h4a2 2 0 002-2z" />, // example path
  settings: <path d="M19.14,12.936a1.5,1.5,0,0,0,0-1.872l2.12-1.636a0.5,0.5,0,0,0,.12-0.64l-2-3.464a0.5,0.5,0,0,0-.64-0.12l-2.12,1.636a1.5,1.5,0,0,0-1.872-1.872L12.936,4.86a0.5,0.5,0,0,0-.64-0.12l-3.464,2a0.5,0.5,0,0,0-.12,0.64l1.636,2.12a1.5,1.5,0,0,0-1.872,1.872L4.86,12.936a0.5,0.5,0,0,0-0.12,0.64l2,3.464a0.5,0.5,0,0,0,.64,0.12l2.12-1.636a1.5,1.5,0,0,0,1.872,1.872l1.636,2.12a0.5,0.5,0,0,0,.64,0.12l3.464-2a0.5,0.5,0,0,0,.12-0.64ZM12,15.5a3.5,3.5,0,1,1,3.5-3.5A3.5,3.5,0,0,1,12,15.5Z" />, // example path
  user: <path d="M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2" /> // example path
};

const Icon: React.FC<IconProps> = ({ name, ...props }) => {
  return <svg viewBox="0 0 24 24" fill="currentColor" {...props}>{icons[name]}</svg>;
};

export default Icon;
