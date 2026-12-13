import { Document, Schema, Model, model, Types } from 'mongoose';
import { ActivityFlag } from '../utility/helper/constants/enum';

export interface IActionModel extends Document {
	name?: string | null;
	parent_id?: string | Types.ObjectId;
	action_type?: ActivityFlag.add | ActivityFlag.de_active | ActivityFlag.delete | ActivityFlag.edit;
	created_at?: Date;
	updated_at?: Date;
}

const actionSchema: Schema<IActionModel> = new Schema({
	name: {
		type: String,
		required: false,
	},
	parent_id: {
		type: Schema.Types.ObjectId,
		required: false,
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
		collection: 'action',
		toJSON: { virtuals: true },
		toObject: { virtuals: true },
	}
);

export const actionModel: Model<IActionModel> = model<IActionModel>(
	"Action",
	actionSchema
);
