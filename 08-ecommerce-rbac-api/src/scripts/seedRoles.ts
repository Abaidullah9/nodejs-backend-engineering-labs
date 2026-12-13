import mongoose from 'mongoose';
import dotenv from 'dotenv';
import roleModel from '../models/role.js';
import actionModel from '../models/action.js';
import UserModel from '../models/user.js';

dotenv.config();

const seedRoles = async () => {
  try {
    const mongoUri = process.env.MongoDb!;
    await mongoose.connect(mongoUri);
    console.log('Connected to DB');

    const resources = ['user', 'project', 'task', 'section', 'comment', 'label', 'image', 'role', 'permission'];
    const actionsList = ['create', 'read', 'update', 'delete'];
    const createdActions: { [key: string]: mongoose.Types.ObjectId } = {};

    for (const resource of resources) {
        for (const action of actionsList) {
            const actionName = `${action}_${resource}`;
            const actionDescription = `Can ${action} ${resource}s`;
            const act = await actionModel.findOneAndUpdate(
                { actionName },
                { actionDescription },
                { upsert: true, new: true }
            );
            createdActions[actionName] = act._id as mongoose.Types.ObjectId;
        }
    }
    console.log('Actions created');

    const allActionIds = Object.values(createdActions);
    const userActionIds = [
        createdActions['read_project'], createdActions['create_project'], createdActions['update_project'], createdActions['delete_project'],
        createdActions['read_task'], createdActions['create_task'], createdActions['update_task'], createdActions['delete_task'],
        createdActions['read_section'], createdActions['create_section'], createdActions['update_section'], createdActions['delete_section'],
        createdActions['read_comment'], createdActions['create_comment'], createdActions['update_comment'], createdActions['delete_comment'],
        createdActions['read_label'], createdActions['create_label'], createdActions['update_label'], createdActions['delete_label'],
        createdActions['read_image'], createdActions['create_image'], createdActions['delete_image'],
        createdActions['read_user']
    ].filter(id => id); // Remove undefined if any

    const adminRole = await roleModel.findOneAndUpdate(
      { roleName: 'admin' },
      { roleDescription: 'Administrator with full access', roleActions: allActionIds },
      { upsert: true, new: true }
    );
    const userRole = await roleModel.findOneAndUpdate(
      { roleName: 'user' },
      { roleDescription: 'Standard user', roleActions: userActionIds as mongoose.Types.ObjectId[] },
      { upsert: true, new: true }
    );
    console.log('Roles created and Actions assigned');

    const updateResult = await UserModel.updateMany(
      { roleId: { $exists: false } },
      { $set: { roleId: userRole._id } }
    );
    console.log(`Updated ${updateResult.modifiedCount} existing users with default user role.`);

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding roles:', error);
    process.exit(1);
  }
};

seedRoles();
