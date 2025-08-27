import { EmployeeProjectOverlap } from "../../models/employee-overlap";
import { EndPoints } from "../../models/http-endpoints";
import http from "./http-common";

export class HttpFileUploadService {
  public upload = async (data: any) => {
    return http.post<EmployeeProjectOverlap[]>(
      EndPoints.fileUpload.base,
      data,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
  };
}
