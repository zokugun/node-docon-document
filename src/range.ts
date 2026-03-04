export type Range = {
	start: number;
	end: number;
};

export function createUnknownRange(): Range {
	return {
		start: -1,
		end: -1,
	};
}
