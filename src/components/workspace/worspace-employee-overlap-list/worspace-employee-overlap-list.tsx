import { useEffect, useState } from "react";
import { EmployeeProjectOverlap } from "../../../models/employee-overlap";
import { DataGrid, GridColDef, GridPaginationModel } from "@mui/x-data-grid";

function WorkspaceEmployeeOverlapList({
  data,
}: {
  data: EmployeeProjectOverlap[];
}) {
  const [rows, setRows] = useState<EmployeeProjectOverlap[]>(data);
  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    pageSize: 5,
    page: 0,
  });

  useEffect(() => {
    setRows(data);
  }, [data]);

  const columns: GridColDef[] = [
    { field: "empId1", headerName: "Employee ID #1", width: 250 },
    { field: "empId2", headerName: "Employee ID #2", width: 250 },
    { field: "projectId", headerName: "Project ID", width: 250 },
    { field: "daysWorked", headerName: "Days Worked", width: 250 },
  ];
  return (
    <div>
      {data.length > 0 && (
        <div style={{ height: 400, width: "100%", marginTop: "2rem" }}>
          <h1>Employee Project Overlaps</h1>
          <DataGrid
            rows={rows}
            columns={columns}
            getRowId={(row) => `${row.empId1}-${row.empId2}-${row.projectId}`}
            paginationModel={paginationModel}
            onPaginationModelChange={setPaginationModel}
            pageSizeOptions={[5, 10]}
          />
        </div>
      )}
    </div>
  );
}

export default WorkspaceEmployeeOverlapList;
