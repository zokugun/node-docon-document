import { type Node } from './node.js';
import { type Trivia } from './trivia.js';

export type Document = {
	dialect: string;
	trivias?: boolean;
	indent?: number | 'mixed' | 'none' | 'tab';
	newline?: 'cr' | 'crlf' | 'mixed' | 'none' | 'lf';
	root: Node;
	leading?: Trivia[];
	trailing?: Trivia[];
};

export type Scalar = undefined | null | boolean | number | string;
