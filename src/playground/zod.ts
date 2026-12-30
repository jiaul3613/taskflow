import { createUserSchema } from "@/modules/user/user.validation"

const result = createUserSchema.parse({
	name: "John Doe  ",
	age: 30,
	email: "rahim@Gmail.com",
	role: "admin",
})

console.log(result)
