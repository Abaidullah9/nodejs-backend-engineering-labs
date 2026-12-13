import mongoose from "mongoose";
export interface roleDTO {
	_id?: string | mongoose.Types.ObjectId;
	name?: string | null;
	parent_id?: string | mongoose.Types.ObjectId;
	action_id?: Array<mongoose.Types.ObjectId>;
	action_type?: number;
	created_at?: Date;
	updated_at?: Date;
}
