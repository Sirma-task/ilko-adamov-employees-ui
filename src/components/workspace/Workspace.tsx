import { useState } from "react";
import { HttpFileUploadService } from "../../services/http/http-fileupload.service";
import DragDropFileUpload from "../shared/dnd-file-upload";
import style from "./style.module.scss";
import { Notification, NotificationType } from "../../models/notification";
import { Messages } from "../../models/messages.ts";
import NotificationMessage from "../shared/notification-message";
import { EmployeeProjectOverlap } from "../../models/employee-overlap";
import WorkspaceEmployeeOverlapList from "./worspace-employee-overlap-list/worspace-employee-overlap-list";

const fileService = new HttpFileUploadService();

function Workspace() {
  const [notification, setNotification] = useState<Notification>();
  const [employeeProjectOverlap, setEmployeeProjectOverlap] =
    useState<EmployeeProjectOverlap[]>();

  const handleFileUpload = async (file) => {
    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      try {
        const response = await fileService.upload(formData);
        debugger;
        if (!response || !response.data || response.data.length === 0) {
          setNotification({
            type: NotificationType.INFO,
            message: Messages.ThereIsNoInformation,
          });
        }
        setEmployeeProjectOverlap(response.data);
      } catch (error) {
        setNotification({
          type: NotificationType.ERROR,
          message: Messages.SomethingWentWrong,
        });
      }
    }
  };

  return (
    <div>
      <div className={style.wrapper}>
        <DragDropFileUpload onFileUpload={handleFileUpload} />
      </div>
      {notification && <NotificationMessage notific={notification} />}
      {employeeProjectOverlap && (
        <WorkspaceEmployeeOverlapList data={employeeProjectOverlap} />
      )}
    </div>
  );
}

export default Workspace;
