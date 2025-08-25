import { useState } from 'react';

export const useClipboard = (): [string, (text: string) => void, boolean] => {
  const [clipboard, setClipboard] = useState<string>('');
  const [success, setSuccess] = useState<boolean>(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setClipboard(text);
      setSuccess(true);
    }).catch(() => {
      setSuccess(false);
    });
  };

  return [clipboard, copyToClipboard, success];
};