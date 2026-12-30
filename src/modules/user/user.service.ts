import type { NewUser } from "../../db/schema/users"
import * as userRepository from "./user.repository"

export const getAllUsers = () => {
	return userRepository.findAll()
}

export const getUserById = (id: number) => {
	return userRepository.findById(id)
}

export const getUserByEmail = (email: string) => {
	return userRepository.findByEmail(email)
}

export const createUser = async (playload: NewUser) => {
	const existing = await userRepository.findByEmail(playload.email)
	if (existing) {
		return { ok: false as const, error: "email already in use" }
	}
	const user = await userRepository.create(playload)
	return { ok: true as const, data: user }
}

export const updateUser = async (id: number, payload: Partial<NewUser>) => {
	const existing = await userRepository.findById(id)
	if (!existing) {
		return {
			ok: false as const,
			reason: "NOT_FOUND" as const,
			error: "user not found",
		}
	}
	if (payload.email !== undefined) {
		const emailOwner = await userRepository.findByEmail(payload.email)
		if (emailOwner && emailOwner.id !== id) {
			return {
				ok: false as const,
				reason: "EMAIL_TAKEN" as const,
				error: "email already in use",
			}
		}
	}
	const updated = await userRepository.update(id, payload)
	if (!updated) {
		return {
			ok: false as const,
			reason: "NOT_FOUND" as const,
			error: "User not found",
		}
	}
	return { ok: true as const, data: updated }
}

export const deleteUser = async (id: number) => {
	const deletedUser = await userRepository.remove(id)

	if (!deletedUser) {
		return {
			ok: false as const,
			reason: "NOT_FOUND" as const,
			error: "User not found",
		}
	}

	return {
		ok: true as const,
		data: deletedUser,
	}
}
