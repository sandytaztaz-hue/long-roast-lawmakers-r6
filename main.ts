import { writeFileSync, mkdirSync } from 'node:fs';

const line = "The senator who wants to regulate AI asked his aide to print the internet, then called IT because the PDF would not open in the toaster.";

// Emit the entry line exactly, with a trailing newline.
// The roast lands because the lawmaker's confusion is so specific.
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line + '\n');
