/**
 * Advance widths of the proportional fonts offered in the generator page, in 1/1000 em, for the
 * characters from space (0x20) to ~ (0x7e). Measured with canvas measureText
 */
const FONT_WIDTHS = new Map(
  [
    [
      'Arial',
      '278 278 355 556 556 889 667 191 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 278 278 584 584 584 556 1015 667 667 722 722 667 611 778 722 278 500 667 556 833 722 778 667 778 722 667 611 722 667 944 667 667 611 278 278 278 469 556 333 556 556 500 556 556 278 556 556 222 222 500 222 833 556 556 556 556 333 500 278 556 500 722 500 500 500 334 260 334 584',
    ],
    [
      'Georgia',
      '241 331 412 643 610 817 710 215 375 375 472 643 270 374 270 469 614 430 559 552 565 528 566 502 596 566 313 313 643 643 643 479 929 671 654 642 749 653 599 725 815 390 518 694 604 927 767 744 610 744 702 561 619 756 667 976 710 615 602 375 469 375 643 643 500 504 560 454 574 483 325 509 582 293 292 536 286 881 591 539 571 560 410 432 345 575 497 737 505 492 444 430 375 430 643',
    ],
    [
      'Impact',
      '176 270 370 626 547 693 576 185 313 313 281 533 168 294 185 396 536 381 502 530 500 537 542 392 535 542 202 202 533 533 533 525 775 508 552 554 553 416 398 551 555 288 331 537 380 717 542 546 502 546 539 517 461 547 523 814 482 473 397 282 396 282 483 552 333 504 520 495 520 511 289 519 524 274 280 478 274 771 523 511 519 518 358 471 305 522 437 669 434 448 351 370 271 370 525',
    ],
  ].map(([font, widths]): [string, number[]] => [font, widths.split(' ').map(Number)])
);

/** Whether the letters of a font have different widths. Unknown fonts are assumed monospace */
export function isProportional(font: string): boolean {
  return FONT_WIDTHS.has(font);
}

/** Width of a Latin letter in em. An accented letter is as wide as the plain one */
export function getLetterWidth(char: string, font: string): number {
  const index = char.normalize('NFD').charCodeAt(0) - 0x20;
  return (FONT_WIDTHS.get(font)?.[index] ?? 600) / 1000;
}
