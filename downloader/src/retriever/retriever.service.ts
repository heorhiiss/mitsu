import { Injectable } from '@nestjs/common';
import axios from 'axios';
import puppeteer from 'puppeteer-extra';

import StealthPlugin from 'puppeteer-extra-plugin-stealth';

puppeteer.use(StealthPlugin());

const headersToBypassProtection = {
  'sec-ch-ua-platform': '"Windows"',
  referer: 'https://megacloud.blog/',
  'accept-language': 'en-US,en;q=0.9',
  'sec-ch-ua': '"Not.A/Brand";v="99", "Chromium";v="136"',
  'user-agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36',
  'sec-ch-ua-mobile': '?0',
};

interface MediaSources {
  m3u8MasterUrl: string;
  subtitlesUrl: string[];
}

@Injectable()
export class RetrieverService {
  async retrieveMediaSources(url: string): Promise<MediaSources> {
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--incognito', '--disable-setuid-sandbox'],
    });

    const page = await browser.newPage();

    await page.goto(url, { waitUntil: 'domcontentloaded' });

    const { videoUrl, subtitlesUrl } = await new Promise<{ videoUrl: string; subtitlesUrl: string[] }>((resolve) => {
      const subtitles: string[] = [];

      page.on('request', async (request) => {
        const url = request.url();

        if (url.includes('master.m3u8')) {
          resolve({ videoUrl: url, subtitlesUrl: subtitles });
        }

        if (url.includes('.vtt') && !url.includes('sprite')) {
          subtitles.push(url);
        }
      });
    });

    page.removeAllListeners();

    await page.close();
    await browser.close();

    return { m3u8MasterUrl: videoUrl, subtitlesUrl };
  }

  async retrieveM3u8File(url: string, returnBuffer: boolean = false) {
    const { data } = await axios.get(url, {
      responseType: returnBuffer ? 'arraybuffer' : 'text',
      headers: headersToBypassProtection,
    });

    return data;
  }

  async retrieveSubtitles(url: string) {
    const { data } = await axios.get(url, {
      responseType: 'text',
      headers: headersToBypassProtection,
    });

    return data;
  }
}
