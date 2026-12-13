import permissionService from '../services/permissionService';
import { Request  , Response} from 'express';
import permissionModel from '../models/permissions';    
import { ApiResponse } from '../utils/apiResponse';
import { ApiError } from '../utils/apiError';
import asyncHandler from "../utils/asyncHandler";
const createPermission = asyncHandler(async (req: Request, res: Response) => {
        const { name, description } = req.body;
        const permission = await permissionService.createPermission(name as string, description as string);
        res.status(201).json(new ApiResponse(true, 'Permission created successfully', permission));
    }
)
const getPermissionByName = asyncHandler(async (req: Request, res: Response) => {
        const { name } = req.params;
        const permission = await permissionService.getPermissionByName(name as string);
        if (!permission) {
            res.status(404).json(new ApiResponse(false, 'Permission not found', null));
            return;
        }
        res.status(200).json(new ApiResponse(true, 'Permission found', permission));
    }
)    
export default { createPermission, getPermissionByName };

