import { Pipe, PipeTransform, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

export function youtubeId(url: string): string {
  const m = url.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/);
  return m ? m[1] : '';
}

@Pipe({ name: 'youtubeEmbed', standalone: true })
export class YoutubeEmbedPipe implements PipeTransform {
  private sanitizer = inject(DomSanitizer);

  transform(url: string, mode: 'full' | 'preview' = 'full'): SafeResourceUrl {
    const id = youtubeId(url);
    const q = mode === 'preview'
      ? `?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&playsinline=1&loop=1&playlist=${id}`
      : `?autoplay=1&rel=0`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${id}${q}`
    );
  }
}