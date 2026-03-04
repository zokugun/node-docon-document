import { type CstToken } from './cst.js';
import { type Range } from './range.js';
import { type Trivia } from './trivia.js';

export type Node = ArrayNode | ObjectNode | ScalarNode;
export type ScalarNode = NumberNode | BooleanNode | StringNode | NullNode | UndefinedNode;

type NodeBase = {
	leading?: Trivia[];
	trailing?: Trivia[];
	range: Range;
};

export type ElementGroup<T> = {
	leading?: Trivia[];
	trailing?: Trivia[];
	elements: T[];
};

export type ArrayNode = NodeBase & {
	kind: 'array';
	groups: ArrayGroup[];
	length: number;
};

export type ArrayGroup = ElementGroup<ArrayElement>;

export type ArrayElement = {
	leading?: Trivia[];
	separator?: Trivia[];
	trailing?: Trivia[];
	range: Range;
} & (
	{
		empty: false;
		value: Omit<Node, 'leading' | 'trailing'>;
	}
	| {
		empty: true;
	}
);

export type ObjectNode = NodeBase & {
	kind: 'object';
	groups: ObjectGroup[];
};

export type ObjectGroup = ElementGroup<ObjectElement>;

export type ObjectElement = {
	key: string;
	value: Omit<Node, 'leading' | 'trailing'>;
	leading?: Trivia[];

	separatorLeading?: Trivia[];
	separatorTrailing?: Trivia[];

	terminated: boolean;
	terminator?: Trivia[];

	trailing?: Trivia[];
	range: Range;
};

export type NumberNode = NodeBase & {
	kind: 'number';
	value: number;
	raw: string;
};

export type BooleanNode = NodeBase & {
	kind: 'boolean';
	value: boolean;
};

export type StringNode = NodeBase & {
	kind: 'string';
	value: string;
};

export type NullNode = NodeBase & {
	kind: 'null';
	value: null;
};

export type UndefinedNode = NodeBase & {
	kind: 'undefined';
	value: undefined;
};

export function createNumberNode(value: number, { text, start, end }: CstToken): NumberNode {
	return {
		kind: 'number',
		value,
		raw: text,
		range: {
			start,
			end,
		},
	};
}

export function createBooleanNode(value: boolean, { start, end }: CstToken): BooleanNode {
	return {
		kind: 'boolean',
		value,
		range: {
			start,
			end,
		},
	};
}

export function createStringNode(value: string, { start, end }: CstToken): StringNode {
	return {
		kind: 'string',
		value,
		range: {
			start,
			end,
		},
	};
}

export function createNullNode({ start, end }: CstToken): NullNode {
	return {
		kind: 'null',
		value: null,
		range: {
			start,
			end,
		},
	};
}

export function createUndefinedNode({ start, end }: CstToken): UndefinedNode {
	return {
		kind: 'undefined',
		value: undefined,
		range: {
			start,
			end,
		},
	};
}
