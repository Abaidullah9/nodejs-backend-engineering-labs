import { Document, Schema, Model, model, Types } from 'mongoose';
import { ActivityFlag } from '../utility/helper/constants/enum';

export interface IUserModel extends Document {
	name?: string | null;
	email?: string | null
	password?: string | null;
	role_id?: Array<Types.ObjectId>;
	code?: string | null;
	code_generation_time?: string | null;
	is_veified?: "verified" | "un-verified";
	action_type?: ActivityFlag.add | ActivityFlag.de_active | ActivityFlag.delete | ActivityFlag.edit;
	created_at?: Date;
	updated_at?: Date;
}

const userSchema: Schema<IUserModel> = new Schema({
	name: {
		type: String,
		required: false,
	},
	email: {
		type: String,
		required: false,
	},
	password: {
		type: String,
		required: false,
	},
	role_id: {
		type: Array<Schema.Types.ObjectId>,
		required: false,
	},
	code: {
		type: String,
		required: false,
	},
	code_generation_time: {
		type: String,
		required: false,
	},
	is_veified: {
		type: String,
		default: "un-verified",
		required: false,
		enum: ["verified", "un-verified"]
	},
	action_type: {
		type: Number,
		default: ActivityFlag.add,
		required: false,
		enum: [ActivityFlag.add, ActivityFlag.de_active, ActivityFlag.delete, ActivityFlag.edit]
	},
},
	{
		// timestamps: true, // Automatically add createdAt and updatedAt fields
		timestamps: {
			createdAt: 'created_at',
			updatedAt: 'updated_at'
		},
		collection: 'user',
		toJSON: { virtuals: true },
		toObject: { virtuals: true },
	}


);



// roleSchema.virtual('role_action', {
// 	ref: 'RoleAction',
// 	localField: '_id',
// 	foreignField: 'role_id',
// 	justOne: false // Set to true if `user_role` is a single document
// });

export const userModel: Model<IUserModel> = model<IUserModel>(
	"User",
	userSchema
);
