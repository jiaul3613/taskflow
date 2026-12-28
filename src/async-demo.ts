const cook = (food: string, done: (meal: string) => void) => {
	setTimeout(() => done(`Cooked ${food}`), 1000)
}

cook("rice", (rice) => {
	console.log(rice)
	cook("chicken", (chicken) => {
		console.log(chicken)
		cook("dal", (dal) => {
			console.log(dal)
			console.log("lunch is ready")
		})
	})
})

const cookAsync = (food: string): Promise<string> => {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if (food === "") {
				reject(new Error("No food given"))
				return
			}
			resolve(`Cooked ${food}`)
		}, 1000)
	})
}

cookAsync("rice")
	.then((rice) => {
		console.log(rice)
		return cookAsync("chicken")
	})
	.then((chicken) => {
		console.log(chicken)
		return cookAsync("dal")
	})
	.then((dal) => {
		console.log(dal)
		console.log("lunch is ready")
	})
	.catch((error) => {
		console.error("problem:", error.message)
	})

const makeLunch = async () => {
	try {
		const rice = await cookAsync("rice")
		console.log(rice)

		const chicken = await cookAsync("chicken")
		console.log(chicken)

		const nothing = await cookAsync("")
		console.log(nothing)
	} catch (error) {
		console.error("problem:", (error as Error).message)
	}
}

makeLunch()
