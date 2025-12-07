import { forwardRef, Fragment, useEffect, useRef, useState } from 'react';
import { useMedia } from '../../providers/MediaProvider';
import './PlayerVideo.css';
import { usePlayer } from '../../providers/PlayerProvider';
import { useSubtitlesQuery } from '../../queries/use-subtitles-query/useSubtitlesQuery';

export const PlayerVideo = forwardRef<HTMLVideoElement>((_, ref) => {
  const { currentEpisode, episodes } = useMedia();
  const { subtitlesLang, currentTime, isControlsOpen } = usePlayer();

  const episode = episodes.find((item) => item.number === currentEpisode);

  const videoUrl = episode!.sources[0].url;
  const subtitlesUrl = episode?.sources[0].subtitles.find((item) => item.lang === subtitlesLang)?.url!;

  const { data } = useSubtitlesQuery(subtitlesUrl); // TODO: Better to download all of them at the beginning

  const fixedSubtitles = data ? fixVttAddHours(data) : ''; // Some subtitles don't have hours in timestamps, breaking the parser. For example, subs for Porco Rosso by aniwatch

  const currentSubtitleLine = data ? getCurrentSubtitleLine(fixedSubtitles, currentTime)! : null;

  return (
    <>
      <video className="player__video" ref={ref} src={videoUrl} crossOrigin="anonymous" autoPlay />
      {data && currentSubtitleLine && (
        <SVGSubtitles
          bottom={isControlsOpen ? '5%' : '2.5%'}
          line={currentSubtitleLine}
          height={225}
          width={1100}
          fontSize={55}
        />
      )}
    </>
  );
});

function getCurrentSubtitleLine(data: string | undefined, currentTime: number): string | null {
  if (!data) return null;

  const toSeconds = (s: string) => {
    const [h, m, rest] = s.split(':');
    const [sec, ms] = rest.split('.');
    return +h * 3600 + +m * 60 + +sec + +ms / 1000;
  };

  const cues = data
    .replace(/\r\n/g, '\n')
    .split(/\n\n+/)
    .map((block) => {
      const lines = block.split('\n').filter(Boolean);
      if (lines.length < 2) return null;

      // If the first line is a number, drop it
      if (/^\d+$/.test(lines[0])) lines.shift();

      const [start, end] = lines[0].includes(' --> ') ? lines[0].split(' --> ') : lines[0].split(',');
      const text = lines.slice(1).join(' ').trim();

      return { start: toSeconds(start), end: toSeconds(end), text };
    })
    .filter(Boolean) as { start: number; end: number; text: string }[];

  const cue = cues.find((c) => currentTime >= c.start && currentTime <= c.end);
  return cue ? cue.text : null;
}

function fixVttAddHours(vttString: string) {
  // Match timestamp cues: start --> end
  // Start and/or end can be MM:SS.mmm or HH:MM:SS.mmm
  return vttString.replace(
    /(\d{2}:\d{2}\.\d{3}|\d{2}:\d{2}:\d{2}\.\d{3})\s*-->\s*(\d{2}:\d{2}\.\d{3}|\d{2}:\d{2}:\d{2}\.\d{3})/g,
    (match, start, end) => {
      const pad = (t: string) => (/^\d{2}:\d{2}\.\d{3}$/.test(t) ? `00:${t}` : t);
      return `${pad(start)} --> ${pad(end)}`;
    },
  );
}

interface SVGSubtitlesProps {
  line: string;
  width?: number;
  height?: number;
  fontSize?: number;
  fontFamily?: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  maxWidth?: number;
  bottom?: number | string;
}

interface TextPart {
  text: string;
  italic?: boolean;
  bold?: boolean;
}

const parseHTMLTags = (line: string): TextPart[] => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(`<span>${line}</span>`, 'text/html');
  const parts: TextPart[] = [];

  const traverse = (node: ChildNode, style: { italic?: boolean; bold?: boolean }) => {
    if (node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) {
      parts.push({ text: node.textContent, ...style });
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as HTMLElement;
      el.childNodes.forEach((child) =>
        traverse(child, {
          italic: style.italic || el.tagName.toLowerCase() === 'i',
          bold: style.bold || el.tagName.toLowerCase() === 'b',
        }),
      );
    }
  };

  traverseChildNodes(doc.body.firstChild as HTMLElement, {});
  function traverseChildNodes(el: HTMLElement, style: { italic?: boolean; bold?: boolean }) {
    el.childNodes.forEach((child) => traverse(child, style));
  }

  return parts;
};

