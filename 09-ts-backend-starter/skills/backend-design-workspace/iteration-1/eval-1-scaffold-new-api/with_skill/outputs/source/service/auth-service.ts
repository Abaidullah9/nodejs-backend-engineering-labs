import jwt, { SignOptions } from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { userModel } from '../model/user-model';
import * as Enums from '../utility/helper/constants/enum';
import { IResponse } from '../utility/interface/response-interface';
import { Errors } from '../utility/helper/custom-errors';

const login = async (email: string, password: string): Promise<IResponse<any>> => {
  if (!email || !password) throw Errors.badRequest;

  const user = await userModel
    .findOne({ email, action_type: { $ne: Enums.ActivityFlag.delete } }, { __v: 0 })
    .lean();

  if (!user) throw Errors.notFound;

  const isMatch = await bcrypt.compare(password, user.password ?? '');
  if (!isMatch) throw Errors.unauthorized;

  const TOKEN_KEY = process.env.TOKEN_KEY!;
  const expiresIn: SignOptions['expiresIn'] = (process.env.TOKEN_TIME ?? '120m') as SignOptions['expiresIn'];
  const token = jwt.sign({ user_id: user._id }, TOKEN_KEY, { expiresIn });

  const { password: _pw, ...safeUser } = user as any;
  return { result: safeUser, token };
};

export { login };
