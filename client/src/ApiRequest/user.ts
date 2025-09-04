import http from "@/lib/http";
import { USerResType } from "@/schemaValidations/user.schema";

const userApiRequest = {
    getByUsername: (username: string) => http.get<USerResType>(`/api/user/get-by-username/${username}`),
};

export default userApiRequest;