const SVGSubtitles: React.FC<SVGSubtitlesProps> = ({
  line,
  width = 1100,
  bottom = '10%',
  height = 100,
  fontSize = 80,
  fontFamily = 'Arial, sans-serif',
  fill = 'white',
  stroke = 'black',
  strokeWidth = 8,
  maxWidth = 1100,
}) => {
  const [lines, setLines] = useState<TextPart[][]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasRef.current) canvasRef.current = document.createElement('canvas');
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    ctx.font = `${fontSize}px ${fontFamily}`;

    const parts = parseHTMLTags(line);
    const wrappedLines: TextPart[][] = [];
    let currentLine: TextPart[] = [];
    let currentWidth = 0;

    parts.forEach((part) => {
      const words = part.text.split(' ');

      let i = 0;
      while (i < words.length) {
        let rawWord = words[i];

        // 🚀 Handle quoted text with more than 3 words
        if (rawWord.includes('"')) {
          let quoteText = rawWord;
          let quoteStart = i;
          let quoteEnd = i;

          // If this word starts a quote but doesn't end it, collect until closing "
          if ((rawWord.match(/"/g) || []).length === 1) {
            while (quoteEnd + 1 < words.length && !words[quoteEnd + 1].includes('"')) {
              quoteEnd++;
              quoteText += ' ' + words[quoteEnd];
            }
            if (quoteEnd + 1 < words.length) {
              quoteEnd++;
              quoteText += ' ' + words[quoteEnd];
            }
          }

          const quoteWordCount = quoteText.replace(/"/g, '').trim().split(/\s+/).length;

          if (quoteWordCount > 3 && currentLine.length > 0) {
            // Push current line first
            wrappedLines.push(currentLine);
            currentLine = [];
            currentWidth = 0;
          }

          // Add the whole quote as a single TextPart
          currentLine.push({ text: quoteText, italic: part.italic, bold: part.bold });
          currentWidth += ctx.measureText(quoteText).width;
          i = quoteEnd + 1;
          continue;
        }

        // 🚀 Handle dash at the start of a word
        if (/^[—–-]/.test(rawWord) && currentLine.length > 0) {
          wrappedLines.push(currentLine);
          currentLine = [];
          currentWidth = 0;
        }

        // Normal wrapping logic
        const isLineStart = currentLine.length === 0;
        const wordText = (isLineStart ? '' : ' ') + rawWord;
        const wordWidth = ctx.measureText(wordText).width;

        if (currentWidth + wordWidth > maxWidth) {
          if (currentLine.length) wrappedLines.push(currentLine);
          currentLine = [{ text: rawWord, italic: part.italic, bold: part.bold }];
          currentWidth = ctx.measureText(rawWord).width;
        } else {
          currentLine.push({ text: wordText, italic: part.italic, bold: part.bold });
          currentWidth += wordWidth;
        }

        i++;
      }
    });

    if (currentLine.length) wrappedLines.push(currentLine);
    setLines(wrappedLines);
  }, [line, fontSize, fontFamily, maxWidth]);

  const lineHeight = fontSize * 1.2;
  const totalHeight = lines.length * lineHeight;
  const startY = (height - totalHeight) / 2 + fontSize / 2;

  return (
    <svg
      width="100%" // full width for absolute positioning
      height={height}
      className="player-subtitles"
      style={{ bottom }}
    >
      {lines.map((lineParts, lineIndex) => (
        <Fragment key={lineIndex}>
          <text
            key={'stroke'}
            x="50%" // center horizontally
            y={startY + lineIndex * lineHeight}
            fontSize={fontSize}
            textAnchor="middle"
            dominantBaseline="middle"
            stroke="black"
            strokeWidth={strokeWidth}
            fill="none"
          >
            {lineParts.map((part, index) => (
              <tspan
                key={part.text + index}
                fontStyle={part.italic ? 'italic' : undefined}
                fontSize={fontSize + 'px'}
                stroke="black"
                strokeWidth={strokeWidth}
                fill="none"
              >
                {part.text}
              </tspan>
            ))}
          </text>
          <text
            key={'fill'}
            x="50%"
            y={startY + lineIndex * lineHeight}
            fontSize={fontSize}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="white"
          >
            {lineParts.map((part, index) => (
              <tspan
                key={part.text + index}
                fontStyle={part.italic ? 'italic' : undefined}
                fontSize={fontSize + 'px'}
                fill="white"
              >
                {part.text}
              </tspan>
            ))}
          </text>
        </Fragment>
      ))}
    </svg>
  );
};
