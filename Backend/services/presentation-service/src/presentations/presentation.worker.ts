import { Injectable } from '@nestjs/common';
import * as mammoth from 'mammoth';
import PptxGenJS from 'pptxgenjs';

export interface SlideSpec {
  slideIndex: number;
  layoutType: 'title' | 'section' | 'content' | 'two-column' | 'summary';
  title: string;
  subtitle?: string;
  bullets: string[];
  speakerNotes?: string;
}

export interface BrandTheme {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  fontFamily: string;
}

export interface PresentationBuildResult {
  buffer: Buffer;
  slideCount: number;
  slides: SlideSpec[];
  sizeBytes: number;
}

const DEFAULT_THEME: BrandTheme = {
  primaryColor: '0A2239',
  secondaryColor: '088395',
  accentColor: '22D3EE',
  backgroundColor: 'FFFFFF',
  fontFamily: 'Plus Jakarta Sans',
};

@Injectable()
export class PresentationWorker {
  async buildPptx(
    title: string,
    slides: SlideSpec[],
    theme?: Partial<BrandTheme>,
  ): Promise<PresentationBuildResult> {
    const resolvedTheme: BrandTheme = {
      primaryColor: this.stripHash(theme?.primaryColor || DEFAULT_THEME.primaryColor),
      secondaryColor: this.stripHash(theme?.secondaryColor || DEFAULT_THEME.secondaryColor),
      accentColor: this.stripHash(theme?.accentColor || DEFAULT_THEME.accentColor),
      backgroundColor: this.stripHash(theme?.backgroundColor || DEFAULT_THEME.backgroundColor),
      fontFamily: theme?.fontFamily || DEFAULT_THEME.fontFamily,
    };

    const pptx = new PptxGenJS();
    pptx.layout = 'LAYOUT_WIDE';
    pptx.author = 'Eluntra Present';
    pptx.company = 'Eluntra';
    pptx.title = title;

    const deckSlides = slides.length > 0 ? slides : this.generateDefaultOutline(title, 5);

    deckSlides.forEach((spec, idx) => {
      const slide = pptx.addSlide();
      const isTitleSlide = idx === 0 || spec.layoutType === 'title';

      if (isTitleSlide) {
        slide.background = { color: resolvedTheme.primaryColor };
        slide.addShape(pptx.ShapeType.rect, {
          x: 0,
          y: 6.9,
          w: 13.33,
          h: 0.12,
          fill: { color: resolvedTheme.accentColor },
        });
        slide.addText(spec.title || title, {
          x: 0.9,
          y: 2.1,
          w: 11.5,
          h: 1.6,
          fontSize: 40,
          bold: true,
          color: 'FFFFFF',
          fontFace: resolvedTheme.fontFamily,
        });
        if (spec.subtitle) {
          slide.addText(spec.subtitle, {
            x: 0.9,
            y: 3.9,
            w: 11.0,
            h: 1.0,
            fontSize: 20,
            color: resolvedTheme.accentColor,
            fontFace: resolvedTheme.fontFamily,
          });
        }
      } else {
        slide.background = { color: resolvedTheme.backgroundColor };
        slide.addShape(pptx.ShapeType.rect, {
          x: 0,
          y: 0,
          w: 13.33,
          h: 0.14,
          fill: { color: resolvedTheme.secondaryColor },
        });
        slide.addText(spec.title, {
          x: 0.8,
          y: 0.45,
          w: 11.7,
          h: 0.85,
          fontSize: 28,
          bold: true,
          color: resolvedTheme.primaryColor,
          fontFace: resolvedTheme.fontFamily,
        });

        if (spec.subtitle) {
          slide.addText(spec.subtitle, {
            x: 0.8,
            y: 1.25,
            w: 11.7,
            h: 0.45,
            fontSize: 15,
            color: resolvedTheme.secondaryColor,
            fontFace: resolvedTheme.fontFamily,
          });
        }

        if (spec.bullets && spec.bullets.length > 0) {
          const bulletItems = spec.bullets.map((text) => ({
            text,
            options: {
              bullet: { indent: 18 },
              paraSpaceAfter: 10,
              fontSize: 18,
              color: '1E293B',
              fontFace: resolvedTheme.fontFamily,
            },
          }));
          slide.addText(bulletItems, {
            x: 0.9,
            y: spec.subtitle ? 1.85 : 1.55,
            w: 11.5,
            h: 4.9,
            valign: 'top',
          });
        }

        slide.addText(`${idx + 1} / ${deckSlides.length}`, {
          x: 11.6,
          y: 6.95,
          w: 1.2,
          h: 0.35,
          fontSize: 11,
          color: '64748B',
          align: 'right',
          fontFace: resolvedTheme.fontFamily,
        });
      }

      if (spec.speakerNotes) {
        slide.addNotes(spec.speakerNotes);
      }
    });

    const rawOutput = await pptx.write({ outputType: 'nodebuffer' });
    const buffer = Buffer.isBuffer(rawOutput) ? rawOutput : Buffer.from(rawOutput as ArrayBuffer);

    return {
      buffer,
      slideCount: deckSlides.length,
      slides: deckSlides,
      sizeBytes: buffer.length,
    };
  }

