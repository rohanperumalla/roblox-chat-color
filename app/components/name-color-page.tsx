'use client';

import { useEffect, useRef, useState } from 'react';
import GetNameColor from '@/scripts/generator';

export default function NameColorPage({ usernameFromUrl }: { usernameFromUrl?: string }) {
  const [username, setUsername] = useState<string>(usernameFromUrl || 'rohanperumalla');
  const [version, setVersion] = useState<number>(3);
  const [isPanelOpen, setIsPanelOpen] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const colorRef = useRef<HTMLDivElement>(null);
  const seeded = useRef<boolean>(false);

  const getTextColorForBackground = (r: number, g: number, b: number) => {
    const brightness = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return brightness > 128 ? 'black' : 'white';
  };

  const copyColor = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  useEffect(() => {
    if (!seeded.current) {
      const fromUrl = new URLSearchParams(window.location.search).get('u');
      if (fromUrl && fromUrl.trim().length >= 3 && fromUrl.trim().length <= 20) {
        setUsername(fromUrl.trim());
      }
      seeded.current = true;
    }

    if (username.trim().length < 3 || username.trim().length > 20) {
      colorRef.current!.style.backgroundColor = "rgb(0, 0, 0)";
      colorRef.current!.style.color = "white";
      colorRef.current!.innerText = "Username must be between 3 and 20 characters!";
      return;
    }

    let color = GetNameColor(username, version);
    if (color) {
      const textColor = getTextColorForBackground(color.r, color.g, color.b);
      colorRef.current!.style.color = textColor;
      colorRef.current!.style.backgroundColor = `rgb(${color.r}, ${color.g}, ${color.b})`;
      colorRef.current!.innerText = `${color.r}, ${color.g}, ${color.b}`;
    } else {
      colorRef.current!.style.backgroundColor = "rgb(0, 0, 0)";
      colorRef.current!.innerText = "0, 0, 0";
      colorRef.current!.style.color = "white";
    }
  }, [username, version]);

  const togglePanel = () => {
    setIsPanelOpen(!isPanelOpen);
  };

  return (
    <div className="container">
      <div>
        <div className="header-text">roblox name color</div>
        <div className="find-color-text">
          find a user&apos;s chat color.
        </div>
        <div className="input-container">
          <input
            onInput={(e) => {
              const value = (e.target as HTMLInputElement).value;
              setUsername(value);
              window.history.replaceState(null, '', '?u=' + encodeURIComponent(value));
            }}
            autoComplete="off"
            type="text"
            name="username"
            id="username"
            className="input-field"
            value={username}
            placeholder="username"
          />
          <div className="flex space-x-3">
            <button
              onClick={() => setVersion(1)}
              className={`button ${version === 1 ? 'button-active' : ''}`}
            >
              v1
            </button>
            <button
              onClick={() => setVersion(2)}
              className={`button ${version === 2 ? 'button-active' : ''}`}
            >
              v2
            </button>
            <button
              onClick={() => setVersion(3)}
              className={`button ${version === 3 ? 'button-active' : ''}`}
            >
              v3
            </button>
          </div>
        </div>
        <div className="color-row mt-5 px-5 py-3 text-center rounded-lg transition duration-200">
          <div ref={colorRef} className="color-display">.</div>
          {username.trim().length >= 3 && username.trim().length <= 20 && (
            <button
              onClick={() => copyColor(colorRef.current!.innerText)}
              className="button copy-button"
              disabled={copied}
            >
              {copied ? 'copied' : 'copy'}
            </button>
          )}
        </div>
        <div className="panel-container mt-5">
          <div onClick={togglePanel} className="panel-header">
            what is this?
          </div>
          <div className={`panel-body ${isPanelOpen ? 'active' : ''}`}>
            roblox changes your chat color based on your username! insert your username and this site will tell you what color your username will be in roblox chat. your username is turned into a number, and that number picks a color from roblox's chat palette for v1, v2 or v3 chat.
          </div>
        </div>
        <div className="mt-10 text-xs text-gray-400 opacity-70 select-none pointer-events-none watermark">
          © 2025 rohanperumalla
        </div>
      </div>
    </div>
  );
}
