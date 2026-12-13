import mongoose from "mongoose";

export interface productDTO {
	_id?: string | mongoose.Types.ObjectId;
	name?: string | null;
	price?: number | null;
	action_type?: number;
	created_at?: Date;
	updated_at?: Date;
}
