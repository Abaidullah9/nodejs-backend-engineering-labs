import { Document, Schema, Model, model } from 'mongoose';
import { ActivityFlag } from '../utility/helper/constants/enum';

export interface IProductModel extends Document {
	name?: string | null;
	price?: number | null;
	action_type?: ActivityFlag.add | ActivityFlag.de_active | ActivityFlag.delete | ActivityFlag.edit;
	created_at?: Date;
	updated_at?: Date;
}

const productSchema: Schema<IProductModel> = new Schema({
	name: {
		type: String,
		required: true,
	},
	price: {
		type: Number,
		required: true,
	},
	action_type: {
		type: Number,
		default: ActivityFlag.add,
		required: false,
		enum: [ActivityFlag.add, ActivityFlag.de_active, ActivityFlag.delete, ActivityFlag.edit],
	},
},
	{
		timestamps: {
			createdAt: 'created_at',
			updatedAt: 'updated_at'
		},
		collection: 'product',
		toJSON: { virtuals: true },
		toObject: { virtuals: true },
	}
);

export const productModel: Model<IProductModel> = model<IProductModel>(
	"Product",
	productSchema
);
