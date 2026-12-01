import run from 'aocrunner'

const parseInput = (rawInput: string) => rawInput.trim().split('\n').map(Number)

const part1 = (rawInput: string) => {
	const input = parseInput(rawInput)

	const countOccurances: Map<number, number> = input.reduce((acc, num) =>
		acc.set(num, (acc.get(num) ?? 0) + 1),
		(new Map<number, number>())
	)

	const sortedNumbers = [...countOccurances].sort((a, b) => b[1] - a[1])

	return sortedNumbers[0][0] * sortedNumbers[1][0] * sortedNumbers[2][0]
}

const part2 = (rawInput: string) => {
	const input = parseInput(rawInput)

	const countOccurances: Map<number, number> = input.reduce((acc, num) =>
		acc.set(num, (acc.get(num) ?? 0) + 1),
		(new Map<number, number>())
	)

	const sortedNumbers = [...countOccurances].sort((a, b) => a[1] - b[1])

	return sortedNumbers[0][0] * sortedNumbers[1][0] * sortedNumbers[2][0]
}

run({
	part1: {
		tests: [
			{
				input: `
				57
				57
				55
				57
				76
				78
				57
				45
				43
				78
				43
				76
				43
				78
				57
				45
				57
				76
				43
				43
				76
					`,
				expected: 186276,
			},
		],
		solution: part1,
	},
	part2: {
		tests: [
			{
				input: `
				57
				57
				55
				57
				76
				78
				57
				45
				43
				78
				43
				76
				43
				78
				57
				45
				57
				76
				43
				43
				76
					`,
				expected: 193050,
			},
		],
		solution: part2,
	},
	trimTestInputs: true,
	onlyTests: false,
})
