import { type CstToken } from './cst.js';
import { type Range } from './range.js';

export type Trivia = CommentTrivia | IndentTrivia | NewLineTrivia | PunctuationTrivia | WhitespaceTrivia;

type TriviaBase = {
	range: Range;
};

export type CommentTrivia = TriviaBase & {
	kind: 'comment';
} & (
	{
		style: 'line';
		text: string;
	}
	| {
		style: 'block';
		lines: CommentBlockLine[];
	}
);

export type CommentBlockLine = {
	leading?: string;
	text: string;
	trailing?: string;
};

export type NewLineTrivia = TriviaBase & {
	kind: 'newline';
};

export type IndentTrivia = TriviaBase & {
	kind: 'indent';
	text: string;
};

export type PunctuationTrivia = TriviaBase & {
	kind: 'punctuation';
	text: string;
};

export type WhitespaceTrivia = TriviaBase & {
	kind: 'whitespace';
	text: string;
};

export function createLineCommentTrivia(text: string, { start, end }: CstToken): CommentTrivia {
	return {
		kind: 'comment',
		style: 'line',
		text,
		range: {
			start,
			end,
		},
	};
}

export function createBlockCommentTrivia(lines: CommentBlockLine[], { start, end }: CstToken): CommentTrivia {
	return {
		kind: 'comment',
		style: 'block',
		lines,
		range: {
			start,
			end,
		},
	};
}

export function createNewLineTrivia({ start, end }: CstToken): NewLineTrivia {
	return {
		kind: 'newline',
		range: {
			start,
			end,
		},
	};
}

export function createWhitespaceTrivia({ text, start, end }: CstToken): WhitespaceTrivia {
	return {
		kind: 'whitespace',
		text,
		range: {
			start,
			end,
		},
	};
}

export function createIndentTrivia({ text, start, end }: CstToken): IndentTrivia {
	return {
		kind: 'indent',
		text,
		range: {
			start,
			end,
		},
	};
}
