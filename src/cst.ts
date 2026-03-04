export type CstNode = CstArrayNode | CstObjectNode | CstScalarNode;

export type CstNodeRange = {
	start: number;
	end: number;
};

export type CstArrayNode = CstNodeRange & {
	kind: 'array';
	openTokens: CstToken[];
	itemTokens: CstToken[][];
	closeTokens: CstToken[];
};

export type CstObjectEntry = {
	key: string;
	keyTokens: CstToken[];
	separatorTokens: CstToken[];
	valueTokens: CstToken[];
};

export type CstObjectNode = CstNodeRange & {
	kind: 'object';
	openTokens: CstToken[];
	entries: CstObjectEntry[];
	closeTokens: CstToken[];
};

export type CstScalarNode = CstNodeRange & {
	kind: 'scalar';
	tokens: CstToken[];
};

export type CstTokenKind =
	| 'boolean'
	| 'comment'
	| 'eof'
	| 'identifier'
	| 'indent'
	| 'newline'
	| 'null'
	| 'number'
	| 'punctuation'
	| 'string'
	| 'whitespace';
export type CstToken<T extends CstTokenKind = CstTokenKind> = {
	kind: T;
	text: string;
	start: number;
	end: number;
};

export function createSyntheticToken(kind: CstTokenKind, text: string): CstToken {
	return {
		kind,
		text,
		start: -1,
		end: -1,
	};
}

export function createSyntheticObjectCst(): CstObjectNode {
	return {
		kind: 'object',
		start: -1,
		end: -1,
		openTokens: [createSyntheticToken('punctuation', '{')],
		entries: [],
		closeTokens: [createSyntheticToken('punctuation', '}')],
	};
}

export function createSyntheticArrayCst(): CstArrayNode {
	return {
		kind: 'array',
		start: -1,
		end: -1,
		openTokens: [createSyntheticToken('punctuation', '[')],
		itemTokens: [],
		closeTokens: [createSyntheticToken('punctuation', ']')],
	};
}

export function createSyntheticScalarCst(text: string, kind: CstTokenKind): CstScalarNode {
	return {
		kind: 'scalar',
		start: -1,
		end: -1,
		tokens: [createSyntheticToken(kind, text)],
	};
}

export function createPunctuationCst(text: string, offset: number): CstToken {
	return {
		kind: 'punctuation',
		text,
		start: offset,
		end: offset + text.length,
	};
}