  async convertDocxToPptx(
    docxBuffer: Buffer,
    options?: {
      title?: string;
      maxSlides?: number;
      theme?: Partial<BrandTheme>;
    },
  ): Promise<PresentationBuildResult> {
    const htmlResult = await mammoth.convertToHtml({ buffer: docxBuffer });
    const rawResult = await mammoth.extractRawText({ buffer: docxBuffer });
    const slides = this.extractSlidesFromDocx(
      htmlResult.value,
      rawResult.value,
      options?.title || 'Converted Presentation',
      options?.maxSlides || 15,
    );

    const deckTitle = options?.title || slides[0]?.title || 'Converted Presentation';
    return this.buildPptx(deckTitle, slides, options?.theme);
  }

  generateDefaultOutline(topic: string, slideCount = 6): SlideSpec[] {
    const count = Math.min(30, Math.max(2, slideCount));
    const slides: SlideSpec[] = [
      {
        slideIndex: 0,
        layoutType: 'title',
        title: topic,
        subtitle: 'Generated by Eluntra Present',
        bullets: [],
        speakerNotes: `Welcome to the presentation on ${topic}.`,
      },
    ];

    const sectionTemplates = [
      { title: 'Executive Overview', bullets: ['Core objective and strategic context', 'Key stakeholders and scope', 'Expected outcomes and timeline'] },
      { title: 'Current Landscape & Challenges', bullets: ['Primary bottlenecks identified', 'Operational and market drivers', 'Opportunities for immediate impact'] },
      { title: 'Proposed Solution Architecture', bullets: ['Modular approach aligned with goals', 'Key capabilities and workflow automation', 'Scalability and governance controls'] },
      { title: 'Implementation Roadmap', bullets: ['Phase 1: Foundation and quick wins', 'Phase 2: Integration and rollout', 'Phase 3: Optimisation and scale'] },
      { title: 'Metrics & Success Criteria', bullets: ['Measurable KPIs and benchmarks', 'Risk mitigation strategy', 'Next steps and ownership'] },
    ];

    for (let i = 1; i < count; i++) {
      const tpl = sectionTemplates[(i - 1) % sectionTemplates.length];
      slides.push({
        slideIndex: i,
        layoutType: i === count - 1 ? 'summary' : 'content',
        title: i <= sectionTemplates.length ? tpl.title : `${topic} — Section ${i}`,
        bullets: tpl.bullets,
        speakerNotes: `Discuss key points for ${tpl.title}.`,
      });
    }

    return slides;
  }

  private extractSlidesFromDocx(
    html: string,
    rawText: string,
    fallbackTitle: string,
    maxSlides: number,
  ): SlideSpec[] {
    const slides: SlideSpec[] = [];
    const blockRegex = /<(h[1-3]|p|li)[^>]*>([\s\S]*?)<\/\1>/gi;
    let currentTitle = fallbackTitle;
    let currentBullets: string[] = [];

    const flushSlide = () => {
      if (slides.length >= maxSlides) return;
      if (currentBullets.length > 0 || slides.length === 0) {
        slides.push({
          slideIndex: slides.length,
          layoutType: slides.length === 0 ? 'title' : 'content',
          title: currentTitle,
          subtitle: slides.length === 0 ? 'Converted from Word Document' : undefined,
          bullets: slides.length === 0 ? [] : currentBullets.slice(0, 6),
        });
        if (slides.length === 1 && currentBullets.length > 0 && slides.length < maxSlides) {
          slides.push({
            slideIndex: slides.length,
            layoutType: 'content',
            title: currentTitle,
            bullets: currentBullets.slice(0, 6),
          });
        }
        currentBullets = [];
      }
    };

    let match: RegExpExecArray | null;
    while ((match = blockRegex.exec(html)) !== null) {
      const tag = match[1].toLowerCase();
      const text = this.stripHtmlTags(match[2]).trim();
      if (!text) continue;

      if (tag === 'h1' || tag === 'h2' || tag === 'h3') {
        if (slides.length > 0 || currentBullets.length > 0) {
          flushSlide();
        }
        currentTitle = text.slice(0, 120);
      } else {
        currentBullets.push(text.slice(0, 260));
        if (currentBullets.length >= 5) {
          flushSlide();
          currentTitle = `${currentTitle} (cont.)`;
        }
      }
    }

    flushSlide();

    if (slides.length === 0) {
      const lines = rawText
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      slides.push({
        slideIndex: 0,
        layoutType: 'title',
        title: lines[0] || fallbackTitle,
        subtitle: 'Converted from Word Document',
        bullets: [],
      });
      for (let i = 1; i < lines.length && slides.length < maxSlides; i += 4) {
        slides.push({
          slideIndex: slides.length,
          layoutType: 'content',
          title: `Section ${slides.length}`,
          bullets: lines.slice(i, i + 4),
        });
      }
    }

    return slides.slice(0, maxSlides);
  }

  private stripHtmlTags(input: string): string {
    return input
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, ' ');
  }

  private stripHash(hex: string): string {
    return hex.replace(/^#/, '').trim() || '0A2239';
  }
}
