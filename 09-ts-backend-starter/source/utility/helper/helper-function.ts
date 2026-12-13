import jwt, { SignOptions } from 'jsonwebtoken';
import fs from 'fs';
import path from 'path';
import { EmailData } from '../interface/email-data-interface';
require('dotenv').config();
const nodemailer = require('nodemailer')

export const HelperFunctions = {
  timeDifference,
  writeConsole,
  generateToken,
  isNullOrEmpty,
  isNull,
  isEmpty,
  stringsNotEqual,
  isNullOrEmptyArray,
  isNullArray,
  isEmptyArray,
  deleteFileIfExists,
  generateCode,
  sendEmail,
};

function timeDifference(dt2: Date, dt1: Date): number {
  const diffInSeconds = (dt2.getTime() - dt1.getTime()) / 1000;
  const diffInMinutes = diffInSeconds / 60;
  return Math.abs(Math.round(diffInMinutes)) - 5;
}

function writeConsole(message: string, data?: any): void {
  const production = process.env.PRODUCTION;
  if (data != null) {
    if (production === "TRUE" || production === "true") {
      console.log(`${message} ${data}`);
    }
  } else {
    if (production === "TRUE" || production === "true") {
      console.log(message);
    }
  }
}

function generateToken(userData: any): string {
  const TOKEN_KEY = process.env.TOKEN_KEY as string;
  const expiresIn: SignOptions["expiresIn"] = (process.env.TOKEN_TIME ?? "120m") as SignOptions["expiresIn"];
  if (!TOKEN_KEY) {
    throw new Error('TOKEN_KEY error in environment variables');
  }

  const token = jwt.sign({ user_id: userData.user_id }, TOKEN_KEY, { expiresIn });
  return token;
}

function isNullOrEmpty(str: string | undefined): boolean {
  if (str === undefined) return true;
  else if (isNull(str)) return true;
  else if (isEmpty(str)) return true;
  else return false;
}

function isNull(str: string | null): boolean {
  return str === null;
}

function isEmpty(str: string): boolean {
  return str === "";
}

function stringsNotEqual(str1: string, str2: string): boolean {
  return str1 !== str2;
}

function isNullOrEmptyArray<T>(array: T[] | null | undefined): boolean {
  if (isNullArray(array)) return true;
  else if (isEmptyArray(array)) return true;
  else return false;
}

function isNullArray<T>(array: T[] | null | undefined): boolean {
  return array === null || array === undefined;
}

function isEmptyArray<T>(array: T[] | null | undefined): boolean {
  return !array || array.length === 0;
}

function deleteFileIfExists(filePath: string) {
  try {
    if (!filePath) return false;

    // Normalize path and ensure it's in the 'uploads' folder
    let finalPath = path.resolve(filePath);
    if (!finalPath.includes(path.sep + 'uploads' + path.sep)) {
      finalPath = path.resolve('uploads', filePath);
    }

    if (fs.existsSync(finalPath)) {
      fs.unlinkSync(finalPath);
      return true;
    }
    return false;
  } catch (error) {
    console.error(`Error deleting file ${filePath}:`, error);
    return false;
  }
}

function generateCode(): string {
  return process.env.SYSTEM == "production" ? `${Math.floor(Math.random() * 99999)}` : "000000";
}

async function sendEmail(data: EmailData, isForgetPasswordStatement: boolean = false): Promise<void> {
  const currentDirectory = process.cwd();
  const filePath = path.join(currentDirectory, '/source/utility/web/otp-template.html');


  const transporter = nodemailer.createTransport({
    // host: 'smtp.sendgrid.net',
    service: 'gmail',
    port: 465,
    secure: true,
    auth: {
      user: 'no-reply@quantifymetrics.com',
      pass: 'zjss uaxb tqqc bgxj'
    },
    timeout: 5000 // 5 seconds
  } as any); // Explicitly typing the options

  let htmlContent = fs.readFileSync(filePath, 'utf8');
  let statementLine = isForgetPasswordStatement ? "No worries if you've forgotten your password.You can use the verification code below to reset it securely." : "You can use the verification code below";
  htmlContent = htmlContent.replace('##STATEMENT', statementLine);

  const code = data.code
  htmlContent = htmlContent.replace('##CODE1', code[0])
  htmlContent = htmlContent.replace('##CODE2', code[1])
  htmlContent = htmlContent.replace('##CODE3', code[2])
  htmlContent = htmlContent.replace('##CODE4', code[3])
  htmlContent = htmlContent.replace('##CODE5', code[4])
  htmlContent = htmlContent.replace('##CODE6', code[5])
  const mailOptions = {
    from: 'no-reply@quantifymetrics.com',
    to: data.email,
    subject: 'Quantify fx Verification Code',
    html: htmlContent
  };

  transporter.sendMail(mailOptions, (error: any, info: any) => {
    if (error) {
      console.error("Error sending email: ", error);
    } else {
      console.log('Email sent: ', info.response);
    }
  });
};