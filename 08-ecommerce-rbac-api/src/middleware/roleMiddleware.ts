import { Request, Response, NextFunction } from 'express';
import { ErrorCode } from '../utils/helper/constants/enum.js';
import { Messages } from '../utils/helper/constants/message.js';
import { Action } from '../utils/helper/constants/enum.js';
import roleModel from '../models/role.js';

export const requirePermission = (permissionName: Action) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const user = res.locals.user;
            if (!user || !user.roleId) {
                return res.status(ErrorCode.FORBIDDEN).json({ message: Messages.MSG_ROLE_NOT_ASSIGNED });
            }

            const role = await roleModel.findById(user.roleId).populate<{ roleActions: { actionName: string }[] }>('roleActions');
            if (!role) {
                return res.status(ErrorCode.FORBIDDEN).json({ message: Messages.MSG_ROLE_NOT_ASSIGNED });
            }

            const actions = role.roleActions ? role.roleActions.map((action) => action.actionName) : [];

            if (!actions.includes(permissionName)) {
                return res.status(ErrorCode.FORBIDDEN).json({ message: Messages.MSG_PERMISSION_DENIED });
            }
            next();
        } catch (error) {
            console.error(error);
            res.status(ErrorCode.INTERNAL_SERVER_ERROR).json({ message: Messages.MSG_INTERNAL_SERVER_ERROR });
        }
    };
};
