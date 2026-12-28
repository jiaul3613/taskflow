import { sql } from "drizzle-orm"
import { db } from "./db/index.js"

const main = async () => {
	try {
		const result = await db.execute<{ now: Date }>(sql`SELECT now()`)
		console.log("database connection successful")
		console.log(result.rows)
	} catch (error) {
		console.error("database connection failed", error)
		process.exit(1)
	} finally {
		await db.$client.end()
	}
}

main()
