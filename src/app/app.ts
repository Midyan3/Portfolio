import { Component, ElementRef, ViewChild, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Toggle } from './templates/light-dark-mode/toggle/toggle';

type SectionData = {
  title: string;
  eyebrow: string;
  body: string[];
};

@Component({
  selector: 'app-root',
  imports: [Toggle],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  @ViewChild('Lock') lock?: ElementRef<HTMLElement>;
  @ViewChild('Lock2') lock2?: ElementRef<HTMLElement>;
  @ViewChild('CircleInMiddle') circleInMiddle?: ElementRef<HTMLElement>;
  @ViewChild('HeroSec') heroSec?: ElementRef<HTMLElement>;

  sections: SectionData[] = [
    {
      title: 'About Me',
      eyebrow: 'Who am I? A little more than just a name.',
      body: [
        'I am a very curious, driven computer scientist. Learning is a fundamental drive in my life and pushes me to grow in many aspects of it, including development. From artificial intelligence to systems-driven code to web development, I pride myself on continuing to explore new areas.',
        "I love tackling problems with creative solutions and building things I find fundamentally cool. I'm especially drawn to work where I can combine technical depth with creativity to achieve outside-the-box solutions, which many of my projects reflect.",
        'What I build does not stop at programming. Some of that mindset tends to spill into my novel writing as well, since I also love to read.',
      ],
    },
    {
      title: 'Experience',
      eyebrow: 'Where have I been? And where am I going?',
      body: [
        'I am currently working at Kooick AI, where I focus on backend development in C++ for an AI-powered vending machine system. I make sure to follow best practices while also helping drive innovation.',
        'I am an incoming Web Application Intern at Zebra Technologies, where I hope to bring creative thinking to projects.',
        'I previously interned at the NYC Department of Transportation as a software developer, where I helped create independent systems for clients.',
      ],
    },
    {
      title: 'Projects',
      eyebrow: 'What have I done? (Hint: a lot)',
      body: [
        'C++ Projects: A game engine from scratch, a database system in C++, edge detection, albedo calculation, and an orientation calculator for objects.',
        'Machine Learning/AI: 3D object recreation by creating a DeepSDF network (research area), a currency detector for travelers using a CNN, and an attention-based transformer for text generation and image detection (LLM and ViT).',
        'Full-Stack: LeagueOS, a project for League of Legends that acts like an OS for the game with many creative tools. Rhenu, a digital reading platform that mixes audio and background cues to provide an almost movie-like experience. Phradle, a phrase-guessing game where each day features a new phrase. Clanotea, a note-sharing platform for students. TrainOfThought, a website that spreads awareness of panic attacks by simulating one.',
      ],
    },
    {
      title: 'Design Philosophy',
      eyebrow: 'What do I value in design?',
      body: [
        'I like minimalstic design principles that focus on functionality and user experience.',
      ],
    },
  ];

  reachOutText = "Don't hesitate to reach out!";
  reachOutLetters: string[] = [...this.reachOutText.replace(/ /g, '\u00A0')];
  position = 0;
  isUnlocked = false;
  isUnlocked2 = false;
  topArrowVisible = true;
  isTransitioning = false;
  showNamestick = false;
  transitionClass = '';
  square_sign = false;
  protected readonly title = signal('portfolio');

  getCurrentSection() {
    return this.sections[this.position];
  }

  getNextSection() {
    return this.sections[(this.position + 1) % this.sections.length].title;
  }

  clickOnRightArrow(): void {
    if (this.isTransitioning) return;

    this.isTransitioning = true;
    this.transitionClass = 'is-leaving';

    setTimeout(() => {
      this.position = (this.position + 1) % this.sections.length;
      this.transitionClass = 'is-entering';

      setTimeout(() => {
        this.transitionClass = '';
        this.isTransitioning = false;
      }, 450);
    }, 350);
  }

  getEyebrowText(): string {
    return this.sections[this.position]?.eyebrow?.toUpperCase();
  }

  onScroll(event: Event): void {
    if (!this.lock || !this.circleInMiddle) return;

    const top = (event.target as HTMLElement).scrollTop;
    const bottom =
      (event.target as HTMLElement).scrollHeight -
      ((event.target as HTMLElement).scrollTop + (event.target as HTMLElement).clientHeight);
    this.topArrowVisible = top <= 100;
    this.showNamestick =
      top - (this.heroSec?.nativeElement.getBoundingClientRect().height || 0) > -400;
    const lockRect = this.lock.nativeElement.getBoundingClientRect();
    const lock2Rect = this.lock2?.nativeElement.getBoundingClientRect();
    const circleRect = this.circleInMiddle.nativeElement.getBoundingClientRect();

    const getCoverage = (rect: DOMRect, circle: DOMRect): number => {
      const overlapLeft = Math.max(rect.left, circle.left);
      const overlapTop = Math.max(rect.top, circle.top);
      const overlapRight = Math.min(rect.right, circle.right);
      const overlapBottom = Math.min(rect.bottom, circle.bottom);

      const overlapWidth = Math.max(0, overlapRight - overlapLeft);
      const overlapHeight = Math.max(0, overlapBottom - overlapTop);
      const overlapArea = overlapWidth * overlapHeight;

      const lockArea = rect.width * rect.height;
      return lockArea > 0 ? overlapArea / lockArea : 0;
    };

    const coverage1 = getCoverage(lockRect, circleRect);
    this.isUnlocked = coverage1 >= 0.1;

    const coverage2 = lock2Rect ? getCoverage(lock2Rect, circleRect) : 0;
    this.isUnlocked2 = coverage2 >= 0.1;

    this.square_sign = bottom < 150;
    console.log(`Bottom: ${bottom}, Square Sign: ${this.square_sign}`);
  }
}
