// import axios from "axios";

// export const getFleetByRFIDTag = async (rfid: string): Promise<any> => {
// 	let fleetUrl = process.env.FLEET_URL;
// 	try {
// 		let url = `${fleetUrl}/event/get-fleet-by-rfid`;
// 		let params: any = {};
// 		if (rfid) params.rfid_tag = rfid;

// 		const response = await axios.get(url, { params });
// 		return response.data?.result;
// 	} catch (error) {
// 		console.error("error getting fleet by rfid:");
// 		return null;
// 	}
// };
// export const getEmployeeByUserId = async (user_id: string): Promise<any> => {
// 	let fleetUrl = process.env.FLEET_URL;
// 	try {
// 		let url = `${fleetUrl}/event/get-employee-by-user-id`;
// 		let params: any = {};
// 		if (user_id) params.user_id = user_id;

// 		const response = await axios.get(url, { params });
// 		return response.data?.result;
// 	} catch (error) {
// 		console.error("error getting fleet by user_id:");
// 		return null;
// 	}
// };
