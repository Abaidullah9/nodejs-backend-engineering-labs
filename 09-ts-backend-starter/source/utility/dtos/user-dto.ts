import mongoose from "mongoose";

export interface userDTO {
	_id?: string | mongoose.Types.ObjectId;
	name?: string | null;
	email?: string | null
	password?: string | null;
	role_id?: Array<mongoose.Types.ObjectId> | null;
	code?: string | null;
	code_generation_time?: string | null;
	is_veified?: "verified" | "un-verified";
	action_type?: number;
	created_at?: Date;
	updated_at?: Date;
}
