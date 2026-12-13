// import { Router } from 'express';
// import { Request, Response } from 'express';
// import { catchError, success, error } from '../../utility/helper/common';
// import { Messages } from '../../utility/helper/constants/message';
// import * as Enums from "../../utility/helper/constants/enum";
// import { post as userPostService } from '../../service/user-service';

// const eventRoute = Router();

// eventRoute.post("/create-user", postUser);

// export default eventRoute;





// // ---------------utility controller functions --------------
// async function postUser(req: Request, res: Response): Promise<Response> {
// 	try {
// 		const body = req.body;
// 		const result = await userPostService(body as any);
// 		if (result.errorCode === Enums.ErrorCode.duplicate) {
// 			const data = error("Already exist", Enums.ErrorCode.duplicate);
// 			return res.json(data);


// 		}
// 		else if (result.errorCode === Enums.ErrorCode.success) {
// 			const data = success(Messages.MSG_SUCCESS, Enums.ErrorCode.success, result.result);
// 			return res.json(data);
// 		} else {
// 			const data = error(Messages.MSG_INVALID_CRED, Enums.ErrorCode.bad_request);
// 			return res.json(data);
// 		}
// 	} catch (err) {
// 		const data = catchError(Messages.MSG_INTERNAL_SERVER_ERROR, Enums.ErrorCode.exception, err);
// 		return res.json(data);
// 	}
// };
